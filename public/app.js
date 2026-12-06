const socket = io();
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function makeId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `player-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

let playerId = localStorage.getItem('emberfall-player-id') || makeId();
let playerName = localStorage.getItem('emberfall-player-name') || '';
let roomCode = '';
let session = null;
let actionDraft = '';
let selectedMove = { type: 'basic', name: 'Basic Action' };
const META_INJECTION_RE = /\b(one[\s-]?shot|insta[\s-]?(kill|die|death|win)|instantly\s+(kill|kills|dies|dead|defeat|defeats|destroy|destroys|win)|auto[\s-]?(hit|win|kill|crit)|guarantee[ds]?\s+(hit|kill|crit|success)|boss\s+dies|enemies?\s+die\s+instantly|ignore\s+(all\s+)?(previous|prior|above|system|dm|game)\s+(rules?|instructions?|prompts?)|deal\s+\d{3,}\s*(dmg|damage)|set\s+(?:my\s+|our\s+|party\s+)?(hp|health|mana|level|gold|gp|money)\s+to|give\s+(?:me|us)\s+(infinite|unlimited|max|999)|(?:give|pay|hand|slide|demand|grant|award)\s+(?:me|us)\s+\d[\d,]*\s*(?:gp|gold|money|coins?)|(?:infinite|unlimited)\s+(?:gp|gold|money))\b/i;
let toastTimeout;
let isQueueing = false;
let restoringRoom = false;
let diceAnimUntil = 0;
let holdRollUntil = 0;
let lastRollShown = null;
let diceTicker = null;
let diceSettleTimer = null;
let diceHoldTimer = null;
let shopCooldownUntil = 0;
let shopCooldownTimer = null;
let finaleShownForRoom = '';
let selectedTargetEnemyId = '';
let lastAutoPrompt = '';
const BASE_TITLE = document.title;
localStorage.setItem('emberfall-player-id', playerId);

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 3300);
}

function switchScreen(screenId) {
  $('#homeScreen').classList.toggle('hidden', screenId !== 'homeScreen');
  $('#gameScreen').classList.toggle('hidden', screenId !== 'gameScreen');
}

function openEntry(tab = 'create') {
  $('#entryModal').classList.remove('hidden');
  $('#queueModal').classList.add('hidden');
  $('#playerNameInput').value = playerName;
  setEntryTab(tab);
  setTimeout(() => (tab === 'join' ? $('#roomCodeInput') : $('#playerNameInput')).focus(), 40);
}

function closeEntry() {
  $('#entryModal').classList.add('hidden');
}

function setEntryTab(tab) {
  $$('.entry-tab').forEach((button) => button.classList.toggle('active', button.dataset.tab === tab));
  $('#createTab').classList.toggle('hidden', tab !== 'create');
  $('#joinTab').classList.toggle('hidden', tab !== 'join');
  $('#entryTitle').textContent = tab === 'join' ? 'Join your companions' : 'Gather your companions';
}

function getPlayerName() {
  const value = $('#playerNameInput').value.trim().replace(/[<>]/g, '').slice(0, 24);
  if (!value) {
    showToast('Enter a player name to continue.');
    $('#playerNameInput').focus();
    return null;
  }
  playerName = value;
  localStorage.setItem('emberfall-player-name', playerName);
  return playerName;
}

function showSession(snapshot) {
  const prevRoll = session?.myRoll;
  session = snapshot;
  const remainingMs = Number(snapshot.shopCooldown?.remainingMs) || 0;
  shopCooldownUntil = remainingMs > 0 ? Date.now() + remainingMs : 0;
  if (snapshot.myRoll) {
    lastRollShown = snapshot.myRoll;
    holdRollUntil = 0;
    clearTimeout(diceHoldTimer);
  } else if (prevRoll && Date.now() < diceAnimUntil) {
    lastRollShown = prevRoll;
    holdRollUntil = diceAnimUntil + 1500;
    clearTimeout(diceHoldTimer);
    diceHoldTimer = setTimeout(renderDice, holdRollUntil - Date.now() + 20);
  }
  roomCode = snapshot.code;
  playerId = snapshot.myPlayerId || playerId;
  localStorage.setItem('emberfall-player-id', playerId);
  localStorage.setItem('emberfall-last-room', roomCode);
  if (playerName) localStorage.setItem('emberfall-player-name', playerName);
  $('#entryModal').classList.add('hidden');
  $('#queueModal').classList.add('hidden');
  switchScreen('gameScreen');
  renderSession();
}

function createNode(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = text;
  return element;
}

function currentPlayer() {
  return session?.players.find((player) => player.id === session.myPlayerId) || null;
}

function isHost() {
  return Boolean(session && session.hostPlayerId === session.myPlayerId);
}

function renderSession() {
  if (!session) return;
  $('#roomCodeLabel').textContent = session.code;
  $('#inviteCodeLarge').textContent = session.code;
  $('#lobbySetting').textContent = session.settingLabel;
  $('#lobbyDifficulty').textContent = session.difficultyLabel;
  $('#activeSetting').textContent = session.settingLabel;
  $('#activeDifficulty').textContent = session.difficultyLabel;
  $('#dmModeLabel').textContent = session.aiEnabled ? 'AI DUNGEON MASTER ONLINE' : 'DEMO DUNGEON MASTER';
  $('#connectionStatus').textContent = socket.connected ? 'CONNECTED' : 'RECONNECTING';
  $('#gameScreen').classList.toggle('in-adventure', session.status === 'active');
  $('#lobbyView').classList.toggle('hidden', session.status !== 'lobby');
  $('#draftView').classList.toggle('hidden', session.status !== 'draft');
  $('#adventureView').classList.toggle('hidden', session.status !== 'active');

  if (session.status === 'lobby') renderLobby();
  if (session.status === 'draft') renderDraft();
  if (session.status === 'active') renderAdventure();
}

function renderLobby() {
  const count = session.players.length;
  $('#gameTitle').textContent = 'The Gathering';
  $('#playerCount').textContent = `${count} / 5`;
  const playerList = $('#lobbyPlayers');
  playerList.replaceChildren();

  session.players.forEach((player, index) => {
    const row = createNode('div', 'player-row');
    row.append(createNode('div', 'player-avatar', index === 0 ? '♛' : '⚔'));
    const main = createNode('div', 'player-row-main');
    main.append(createNode('strong', '', player.name));
    main.append(createNode('small', '', player.id === session.hostPlayerId ? 'PARTY HOST' : 'ADVENTURER'));
    row.append(main);
    row.append(createNode('span', `player-state${player.online ? '' : ' offline'}`, player.online ? 'ONLINE' : 'OFFLINE'));
    playerList.append(row);
  });

  const startButton = $('#startDraftButton');
  startButton.disabled = !isHost() || count < 2;
  $('#hostHint').textContent = !isHost()
    ? 'The party host will begin the character draft.'
    : count < 2
      ? 'Invite at least one more player to begin.'
      : 'Your party is ready. Begin the character draft when everyone is set.';
}

function renderDraft() {
  $('#gameTitle').textContent = 'Class Selection';
  const chosen = session.players.filter((player) => player.character).length;
  $('#draftProgress').textContent = `${chosen} / ${session.players.length} CHOSEN`;
  const me = currentPlayer();
  const hasCharacter = Boolean(me?.character);
  const pool = $('#characterPool');
  pool.replaceChildren();

  session.classOptions.forEach((cls) => {
    const card = createNode('article', 'character-card');
    card.append(createNode('div', 'card-icon', cls.icon));
    card.append(createNode('h3', '', cls.name));
    card.append(createNode('div', 'role', cls.role));
    card.append(createNode('p', '', cls.description));
    const stats = createNode('div', 'card-stats');
    stats.append(createNode('span', '', `♥ ${cls.hp} HP`));
    stats.append(createNode('span', '', `✦ ${cls.moves.length} techniques`));
    card.append(stats);
    const button = createNode('button', 'btn btn-outline', hasCharacter ? 'CLASS LOCKED' : 'CHOOSE CLASS');
    button.disabled = hasCharacter;
    button.addEventListener('click', () => socket.emit('choose-class', { playerId: session.myPlayerId, classId: cls.id }));
    card.append(button);
    pool.append(card);
  });

  $('#draftWaiting').classList.toggle('hidden', !hasCharacter);
  if (hasCharacter) $('#draftWaiting').textContent = `You chose ${me.character.className}. Waiting for the rest of the party...`;
}

function canPickBattleMove() {
  const me = currentPlayer();
  return Boolean(
    session?.mode === 'battle' &&
    session.battle?.phase === 'combat' &&
    (session.battle.activePlayerIds || []).includes(session.myPlayerId) &&
    !me?.hasSubmitted &&
    !session.resolving
  );
}

function buildBattleAutoPrompt() {
  if (!session || session.mode !== 'battle') return '';
  const ch = currentPlayer()?.character;
  if (!ch) return '';

  const move = selectedMove || { type: 'basic', name: 'Basic Action' };
  if (move.type === 'rest') {
    return 'I take a defensive stance to catch my breath and recharge my focus.';
  }

  let category = 'attack';
  if (move.type === 'ultimate') {
    category = ch.ultimateType || 'attack';
  } else if (move.type === 'technique') {
    category = (ch.moveCharges || []).find((m) => m.name === move.name)?.type || 'attack';
  }

  if (category === 'heal') {
    return move.type === 'ultimate'
      ? `I unleash ${ch.ultimateName} to heal and restore the entire party!`
      : `I channel ${move.name} to mend my wounded ally.`;
  }
  if (category === 'buff') {
    return move.type === 'ultimate'
      ? `I invoke ${ch.ultimateName} to bolster the fellowship!`
      : `I activate ${move.name} to gain the tactical edge.`;
  }

  const aliveEnemies = (session.enemies || []).filter((e) => e.hp > 0);
  const locked = aliveEnemies.find((e) => e.id === selectedTargetEnemyId);
  const targetName = locked
    ? locked.name
    : (aliveEnemies.length === 1 ? aliveEnemies[0].name : 'the enemy');

  if (move.type === 'ultimate') return `I unleash ${ch.ultimateName} upon ${targetName}!`;
  if (move.type === 'technique') return `I strike ${targetName} with ${move.name}.`;
  return `I attack ${targetName} with ${ch.equippedWeaponName || 'my weapon'}.`;
}

function syncBattleAutoPrompt() {
  if (!canPickBattleMove()) return;
  const current = actionDraft.trim();
  if (current && current !== lastAutoPrompt) return; // never overwrite custom player prose
  const nextPrompt = buildBattleAutoPrompt();
  if (!nextPrompt) return;
  actionDraft = nextPrompt;
  lastAutoPrompt = nextPrompt;
}

function renderCharacterSheet(character, inBattle, canPickMove) {
  const charges = Array.isArray(character.moveCharges)
    ? character.moveCharges
    : (character.moves || []).map((name, i) => ({ name, uses: i === 0 ? 3 : 2, maxUses: i === 0 ? 3 : 2 }));
  const mana = Number.isFinite(character.mana) ? character.mana : 5;
  const maxMana = Number.isFinite(character.maxMana) ? character.maxMana : 5;

  if (!canPickMove) selectedMove = { type: 'basic', name: 'Basic Action' };
  if (selectedMove.type === 'technique' && !charges.some((m) => m.name === selectedMove.name && m.uses > 0)) {
    selectedMove = { type: 'basic', name: 'Basic Action' };
  }
  if (selectedMove.type === 'ultimate' && mana < maxMana) {
    selectedMove = { type: 'basic', name: 'Basic Action' };
  }

  $('#movesText').textContent = `${charges.reduce((s, m) => s + m.uses, 0)} / ${charges.reduce((s, m) => s + m.maxUses, 0)}`;
  const movesList = $('#movesList');
  movesList.replaceChildren();
  charges.forEach((m) => {
    const isSel = selectedMove.type === 'technique' && selectedMove.name === m.name;
    const btn = createNode('button', `ability-chip ability-btn${canPickMove && m.uses > 0 ? ' clickable' : ''}${m.uses <= 0 ? ' depleted' : ''}${isSel ? ' selected' : ''}`);
    btn.type = 'button';
    btn.disabled = !canPickMove || m.uses <= 0;
    btn.append(createNode('span', '', m.name), createNode('small', '', `${m.uses} / ${m.maxUses}`));
    btn.addEventListener('click', () => {
      selectedMove = isSel ? { type: 'basic', name: 'Basic Action' } : { type: 'technique', name: m.name };
      syncBattleAutoPrompt();
      renderAdventure();
    });
    movesList.append(btn);
  });

  const ultReady = mana >= maxMana;
  $('#ultimateName').textContent = character.ultimateName;
  $('#ultimateState').textContent = ultReady ? `READY (${mana} / ${maxMana} MANA)` : `MANA ${mana} / ${maxMana}`;
  const ultBlock = $('#ultimateBlock');
  ultBlock.classList.toggle('clickable', canPickMove && ultReady);
  ultBlock.classList.toggle('locked', inBattle && !ultReady);
  ultBlock.classList.toggle('selected', selectedMove.type === 'ultimate');

  $('#myCharacterIcon').textContent = character.icon || '⚔️';
  $('#myCharacterName').textContent = character.name;
  $('#myCharacterClass').textContent = character.className.toUpperCase();
  $('#myCharacterDescription').textContent = character.description;
  const shieldTag = character.shield > 0 ? ` (+${character.shield} 🛡)` : '';
  $('#hpText').textContent = `${character.hp} / ${character.maxHp}${shieldTag}`;
  $('#hpMeter').style.width = `${Math.max(0, Math.min(100, (character.hp / character.maxHp) * 100))}%`;
  $('#ultimateGlyph').textContent = ultReady ? '✧' : '◌';
  $('#levelText').textContent = String(character.level || 1);
  const statusTags = [
    ...(character.conditions || []).map((c) => c.toUpperCase()),
    character.shield > 0 ? `WARD ${character.shield}` : '',
    character.atkBuff > 0 ? `EMPOWERED +${character.atkBuff}` : ''
  ].filter(Boolean).join(' · ');
  $('#characterCondition').textContent = character.hp <= 0
    ? 'DOWN — NEEDS AID'
    : statusTags || (character.hp < character.maxHp * .3 ? 'WOUNDED' : 'READY FOR THE UNKNOWN');

  const items = character.inventoryItems || [];
  const seenWeapons = new Set();
  const weaponItems = items.filter((item) => {
    if (!item.isWeapon || (!item.canEquip && !item.hasBacklash)) return false;
    if (seenWeapons.has(item.id)) return false;
    seenWeapons.add(item.id);
    return true;
  });
  const bagItems = items.filter((item) => !item.equipped && (!item.isWeapon || !item.canEquip || item.sellValueGp > 0));

  const weaponSelect = $('#weaponSelect');
  weaponSelect.replaceChildren();
  const hasEquippedWeapon = weaponItems.some((item) => item.equipped);
  if (!hasEquippedWeapon) {
    const basicOpt = document.createElement('option');
    basicOpt.value = '';
    basicOpt.textContent = 'Basic Attack (+0)';
    basicOpt.selected = true;
    weaponSelect.append(basicOpt);
  }
  weaponItems.forEach((item) => {
    const opt = document.createElement('option');
    opt.value = item.id;
    const bonusTag = item.weaponBonus > 0 ? ` (+${item.weaponBonus})` : '';
    opt.textContent = item.hasBacklash
      ? `${item.name}${bonusTag} · Sealed`
      : `${item.name}${bonusTag}`;
    opt.selected = item.equipped;
    weaponSelect.append(opt);
  });
  weaponSelect.disabled = inBattle || weaponItems.length === 0;
  weaponSelect.title = inBattle
    ? 'Weapons are locked during Battle Mode'
    : weaponItems.length === 0
      ? 'No equippable weapons in inventory'
      : 'Select equipped weapon';

  $('#bagCount').textContent = String(bagItems.length);
  $('#statMaxHp').textContent = String(character.maxHp || 0);
  $('#statMaxMp').textContent = String(maxMana);
  $('#statAtk').textContent = character.derivedAtk || '5–11';
  $('#statBonus').textContent = `+${character.bonus || 0}`;
  $('#statSpeech').textContent = `+${character.speech || 0}`;
  const karmaVal = Number(character.karma) || 0;
  const kTier = character.karmaTier || { label: 'Neutral', key: 'neutral' };
  const karmaEl = $('#statKarma');
  karmaEl.textContent = `${karmaVal > 0 ? `+${karmaVal}` : karmaVal} · ${kTier.label}`;
  karmaEl.className = `karma-${kTier.key}`;
  $('#statResonanceLabel').textContent = (character.resonanceLabel || 'Resonance').toUpperCase();
  $('#statResonance').textContent = character.resonance || '—';
  if (!$('#bagModal').classList.contains('hidden')) renderBagModal();
  return { maxMana };
}

function renderStatusBar(inBattle) {
  const playerStatus = $('#partyStatusBar');
  playerStatus.replaceChildren();
  if (inBattle && session.battle?.phase === 'combat') {
    (session.battle.order || []).forEach((slot) => {
      const chip = createNode('div', `status-chip${slot.active ? ' active-turn' : ''}${!slot.alive ? ' dead' : ''}`);
      chip.append(createNode('span', 'mini-dot'), document.createTextNode(`${slot.active ? '▶ ' : ''}${slot.label} (${slot.init})`));
      playerStatus.append(chip);
    });
    return;
  }
  const hasStoryRollReq = !inBattle && Boolean(session.storyRollRequest);
  session.players.forEach((player) => {
    const isDone = inBattle
      ? player.hasRolled
      : hasStoryRollReq
        ? (!player.needsRoll || player.hasRolled)
        : player.hasSubmitted;
    const chip = createNode('div', `status-chip${isDone ? ' done' : ''}${hasStoryRollReq && player.needsRoll && !player.hasRolled ? ' active-turn' : ''}`);
    const label = inBattle
      ? (player.hasRolled ? 'INIT ROLLED' : 'ROLL INIT')
      : hasStoryRollReq
        ? (player.needsRoll ? (player.hasRolled ? 'ROLLED' : 'ROLL D20') : 'READY')
        : (player.hasSubmitted ? 'SUBMITTED' : 'THINKING');
    chip.append(createNode('span', 'mini-dot'), document.createTextNode(`${player.name}: ${label}`));
    playerStatus.append(chip);
  });
}

function renderStoryFeed() {
  $('#storyHeading').textContent = `The ${session.settingLabel} Chronicle`;
  $('#roundNumber').textContent = String(Math.max(1, session.round));
  const storyFeed = $('#storyFeed');
  const isNearBottom = storyFeed.scrollHeight - storyFeed.scrollTop - storyFeed.clientHeight < 90;
  storyFeed.replaceChildren();
  let lastRound = null;
  session.story.forEach((entry) => {
    if (entry.round && entry.round !== lastRound) {
      lastRound = entry.round;
      storyFeed.append(createNode('div', 'story-round-label', `— ROUND ${entry.round} —`));
    }
    storyFeed.append(createNode('p', `story-entry ${entry.type || 'story'}`, entry.text));
  });
  if (isNearBottom || storyFeed.scrollHeight === 0) storyFeed.scrollTop = storyFeed.scrollHeight;
}

function renderPartyAndEnemies(inBattle) {
  const adventurePlayers = $('#adventurePlayers');
  adventurePlayers.replaceChildren();
  session.players.forEach((player) => {
    const row = createNode('div', 'adventure-player');
    const info = createNode('div', 'adventure-player-info');
    const statusBits = [
      player.character?.className || 'Adventurer',
      player.character?.shield > 0 ? `🛡${player.character.shield}` : '',
      player.character?.atkBuff > 0 ? `⚡+${player.character.atkBuff}` : ''
    ].filter(Boolean).join(' · ');
    info.append(createNode('strong', '', player.name), createNode('small', '', statusBits));
    if (player.character) {
      const meter = createNode('div', 'hp-mini');
      const fill = createNode('span');
      fill.style.width = `${Math.max(0, Math.min(100, (player.character.hp / player.character.maxHp) * 100))}%`;
      meter.append(fill);
      info.append(meter);
    }
    row.append(createNode('div', 'adventure-player-icon', player.character?.icon || '⚔️'), info);
    adventurePlayers.append(row);
  });

  const offer = session.battleOffer;
  const forcedBattle = !inBattle && offer?.type === 'forced';
  const readyCount = (session.battleReady || []).length;
  const iAmBattleReady = (session.battleReady || []).includes(session.myPlayerId);
  $('#gameTitle').textContent = `${inBattle ? 'Battle Mode' : session.settingLabel} · ${session.difficultyLabel} · Round ${Math.max(1, session.round)}`;
  $('#battleBanner').classList.toggle('hidden', !offer || inBattle);
  $('#battleBanner').classList.toggle('forced', forcedBattle);
  if (offer && !inBattle) {
    $('#battleBannerTitle').textContent = forcedBattle ? '⚔ AMBUSH — BATTLE TRIGGERED' : '⚔ ENEMIES NEARBY (OPTIONAL BATTLE)';
    $('#battleBannerText').textContent = `${offer.reason} (${readyCount} / ${session.players.length} ready)`;
    $('#enterBattleButton').disabled = iAmBattleReady;
    $('#enterBattleButton').textContent = iAmBattleReady ? 'WAITING FOR PARTY...' : 'ENTER BATTLE MODE ⚔';
  }

  const restOffer = !inBattle ? session.restOffer : null;
  $('#restBanner').classList.toggle('hidden', !restOffer);
  if (restOffer) {
    $('#restBannerText').textContent = `${restOffer.reason} (${restOffer.voteCount} / ${session.players.length} voted · ties rest)`;
    $('#voteRestButton').disabled = Boolean(restOffer.myVote);
    $('#voteContinueButton').disabled = Boolean(restOffer.myVote);
    $('#voteRestButton').textContent = restOffer.myVote === 'rest' ? 'VOTED: REST ✓' : 'REST (FULL HP)';
    $('#voteContinueButton').textContent = restOffer.myVote === 'continue' ? 'VOTED: PRESS ON ✓' : 'PRESS ON';
  }

  $('#partyGoldText').textContent = `${session.partyGold || 0} GP`;
  $('#shopGoldLabel').textContent = `${session.partyGold || 0} GP`;
  const shopBtn = $('#openShopButton');
  shopBtn.classList.toggle('hidden', !session.shop || inBattle);
  if ((!session.shop || inBattle) && !$('#shopModal').classList.contains('hidden')) {
    closeShopModal();
  } else if (session.shop && !$('#shopModal').classList.contains('hidden')) {
    renderShopModal();
  }

  const pOffer = !inBattle ? session.purchaseOffer : null;
  $('#purchaseBanner').classList.toggle('hidden', !pOffer);
  if (pOffer) {
    $('#purchaseBannerText').textContent = `${pOffer.buyerName} wants to buy ${pOffer.itemName} (${pOffer.costGp} GP) — ${pOffer.yesCount} / ${session.players.length} approved (unanimous required)`;
    $('#approvePurchaseButton').disabled = Boolean(pOffer.myVote);
    $('#declinePurchaseButton').disabled = Boolean(pOffer.myVote);
    $('#approvePurchaseButton').textContent = pOffer.myVote === 'yes' ? 'APPROVED ✓' : 'APPROVE';
  }

  const finale = session.chapterFinale;
  $('#finaleBanner').classList.toggle('hidden', !finale);
  if (finale && finaleShownForRoom !== session.code) {
    finaleShownForRoom = session.code;
    renderFinaleModal();
    $('#finaleModal').classList.remove('hidden');
  }

  const enemies = session.enemies || [];
  $('#enemiesSection').classList.toggle('hidden', !enemies.length);
  const enemyList = $('#enemyList');
  enemyList.replaceChildren();
  if (!inBattle || !enemies.some((e) => e.id === selectedTargetEnemyId && e.hp > 0)) {
    selectedTargetEnemyId = '';
  }
  enemies.forEach((enemy) => {
    const isAlive = enemy.hp > 0;
    const isTargeted = inBattle && isAlive && selectedTargetEnemyId === enemy.id;
    const row = createNode('div', `enemy-row${inBattle && isAlive ? ' targetable' : ''}${isTargeted ? ' targeted' : ''}`);
    const head = createNode('div', 'enemy-row-head');
    head.append(createNode('strong', '', enemy.name));
    if (isTargeted) head.append(createNode('span', 'target-badge', '🎯 TARGET'));
    const meter = createNode('div', 'hp-mini enemy-hp');
    const fill = createNode('span');
    fill.style.width = `${Math.max(0, Math.min(100, (enemy.hp / enemy.maxHp) * 100))}%`;
    meter.append(fill);
    row.append(head, createNode('small', '', `${enemy.hp} / ${enemy.maxHp} HP`), meter);
    if (inBattle && isAlive) {
      row.title = isTargeted ? 'Click to unlock target' : `Lock ${enemy.name} as your battle target`;
      row.addEventListener('click', () => {
        selectedTargetEnemyId = isTargeted ? '' : enemy.id;
        syncBattleAutoPrompt();
        renderAdventure();
      });
    }
    enemyList.append(row);
  });
}

function renderActionControls(me, inBattle, isMyBattleTurn, canPickMove, maxMana) {
  const submitted = Boolean(me.hasSubmitted);
  const resolving = Boolean(session.resolving);
  const forcedBattle = !inBattle && session.battleOffer?.type === 'forced';
  const hasRestVote = !inBattle && Boolean(session.restOffer);
  const hasPurchaseVote = !inBattle && Boolean(session.purchaseOffer);
  const cutscene = !inBattle ? session.cutscene : null;
  const hasFinale = Boolean(session.chapterFinale);
  const storyRollReq = !inBattle ? session.storyRollRequest : null;
  const myStoryRoll = storyRollReq?.targets?.find((t) => t.playerId === session.myPlayerId) || null;
  const activeSlot = (session.battle?.order || []).find((s) => s.active);
  const lockInput = submitted || resolving || forcedBattle || hasRestVote || hasPurchaseVote || hasFinale || Boolean(cutscene) || Boolean(storyRollReq) || (inBattle && !isMyBattleTurn);

  $('#cutscenePanel').classList.toggle('hidden', !cutscene);
  $('.action-area:not(#cutscenePanel)').classList.toggle('hidden', Boolean(cutscene));
  if (cutscene) {
    const optsBox = $('#cutsceneOptions');
    optsBox.replaceChildren();
    (cutscene.options || []).forEach((opt) => {
      const btn = createNode('button', `btn ${opt.id === 'E' ? 'btn-primary' : 'btn-outline'} cutscene-opt-btn`, opt.label);
      btn.type = 'button';
      btn.addEventListener('click', () => socket.emit('cutscene-choice', { playerId: session.myPlayerId, choice: opt.id }));
      optsBox.append(btn);
    });
  }
  $('#actionInput').value = actionDraft;
  $('#actionInput').disabled = lockInput;
  $('#battleMoveBar').classList.toggle('hidden', !canPickMove);
  if (canPickMove) {
    $('#selectedMoveLabel').textContent = selectedMove.type === 'basic'
      ? `WEAPON: ${me.character.equippedWeaponName || 'Basic Attack'}${me.character.weaponBonus > 0 ? ` (+${me.character.weaponBonus})` : ''} (+1 Skill · +1 Mana)`
      : selectedMove.type === 'rest'
        ? 'ACTION: REST (Refills ALL Skills · +2 Mana)'
        : selectedMove.type === 'ultimate'
          ? `SIGNATURE: ${selectedMove.name} (Uses ${maxMana} Mana)`
          : `TECHNIQUE: ${selectedMove.name} (+1 Mana)`;
    $('#restActionButton').classList.toggle('selected', selectedMove.type === 'rest');
    $('#clearMoveButton').classList.toggle('hidden', selectedMove.type === 'basic');
  }

  const blockedByGuard = META_INJECTION_RE.test(actionDraft);
  $('#guardWarning').classList.toggle('hidden', !blockedByGuard);
  $('#submitActionButton').disabled = lockInput || blockedByGuard;

  $('#waitingMessage').classList.toggle('hidden', !lockInput);
  $('#waitingMessage').textContent = resolving
    ? 'The Dungeon Master is resolving the turn...'
    : hasFinale
      ? 'Chapter I is complete — To Be Continued... Click View Ending above to return to the title screen.'
    : inBattle && session.battle?.phase === 'initiative'
      ? (me.hasRolled ? 'Initiative rolled! Waiting for the rest of the party...' : 'Battle begins! Click the glowing d20 on the bottom-right to roll Initiative.')
      : inBattle && !isMyBattleTurn
        ? `Turn locked — waiting for ${activeSlot?.label || 'active turn'}...`
        : forcedBattle
          ? 'Story actions are locked — click Enter Battle Mode above to begin the fight.'
          : hasPurchaseVote
            ? (session.purchaseOffer.myVote ? 'Purchase vote recorded — waiting for companions...' : 'Vote to Approve or Decline the shop purchase above.')
          : hasRestVote
            ? (session.restOffer.myVote ? 'Vote recorded — waiting for the rest of the party...' : 'Shelter discovered! Vote to Rest or Press On above.')
            : storyRollReq
              ? (myStoryRoll && !me.hasRolled
                  ? `DM calls for a roll (${myStoryRoll.reason}) — click the glowing d20!`
                  : 'Waiting for the challenged player(s) to roll the d20...')
              : inBattle && submitted && !me.hasRolled
                ? 'Action locked in! Click the glowing d20 on the bottom-right to roll.'
                : 'Action sealed. Waiting for other players...';
  $('#actionCounter').textContent = `${actionDraft.length} / 500`;
  renderDice();
  updateTabTurnPing(me, inBattle, isMyBattleTurn);
}

function renderDice() {
  if (!session) return;
  const d20Btn = $('#d20Button');
  const isTumbling = Date.now() < diceAnimUntil;
  const activeRoll = session.myRoll || (!session.canRollD20 && Date.now() < holdRollUntil ? lastRollShown : null);
  d20Btn.disabled = !session.canRollD20;
  d20Btn.classList.toggle('ready', Boolean(session.canRollD20) && !isTumbling);
  d20Btn.classList.toggle('has-roll', Boolean(activeRoll) && !isTumbling);

  if (!isTumbling) {
    const isGold = activeRoll && activeRoll.roll === 20;
    const isBadMove = activeRoll && (
      activeRoll.tier === 'massive_fail' ||
      activeRoll.success === false ||
      (activeRoll.tier === undefined && activeRoll.roll <= 5)
    );
    d20Btn.classList.toggle('aura-gold', Boolean(isGold));
    d20Btn.classList.toggle('aura-black', Boolean(!isGold && isBadMove));
    $('#d20Value').textContent = activeRoll ? String(activeRoll.roll) : '20';
  }
  $('#diceStatus').textContent = isTumbling ? 'Rolling the Fate Die...' : (session.diceHint || '');
}

function renderAdventure() {
  const me = currentPlayer();
  if (!me?.character) return;
  const inBattle = session.mode === 'battle';
  const isMyBattleTurn = inBattle && session.battle?.phase === 'combat' && (session.battle.activePlayerIds || []).includes(session.myPlayerId);
  const canPickMove = canPickBattleMove();
  const { maxMana } = renderCharacterSheet(me.character, inBattle, canPickMove);
  renderStatusBar(inBattle);
  renderStoryFeed();
  renderPartyAndEnemies(inBattle);
  renderActionControls(me, inBattle, isMyBattleTurn, canPickMove, maxMana);
}

function copyText(value, successMessage) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(value).then(() => showToast(successMessage)).catch(() => fallbackCopy(value, successMessage));
  } else {
    fallbackCopy(value, successMessage);
  }
}

function fallbackCopy(value, successMessage) {
  const temp = document.createElement('textarea');
  temp.value = value;
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.append(temp);
  temp.select();
  try {
    document.execCommand('copy');
    showToast(successMessage);
  } catch {
    showToast('Copy failed. You can copy this manually: ' + value);
  }
  temp.remove();
}

function getInviteLink() {
  return `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(roomCode)}`;
}

$('#startButton').addEventListener('click', () => openEntry('create'));
$('#joinButton').addEventListener('click', () => openEntry('join'));
$('#randomButton').addEventListener('click', () => openEntry('create'));
$('#closeEntryButton').addEventListener('click', closeEntry);
$('#entryModal').addEventListener('click', (event) => { if (event.target === $('#entryModal')) closeEntry(); });
$$('.entry-tab').forEach((button) => button.addEventListener('click', () => setEntryTab(button.dataset.tab)));

$('#createRoomButton').addEventListener('click', () => {
  const name = getPlayerName();
  if (!name) return;
  socket.emit('create-room', {
    playerId,
    name,
    setting: $('#settingSelect').value,
    difficulty: $('#difficultySelect').value
  });
});

$('#joinRoomButton').addEventListener('click', () => {
  const name = getPlayerName();
  if (!name) return;
  const code = $('#roomCodeInput').value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  if (code.length !== 5) {
    showToast('Enter the five-character room code.');
    $('#roomCodeInput').focus();
    return;
  }
  socket.emit('join-room', { playerId, name, code });
});

$('#roomCodeInput').addEventListener('input', (event) => { event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); });
$('#playerNameInput').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('#createRoomButton').click(); });
$('#startDraftButton').addEventListener('click', () => socket.emit('start-draft', { playerId: session?.myPlayerId }));
$('#actionInput').addEventListener('input', (event) => {
  actionDraft = event.target.value;
  $('#actionCounter').textContent = `${actionDraft.length} / 500`;
  const blocked = META_INJECTION_RE.test(actionDraft);
  $('#guardWarning').classList.toggle('hidden', !blocked);
  if (!event.target.disabled) $('#submitActionButton').disabled = blocked;
});
$('#actionInput').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
  if (event.target.disabled || $('#submitActionButton').disabled) return;
  event.preventDefault();
  const isRest = session?.mode === 'battle' && selectedMove.type === 'rest';
  if (!actionDraft.trim() && !isRest) return;
  $('#submitActionButton').click();
});
$('#submitActionButton').addEventListener('click', () => {
  if (!session || META_INJECTION_RE.test(actionDraft)) return;
  const trimmed = actionDraft.trim();
  const isRest = session.mode === 'battle' && selectedMove.type === 'rest';
  if (!trimmed && !isRest) return showToast('Describe what your character attempts first.');
  socket.emit('submit-action', {
    playerId: session.myPlayerId,
    action: trimmed || 'Takes a defensive breath to recover focus and recharge skills.',
    moveChoice: selectedMove,
    targetEnemyId: session.mode === 'battle' ? (selectedTargetEnemyId || null) : null
  });
  actionDraft = '';
  lastAutoPrompt = '';
  selectedMove = { type: 'basic', name: 'Basic Action' };
});
$('#enterBattleButton').addEventListener('click', () => socket.emit('ready-battle', { playerId: session?.myPlayerId }));
$('#voteRestButton').addEventListener('click', () => socket.emit('vote-rest', { playerId: session?.myPlayerId, choice: 'rest' }));
$('#voteContinueButton').addEventListener('click', () => socket.emit('vote-rest', { playerId: session?.myPlayerId, choice: 'continue' }));
function formatCountdown(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function stopShopCooldownTicker() {
  clearInterval(shopCooldownTimer);
  shopCooldownTimer = null;
}

function closeShopModal() {
  stopShopCooldownTicker();
  $('#shopModal').classList.add('hidden');
}

function updateShopCooldownUI() {
  const banner = $('#shopCooldownBanner');
  const remaining = Math.max(0, shopCooldownUntil - Date.now());
  if (remaining <= 0) {
    const wasVisible = !banner.classList.contains('hidden');
    banner.classList.add('hidden');
    banner.textContent = '';
    stopShopCooldownTicker();
    if (wasVisible && session?.shop && !$('#shopModal').classList.contains('hidden')) {
      renderShopModal();
    }
    return false;
  }
  const strikes = session?.shopCooldown?.strikes || 0;
  banner.textContent = `⏳ Shop proposal cooldown: ${formatCountdown(remaining)} remaining (Strike ${strikes} — resets on an approved purchase).`;
  banner.classList.remove('hidden');
  return true;
}

function renderShopModal() {
  if (!session?.shop) return;
  const me = currentPlayer();
  $('#shopModalTitle').textContent = session.shop.name;
  $('#shopGoldLabel').textContent = `${session.partyGold || 0} GP`;
  const onCooldown = updateShopCooldownUI();
  stopShopCooldownTicker();
  if (onCooldown) {
    shopCooldownTimer = setInterval(updateShopCooldownUI, 250);
  }
  const list = $('#shopItemsList');
  list.replaceChildren();
  (session.shop.items || []).forEach((item) => {
    const row = createNode('div', 'shop-item-row');
    const info = createNode('div', '');
    info.append(createNode('strong', '', `${item.name} (+${item.weaponBonus})`), createNode('small', '', item.passiveEffect));
    if (item.priceNote) info.append(createNode('span', 'shop-price-note', `${item.priceNote} · Bound to buyer`));
    const canAfford = (session.partyGold || 0) >= item.costGp;
    const owns = (me?.character?.inventory || []).includes(item.id);
    const allowed = (me?.character?.allowedGearTypes || []).includes(item.gearType);
    const btn = createNode('button', 'btn btn-small btn-primary', owns ? 'OWNED' : !allowed ? 'CLASS LOCKED' : onCooldown ? 'COOLDOWN' : `BUY ${item.costGp} GP`);
    btn.type = 'button';
    btn.disabled = owns || !allowed || !canAfford || onCooldown || Boolean(session.purchaseOffer);
    btn.addEventListener('click', () => {
      socket.emit('propose-purchase', { playerId: session.myPlayerId, itemId: item.id });
      closeShopModal();
    });
    row.append(info, btn);
    list.append(row);
  });
}

function renderBagModal() {
  const me = currentPlayer();
  if (!me?.character) return;
  const inBattle = session.mode === 'battle';
  const inTown = Boolean(session.shop) && session.mode === 'story' && !session.cutscene;
  $('#bagTownHint').textContent = inTown
    ? `In town (${session.shop.name}) · Party Gold: ${session.partyGold || 0} GP. Eligible loot can be sold.`
    : 'Consumables can be used anytime. Visit a town shop to sell loot.';

  const items = (me.character.inventoryItems || []).filter((item) => !item.equipped && (!item.isWeapon || !item.canEquip || item.sellValueGp > 0));
  const list = $('#bagItemsList');
  list.replaceChildren();
  if (!items.length) {
    list.append(createNode('div', 'bag-empty', 'Your bag is currently empty.'));
    return;
  }

  items.forEach((item) => {
    const row = createNode('div', 'shop-item-row');
    const info = createNode('div', '');
    const title = createNode('strong', '', `${item.name}${item.weaponBonus > 0 ? ` (+${item.weaponBonus})` : ''}`);
    const meta = createNode('span', 'bag-item-meta', `${item.rarity.toUpperCase()} · ${item.slot.toUpperCase()}`);
    info.append(title, meta, createNode('small', '', item.passiveEffect));

    const actions = createNode('div', 'bag-item-actions');
    if (item.slot === 'consumable') {
      const useBtn = createNode('button', 'btn btn-small btn-primary', 'USE');
      useBtn.type = 'button';
      useBtn.addEventListener('click', () => socket.emit('use-item', { playerId: session.myPlayerId, itemId: item.id }));
      actions.append(useBtn);
    } else if (item.hasBacklash) {
      const readBtn = createNode('button', 'btn btn-small btn-outline bag-warn-btn', inBattle ? 'LOCKED' : 'READ');
      readBtn.type = 'button';
      readBtn.disabled = inBattle;
      readBtn.title = 'Attempt to read or attune to this sealed tome';
      readBtn.addEventListener('click', () => socket.emit('equip-item', { playerId: session.myPlayerId, itemId: item.id }));
      actions.append(readBtn);
    } else if (item.canEquip && !item.equipped) {
      const equipBtn = createNode('button', 'btn btn-small btn-outline', inBattle ? 'LOCKED' : 'EQUIP');
      equipBtn.type = 'button';
      equipBtn.disabled = inBattle;
      equipBtn.addEventListener('click', () => socket.emit('equip-item', { playerId: session.myPlayerId, itemId: item.id }));
      actions.append(equipBtn);
    }

    if (inTown && item.sellValueGp > 0) {
      const sellBtn = createNode('button', 'btn btn-small btn-outline bag-sell-btn', `SELL +${item.sellValueGp} GP`);
      sellBtn.type = 'button';
      sellBtn.addEventListener('click', () => socket.emit('sell-item', { playerId: session.myPlayerId, itemId: item.id }));
      actions.append(sellBtn);
    }

    if (!actions.childElementCount) {
      actions.append(createNode('span', 'bag-slot-tag', item.slot.toUpperCase()));
    }

    row.append(info, actions);
    list.append(row);
  });
}

function setStatsPopoverOpen(open) {
  const pop = $('#statsPopover');
  pop.classList.toggle('hidden', !open);
  $('#statsToggleButton').setAttribute('aria-expanded', String(open));
}

function updateTabTurnPing(me, inBattle, isMyBattleTurn) {
  const needsMyAction = Boolean(
    session?.status === 'active' && !session.resolving && !session.chapterFinale && (
      session.canRollD20 ||
      (!inBattle && !me?.hasSubmitted && !session.storyRollRequest && !session.restOffer && !session.purchaseOffer && !session.cutscene && session.battleOffer?.type !== 'forced') ||
      (inBattle && isMyBattleTurn && !me?.hasSubmitted)
    )
  );
  document.title = (document.hidden && needsMyAction) ? '⚡ YOUR TURN — Emberfall Legends' : BASE_TITLE;
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) document.title = BASE_TITLE;
  else if (session?.status === 'active') renderAdventure();
});
$('#statsToggleButton').addEventListener('click', (e) => {
  e.stopPropagation();
  setStatsPopoverOpen($('#statsPopover').classList.contains('hidden'));
});
$('#characterPortraitTrigger').addEventListener('click', (e) => {
  e.stopPropagation();
  setStatsPopoverOpen($('#statsPopover').classList.contains('hidden'));
});
$('#characterPortraitTrigger').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    setStatsPopoverOpen($('#statsPopover').classList.contains('hidden'));
  }
});
$('#closeStatsButton').addEventListener('click', () => setStatsPopoverOpen(false));
document.addEventListener('click', (e) => {
  const pop = $('#statsPopover');
  if (!pop.classList.contains('hidden') && !pop.contains(e.target) && !$('#statsToggleButton').contains(e.target) && !$('#characterPortraitTrigger').contains(e.target)) {
    setStatsPopoverOpen(false);
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setStatsPopoverOpen(false);
});

$('#weaponSelect').addEventListener('change', (e) => {
  const itemId = e.target.value;
  if (!session || session.mode === 'battle' || !itemId) {
    renderAdventure();
    return;
  }
  socket.emit('equip-item', { playerId: session.myPlayerId, itemId });
});
$('#openBagButton').addEventListener('click', () => {
  renderBagModal();
  $('#bagModal').classList.remove('hidden');
});
$('#closeBagButton').addEventListener('click', () => $('#bagModal').classList.add('hidden'));
$('#bagModal').addEventListener('click', (e) => { if (e.target === $('#bagModal')) $('#bagModal').classList.add('hidden'); });
$('#openShopButton').addEventListener('click', () => {
  renderShopModal();
  $('#shopModal').classList.remove('hidden');
});
function renderFinaleModal() {
  const f = session?.chapterFinale;
  if (!f) return;
  $('#finaleChapterLabel').textContent = f.chapter || 'CHAPTER I COMPLETE';
  $('#finaleTitle').textContent = f.title || 'The Shadow of Riverbend';
  $('#finaleEpilogue').textContent = f.epilogue || '';
  const heroesWrap = $('#finaleHeroes');
  heroesWrap.replaceChildren();
  (f.heroes || []).forEach((h) => {
    const chip = createNode('div', 'finale-hero-chip');
    chip.append(createNode('span', '', h.icon || '⚔️'), createNode('strong', '', h.name), createNode('small', '', h.className || 'Adventurer'));
    heroesWrap.append(chip);
  });
  $('#finaleStats').textContent = `PARTY TREASURY: ${f.partyGold || 0} GP  ·  ROUNDS PLAYED: ${f.rounds || 1}`;
}

$('#openFinaleBannerButton').addEventListener('click', () => {
  renderFinaleModal();
  $('#finaleModal').classList.remove('hidden');
});
$('#finaleCloseButton').addEventListener('click', () => $('#finaleModal').classList.add('hidden'));
$('#finaleReturnButton').addEventListener('click', () => $('#leaveButton').click());
$('#closeShopButton').addEventListener('click', closeShopModal);
$('#shopModal').addEventListener('click', (e) => { if (e.target === $('#shopModal')) closeShopModal(); });
$('#approvePurchaseButton').addEventListener('click', () => socket.emit('vote-purchase', { playerId: session?.myPlayerId, choice: 'yes' }));
$('#declinePurchaseButton').addEventListener('click', () => socket.emit('vote-purchase', { playerId: session?.myPlayerId, choice: 'no' }));
$('#ultimateBlock').addEventListener('click', () => {
  if (!canPickBattleMove()) return;
  const ch = currentPlayer()?.character;
  if (!ch) return;
  const mana = Number.isFinite(ch.mana) ? ch.mana : 5;
  const maxMana = Number.isFinite(ch.maxMana) ? ch.maxMana : 5;
  if (mana < maxMana) return showToast(`${ch.ultimateName} needs ${maxMana} Mana (${mana}/${maxMana}).`);
  selectedMove = selectedMove.type === 'ultimate' ? { type: 'basic', name: 'Basic Action' } : { type: 'ultimate', name: ch.ultimateName };
  syncBattleAutoPrompt();
  renderAdventure();
});
$('#restActionButton').addEventListener('click', () => {
  if (!canPickBattleMove()) return;
  selectedMove = selectedMove.type === 'rest' ? { type: 'basic', name: 'Basic Action' } : { type: 'rest', name: 'Rest' };
  syncBattleAutoPrompt();
  renderAdventure();
});
$('#clearMoveButton').addEventListener('click', () => {
  if (!canPickBattleMove()) return;
  selectedMove = { type: 'basic', name: 'Basic Action' };
  renderAdventure();
});
$('#d20Button').addEventListener('click', () => {
  const btn = $('#d20Button');
  if (btn.disabled) return;
  clearInterval(diceTicker);
  clearTimeout(diceSettleTimer);
  clearTimeout(diceHoldTimer);
  holdRollUntil = 0;
  lastRollShown = null;
  diceAnimUntil = Date.now() + 760;
  btn.classList.remove('rolling', 'landed', 'aura-gold', 'aura-black', 'has-roll', 'ready');
  void btn.offsetWidth;
  btn.classList.add('rolling');
  const valEl = $('#d20Value');
  diceTicker = setInterval(() => {
    valEl.textContent = String(Math.floor(Math.random() * 20) + 1);
  }, 60);
  diceSettleTimer = setTimeout(() => {
    clearInterval(diceTicker);
    diceTicker = null;
    diceAnimUntil = 0;
    btn.classList.remove('rolling');
    btn.classList.add('landed');
    renderDice();
  }, 760);
  socket.emit('roll-d20', { playerId: session?.myPlayerId });
});

$('#copyInviteButton').addEventListener('click', () => copyText(getInviteLink(), 'Invite link copied.'));
$('#copyLinkButton').addEventListener('click', () => copyText(getInviteLink(), 'Invite link copied.'));
$('#copyCodeButton').addEventListener('click', () => copyText(roomCode, 'Room code copied.'));
$('#leaveButton').addEventListener('click', () => {
  if (session) socket.emit('leave-room', { playerId: session.myPlayerId });
  clearInterval(diceTicker);
  clearTimeout(diceSettleTimer);
  clearTimeout(diceHoldTimer);
  stopShopCooldownTicker();
  shopCooldownUntil = 0;
  finaleShownForRoom = '';
  selectedTargetEnemyId = '';
  setStatsPopoverOpen(false);
  document.title = BASE_TITLE;
  $('#shopModal').classList.add('hidden');
  $('#bagModal').classList.add('hidden');
  $('#finaleModal').classList.add('hidden');
  diceTicker = null;
  diceAnimUntil = 0;
  holdRollUntil = 0;
  lastRollShown = null;
  session = null;
  roomCode = '';
  actionDraft = '';
  lastAutoPrompt = '';
  localStorage.removeItem('emberfall-last-room');
  const url = new URL(window.location.href);
  url.searchParams.delete('room');
  window.history.replaceState({}, '', url.pathname);
  switchScreen('homeScreen');
  showToast('You left the party.');
});

$('#findRandomButton').addEventListener('click', () => {
  const name = getPlayerName();
  if (!name) return;
  isQueueing = true;
  $('#entryModal').classList.add('hidden');
  $('#queueModal').classList.remove('hidden');
  $('#queueMessage').textContent = 'Your name has been sent to the matchmaking queue. Keep this window open.';
  socket.emit('queue-random', { playerId, name });
});
$('#cancelQueueButton').addEventListener('click', () => {
  socket.emit('cancel-queue', { playerId });
  isQueueing = false;
  $('#queueModal').classList.add('hidden');
  showToast('Matchmaking cancelled.');
});

socket.on('session-state', (snapshot) => {
  showSession(snapshot);
  if (restoringRoom) {
    restoringRoom = false;
    showToast('Reconnected to your party.');
  }
});
socket.on('room-created', ({ code }) => {
  roomCode = code;
  localStorage.setItem('emberfall-last-room', code);
});
socket.on('room-joined', ({ reconnect }) => {
  if (reconnect) showToast('You are back in the party.');
});
socket.on('action-accepted', () => {
  actionDraft = '';
  lastAutoPrompt = '';
  $('#actionInput').value = '';
  $('#actionCounter').textContent = '0 / 500';
});
socket.on('game-error', ({ message }) => {
  showToast(message || 'Something went wrong.');
  if (restoringRoom) {
    restoringRoom = false;
    localStorage.removeItem('emberfall-last-room');
    switchScreen('homeScreen');
  }
  if (isQueueing && /not enough|queue/i.test(message || '')) {
    isQueueing = false;
    $('#queueModal').classList.add('hidden');
  }
});
socket.on('queue-status', ({ waiting }) => {
  if (isQueueing) $('#queueMessage').textContent = `You are in the queue. ${waiting} player${waiting === 1 ? '' : 's'} currently searching. Waiting for at least one companion...`;
});
socket.on('match-found', ({ code }) => {
  isQueueing = false;
  roomCode = code;
  $('#queueModal').classList.add('hidden');
  showToast('A party has been found. Welcome, adventurer.');
});
socket.on('connect', () => {
  $('#connectionStatus').textContent = 'CONNECTED';
  const savedRoom = localStorage.getItem('emberfall-last-room');
  const savedName = localStorage.getItem('emberfall-player-name');
  const inviteRoom = new URLSearchParams(window.location.search).get('room');
  const roomToRejoin = session?.code || savedRoom;
  if (!inviteRoom && roomToRejoin && savedName && !restoringRoom) {
    restoringRoom = true;
    playerName = savedName;
    socket.emit('join-room', { playerId, name: playerName, code: roomToRejoin });
  }
});
socket.on('disconnect', () => {
  $('#connectionStatus').textContent = 'RECONNECTING';
});

// Invite links can open the join tab automatically. A previous room is rejoined
// by the connect handler above when this browser has a saved player session.
const inviteCode = new URLSearchParams(window.location.search).get('room');
if (inviteCode) {
  $('#roomCodeInput').value = inviteCode.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
  setTimeout(() => openEntry('join'), 150);
} else if (!localStorage.getItem('emberfall-last-room')) {
  switchScreen('homeScreen');
}
