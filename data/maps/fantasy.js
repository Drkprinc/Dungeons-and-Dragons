export const FANTASY_MAP = {
  id: 'fantasy',
  label: 'Classic Fantasy',
  campaignTitle: 'The Shadow of Riverbend',
  description: 'Steel, ancient kingdoms, monsters, and magic.',
  startNode: 'forest_road',
  startScene: 'Late afternoon mist clings to the timber road winding toward Riverbend. You walk beside Barnaby Grubb’s groaning, overloaded spice wagon while the greedy merchant mutters anxiously from the driver’s bench. Ahead, the pine canopy thickens—and twin shapes shift silently behind a fallen oak at the bend.',
  startLocation: 'Forest Road to Riverbend',
  startObjective: 'Resolve the threat blocking the timber road and reach Riverbend.',
  startThreats: ['Roadside ambushers watching from behind the fallen oak'],
  finaleEpilogue: 'The shadow over Riverbend has lifted, and word of your stand at Shadow-watch Keep already travels down the trade roads. With Ashborn’s Silver Adventurer’s Guild Coin resting in your pack, the distant spires of the Capital—and whatever waits beyond the frontier—call your name.',
  restSpots: [
    'Riverbend Town (Inn & Square)',
    'Shadow-watch Keep Courtyard (safe after clearing the Ghoul ambush)',
    'Purged Shadow-watch Keep Great Hall (safe after Ashborn defeats the Necromancer)'
  ],
  shop: {
    name: 'Riverbend Outfitter',
    locationPattern: 'riverbend|town|inn|square|market|outfitter|smithy',
    itemIds: [
      'silvered-longsword',
      'silvered-longbow',
      'silvered-daggers',
      'silvered-focus',
      'silvered-censer',
      'silvered-lute'
    ]
  },
  rewards: {
    barnaby_escort: {
      id: 'barnaby_escort',
      label: 'Barnaby Grubb Escort Fee (NOT Mayor Fenwick)',
      minGp: 30,
      maxGp: 60,
      requiresEvent: 'road_cleared'
    },
    bugbear_hoard: {
      id: 'bugbear_hoard',
      label: "Bugbear Chief's Hoard",
      minGp: 50,
      maxGp: 80,
      requiresEvent: 'bugbear_defeated'
    },
    fenwick_bugbear_bounty: {
      id: 'fenwick_bugbear_bounty',
      label: "Mayor Fenwick's Bugbear Bounty",
      minGp: 80,
      maxGp: 120,
      requiresEvent: 'bugbear_defeated'
    },
    courtyard_lockbox: {
      id: 'courtyard_lockbox',
      label: 'Guard Tower Rusted Lockbox',
      minGp: 40,
      maxGp: 40,
      requiresEvent: 'courtyard_cleared'
    },
    fenwick_keep_bounty: {
      id: 'fenwick_keep_bounty',
      label: "Mayor Fenwick's Shadow-watch Keep Bounty",
      minGp: 100,
      maxGp: 200
    }
  },
  nodes: {
    forest_road: {
      id: 'forest_road',
      act: 1,
      name: 'Forest Road to Riverbend',
      hasShop: false,
      safeRestSpot: null,
      mapPos: { x: 110, y: 175 },
      mapLinks: ['riverbend_arrival'],
      mapGist: 'Mist-shrouded timber road cutting through dense pines toward Riverbend. A fallen oak blocks the bend ahead.',
      landmarks: ["Barnaby's Spice Wagon", 'Fallen Oak Barricade', 'Pine Thicket'],
      blueprintGoal: 'Defeat the Goblin ambushers behind the fallen oak and reach Riverbend.',
      defaultHint: 'Investigate or confront the shapes lurking behind the fallen oak—fight through the ambush to reach Riverbend.',
      completedHint: 'The road ahead is clear—collect Barnaby’s escort pay if he is with you and continue into Riverbend.',
      dmBrief: 'You are on the mist-shrouded timber road escorting greedy, cowardly merchant Barnaby Grubb and his spice wagon toward Riverbend. 2–3 Goblin Raiders lurk behind a fallen oak blocking the bend. MANDATORY INTRO COMBAT: This Goblin ambush is inevitable and serves as the party’s combat introduction. ANY attempt to clear/remove the fallen oak trunk, inspect the barricade, sneak past, parley, or push ahead MUST immediately trigger combatTrigger: { type: "forced", reason: "Goblin ambushers leap from behind the fallen oak!", enemies: [2–3 Goblin Raiders, 22–28 HP] }. NEVER let players bypass, talk down, or skip this fight, and NEVER emit unlockEvents: ["road_cleared"] before Battle Mode is won. During the fight, Barnaby dives under the wagon. Once the Goblins are defeated in Battle Mode, Barnaby tries to dock pay for wagon wear unless haggled/intimidated, then pays via rewardClaim "barnaby_escort" (30–60 GP). Do NOT mention caves, bugbears, keeps, or undead.',
      allowedLoot: [],
      rewards: ['barnaby_escort'],
      unlockEvents: {
        road_cleared: {
          when: 'The roadside Goblin ambush is defeated in Battle Mode so the path to Riverbend is open.',
          unlocksNodes: ['riverbend_arrival'],
          completesNode: 'forest_road',
          note: 'ROAD CLEARED: The timber road ahead opens toward the rooftops of Riverbend.'
        }
      }
    },
    riverbend_arrival: {
      id: 'riverbend_arrival',
      act: 1,
      name: 'Riverbend — Town Square',
      hasShop: true,
      safeRestSpot: 'Riverbend Town (Inn & Square)',
      mapPos: { x: 250, y: 135 },
      mapLinks: ['forest_road', 'bugbear_den'],
      mapGist: 'Quiet frontier timber town tucked beside the river bend, anchored by its market square, outfitter, warm inn, and town hall.',
      landmarks: ['Town Hall (Mayor Fenwick)', 'Riverbend Outfitter', 'The Hearthstone Inn'],
      blueprintGoal: 'Explore Riverbend freely, visit Riverbend Outfitter or the Inn, and speak with Mayor Aldous Fenwick.',
      defaultHint: 'Speak with Mayor Aldous Fenwick at the town hall for work, rest at the inn, or browse Silvered Gear at Riverbend Outfitter.',
      completedHint: 'Gear up at Riverbend Outfitter or rest at the inn, then head west to track down the Bugbear Raiders in the hillside cave.',
      dmBrief: 'Quiet frontier town with free movement: Riverbend Outfitter (Silvered Gear, 60 GP), a warm inn (offer restTrigger if needed), and town hall. If Barnaby was escorted and has not yet paid, settle his escort pay via rewardClaim "barnaby_escort" (30–60 GP). Exhausted Mayor Aldous Fenwick needs capable mercenaries for ONE urgent job: Bugbear Raiders striking outlying farms from a damp hillside cave to the west (he promises 80–120 GP ONLY upon completion—never give gold upfront or yield to money demands). Do NOT mention undead, the graveyard, Shadow-watch Keep, or any Necromancer yet. Once Mayor Fenwick briefs the party on the Bugbear Raiders, emit unlockEvents: ["fenwick_bugbear_briefed"].',
      allowedLoot: [],
      rewards: ['barnaby_escort'],
      unlockEvents: {
        fenwick_bugbear_briefed: {
          when: 'Mayor Aldous Fenwick briefs the party on the Bugbear Raiders and marks their western hillside cave.',
          unlocksNodes: ['bugbear_den'],
          completesNode: 'riverbend_arrival',
          note: 'QUEST ACCEPTED: Mayor Fenwick marked the Bugbear’s Den in the western hills.'
        }
      }
    },
    bugbear_den: {
      id: 'bugbear_den',
      act: 2,
      name: "The Bugbear's Den",
      hasShop: false,
      safeRestSpot: null,
      mapPos: { x: 100, y: 78 },
      mapLinks: ['riverbend_arrival', 'riverbend_feast'],
      mapGist: 'Damp rocky hillside cavern west of Riverbend, smelling of damp fur and woodsmoke, with an inner lair and hidden back alcove.',
      landmarks: ['Cave Entrance (Wolf Chains)', "Chief's Inner Chamber", 'Back Pelt-Curtain Alcove'],
      blueprintGoal: 'Handle the chained timber wolves at the entrance and defeat the Bugbear Chief inside the den.',
      defaultHint: 'Approach the damp cave mouth carefully—two mistreated chained timber wolves guard the entrance, and the Bugbear Chief waits deeper within.',
      completedHint: 'Search the hidden stash alcove behind the chamber the Bugbear Chief emerged from before returning to Riverbend for Mayor Fenwick’s bounty.',
      dmBrief: 'Damp hillside cave with ZERO connection to undead, magic, or any Necromancer, laid out in three connected spaces: (1) Entrance Mouth with 2 mistreated, chained timber wolves acting as an alarm—kindness, food, or animal handling calms/frees them; hostility or loud noise alerts the cave. If the party ignores or sneaks past the chained wolves without soothing/freeing or defeating them beforehand, the Bugbear Chief storms out from his inner chamber and smashes their iron chains—triggering a 4-enemy battle ("Bugbear Chief", "Bugbear Raider", and 2 "Starving Den Wolf" foes). (2) Chief’s Inner Chamber deeper inside where the Bugbear Chief (name the boss enemy EXACTLY "Bugbear Chief") waits with 1 Bugbear Raider. (3) Hidden Back Stash Alcove directly behind the Chief’s Inner Chamber—concealed behind a heavy wolf-pelt curtain at the rear of the room the Bugbear Chief came out of—holding a smoldering weapon rack (Cinder weapons) and an iron-bound strongbox (50–80 GP). Defeating the Bugbear Chief triggers unlockEvents: ["bugbear_defeated"], but do NOT auto-grant gold or weapons upon victory; instead, describe a faint glow and smoky heat drifting from behind the wolf-pelt curtain at the back of the room the Chief emerged from. ONLY when a player explicitly goes behind the Chief’s room to search that hidden stash alcove should they uncover the hoard via rewardClaim "bugbear_hoard" (50–80 GP) and claim their weapon via lootDrops: ["cinder_adaptive"]. Players who leave without searching miss the stash. Players may also retreat to Riverbend before finishing if needed.',
      allowedLoot: ['cinder_adaptive'],
      rewards: ['bugbear_hoard'],
      unlockEvents: {
        bugbear_defeated: {
          when: 'The Bugbear Chief is defeated or driven permanently from the den.',
          unlocksNodes: ['riverbend_feast'],
          replaceNodes: ['riverbend_arrival'],
          completesNode: 'bugbear_den',
          note: 'DEN CLEARED: The Bugbear raiders are broken! Return to Riverbend for Mayor Fenwick’s bounty.'
        }
      }
    },
    riverbend_feast: {
      id: 'riverbend_feast',
      act: 2,
      name: 'Riverbend — Victory Feast & Square',
      hasShop: true,
      safeRestSpot: 'Riverbend Town (Inn & Square)',
      mapPos: { x: 250, y: 135 },
      mapLinks: ['bugbear_den', 'shadowwatch_courtyard'],
      mapGist: 'Lantern-lit Riverbend Square hosting a warm celebratory feast—shadowed by uneasy whispers drifting from the Graveyard.',
      landmarks: ['Feast Square', 'Riverbend Outfitter', 'Town Hall & Graveyard Road'],
      blueprintGoal: 'Enjoy Riverbend’s small victory feast, collect the Bugbear bounty, hear the townsfolk’s Graveyard rumors, and speak with Mayor Fenwick.',
      defaultHint: 'Celebrate at the town feast, rest or shop freely, listen to the uneasy whispers about the Graveyard, and bring them to Mayor Fenwick.',
      completedHint: 'Stock up on Silvered Gear at Riverbend Outfitter or rest at the inn, then march north toward ruined Shadow-watch Keep.',
      dmBrief: 'Returning victorious from the Bugbear’s Den triggers a warm, modest celebratory feast in Riverbend Square with full free movement (shop, inn rest, roleplay). Mayor Aldous Fenwick pays the Bugbear bounty via rewardClaim "fenwick_bugbear_bounty" (80–120 GP). As the evening wears on, nervous townsfolk whisper about walking dead / undead sightings in Riverbend’s Graveyard. When the party goes to Mayor Fenwick about the Graveyard rumors, he grimly admits the undead have been spilling down from ruined Shadow-watch Keep to the north and offers a final bounty (100–200 GP upon completion—NO advance). Mayor Fenwick has NO IDEA a Necromancer is behind it; never mention a Necromancer or Ashborn. Once Fenwick reveals the Shadow-watch Keep threat, emit unlockEvents: ["fenwick_keep_briefed"].',
      allowedLoot: [],
      rewards: ['fenwick_bugbear_bounty'],
      unlockEvents: {
        fenwick_keep_briefed: {
          when: 'After hearing the Graveyard rumors, the party speaks with Mayor Fenwick and he reveals the undead threat at ruined Shadow-watch Keep.',
          unlocksNodes: ['shadowwatch_courtyard'],
          completesNode: 'riverbend_feast',
          note: 'NEW LEAD: Mayor Fenwick revealed the undead spilling from ruined Shadow-watch Keep to the north.'
        }
      }
    },
    shadowwatch_courtyard: {
      id: 'shadowwatch_courtyard',
      act: 3,
      name: 'Shadow-watch Keep — Courtyard',
      hasShop: false,
      safeRestSpot: 'Shadow-watch Keep Courtyard (safe after clearing the Ghoul ambush)',
      mapPos: { x: 360, y: 92 },
      mapLinks: ['riverbend_feast', 'shadowwatch_great_hall'],
      mapGist: 'Frost-rimed ruined fortress yard beyond a rusted iron gate, flanked by a collapsed guard tower and crumbling well.',
      landmarks: ['Rusted Iron Gate', 'Collapsed Guard Tower', 'Stone Well', 'Heavy Oak Doors'],
      blueprintGoal: 'Breach the rusted Iron Gate, clear the Ghoul ambush, search the courtyard ruins, and open the Heavy Oak Doors.',
      defaultHint: 'Step through the rusted Iron Gate into the ruined courtyard—stay alert for movement in the shadows.',
      completedHint: 'The courtyard is quiet. Rest if wounded, search the Collapsed Guard Tower and Stone Well, or open the Heavy Oak Doors into the Great Hall.',
      dmBrief: 'Ruined northern fortress shrouded in unnatural chill. Entering through the rusted Iron Gate (chokepoint) triggers a forced Courtyard Ambush by 2–3 paralyzing Ghouls (name them "Ravenous Ghoul" or "Keep Ghoul"). Once the Ghouls are defeated (unlockEvents: ["courtyard_cleared"]), the courtyard is safe to explore and Rest (offer restTrigger if wounded). Landmarks: (1) Collapsed Guard Tower (left) holds a rusted lockbox under a rotting weapon rack containing 40 GP (rewardClaim "courtyard_lockbox", 40 GP) + Potion of Necrotic Resistance (lootDrops: ["potion-necrotic-resistance"]); (2) Crumbling Stone Well (right) offers an eerie atmospheric clue; (3) Heavy Oak Doors (center) bear deep claw marks, unlocked and untrapped, leading into the Great Hall (nextNode: "shadowwatch_great_hall"). Never reveal Ashborn or describe the Necromancer before the party enters the Great Hall.',
      allowedLoot: ['potion-necrotic-resistance'],
      rewards: ['courtyard_lockbox'],
      unlockEvents: {
        courtyard_cleared: {
          when: 'The Ghoul ambush in the Shadow-watch Keep Courtyard has been defeated.',
          unlocksNodes: ['shadowwatch_great_hall'],
          completesNode: 'shadowwatch_courtyard',
          note: 'COURTYARD SECURED: The Collapsed Guard Tower, Stone Well, and Heavy Oak Doors now stand open.'
        }
      }
    },
    shadowwatch_great_hall: {
      id: 'shadowwatch_great_hall',
      act: 4,
      name: 'Shadow-watch Keep — Great Hall',
      hasShop: false,
      safeRestSpot: 'Purged Shadow-watch Keep Great Hall (safe after Ashborn defeats the Necromancer)',
      mapPos: { x: 425, y: 42 },
      mapLinks: ['shadowwatch_courtyard', 'riverbend_finale'],
      mapGist: 'Freezing vaulted hall lined with twelve iron braziers leading to a raised dais of fused stone.',
      landmarks: ['Twelve Iron Braziers', 'The Bone Throne', 'Vaulted Rafters'],
      blueprintGoal: 'Confront the dark presence enthroned inside the Great Hall.',
      defaultHint: 'Advance down the freezing aisle beneath the twelve iron braziers and confront the figure on the Bone Throne.',
      completedHint: 'The Great Hall is purged and silent. Rest here if needed, then return to Riverbend to claim Mayor Fenwick’s bounty.',
      dmBrief: 'If campaignFlags.npc_ashborn_met is NOT set: Freezing vaulted hall; twelve iron braziers ignite with sickly purple flames. The Necromancer (black robes, Silver Skull Mask, silver-tipped staff) sits on a Bone Throne of fused gravestones. He taps his staff and hundreds of undead rise silently along both sides of an open aisle. Trigger forced combat with an enemy named EXACTLY "The Necromancer" (hp: 120). NEVER reveal Ashborn before combat—the server handles Rounds 1–2 hexagonal barrier immunity and automatically launches Ashborn’s Intervention on Round 3. If campaignFlags.npc_ashborn_met IS set: the hall is purged and silent; let the party rest or return to Riverbend (nextNode: "riverbend_finale").',
      allowedLoot: [],
      rewards: [],
      unlockEvents: {}
    },
    riverbend_finale: {
      id: 'riverbend_finale',
      act: 5,
      name: 'Riverbend — Chapter I Epilogue',
      hasShop: true,
      safeRestSpot: 'Riverbend Town (Inn & Square)',
      mapPos: { x: 250, y: 135 },
      mapLinks: ['shadowwatch_great_hall'],
      mapGist: 'Sunlit Riverbend Square freed from Shadow-watch Keep’s dread. The eastern trade road leads toward the Capital.',
      landmarks: ['Town Hall (Mayor Fenwick)', 'Riverbend Outfitter', 'East Road to the Capital'],
      blueprintGoal: 'Report Shadow-watch Keep purged to Mayor Fenwick, claim the final bounty, and conclude Chapter I.',
      defaultHint: 'Speak with Mayor Aldous Fenwick to claim your Keep bounty, trade or sell loot at Riverbend Outfitter, and set out toward the Capital to conclude Chapter I.',
      completedHint: 'Chapter I — The Shadow of Riverbend is complete.',
      dmBrief: 'Shadow-watch Keep is purged. Returning to Riverbend brings cheers from relieved townsfolk. Mayor Aldous Fenwick is stunned to learn what lurked inside the Keep and pays the final bounty via rewardClaim "fenwick_keep_bounty" (100–200 GP). Players may freely visit Riverbend Outfitter, sell loot (such as the Silver Skull Mask or Necromancer’s Spellbook), or discuss Ashborn’s Silver Adventurer’s Guild Coin and the road to the Capital. Once the Keep bounty has been claimed and the party signals they are ready to depart for the Capital or conclude their stay in Riverbend, emit unlockEvents: ["chapter1_complete"] to finish Chapter I.',
      allowedLoot: [],
      rewards: ['fenwick_keep_bounty'],
      unlockEvents: {
        chapter1_complete: {
          when: 'The Keep bounty has been settled and the party wraps up in Riverbend or sets out toward the Capital.',
          completesNode: 'riverbend_finale',
          triggersFinale: true,
          note: 'CHAPTER I COMPLETE: The Shadow of Riverbend draws to a close.'
        }
      }
    }
  },
  cutscenes: {
    ashbornIntervention: {
      title: 'ASHBORN’S INTERVENTION — THE GREAT HALL',
      phases: [
        {
          heading: '— PHASE 1: THE INTERCEPTION —',
          paragraphs: [
            'All twelve iron braziers snap from sickly purple to pitch black. A deep sub-bass hum vibrates up through your boots as The Necromancer slams his silver-tipped staff into the flagstones. A towering tsunami of black, rippling necrotic energy tears down the Great Hall, swallowing the air in freezing rot.',
            '{{POTION_BEAT}}',
            'The impact never comes. Stone explodes overhead with a deafening crack as a blinding streak of golden-white light plummets from the vaulted rafters, cratering the flagstones dead-center between {{PARTY}} and the wave. Without a word, the stranger draws a massive blade and whips it horizontally. The sheer air pressure forges a roaring shockwave that meets the tsunami head-on—and cleaves the black magic straight down the middle. Both halves shriek past your flanks, blowing twin craters into the back masonry while leaving you untouched.',
            'Dust settles in blinding golden-white light. Frontline skeletons buckle to one knee under crushing gravity. The stranger stands tall in a high-collared black trench coat over dark, lightweight armor—raw sunlight bleeding off his frame, eyes burning solid pupil-less gold, a pitch-black Greatsword humming with volatile white-hot fire resting casually across his shoulder.',
            'STRANGER (glancing back over his shoulder, dead calm): "You held your ground. Step back and breathe. I’ll handle the trash."',
            'THE NECROMANCER (stumbling backward, voice cracking behind his mask): "Ashborn?! How the hell are you here?! KILL HIM! TEAR HIM TO PIECES!"'
          ],
          potionUsedLine: '{{POTION_USER}} rips the stopper from the glass vial and gulps down the swirling silver draught as the wall of death surges forward—while {{OTHER_PARTY}} dig their heels into the frost-slick stone, bracing behind raised weapons and guttering wards against a spell built to erase them.',
          potionUsedSoloLine: '{{POTION_USER}} rips the stopper from the glass vial and gulps down the swirling silver draught, digging in against a wall of death built to erase them.',
          potionUnusedLine: '{{PARTY}} dig their heels into the frost-slick stone, bracing behind raised arms and failing wards as a wall of death built to erase them roars down the aisle.'
        },
        {
          heading: '— PHASE 2: THE SHATTERING & REVEAL —',
          paragraphs: [
            'Hundreds of rusted blades screech as the Undead Legion charges in unison. Ashborn doesn’t even drop into a stance. One unhurried step, one lazy one-handed swing—and a sixty-foot crescent of white-hot solar fire tears free of the Greatsword, screaming down the hall. The first three hundred undead cease to exist, reduced to drifting white ash before they hit the floor. The crescent slams straight into the invisible hexagonal purple barrier that mocked every single one of your strikes moments ago—and shatters it like cheap glass, hurling the Necromancer clean off his Bone Throne into the stone wall behind it.',
            'The suffocating gravity eases around {{PARTY}}. Ashborn pauses his walk, letting the flat of the pitch-black blade rest back across his shoulder.',
            'ASHBORN: "Stay back and patch your wounds. You’ve done plenty. Hell, you actually have my thanks. I’ve been hunting this rat for weeks, and he buried this ruin under too many cloaks and wards to pin down. Then you kicked his door in. He smelled how outmatched you were, got cocky, and dropped his veil just to toy with you. Gave me a clean line straight through his roof."',
            'Both hands wrap around the hilt as white-hot solar fire roars back down the steel.',
            'ASHBORN: "Name’s Ashborn. Top Five Guild Leaders of the Adventurer’s Guild. Consider your contract finished."'
          ]
        },
        {
          heading: '— PHASE 3: THE EXECUTION & POWER DOWN —',
          paragraphs: [
            'A sharp snap of his fingers cracks like twin thunderclaps. Two blinding silhouettes peel off Ashborn’s shoulders, solidifying into blazing solar clones. He doesn’t waste another swing on the fodder—the clones streak across the perimeter in blinding arcs, turning the entire screaming horde into quiet drifts of smoking ash in seconds.',
            'Stone fractures under Ashborn’s boots. In a single thirty-foot leap onto the dais, he drives his pitch-black Greatsword straight down through the Necromancer’s chest and deep into the Bone Throne. A hollow rasp echoes through the hall; the Silver Skull Mask clatters across the stone as the Necromancer unravels into black mist.',
            'The blinding solar aura snaps shut all at once, dropping the hall back into cold torchlight. Ashborn dismisses the Greatsword into thin air, his solid gold eyes cooling to a calm, deep blue. He pulls a dented silver flask from his trench coat, takes a slow drink, and screws the cap back on.',
            'ASHBORN (voice noticeably easier): "Well. That’s sorted. You kids did alright not dying before I dropped in. Riverbend’s Mayor owes you a fat stack of coin for walking out of here upright. Most rookies would’ve bolted the second those braziers lit up. Holding the line against an army that size takes guts. Or sheer stupidity. Usually both. Go on—ask your questions before I head out."'
          ]
        }
      ],
      branches: {
        A: {
          label: 'Why did you wait until we were nearly dead to step in?',
          speakerLine: 'You were perched up there the whole time. Why wait until we were seconds from getting wiped out?',
          responses: [
            'ASHBORN (arms crossed, steady gaze): "I know a {{SPEAKER_CLASS}} hates being kept in the dark, {{SPEAKER_NAME}}, so hear me straight: I wasn’t sitting in the rafters for entertainment. That Necromancer was a spineless coward who wrapped this entire keep in cloaking sigils and escape wards. If I’d marched through the gate with my aura lit, he’d have blinked halfway across the continent before I cleared my blade."',
            'ASHBORN: "I had to choke my presence down to zero. The second you pushed him into flexing that army and leaning on his barrier, he dropped every cloak he had—and handed me his exact throat."'
          ],
          microReactions: [
            { id: 'pragmatic', label: '[Pragmatic] "Fair enough. At least we’re still breathing."', reply: 'ASHBORN: "Sharp head on your shoulders, {{SPEAKER_CLASS}}. That’ll keep you alive longer than pride will."' },
            { id: 'defiant', label: '[Defiant] "Next time, warn us before using us as bait."', reply: 'ASHBORN (faint smirk): "Survive long enough to be worth warning, {{SPEAKER_NAME}}, and maybe I will."' }
          ]
        },
        B: {
          label: 'What god gives you Light strong enough to crush his darkness?',
          speakerLine: 'Darkness like that swallows normal magic whole. What god do you serve to wield Light that absolute?',
          baseIntro: 'ASHBORN (expression hardening slightly, quiet steel): "You’re assuming all Light belongs to some throne in the sky. It doesn’t. I kneel to no god."',
          divineLine: 'ASHBORN: "No offense to a {{SPEAKER_CLASS}}’s faith or whatever patron answers your prayers, {{SPEAKER_NAME}}, but divine power is rented power. When a darker domain pushes back hard enough, the leash snaps."',
          nonDivineLine: 'ASHBORN: "You’re a {{SPEAKER_CLASS}}, {{SPEAKER_NAME}}—you know better than to think every bit of real strength gets handed out at an altar. No shrine, no blessing, and no higher being lent me a drop of that."',
          closingLine: 'ASHBORN: "The light you saw is just my own aura, beaten down and compressed through years of pure hell. Gods lend you strength; I own mine. That’s why his darkness folded the instant it touched me."'
        },
        C: {
          label: 'How did you cleave magic with one swing? How do we get that strong?',
          speakerLine: 'Your shockwave shattered a hexagonal barrier we couldn’t even scratch. How do you reach that level?',
          responses: [
            'ASHBORN (faint, genuine smirk, nodding toward the cratered stone): "You saw that hexagonal barrier laugh off everything you threw at it. Right now, you’re fighting like a textbook {{SPEAKER_CLASS}}—treating your weapon, your techniques, and your body like separate gears. Swinging steel with muscle or casting from rote memory hits a hard ceiling fast."',
            'ASHBORN: "To cut raw magic in half, you stop separating your craft from your soul. Your blade, your fists, your focus—every bit of it has to become a direct extension of your aura. Cram your will into it until it feels like your bones are going to splinter, and then swing."'
          ]
        },
        D: {
          label: 'What about the Adventurer’s Guild—and are you taking the dungeon loot?',
          speakerLine: 'You’re a Top Five Guild Leader—are you claiming the Necromancer’s spoils? And how does a crew like ours even get into the Guild?',
          responses: [
            'ASHBORN (glancing briefly at the ash heap on the throne): "For a {{SPEAKER_CLASS}} barely out of the frontier, you’ve got practical priorities, {{SPEAKER_NAME}}. The Guild doesn’t bother picking over scraps in low-rank tombs. Everything left on that throne is yours—call it hazard pay."',
            'ASHBORN: "As for joining? Make it to the Capital in one piece and survive the evaluation. What you just fought is barely the shallow end of what’s waiting out there."'
          ]
        }
      },
      exit: {
        label: 'No more questions. Thanks for the save.',
        coinLine: 'Ashborn reaches into his trench coat and flicks a heavy silver coin across the hall to {{COIN_RECIPIENT}} with a crisp metallic ring.',
        speech: 'ASHBORN: "You’ve got teeth—all of you. If you survive long enough to reach the Capital, flash that coin at the Adventurer’s Guild. Show me you’ve started bending your own aura instead of leaning on tricks, and maybe I’ll beat a few lessons into you."',
        unvisitedLootLine: 'ASHBORN (turning toward the heavy oak doors): "The Guild doesn’t care about scraps from low-rank ruins. Take whatever the Necromancer left on that throne—you earned it."',
        farewell: 'ASHBORN (pausing at the threshold, glancing back once): "Don’t die on the road, kids." He steps into the courtyard and vanishes into the cold ruin wind.'
      }
    }
  }
};