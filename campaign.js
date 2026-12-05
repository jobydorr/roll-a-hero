/* Roll a Hero — the campaign, for the Dungeon Master OS.

   This file is COMMITTED and PUBLIC, exactly like data.js. That is fine and
   deliberate: the passcode on dm.html keeps players out of the running
   workspace, and nobody at the table is reading the repo. Content we build
   lands HERE — edit this file, commit, and it appears in the DM OS, the
   same way a new spell added to data.js appears in the builder. No server, no
   fetch, no separate files: dm.html loads this with a <script> tag.

   Your own edits inside the DM OS live in your browser and are layered on top
   of this; re-pushing here never clobbers them (see the merge rule in
   dmos-store.js). Bump `rev` on any doc you re-push under the same id.
   ⚠ The merge KEEPS the DM's parent/order on updates ("keep where the DM
   filed it") — so a re-push cannot MOVE a doc in an already-synced workspace.
   Structure changes need either a drag inside the OS or New workspace → Sync.
   ⚠ `campaign` must be a plain string — the UI renders it directly.

   ── CAMPAIGN ONE: THE FOLDED WORLD ──────────────────────────────────────────
   v12 (2026-08-14): THE WAY IN. The Reactor is NOT a dungeon and the party never
   goes inside the tower — the dungeon is the fold itself, and it belongs to the
   session after this one. The directive is deliberately plain: eleven people are
   on the other side, go in and bring back who you can, the order will open the
   way and hold it. Two beats and then stop — the tear site with its ring and the
   sound of voices under the ground, and the opening, which is where the session
   ends with the party stepping through. Nothing on the far side is written yet
   and nothing should be said about it at the table.

   v11 (2026-08-14): the scar-line errand is CUT — there is no goose chase, and
   the assignment was never false. The Hearthspire is no longer "patched"
   anywhere: nothing was repaired, because repair needs slack; the ground around
   its base came apart and a ring of Rectors holds it permanently, which is the
   first visible evidence that the occupation spends what it cannot replace.
   Tobin no longer voices a suspicion on day one. The warden sheet is in the
   bestiary but unused in Act One. And the paper-as-material reading is gone from
   every document: the Surveyors are folded things and the cosmology uses folding
   to teach a shape, but a broken interdimensional condenser is not a torn page
   with tape on it.

   v10 (2026-08-14): Red Flag becomes the public instrument of blame, and it is
   public before anybody asks the party for anything. A crier with a bell and a
   paper works the road while the dust is still settling (LASTLIGHT beat 5), a
   printed sheet is in every room at the Ossuary that night (THE COMMISSION beat
   2), warrants are up on the boards at every crossing on the walk to the Set
   Square the next morning (beat 3), and the Rector then says it out loud, in
   quoted dialogue, as the fourth telling and the one that carries a signature
   (beat 4). CAMPAIGN.md §3 records the frame-up as standing practice, and its
   §6 opening was reconciled to what the OS actually runs — the geography, the
   criers' two-part story, no Wenna in the dust, no reason cards, and the boy
   left unnamed until his mother says it.

   v9 (2026-08-13): places get their own master folder, Locations, alongside NPCs
   and Monsters, fronted by a ▶ WHERE THEY CAN GO index that says what the party
   can DO at each one rather than only what it looks like. Ten places in the city
   plus the two THE COMMISSION already used. A separate IF THERE IS TIME folder
   under Act One holds short optional material: a slip, which can be dropped
   anywhere in ninety seconds, and the thing in Ganny's preserves, which is
   fifteen minutes and plants a clue. The city is named DUNLATH (settled by Joby,
   2026-08-13).

   v8 (2026-08-11): Act One gains its second scene, THE COMMISSION. A scene that
   runs as a chain of events now files as a folder holding ONE index document —
   titled so it is unmistakable in the tree — whose "Run these in order" field is
   a numbered list of [[wikilinks]] to a beat document per step, with the places
   and the people linked alongside. The index is the only thing the DM reads at
   speed; everything else is opened when its step arrives. This is the standing
   layout for any sequence of events from here on.

   v7 (2026-08-11): every sheet is filed in exactly one place and is referred to
   from everywhere else with a [[wikilink]] in the prose. People live in the
   NPCs folder, creatures in the Monsters folder, and a scene that uses one
   names it rather than borrowing a copy of it. Casting is gone from the app
   entirely, so a document now appears exactly once in the story tree, always
   as its own sheet and always draggable — the rule the table asked for after
   borrowed placements proved impossible to tell apart from real filings.

   v6 (2026-08-10): scenes are folders that contain their components, and each
   of NPCs and Monsters has a top-level master folder holding every sheet.

   Act One (folder)
     ├─ LASTLIGHT — the opening scene (folder)
     │    ├─ the run sheet (scene doc)
     │    └─ the fairground fight (encounter doc; handouts still to come)
     ├─ THE COMMISSION — the morning after (folder)
     │    ├─ ▶ RUN THESE IN ORDER (scene doc — the index; read this one)
     │    └─ six beat docs, one per step, numbered 1–6
     └─ IF THERE IS TIME — fast pieces (folder): a slip, Ganny's preserves
   NPCs — the cast (folder):        Wenna, Tobin, Finch, Hettie, Sela, the Rector
   Monsters — the bestiary (folder): snatch-goblin, crease-wolf, tear-ogre
   Locations — the places (folder):  ▶ WHERE THEY CAN GO (index) + a sheet per
     place. Master folders CONTAIN their sheets; scenes point at them by link.
     The Ossuary and the Set Square moved here from THE COMMISSION in v9. */
window.DM_CAMPAIGN = {
  "campaign": "The Folded World",
  "docs": [
    {
      "schema": 1,
      "id": "world-fold",
      "type": "note",
      "title": "▶ THE FOLDED WORLD — the shape of things",
      "parent": null,
      "order": 5,
      "rev": 7,
      "tags": [
        "world",
        "index"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "shape",
          "The shape of it — show them the pictures"
        ],
        [
          "history",
          "The history, the way the world tells it"
        ],
        [
          "seen",
          "What they can see from the street"
        ],
        [
          "truth",
          "What is actually true — you only"
        ]
      ],
      "fields": {
        "shape": "PLAYER-FACING. Show the pictures while you say it.\n\n\"The world is not a ball. It is a shape with flat sides — a lot of them — folded closed like a paper lantern, and we live on the faces of it.\n\nBetween the faces there are gaps. Look through a gap and you see the other faces: land, sideways or upside down from where you are standing, with roads on it and rivers and roofs. The nearest one hangs over Dunlath close enough to count the chimneys.\n\nAnd inside our shape there is another one, smaller. And inside that, another. On a clear night you can see a long way in, lit at the edges.\n\nThe sun is outside all of it, and the light comes in through the gaps. That is why the days go strange at the corners, and why nothing here throws a proper shadow at noon.\n\nOut in the dark there are other worlds folded up like ours, going round the same sun. Nobody has been to one.\"\n\nThe shapes shift, very slowly, over ages — which is why no old map is right and why the creases wander.",
        "history": "PLAYER-FACING. This is the whole history as any Dunlath nine-year-old would tell it, and every word of it is what the world believes.\n\n\"Before all this, the world was wide. It took a season to cross what you can walk in a day now. Grain rotted before it reached the city. A letter came a year too late to matter. And in the empty country between towns there were things that ate people — whole villages, some years. Your great-grandparents called it the bad time, and they were not being dramatic.\n\nThen a man set out to fix it. The finest wizard anyone had heard of, and he could reach under the world and take hold of the cloth it is made from. He reached further down than anyone ever had — and he found marks in that cloth that nobody here had made. Creases, left by hands that were not hands. Something on the other side noticed him looking.\n\nThey came through to us. Tall, courteous, folded people, made of something like paper. For a whole year they did nothing but measure — the roads, the rivers, the distance between one town and the next. That is why we call them what we call them.\n\nThey brought a gift, and the gift is the reason your lamp is lit: sunsalt, a crystal of the light of their own world. And they brought an idea. Fold your world, they said, and the folding will press sunsalt out of it the way a press gets cider out of apples, and there will be no more want and no more distance, ever again.\n\nSo it was folded.\n\nThe monsters of the bad time went away into sealed pockets and were shut inside them, and that is why children walk to the next village on their own now. The far places came close together, so a thing grown three hundred miles away is on your table the same week. And the man who did it — well. Nobody says. Ask three people what became of him and you will get three answers and a shrug, and the Ministry has never said one word about him in your lifetime or your mother's.\n\nThere is no king of this world and no throne in it. There is the Ministry, which keeps the roads and the ledgers and the rations, and which will show you the procedure if you ask who is in charge.\n\nNow: you will hear a name. THE FOLDWRIGHT. Everybody has heard it and nobody agrees what it means. Your gran might use it like a swear. A man at the rail might say it like a promise. Half the people you know think it is a title out of an old song and not a person at all, and most people have never once put it together with the man in this story. It is the sort of name that turns up painted on a wall and scrubbed off by dinnertime.\n\nNot everyone was grateful. A generation ago there was a war about it, and it was long and it was ugly, and you cannot kill a Surveyor — strike one down and it comes apart into flat pieces and slides off through the air and is back inside a month. So the war ended at a table instead. That is the Accord: nobody is punished for the war, every household is provided for, anyone may stand up and petition, and anyone may go looking for what the creases took.\n\nAnd here we are. Nobody in this city is hungry. Nobody is cold. There is a lamp in every window and a fair share for every house. The ground shakes now and then, and everybody will tell you the same thing about that: it is only the settling. The world easing itself into its finished shape.\"",
        "seen": "The land overhead, close enough to make out roofs and a road and a clock tower.\nScar-lines: dead straight seams in the ground where something was folded shut.\nCreases, where the land changes angle for no reason at all.\nWrinkles — a cellar corner, a stair, a doorway that does not meet itself.\nLight coming in low and wrong at the corners of the sky.\nAnd sunsalt in every lamp, which is the world being pressed, though nobody puts it that way.",
        "truth": "DM ONLY. None of this is known to anyone in Dunlath, and the party must not learn it early. Full account in CAMPAIGN.md §1.\n\n• IT NEVER FINISHED. The Foldwright read the design halfway through and understood that the world was not being folded into a shelter but into an ENVELOPE — a copy of the Surveyors' own dimension, folded, finished, closed, and addressed. Something had already begun to arrive at the center to collect it.\n• So he jammed the working at its midpoint, pinned the half-arrived thing there, and it cost him the greater part of himself. He fled into the Snarl with the machine that governs the fold, and he is there now, hollowed, holding it.\n• THE SHAKING IS NOT THE SETTLING. It is his grip slipping, and it is getting worse.\n• The cities that went into the creases went in with everyone living in them, and the folding creased the memory shut too, so the world does not know what it lost.\n• THERE IS NO FIGURE AT THE TOP OF THIS WORLD. No throne, no veil, nobody wearing his name. The First Surveyor governs as an administrator and a signature, and the humans three floors below it think of it as a department. That was chosen on purpose: a figurehead can be hated, and a procedure cannot.\n• THE MINISTRY HAS NEVER ACKNOWLEDGED THE MAN, in centuries. Not to deny him, not to condemn him. That silence is why his name is loose in the world meaning six different things — and it is the one real crack in the arrangement, because a name nobody will explain is a name anybody can fill.\n• RED FLAG HAS FILLED IT WITH HOPE. THE FOLDWRIGHT LIVES is their article of faith: a prisoner, or in hiding, or working still in the creases, depending who you ask. Find him and restore him and the resistance becomes a war it could win. They are right that he lives, roughly right about where, and catastrophically wrong about what finding him gets them.\n• And one rebellion is owned by the people it petitions.\n\nThe Surveyors are not from another folded world in this orbit. They are INTERDIMENSIONAL — they came through portals from their own dimension entirely, which is where the Finished World is."
      },
      "body": "The first thing to read. Everything in the first three fields is common knowledge — a nine-year-old in Dunlath could tell you all of it — so the party knows it already and finds none of it strange. It gets strange when something stops working.\n\nShow the geometry pictures while you read the shape. The words do half the job and the picture does the other half, and children get the nested-shell idea instantly from a drawing and slowly from a paragraph."
    },
    {
      "schema": 1,
      "id": "act1",
      "type": "folder",
      "title": "Act One — the rebellion is on a leash",
      "parent": null,
      "order": 10,
      "rev": 1,
      "tags": [
        "act1"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Act One runs from the Lastlight ceremony to the turn. The staging ground for this act lives in the repo as ACT1.md; the bible is CAMPAIGN.md. What is pushed here is table-ready material. Each scene is a folder holding everything needed to run it; the people and monsters live in their own master folders and are pointed at with wikilinks."
    },
    {
      "schema": 1,
      "id": "f-lastlight",
      "type": "folder",
      "title": "LASTLIGHT — the opening scene",
      "parent": "act1",
      "order": 10,
      "rev": 7,
      "tags": [
        "act1",
        "session1"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Before anything else, read [[world-fold|▶ THE FOLDED WORLD]] — it is the world in one page and it has the words to say at the table.\n\nSession one. Everything needed to run the opening lives in this folder: the run sheet and the fairground encounter now; the handouts (the Lastlight program) still to come. Cast on stage: [[npc-wenna|Wenna Ash]], [[npc-hettie|Hettie Sarn]] (seen, not met), and the boy who carries the reliquary — who is [[npc-finch|Finch]] on this page and NOWHERE at the table, because the party is not told his name today and does not learn it until his mother says it in [[b-comm-6|the last beat of the following scene]]. By the morning after they also have [[npc-tobin|Tobin Rell]]. What comes next is [[f-commission|THE COMMISSION]]."
    },
    {
      "schema": 1,
      "id": "b-last-1",
      "type": "beat",
      "title": "1 — The walk up: through Dunlath to the gate",
      "parent": "f-lastlight",
      "order": 10,
      "rev": 2,
      "tags": [
        "act1",
        "session1"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "The best day of the year, and the whole city is walking the same direction. Open here so the players get twenty minutes of a world worth saving before anything happens to it.",
        "read_aloud": "\"The whole city is walking out through the west gate, and everyone is walking the same way you are. Overhead hangs the country in the sky — upside-down roofs, a road you could never follow, and the clock tower every kid here grew up watching. Somebody's little sister says it first: the hands are moving. They have never moved. The grownups say it must be the wind up there.\"",
        "env": "• SIGHTS — fresh bunting across every street, not a day old. Garlands on every house door. The Emporium standing open and completely empty. Shutters down on the Glasshouse with a board reading BACK TONIGHT — LATE.\n• PEOPLE — best cloth, festival ribbons pinned on, everybody slightly too warm and determined not to mention it.\n• SOUNDS — bells from three directions not agreeing with each other. A drum somewhere ahead. The crowd, which is the sound of people certain that today is going to be good.\n• SMELLS — hot fat, honey, crushed grass once they are past the gate, and the faint mineral smell of sunsalt.\n• UNDERFOOT — swept stone, dropped ribbon, paper flags. Somebody is selling them on the corner and somebody else is giving them away.\n• ODD, and nobody can explain it — every window in the city has a lamp lit, in broad daylight. It is simply the custom on this day.",
        "if_they": "…look at anything, it is open, bright and free today. Every shop is shut with a note on the door. Every window has a lamp lit in broad daylight, which is the custom and which nobody can explain. Children have paper flags. Somebody is selling them at the corner and somebody else is giving them away.\n\n…dawdle, let them. The crowd carries them along at its own pace and they will not miss anything.\n\n…go through the gate, the ground drops away and the whole valley is in front of them. Hand straight to [[b-last-2|the fairground]].",
        "outcome": "Out through the west gate and down the slope, in a crowd, in the best mood any of them has been in for a year."
      },
      "body": "SEED ONE THING PER HERO that does not line up, said once and not explained — a stair with one step too many, a verse of a song nobody else seems to hear, a name that draws a blank from someone who should know it. Do not follow up. These are the players' threads, not yours.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-last-2",
      "type": "beat",
      "title": "2 — The fairground: the view, and the games",
      "parent": "f-lastlight",
      "order": 20,
      "rev": 8,
      "tags": [
        "act1",
        "session1",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "The establishing shot of the entire campaign, and then half an hour of a fair. Let them play. Everything that happens later is measured against how good this was.",
        "read_aloud": "\"Below the gate the ground opens out, and you can see the whole of it at once.\n\nThe fairground first — tents, ropes, banners, ten thousand people and more coming. Beyond it, standing over everything, the Hearthspire: white and new and gleaming, banded towers and arches at the base with pipework curving between them, and out of the middle one spire going up and up to a crown that is not lit yet.\n\nAnd past the tower, the country of the Draws. Straight-sided channels cut into the flats, running for miles, dropping so far down you cannot see the bottom of them from here. All of them dead and dry except the last one, and along the rim of that one, tall folded figures are taking their places.\n\nAnd down at the rope line, sitting on the grass with a heap of children all over it, there is one of the paper people. It is folding birds. It takes a square of paper, its hands move for a second or two, and it hands the bird to whichever child is nearest — and the birds FLAP. Properly flap, on their own, and get a little way up before they come down. It has been doing this since the gates opened. It does not appear to want anything.\"",
        "env": "• SIGHTS — tents, rope lines and banners; the Hearthspire white and unlit standing over all of it; the grandstand being fussed over by people in good coats; the Draws beyond, going down out of sight.\n• SOUNDS — a drum, a barker, a hundred children, and under it the crowd, which is the noise of people certain today will be good.\n• SMELLS — hot fat, sugar, trampled grass, animals, and ten thousand warm people.\n• UNDERFOOT — churned grass going to mud in the busy lanes, sawdust laid over the worst of it, dropped food everywhere.\n• IN THEIR HANDS — a gray-iced blight-cake, a paper lantern with one grain of sunsalt in it, a ribbon, a dyed feather.\n• THE BIRD-FOLDER — a paper person at the rope line, buried in children, folding birds that flap. Give one to any hero who goes near it. This is the single most important object in the session and nobody at the table should know that.\n• ODD, said once and not explained — a stair with one step too many, a verse of the song nobody else seems to hear, a name that draws a blank from somebody who should know it.",
        "if_they": "…want to play, see the games below. Give each a single roll and move on fast.\n\n…wander the stalls: gray-iced blight-cakes for a coin, paper lanterns with one glowing grain of sunsalt inside for anyone small enough to be given one free, ribbons, dyed feathers, roast nuts, and a man at a petition rail saying what he says every week — grateful for the Fold, and whose world is this exactly — while half the crowd nods and keeps walking toward the food.\n\n…go to the bird-folder, it will fold one for any hero who asks, and for any hero who does not ask but stands there long enough. It is endlessly patient, it is being climbed on, and it is having a lovely time. Ask the player what their bird looks like.\n\n…ask it anything, it answers honestly and at slightly too much length, the way somebody does when a child has finally asked them about their hobby.",
        "outcome": "Fed, hot, carrying a paper bird and a ribbon, and enjoying themselves. Then the drums change and everybody starts moving toward the grandstand — [[b-last-3|the ceremony]]."
      },
      "body": "THE GAMES. One roll each, no consequences, purely for the fun of it — and every one has a real prize, because a worthless prize is not worth rolling for. All of it is junk and all of it should be described like treasure.\n\n• Knock the hat off the post with a beanbag — beat 12 — WIN: the hat.\n• Guess the weight of a stone brought up out of the Draw — beat 15 — WIN: a whole silver piece, and nobody has ever won it, and the stone is heavier than it has any right to be.\n• The greased pole, with a ham on the top — beat 14 — WIN: the ham. It is an enormous ham and a crowd gathers.\n• Race a paper bird against another child's, down the length of a rope — beat 10, and you may cheat — WIN: the other child's bird, which you should absolutely give back.\n• Have your trade guessed by a man in a red coat — beat 13 to stump him — WIN: a cake. He will guess one hero's trade correctly and unnervingly fast, and that hero gets no cake.\n• Blight-cake eating against a nine-year-old — beat 16 — WIN: a blue ribbon that says CHAMPION, and the nine-year-old is a professional and will want a rematch all day.\n\nTHE BIRD-FOLDER IS THE ONE THING TO MAKE SURE THEY SEE. It is in the read-aloud on purpose, so it cannot be missed: the same hands, the same fold and the same toy come back in [[b-comm-6|the last beat of THE COMMISSION]], where a five-year-old hands the party a bent one on a step. That payoff is worth more than anything else in this session and it costs nothing here — just let the kids have a paper bird each.\n\nAlso here and NOT to be pointed at: an old woman at the rope line with a ledger under her arm, writing, not smiling. That is [[npc-hettie|Hettie Sarn]]. And a woman working through the crowd looking at faces against a sheaf of little drawings — [[npc-wenna|Wenna Ash]], whom they will meet properly in her office the next day, in [[b-comm-5|THE COMMISSION, beat 6]].",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-last-3",
      "type": "beat",
      "title": "3 — The ceremony: the crews, the wagons, the healing",
      "parent": "f-lastlight",
      "order": 30,
      "rev": 3,
      "tags": [
        "act1",
        "session1"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "The state at its most generous and most beautiful, doing something enormous in public, and every disturbing thing in it is going past too fast and too pleasantly for anyone to catch.",
        "read_aloud": "THE CREWS: \"The Cinder Draw's last workers come down the aisle in garlands, and the noise is deafening, and they are loving it. And at the back come the faded — the ones who worked the deepest, longest. They do not walk so much as arrive. And when the crowd cheers them, they wave: all together, once, like one hand.\"\n\nTHE HEALING: \"The Rectors take their places along the canyon's rim — tall folded figures pleated into fans and crowns — and when they move, the Draw moves. The canyon closes down its whole length, bridges and towers and all, the way a drawer shuts on everything inside it. Where it was, there is a line in the earth. On one side of the line the grass is one green; on the other side, another. A stream runs up to the line and does not quite meet itself. A crow flies across and — skips. Ten thousand people watch a wound being hidden, and cheer a wound being healed.\"",
        "env": "• SIGHTS — the roped aisle, garlands, the grandstand full; the Rectors spaced along the canyon rim a long way off and very visible; two Surveyors at the edge with tablets, writing all day.\n• SOUNDS — a roar for the crews, and then, when the Draw closes, nothing at all. The loudest thing that happens today is the silence after.\n• SMELLS — crushed grass, hot bodies in good cloth, and the faint mineral smell of sunsalt off the lamps.\n• UNDERFOOT — packed in shoulder to shoulder, and nobody can go anywhere. That is not hostility, it is ten thousand people.\n• LIGHT — flat midday, no shadows worth the name, everything a bit too bright to look at directly.\n• THE WAGONS — white, clean, quiet on their wheels, and gone before the main event.",
        "if_they": "…ask about the faded, anyone will tell them warmly: they gave the most, so they get the best rest. White wagons, a good village, and no more work ever again.\n\n…watch the wagons go, they roll out before the lighting and nobody watches which way they turn. The old woman at the rope line writes down each one as it passes, lips moving, counting.\n\n…try to reach the crews or the wagons, the crowd is ten thousand deep and cheerful and immovable. No hostility, no guards. They simply cannot get there, today.",
        "outcome": "The Draw is shut, the wagons are gone, the crowd is at its loudest, and the drums stop for [[b-last-4|the lighting]]."
      },
      "body": "HOW IT IS LAID OUT. A grandstand for the Ministry and the guilds. A roped aisle from the fairground to the tower's foot. Ten thousand standing. Rectors spaced along the rim of the Draw, a long way off and very visible. Two Surveyors at the edge of the ground with tablets, writing down faces, all day, cheerfully.\n\nWHO IS HERE: [[npc-hettie|Hettie Sarn]] at the rope line with her ledger. [[npc-wenna|Wenna Ash]] working the crowd. The honored crews. The faded. The Rectors. Everybody in Dunlath.\n\nTHE THREE THINGS GOING PAST TOO FAST: the faded waving in unison; the white wagons leaving before the main event with nobody watching them go; and an old woman counting them. Say each once. Do not linger and do not repeat them.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-last-4",
      "type": "beat",
      "title": "4 — The lighting, and the tear",
      "parent": "f-lastlight",
      "order": 40,
      "rev": 2,
      "tags": [
        "act1",
        "session1"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "Ninety seconds from the most beautiful thing any of them has ever seen to the worst. Do not rush it and do not warn them.",
        "read_aloud": "THE LIGHTING: \"No lever. No torch. There is a small door at the tower's foot, built to take one offering, and a boy in his best shirt, seven or so, picked by lottery, carries a glass case holding the last crust of sunsalt ever scraped from the Cinder Draw. He sets the old light into the new tower while the whole city holds its breath. Far above him, the crown begins to glow.\"\n\nTHE TEAR: \"The light goes wrong. The crown of the Hearthspire comes apart — and the tear does not stay at the crown. It rips DOWN the tower's face like a seam giving way: down, and down, to the little door, toward the boy. The sky bucks. The clock tower — the one that started ticking this morning — comes loose from the ceiling of the world and falls, end over end, three seconds, into the fairground. The boy runs. He is fast, and he is lucky, and he clears the falling stone in front of everybody — and then something long and gray comes out of the tear sideways, unfolds, and takes him. Then the rest come through. You know them. Everybody knows them. They are the monsters from every story your grandmother ever told — the ones the Folding sealed away. And they are not just hungry. They are taking people. Roll initiative — if you choose to stand.\"",
        "env": "• BEFORE — the drums stop and ten thousand people go quiet at once. It is the quietest the day ever gets and it is worth a real silence at the table.\n• LIGHT — the crown waking is warm, slow and genuinely lovely. What comes after is not a color anybody here has a word for.\n• SOUNDS — the tower opening is not a crack or a bang. It is a long tearing, and it comes from directly overhead.\n• UNDERFOOT — the ground bucks once, hard, and everybody standing goes down or nearly.\n• THE FALL — three seconds, end over end, and it lands in the fairground.\n• AFTER — dropped grain-lanterns all through the grass, still glowing. That is what the fight is lit by.",
        "if_they": "…try to reach the boy, they are four hundred yards away in a crowd of ten thousand that has just begun to run. Nobody gets there. This is not a failure and should never be framed as one.\n\n…run instead of standing, let them, and let them get somebody out. Initiative is opt-in and the fight starts when they choose it.",
        "outcome": "Straight into [[enc-lastlight|the fairground fight]]. Nobody has said the boy's name, and nobody will until [[b-comm-6|his mother says it]] tomorrow."
      },
      "body": "THE BOY IS NOT NAMED. Not by the criers, not by an official, not by you. See [[npc-finch|his sheet]].\n\nBEFORE THE LIGHTING, ask each hero: name one thing you carry that you would run back into danger for. Then threaten it in the collapse.\n\nThe clock tower falling is three seconds long. Count it out loud.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-last-5",
      "type": "beat",
      "title": "5 — The dust",
      "parent": "f-lastlight",
      "order": 60,
      "rev": 13,
      "tags": [
        "act1",
        "session1"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "Ten minutes that felt like an hour, and then the quiet. Let it be quiet for a moment before anybody official arrives.",
        "read_aloud": "\"It is over fast — ten minutes that felt like an hour. Whatever the paper people have done to the tower they are still doing: a ring of them has come down off the ceremony and taken places on the ground at its foot, evenly spaced, facing outward, and none of them has moved since. The rest bow to the survivors and go back to writing down faces. The clock face lies broken in the road, and its hands are still moving. By evening the Ministry has a number, and the number is five.\"\n\nBY DUSK, IF THEY ARE STILL OUT: \"A crier comes up the road with a bell and a paper, and he is not shouting a number. He is shouting a name. Red Flag — refusers, the ones who kept the war banner when the movement furled it — broke the Hearthspire. Sabotage at the lighting. Enemies of the Accord. Anyone with knowledge is to present themselves at the Registry, and there is a reward. He rings the bell and goes on to the next corner, and behind him the crowd begins saying the name to each other as though they had known it all along.\"",
        "env": "• SIGHTS — the festival is still up: bunting, half-struck stalls, a carousel nobody has dismantled. The clock face lying broken in the road with its hands still moving.\n• SOUNDS — ten thousand people calling names, which does not sound like screaming at all; it sounds like a crowd looking for its coats. A bell ringing somewhere that nobody is answering.\n• SMELLS — hot fat still coming off a stall nobody went back to turn off. Crushed sugar, and dust over everything.\n• UNDERFOOT — mud, trampled paper flags, and grain-lanterns still glowing in the grass.\n• THE RING — a dozen paper people walk down off the ceremony, take places on the ground at the tower's foot, and do not move again. Say it once. Do not explain it.\n• LIGHT — an ordinary bright afternoon carrying on as though nothing has happened, which is the worst of it.",
        "if_they": "…look for the boy from the tower, he is gone, and so are others, and nobody official will say a number until evening.\n\n…help, there is a great deal of it to do and they should be allowed to do it until they are exhausted. It will be noticed.\n\n…count for themselves, they get five as well. The number is right.\n\n…press the crier, he does not know anything. He was handed the paper an hour ago, he is on his ninth corner, he is nineteen, and he is thrilled to have been given something important to do.",
        "outcome": "Two Surveyors at the edge of the ground have written down four new faces and will file them by evening.\n\nAnd one of them is walking over. Hand straight to [[b-comm-1|THE COMMISSION, beat 1]] — the congratulations, the rooms at [[loc-ossuary|the Keystone]], and the summons in the morning."
      },
      "body": "Play the quiet. The fight is over, the paper people are bowing to survivors and going back to writing down faces, and the hands on the broken clock are still moving in the road.\n\nTHE COUNT IS THE ONLY THING TO PLANT. Five is the number the Ministry settles on, and it is the true number. What the Ministry does not say, here or anywhere, is whether Dunlath is the first place this has happened, and the party learns that it is not from a knotted cord inside the Fold. Say it once and let it sit.\n\nNobody recruits them today. [[npc-wenna|Wenna]] does not appear until [[b-comm-5|THE COMMISSION, beat 6]], where she is their contact between the awarding and going off with [[npc-tobin|Tobin]].\n\nTHE NAME GOES OUT BEFORE ANYBODY ASKS THE PARTY FOR ANYTHING, and that order matters. By the time [[b-comm-4|the Rector says it to their faces]] tomorrow they will have heard it from a crier, read it on a sheet at the Keystone, and seen it on a warrant board on the walk up. An accusation the whole city is already repeating is much harder to doubt than one official saying it in a warm room.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "sc-lastlight",
      "type": "scene",
      "title": "▶ RUN THESE IN ORDER — Lastlight",
      "parent": "f-lastlight",
      "order": 5,
      "rev": 10,
      "tags": [
        "act1",
        "session1",
        "opening",
        "index"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "order",
          "▶ Run these in order"
        ],
        [
          "setting",
          "The lie of the land"
        ],
        [
          "before",
          "Before anything happens"
        ],
        [
          "after",
          "Where it leaves them"
        ]
      ],
      "fields": {
        "order": "0. [[world-fold|▶ THE FOLDED WORLD]] · read the shape and the history first, and show the pictures\n1. [[b-last-1|The walk up]] · through Dunlath to the west gate\n2. [[b-last-2|The fairground]] · the view, the stalls, and the games — give this real time\n3. [[b-last-3|The ceremony]] · the crews, the wagons, the healing of the Draw\n4. [[b-last-4|The lighting, and the tear]] · ninety seconds, no warning\n5. [[enc-lastlight|The fairground fight]] · initiative is opt-in; rescues, not kills\n6. [[b-last-5|The dust]] · the quiet, the count of five, and a Surveyor walking over\n\nThen play hands straight to [[f-commission|THE COMMISSION]].",
        "setting": "THE LIE OF THE LAND, west to east: [[loc-olddraws|the old Draws]] out on the flats, then the Cinder Draw — the last working in the world — then [[loc-hearthspire|the Hearthspire]] standing over the fairground, then rising ground, then Dunlath on the height behind its wall. Beneath all of it, the old sunsalt works. From the west gate you look down the slope and see the tower first and canyon country beyond it.\\n\\nThe fairground is on the flats below the city, in the tower's shadow. The Cinder Draw is a straight-sided channel cut into the plain, running dead straight for miles and dropping hundreds of feet sheer, lined with stepped ledges, bridges, and refinement towers built down its walls in tiers. Overhead hangs the town above, where the clock tower's hands are moving this morning for the first time in living memory.",
        "before": "Say the line, before anything: “Each of you has your reason for being here today. I’ll leave it to each of you to decide what that reason is.”\n\nThen leave it alone. Nobody has to answer, today or at all. Why the heroes came to Lastlight is theirs, and this campaign does not dig into it until later sessions — there is no questionnaire and no card to fill in.",
        "after": "Exhausted, carrying a rescue list, and about to be thanked by the government. Planted today and paid later: the white wagons nobody watched leave; the scar-line and its skipping crow; the clock hands that started this morning; the toy birds and their maker; [[npc-hettie|Hettie]] counting; the boy at the tower’s foot whose name nobody says; the one each hero could not reach; and the name the criers were shouting before the dust had settled."
      },
      "body": "Session one: the whole world on display, and the first fight.\n\nSPEND THE TIME UP FRONT. Steps 1 and 2 are most of the first hour and they are not filler — everything after the tear is measured against how good the fair was. Do not hurry to the disaster.\n\nThe fight’s three staging rules live on [[enc-lastlight|the encounter]]."
    },
    {
      "schema": 1,
      "id": "f-npcs",
      "type": "folder",
      "title": "NPCs — the cast",
      "parent": null,
      "order": 20,
      "rev": 1,
      "tags": [
        "cast"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Every named person in the campaign lives here — one sheet each, the single source of truth, no matter how many scenes they appear in. Scenes point at these sheets with wikilinks; hover a link for the peek, and use ＋ To the table on a sheet to put someone in the initiative roster."
    },
    {
      "schema": 1,
      "id": "f-monsters",
      "type": "folder",
      "title": "Monsters — the bestiary",
      "parent": null,
      "order": 30,
      "rev": 2,
      "tags": [
        "bestiary"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Every campaign creature lives here — one sheet each, held IN this folder so the feed shows the full sheets, and linked from the scenes and encounters that use them. First residents, the Lastlight tear family: [[cr-snatch-goblin|the snatch-goblin]], [[cr-crease-wolf|the crease-wolf]], and [[cr-tear-ogre|the tear-ogre]]. The SRD starter creatures live separately in the 📖 Look up library; sheets here are this campaign's own."
    },
    {
      "schema": 1,
      "id": "enc-lastlight",
      "type": "encounter",
      "title": "The fairground fight — things through the tear",
      "parent": "f-lastlight",
      "order": 50,
      "rev": 4,
      "tags": [
        "act1",
        "session1"
      ],
      "leadsTo": [],
      "fields": {
        "setup": "The Lastlight fairground, seconds after the tear. Initiative is opt-in — the fight starts when the heroes choose to stand. The scoreboard is rescues, not kills: every monster wants to leave with somebody, and a person carried into the tear is gone until the party goes in after them. Terrain to use hard: the grandstands (high ground, and one section groaning toward collapse), the fallen clockwork (cover, and a bell that can be rung), spilled grain-lanterns underfoot, the rope lines, and the scar-line where footing goes suddenly wrong.",
        "creatures": "Six [[cr-snatch-goblin|snatch-goblins]] in two waves of three, and three [[cr-crease-wolf|crease-wolves]]. Far off, one [[cr-tear-ogre|tear-ogre]] — penned by the Rectors, seen and never fought. Tuned for the table: four level-3 heroes (bard, fighter, two rangers). A player missing? Shed one goblin per empty chair and change nothing else.",
        "tactics": "Scripted opener, before initiative: the first thing through takes the boy from the tower. Goblins grab and drag toward the tear, twenty feet a turn — and any hit on a goblin makes it drop its person. Wolves never carry: they herd runners back toward the goblins and knock heroes down when they hunt in pairs. One rescue is staged into each hero's path, and one capture happens beyond each hero's reach, far side of the ground, no matter how well they fight. Give each hero a moment: the fighter holds the gap between the grandstands, the rangers make goblins drop captives with long shots, and the bard can steady the crowd itself — a stampede turned, a shouted verse that gives a dragged neighbor the nerve to twist free.",
        "reward": "No treasure — a fairground of witnesses. Every rescued civilian says something that assumes a history with their rescuer (bounded choice: family, teacher, or somebody you owe?). Wenna saw all of it, the Surveyors wrote all of it down, and the rescue list — the boy from the tower's foot at the top of it, still unnamed — now belongs to the party."
      },
      "body": "Runs inside [[f-lastlight|LASTLIGHT — the opening scene]]; the read-alouds and the session-zero machinery are in [[sc-lastlight|the run sheet]]. The Rectors fight the same disaster as pure spectacle — never in the party's corner, never with dice (staging rules in the run sheet, beat 6)."
    },
    {
      "schema": 1,
      "id": "f-commission",
      "type": "folder",
      "title": "THE COMMISSION — the morning after",
      "parent": "act1",
      "order": 20,
      "rev": 2,
      "tags": [
        "act1",
        "session2"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "The second scene of Act One, running from the settling dust of [[f-lastlight|LASTLIGHT]] to the moment the party walks out of a government building employed. There is no fight in it. Everything it does, it does by being kind to the heroes on camera.\n\nRead [[sc-commission|▶ RUN THESE IN ORDER]] and nothing else. That document is the whole scene in sequence, and every step in it links to the beat, the place, or the person it needs, so the rest of this folder is opened one piece at a time as play reaches it.\n\nThe two buildings this scene uses — [[loc-ossuary|the Keystone]] and [[loc-setsquare|the Set Square]] — now live in [[f-locations|Locations]] with every other place in the city."
    },
    {
      "schema": 1,
      "id": "sc-commission",
      "type": "scene",
      "title": "▶ RUN THESE IN ORDER — the commission",
      "parent": "f-commission",
      "order": 10,
      "rev": 13,
      "tags": [
        "act1",
        "session2",
        "index"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "order",
          "▶ Run these in order"
        ],
        [
          "before",
          "Before you start"
        ],
        [
          "truth",
          "What is actually happening"
        ],
        [
          "after",
          "Where it leaves them"
        ]
      ],
      "fields": {
        "order": "⚠ BEAT 1 WAS PLAYED AT THE END OF SESSION ONE. Pick up at step 2.\n\n1. [[b-comm-1|In the dust — a Surveyor thanks them]] · the fairground, minutes after the fight\n2. [[b-comm-dusk|Toward dusk — three people find them]] · the same field, afternoon into evening\n3. [[b-comm-2|A night at the Keystone]] · [[loc-ossuary|the hotel]], that night\n4. [[b-comm-3|The Set Square]] · the walk up through the government quarter, then badges, purse, and a fold each\n5. [[b-comm-4|The commission and the lie]] · the same room, minutes later — the task force, and who they are told did this\n6. [[b-comm-5|Wenna's office]] · across the courtyard — the one signature that opens a crease, and Mordrin, the liaison the Accord sends with them\n7. [[b-comm-6|The woman and the boy]] · the steps outside, on the way out\n\nSteps 4 and 5 are one conversation and should not be broken up. Everything else can breathe.\n\nSTEP 2 CAN END THE EVENING SOMEWHERE ELSE. If they take [[npc-ganny|Ganny Marle]] up on it, the night runs in her cellar instead of at the hotel, and that is a good place for it to go.",
        "before": "Have ready: the three things the Rector hands over (see [[b-comm-3|the awarding]]), and one folded paper bird made for real, which is given away in [[b-comm-6|the last beat]] and is the only prop that matters. Know that Mordrin, Brandon's new hero, joins the party in step 6 as the expedition's liaison. Know that nobody today says the name of the boy from the tower's foot until the last thirty seconds of the scene.",
        "truth": "The tear was not caused by anybody. It is the jam in the great fold, and it has been coming for a lifetime. The Ministry names Red Flag because a public enemy with a human face keeps the grieving flowing into Green Fields, which the occupation owns, and away from the candle houses, which it does not. Every human in the scene believes what they are saying. The Rector knows better and is not lying either, in its own reckoning, because a useful account of a disaster is a kind of order and order is mercy.\n\nThe public campaign started before the dust settled — criers by dusk, printed sheets that night, warrants on the boards by morning — so the Rector in step 5 is confirming something the party has already been handed three times rather than breaking news to them. That is what makes it hard to argue with.",
        "after": "Employed, decorated, and pointed at the wrong crease. They leave with a badge that opens checkpoints, coin, a folded case each, a handler who disagrees with their orders, their names on a movement's roll, an assignment at the tower they watched break, and a paper bird from a five-year-old. What follows is [[f-wreck|THE WAY IN]]."
      },
      "body": "HOW TO RUN IT. This is a scene about being handled well, so play everyone in it as genuinely decent and let the wrongness sit underneath. Nobody sneers, nobody threatens, and the only person in the building who suspects anything is the junior clerk nobody introduces properly.\n\nThe children should come out of this feeling like heroes who were given medals, because that is what happens, and because the whole point of a leash is that it is offered as a gift. Do not tip it. The adults will notice that the party's names were known before they gave them, that the route was assigned rather than chosen, and that a boy died at the foot of a tower this morning and no official in a building full of officials has mentioned him.\n\nPACING. Two hours at a comfortable pace. If time is short, run 1, 4, 5 and 7, and give Wenna's assignment to the Rector's office instead — but do not cut step 7 under any circumstances, because it is the reason the rest of the scene hurts later. Step 2's two standing offers keep and can be delivered anywhere later; only Ganny's expires, because hers is tonight."
    },
    {
      "schema": 1,
      "id": "b-comm-1",
      "type": "beat",
      "title": "1 — In the dust: a Surveyor thanks them",
      "parent": "f-commission",
      "order": 20,
      "rev": 7,
      "tags": [
        "act1",
        "session2"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "They have just fought monsters in front of ten thousand people, and the first thing the government does is walk over and be delighted with them. It is the warmest reception any of them has ever had, and it is being conducted by something that is not a person.",
        "read_aloud": "\"Ten minutes ago this was a fair. The grass is gone — it is mud and trampled sugar and paper flags pressed flat, and there is a smell of hot fat still coming off a stall nobody has gone back to turn off. Somewhere behind you a bell is ringing and nobody is answering it. And over all of it is the sound of ten thousand people calling names, which does not sound like screaming at all. It sounds like a crowd looking for its coats.\n\nOne of the paper people is coming toward you, and it is smiling. It has to arrange the smile first — the creases move, and then the expression arrives, a half-second late, the way a word arrives in a language you are still learning. It is very tall up close, and it is made of one piece.\n\n‘You stood,’ it says. ‘Ten thousand of you, and four stood. Do you know how rarely that happens? I have written it down. I have written all of it down.’\n\nIt looks at each of you in turn, and it says your name — and none of you has told it your name.\"",
        "env": "• THE SURVEYOR UP CLOSE — very tall, and made of one piece. No seam, no join, nothing stuck on anywhere. It arranges the smile first and then the expression arrives, about half a second late.\n• ITS VOICE — unhurried, warm, and very slightly too loud for the distance, like somebody who learned volume out of a book.\n• WHAT IS NOT THERE — no bodies, and no blood. People were taken, not killed, and nobody has said that out loud yet. Let a player be the one to notice.\n• UNDERFOOT — churned mud, crushed sugar, paper flags pressed flat, and grain-lanterns still glowing in the muck.\n• AROUND THEM — survivors sitting down wherever they stopped. Somebody laughing much too loud, because that is a thing people do.\n• LIGHT — bright mid-afternoon, and the day has hours left in it, which feels wrong.",
        "if_they": "…ask how it knows their names, it is delighted to explain: it wrote them down, of course, that is what it is for, and it produces the page and shows them. Nothing is hidden and that is what makes it unsettling.\n\n…are hostile or suspicious, it is not offended in the least. It says that suspicion is reasonable after a day like this one, and offers the rooms anyway, and means it.\n\n…ask about the boy at the tower, it says it is very sorry and that the count is being taken and that they will be told. It will not be told. Nobody follows up. That is deliberate and should pass without comment.\n\n…ask what it wants, it says: nothing tonight. Tonight they should sleep somewhere warm. That is true.",
        "outcome": "The party is invited, as a token of the Ministry's gratitude, to be guests at [[loc-ossuary|the Keystone]] — the finest house in the city — for as long as they care to stay. A runner will bring word in the morning. Then it bows, and goes back to writing down faces.\n\nIT DOES NOT END THE AFTERNOON. There are hours of daylight left and the party is now the most famous thing in Dunlath — go on to [[b-comm-dusk|beat 2]]."
      },
      "body": "The Surveyor here is [[npc-rector|the Rector of the Set Square]], though it does not say so and is not in ceremonial form. Use the same being tomorrow at the awarding, and let a player be the one to notice it is the same one; a world in which one official handles you personally from the first minute is a smaller and more watched world than one with a cast of thousands.\n\nRun it warm. The temptation is to play the Surveyors cold, and cold is both wrong and boring at a table with children in it. This thing is thrilled with them. It behaves like a proud schoolteacher who happens to be folded out of a great many sheets of something that is not quite paper, and the horror is entirely in the geometry and the timing rather than in the manner.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-comm-2",
      "type": "beat",
      "title": "3 — A night at the Keystone",
      "parent": "f-commission",
      "order": 30,
      "rev": 10,
      "tags": [
        "act1",
        "session2"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "Hot water, clean sheets, and more food than any of them has seen at one table, on the worst night the city has had in living memory. Let them enjoy it, and let the enjoying be slightly difficult.",
        "read_aloud": "\"[[loc-ossuary|The Keystone]] is a bridge. It stands on arches right across the width of the concourse, and the whole traffic of the city goes through underneath it, which means the finest house in Dunlath is the thing everybody in Dunlath walks under. Nobody calls it the Keystone. They call it the Span.\n\nTonight every window on both faces is lit, and the concourse below is dark. Hot water, deep as a cart. A bed each. Supper is a whole roast bird apiece, bread still warm, honey, and a bowl of small sharp apples — more food than your family eats at a wedding, and nobody is going to ask you to pay for any of it.\n\nThe window does not shut all the way, and it looks straight down the length of the city. Four floors below and a long way off, people are still calling names.\n\nAnd there is a printed sheet on the table beside the supper, and the ink is new enough to smell, and there is one in every room in the house tonight. RED FLAG BREAKS THE HEARTHSPIRE. Refusers. Enemies of the Accord. Five souls. A reward, and an address.\"",
        "env": "• WARMTH — the floors are warm underfoot and there is no fire anywhere in the building. Nobody who lives here finds that worth mentioning.\n• SIGHTS — every window on both faces lit while the concourse underneath is dark. Marble, deep rugs, and a view straight down the length of Dunlath from one end of the corridor and straight back up it from the other.\n• SOUNDS — the house is very quiet, and under the quiet, faintly, the market still going on beneath the arches. Everything else is outside and four floors down, and the window does not shut all the way.\n• SMELLS — hot water, soap, roast bird, warm bread. Under all of it, coming up through the floor, the smell of a working street.\n• TEXTURE — more linen than any of them has touched in their lives, and a bell-pull beside each bed that genuinely summons a person.\n• THE STAFF — unfailingly kind and a little too attentive, and they have already unpacked everybody's belongings as a kindness.",
        "if_they": "…go back out to help, let them, and let it matter: they can find one person tonight, and it should be someone small and alive and not the one everyone is thinking about. The Ministry does not stop them and notes it approvingly in the morning.\n\n…try to leave the city, the doors are not locked and nobody follows. There is simply nowhere to go and a summons finds them wherever they are.\n\n…search their rooms or ask who packed their things, the answer is that the staff did, they are very sorry, they assumed it would be a kindness. It was a kindness. It is also the second time today somebody has handled their belongings without being asked.\n\n…ask the staff who Red Flag is, they drop their voices without noticing they have done it, and everything they know came off the same sheet an hour ago. By morning they will know it the way people know things they have always known.\n\n…ask whether anybody doubts it, nobody in the building does. There is no dissenting voice in the Keystone tonight and there should not be one.",
        "outcome": "Morning, and it has rained in the night — a low grey wet morning, the first bad weather in a fortnight.\n\nA human runner, sixteen and out of breath, brings four summonses on ordinary paper: their names, the hour, and the address of [[loc-setsquare|the Set Square]]. Nothing folds itself, nothing flaps. The state does not need to be strange when it is simply being obeyed.\n\n📜 THE MORNING FLYER, slid under every door with breakfast. Last night's sheet was the hasty one, and this is the Ministry's morning bulletin. Hand it over as a prop, or let a kid read the headlines aloud.\n\n\"**THE LASTLIGHT BULLETIN**\n*Issued under the Accord*\n\n**HEARTHSPIRE BROKEN.** The tower was broken at its lighting yesterday. It was no accident.\n\n**RED FLAG RESPONSIBLE.** The hand was human and the hand was Red Flag's: refusers of the Accord, enemies of the peace. Persons named on the warrant boards are sought.\n\n**FOLD UNQUIET.** The blight beneath the old Draws runs deeper than was known. Creatures came through. They were met and put down.\n\n**FIVE FALLEN.** Five souls were carried through before the site was secured. Their families will be provided for.\n\n**SITE HELD.** Keep away from the flats until further notice. Lamps and rations are unaffected.\n\n**FOUR TO BE HONORED.** Four citizens who went toward the danger will be honored this morning at the Set Square.\n\n**REWARD.** Bring knowledge of Red Flag, its members or its houses to the Registry. A reward is paid for information acted on.\n\n*The order thanks the city for its calm.*\"\n\nIt reads the way the Ministry always writes: the passive voice, no author, the boy not named, the taken already counted among the fallen, and the heroes honored as a number rather than by name.\n\n🧪 A DELIVERY FROM [[loc-bottles|NINE HUNDRED BOTTLES]]. The shop boy arrives at the Keystone out of breath with a small crate, and also with the ladder, for no reason anybody can establish. These are the two bottles [[npc-merrit|Merrit]] still owed from the field, chosen by him because the party never came up the hill to choose, and they settle the Lastlight debt.\n• POTION OF CLIMBING — for one hour, climb as fast as you walk, with advantage on climbing. Merrit is never wrong, and tonight they step out onto a cliff face. Do not point this out.\n• POTION OF HEALING — drink it, roll 2d4+2, and get that many hit points back.\n\nAND THREE FROM THE CHEAP SHELF BY THE DOOR, which are not the debt.\n• A GOOD BELLOW — your voice is enormous for ten minutes. In the great space, the echo comes back a very long time later.\n• GLOWDROP — you glow, faintly and unhelpfully, for an hour.\n• SAVOR — whatever you eat next tastes of whatever you said out loud.\n\nTHE NOTE, in Merrit's hand. Read it out or hand it over.\n\n\"To the four from the field —\n\nYou were owed two more bottles and you have not been up the hill for them yet. I hear you have a busy day ahead, so I have not waited. I asked myself the three questions on your behalf, and these are the answers.\n\nThe tall one is for climbing. Drink it before you need it, not after. The other is for when somebody is hurt and nobody is coming.\n\nThe little ones are not the debt. The boy put them in when he thought I wasn't looking, and I have let him.\n\nDo not save any of them for a better occasion. There is not going to be one.\n\n— M. Quist, Nine Hundred Bottles\""
      },
      "body": "This beat exists to buy the scene its contrast. The party should be comfortable, fed, and well treated in a building full of light while the city grieves in the dark outside, because that is the arrangement the whole campaign is about, and it is much better felt in a bathtub than explained in a speech.\n\nKeep it short at the table — ten minutes — unless the players want to use the evening, in which case give them the night and let them find somebody.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-comm-3",
      "type": "beat",
      "title": "4 — The Set Square: the walk up, and the awarding",
      "parent": "f-commission",
      "order": 40,
      "rev": 17,
      "tags": [
        "act1",
        "session2",
        "reward"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "The medal scene, played straight, in the most important room in the city. Forty chairs carried into an office that was never meant to hold them, and every person in them is there because these four went toward the monsters.",
        "read_aloud": "THE ESCORT. \"There is one of the paper people waiting at the bottom of the stairs, and it is not the tall ceremonial sort from the canyon rim. This one is plain — no fan, no crown, nothing pleated for show — and it is holding a tablet and a stylus the way a man holds a clipboard he has held for twenty years. You have seen this kind before, at the edge of the fairground, writing down faces.\n\n'Good morning,' it says. 'I am to walk you up. It is raining and I have been given an umbrella for you, which I do not think is large enough for four, and I have decided not to raise that.' It waits by the door, patient as furniture, and it will wait as long as they take.\"\n\nTHE WALK. \"The city on the way is wrong in a way that takes a minute to place, and then you have it: the festival is still up. Bunting across every street, garlands on every door, sodden now and dripping. [[loc-rationhall|The Emporium]] is packed to the pillars. And on three corners between here and there, somebody is standing in the rain showing a little drawing to strangers.\n\nAt every crossing a board has gone up overnight, and each one carries a warrant with three names on it that nobody in this city has ever heard, and BY ORDER, FOR THE BREAKING OF THE HEARTHSPIRE along the bottom. People are stopping to read them in the rain.\n\nThen the government quarter, and it is beautiful. White colonnades down both sides of a processional way, fountains running in the wet, plane trees in rows, courtyards opening off courtyards, clerks going between the buildings under oiled cloth.\n\nAnd the whole quarter looks like architecture and is not quite. The colonnades are right, the pediments are right, every corner is exactly a corner — and then you notice the CREASES. Long clean fold-lines running up the face of a building, mostly matched left to right the way a paper boat matches itself. A stair rail folded out of the same piece as the stair. A doorway whose whole surround is one continuous sheet with the wall, pleated into moulding. Nothing is stuck on. Nothing is jointed. Nothing was carried here.\n\nAnd here and there, one crease that does not match: a pilaster with a fold through it that runs off at a slight angle and never comes back.\"\n\nTHE WAY IN. \"The building is full of people and every one of them is human. Clerks come out of doorways to look at you. Somebody starts clapping in the corridor before you have even reached the stairs and you never do find out who, and it follows you all the way up — and there is a whole delegation waiting on the landing, officials in very good coats, two guild masters, somebody from the Lamp Office, all of them wanting to shake your hands and all of them slightly competitive about getting to you first. Not one of them was at the fairground yesterday. Every one of them is completely sincere.\"\n\n🏅 THE AWARDING BEGINS HERE.\n\nTHE OFFICE. \"Then they take you up to the top of the Set Square, and it is not a hall. It is an office — the highest office in Dunlath, and you can feel that in the doorway. Very large, near enough oval, with a great pale desk at the far end, rugs deep enough to lose a coin in, and tall windows down one whole side looking out over the quarter to the tower beyond it.\n\nForty chairs have been carried in for this, which is plainly not what the room is for, and they are full: the people you pulled out of the dust, and the families of the ones you did not. More are standing along the walls. Nobody claps when you come in. They stand up.\n\nThe Rector is waiting beside the desk, dressed differently today, pleated into a great fan of a collar that opens behind its head like a hand of cards. On the desk there are three things and a stack of plain paper.\"\n\n🗣️ THE SPEECH. It comes down off the platform to say it, and it is short, about a minute.\n\n“Before anything else, and then I will be brief.\n\nThere are people sitting in this room because these four went up a field the wrong way. There are people sitting in this room because they did not reach somebody. Both things are true this morning, and I will not pretend the second is the smaller one. Nobody is going to be asked to applaud.\n\nI was on that ground with a pen in my hand, which is what I am for. I wrote down what I saw. I will read four lines of it.\n\n*Jef Blackstone stood in the gap beneath the grandstand with a sword taller than he is, and did not step off it, and I counted the people who went past behind him.*\n\n*Aramil Quingalor loosed twice into a crowd where one miss would have cost a life, and did not miss.*\n\n*Sam Silkweed sent his animal under the stands, where nobody else would go, and it came back with someone.*\n\n*Century raised a voice when the crowd broke, and the crowd turned away from the tear instead of toward it.*\n\nThat is in the record now. It will still be in the record when everyone in this room is a name in it.\n\nYou will each be given three things. A writ, which is permission. A purse, which is wages. And a fold, which is not important at all, and which I made for you myself because I wanted to. Come up when your name is read.”\n\n➕ THE FOUR ITALIC LINES ARE STAND-INS, written from the fight's plan rather than from what happened at the table. Swap each one for what that hero actually did, and read it flatly off the page. SPECIFIC, NEVER GENERAL: “he went left when everybody went right,” never “he was brave.” Mordrin is not in this room; he arrives in Wenna's office afterward.\n\nTHE FOLDING. \"It takes one blank sheet and it does not hurry. Its hands move for about eight seconds, and they never once go back to correct anything, and the room is completely silent while they do. What it holds out to you afterward has your name written inside the fold in a hand that never lifted, and edges like a knife, and it is warm.\"",
        "env": "• WEATHER — it rained in the night and has not stopped. The first bad weather in a fortnight, and the whole city is sodden.\n• THE FESTIVAL, STILL UP — bunting sagging and dripping across every street, garlands going brown on the doors, a carousel nobody has dismantled. Nobody has taken any of it down and nobody has said why not.\n• SOUNDS — rain on oiled cloth, and the fountains in the government quarter running anyway, in the wet, because nobody thought to turn them off.\n• SMELLS — wet stone, wet wool, and bunting starting to go sour.\n• THE QUARTER — white colonnades, plane trees in rows, courtyards opening off courtyards. Long clean fold-lines up every façade, matched left to right — and here and there one that does not match, running off at a slight angle and never coming back.\n• THE RECEPTION — humans everywhere, and it is a celebration. Applause starting in the corridor from somebody they never identify and following them up the stairs; clerks out of doorways; a delegation on the landing in very good coats, warm, sincere, and mildly competitive about who reaches them first. None of these people were at the fairground.\n• AND THEN THE ROOM, WHERE THE APPLAUSE STOPS AT THE DOOR — inside are the people they pulled out of the dust and the families of the ones they did not, and those people do not clap. They stand up. Play both receptions and do not comment on the difference.\n• THE OFFICE — deep rugs, warm underfoot, and no fire in it anywhere. Forty mismatched chairs carried in for this, and the sound of forty people getting to their feet at once.",
        "if_they": "…talk to the escort, it is chatty, precise, and good company. The weather, the quarter, how long it has held this post, whether it enjoys the work.\n\n…refuse the honors, the Rector accepts this with real grace, sets their share aside, and says the offer does not expire. It genuinely does not. Nothing in this scene requires them to accept anything.\n\n…ask what the fold is made of, the Rector says: paper. It is telling the truth and the truth is not reassuring.\n\n…try to open a fold on a living thing, it will not close. It simply refuses, gently, the way a door refuses. The Rector, if present, says only that this was thought best.",
        "outcome": "Three gifts, given one hero at a time, by name, in front of the room.\n\nTHE BADGE. A Writ of Search, folded from one blank sheet in a single unbroken motion that takes about eight seconds and never doubles back. It carries their name inside the fold.\n\nWHAT IT DOES, AND TELL THE PLAYERS THIS PLAINLY, because a tool they do not know they have is not a tool. It opens every checkpoint, gate and rope line in the city — and it is also A LICENCE. Shown to an ordinary person it carries the authority of a minor official: a porter moves the cart, a clerk opens the ledger, a landlord lets them up the stairs, a guard steps back and apologizes. Nobody in Dunlath argues with paper.\n\nWHAT IT DOES NOT DO. It does not compel, it does not work on anybody who outranks it, and it has never needed to do either. It is not magic and there is nothing to roll — it is permission, and permission is the most powerful thing in this city.\n\nIt is a leash, and the fact that it is genuinely useful is exactly what makes it one. A lent authority is an authority that can be recalled.\n\nTHE PURSE. A month's wages each, in coin, counted out loud. Concrete, unglamorous, and more money than two of them have ever held.\n\nTHE FOLD. One each: a stiff pale card the size of a hand, which opens along creases into a deep case that holds far more than the card could, and closes back to a card. It must be opened and closed by hand, and it will not close on anything living. Nobody explains why that rule was necessary."
      },
      "body": "This is the beat the children came for, so give it the full ceremony: names read out, the room standing, the Rector coming down off the platform to hand each thing over personally. Do not undercut it. The scene is only worth anything later if it is worth something now.\n\nThe folding itself is the spectacle, and it is worth slowing down for. A Rector at work is meant to be seen — that is the entire point of the ritual grade — so describe the hands and the eight seconds and the fact that it never goes back to correct anything, and let a player ask to watch closely. They can. It is happy to be watched.\n\nON THE FOLD AS AN ITEM. No dice attach to it. It is a pocket that holds a great deal, it is delightful, and it will quietly teach the table that this world folds space as a matter of course, which is the cosmology arriving as a toy rather than as a lecture.\n\nTHE WALL THAT USED TO BE ON THIS WALK HAS MOVED. Joby moved THE FOLDWRIGHT LIVES to the morning after the commission, so that Mordrin is walking with the party when they pass it, and it now opens [[b-wreck-1|THE WAY IN, beat 1]]. The warrant boards stay here, on the walk up.\n\nWHO COLLECTS THEM, AND WHY IT IS NOT THE RECTOR. The escort is a plain, low-grade Surveyor with a tablet — the same sort the party watched writing down faces at the edge of the fairground. [[npc-rector|The Rector]] is an extremely senior official and does not fetch people from hotels, however well the city thinks of them; it meets them at the top of the building, where it already is.\n\n⚠ DM ONLY, AND NEVER SPELLED OUT TO THE PLAYERS. A revoked writ is not torn up and not handed back. It unfolds itself, and it becomes a bird, and it flies away. Nobody has told the party this and nobody is going to. Save it for the day it happens in front of them.\n\n🗣️ HOW TO RUN THE SPEECH. Ninety seconds, and it is worth every one of them.\n\nIT ADDRESSES THE FAMILIES FIRST, not the heroes. That is the harder choice and the decent one, and it is why the room stands rather than claps.\n\nTHE FOUR LINES ARE THE POINT, AND THE ONES IN THE READ-ALOUD ARE STAND-INS, because only you were at that table. Swap them for what happened, and read them off the page, flatly, in the order the names are read. The Rector compliments specifically rather than generally — never that somebody was brave, always that they went left when everybody else went right — so a general line is a wrong line.\n\nONE SENTENCE DOES DOUBLE WORK: “it will still be in the record when everyone in this room is a name in it.” Said warmly, as reassurance, by something that will still be filing when all of them are dead. Do not lean on it and do not pause after it.\n\nAND THE LAST GIFT LINE IS THE WHOLE CHARACTER — it dismisses the fold as unimportant and then admits it made them by hand because it wanted to. It is genuinely fond of them, and the fondness is what the leash is made of.\n\nIF THE TABLE IS RESTLESS, cut the whole thing to: “I was there with a pen. I wrote down what you did. I am going to read it, and then you are going to be given three things.”",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-comm-4",
      "type": "beat",
      "title": "5 — The commission and the lie",
      "parent": "f-commission",
      "order": 50,
      "rev": 14,
      "tags": [
        "act1",
        "session2",
        "red-flag"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "They are offered a job by the most powerful institution in the world, and they are told who to blame. One of those two things is false, and it is not the one they will doubt.",
        "read_aloud": "\"'Five people went through that seam,' the Rector says, 'and they are alive, and they are not coming back on their own. We would go in after them ourselves. We cannot. There are only so many of us — there have only ever been so many of us — and we have not been able to make more since the world stopped moving. So the work that is done in this world by hands is done by human hands, and it has been that way since before your grandmothers.'\n\nIt lets that sit.\n\n'What we are forming is a task force. Human, small, sanctioned, and paid. You would be the first four names on it.'\"\n\nTHE NAME, and it must be unmistakable — say it close to as written:\n\n\"'You will have heard it in the street by now,' the Rector says, 'and I would rather you heard it here as well, plainly, so that nobody has to guess at what is being asked of them.\n\n'The Hearthspire did not fail. It was broken. A cell calling itself Red Flag — refusers left over from the Fence War, who kept the old banner when the movement furled it — put a hand into the lighting, in order to break the Accord and put this world back to war. There are not many of them and they are not fools. Five people are on the far side of a seam this morning because of them, and one of those is a child.\n\n'We are not asking you to hunt anybody. Four people do not hunt anybody, and it is not what you are for. We are asking you to bring back anything at all that shows a human hand in it.'\n\nIt says all of this the way one reports weather, and then it waits, courteously, in case they have questions.\"",
        "env": "• THE SAME ROOM, MINUTES LATER — and the staff are already carrying the forty chairs back out around them while this conversation happens. They are not listening. This is their fourth trip.\n• SOUNDS — chair legs on stone, rain on tall windows, and the Rector's voice, which never once rises.\n• THE DESK — the three gifts are gone off it now. The stack of plain paper is still there, and it is a very large stack.\n• LIGHT — grey wet morning through the windows, and the room is warm and well lit with nothing burning in it.\n• IN THEIR HANDS — the writ, which is warm, and which none of them has quite stopped noticing.\n• THE ROOM'S MOOD — brisk and kind and slightly hurried, the way any office is when the ceremony is over and there is a day to get on with.",
        "if_they": "…ask why them, the answer is honest and slightly chilling: because everyone else ran, and because it was standing there with a pen.\n\n…ask why the order does not go in itself, it says it cannot spare anyone, and that those who go in do not come out. It is telling the truth and it does not elaborate.\n\n…ask why the movement and not the Ministry, it says the searching is theirs and that it is glad they exist. Warmly, and it means it. One line, and then move on — a being explaining its own treaty at length is exposition, and a being cheerfully handing over the one job it cannot do is the whole relationship in four seconds.\n\n…ask what caused the tear, the Rector answers before they have finished asking. The words are in the read-aloud and it is worth saying them close to as written, as settled fact rather than as an accusation.\n\n…ask about the boy at the tower's foot, the Rector says the count is five and does not distinguish among them. It will not name him. Nobody in this building names him all morning.\n\n…ask to see the tear themselves, the Rector says the site is contained. It uses that word and no other, and it is telling the exact truth: containment is being maintained at this moment by members of its own order who will not be leaving. It does not say closed, it is not asked what is at the crown, and it does not volunteer.",
        "outcome": "THE LIE IS NOW ON THE RECORD, said out loud by the highest official in the city: Red Flag broke the tower, and the party is asked to bring back anything showing a human hand in it. This is the fourth time they have been given the name — the crier in the dust, the sheet at the Keystone, the warrants on the walk up — and it is the one that carries a signature.\n\nTHE DIRECTIVE, and it should be as plain as this: 'Five people are on the other side of that seam. Go in, and bring back who you can. My order will open the way for you and hold it while you are inside, and that is the whole of what we are able to do.'\n\nTHEN IT WALKS THEM DOWNSTAIRS ITSELF. The searching belongs to the movement — it says so in one line and does not explain the history — so the highest official in the city takes four strangers down a flight to a junior clerk in the smallest office on the corridor, and is perfectly cheerful about it. That walk states the whole relationship and nobody has to describe it. See [[b-comm-5|beat 6]]."
      },
      "body": "KEEP THE DIRECTIVE SIMPLE. Go in, bring back who you can, we will open it and hold it. That is the entire brief and it should take fifteen seconds. Everything about who is allowed to do what stays in the walk downstairs, where it is shown rather than said.\n\nWHY THE LIE IS THE RIGHT ONE. The criers give the disaster to the fold itself first — an old wound, an unquiet crease, nobody's fault — which is where the world's cosmic anger has always been sent and which explains nothing while sounding like it does. This is the operational version, issued to people who are actually being sent somewhere, and it does a job a nameless crease cannot: it makes the candle houses radioactive, so that every grieving person in the city walks toward Green Fields — which the occupation owns — instead of toward Red Flag, which it does not. It is recorded in CAMPAIGN.md §3 as standing practice.\n\nWHAT THE PARTY NOW BELIEVES. That there are terrorists, that the terrorists made the hole, and that they have been hired to help clean up after them. They will carry that for several sessions, and they will carry it while traveling with a man who has been reading a dead friend's field book and can no longer make the numbers work.\n\nDO NOT WINK. The Rector is not smirking, and it is not lying in the sense it would recognize. It has been given an account of the disaster by its own leadership and it is passing that account on. Everything else in the room is true: the five, the offer, the pay, and the fact that its order cannot spare a single one of itself to go in.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-comm-5",
      "type": "beat",
      "title": "6 — Wenna's office, and Mordrin",
      "parent": "f-commission",
      "order": 60,
      "rev": 12,
      "tags": [
        "act1",
        "session2"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "A junior clerk in the smallest office on a very grand corridor holds the one power the beings who run the world signed away and cannot take back. Nobody in the room mentions this, least of all her.",
        "read_aloud": "\"Across a courtyard in the rain, into a lesser building, down a corridor of very large doors — and hers is the last one and the smallest. GREEN FIELDS · OFFICE OF SEARCH, on a card in a brass frame built for something longer.\n\nBeside her door there is a cork board, and it is the only shabby thing on the whole corridor. It is layered in paper inches deep — slips and petitions pinned over slips and petitions, going back years, the ones underneath gone brown. Nothing on it looks like it has ever been taken down.\n\nInside: one room, a kettle going, mismatched chairs, and nine people in a space meant for four. Half of them have the look you saw all over the fairground yesterday, which is the look of somebody counting a room to see who is missing.\n\n[[npc-wenna|Wenna Ash]] is standing on a chair pinning a paper to the wall, and the paper is a list of names, and it is not finished. When she sees you in the doorway she gets down so fast she nearly goes over.\"",
        "env": "• THE CONTRAST — a corridor of enormous doors, very quiet, very polished, and hers is the last one and the smallest. A card in a brass frame built for a much longer name.\n★ AND THE BOARD OUTSIDE HER DOOR — a shabby cork board on that wall of polished doors, layered inches deep in petitions that were handed to an office and never claimed by one. THIS IS [[unans-index|THE UNANSWERED]] and it is how side work reaches the party for the rest of the campaign. Point at it once. Do not sell it. If somebody takes a slip, nothing whatsoever happens, because nobody has ever taken one before.\n• INSIDE — one room, nine people in a space meant for four, mismatched chairs, and a kettle going that somebody keeps having to move so people can get past.\n• WARMTH — bodies and the kettle, not the floor. Nobody has thought about it; the party might.\n• SOUNDS — too many people talking at once, rain on one window, and underneath it the enormous quiet of the grand offices on the other side of the wall.\n• SMELLS — wet coats, tea, and paper. A great deal of paper.\n• THE WALLS — the list of names she is pinning up, unfinished. Older lists underneath it, layered, going back years, and nobody has ever taken one down.\n• THE PEOPLE — volunteers rather than staff. Somebody's mother. Somebody's brother. Half of them have the look the party saw all over the fairground, which is the look of somebody counting a room to see who is missing.",
        "if_they": "…tell her the Ministry named Red Flag, she goes quiet, and then she says carefully that she has heard the name and that she does not know, and that the people she has met who went that way were not monsters, they were just tired. It is the first crack of light in the whole scene and she does not know she has opened it.\n\n…ask why her and not the Ministry, she gives the true answer, warmly and with pride: the right of search belongs to the movement, it was bought with the Accord, and it is the only thing in this world that human hands may do without asking.\n\n…ask what happens if she says no, she laughs, because it has never once occurred to her to say no to somebody volunteering to go in. Then she stops laughing, because she has just realized it is a real question and that the answer is nothing at all would happen. Nobody would make them go.\n\n…ask how they get back, she answers like somebody who sends expeditions out every week, because she does: you come back the way you went. The way stays where it was opened, the order holds it, and you walk back to the spot where you arrived and go through. She says it is the one rule every expedition is taught first, and that the people who do not come home are almost always the ones who wandered too far from their door.\n\n…ask about the boy at the tower, she says she does not know his name either, and that she is sorry, and that she has been trying since last night to find out. She has been. Nobody will tell her.",
        "outcome": "SHE SIGNS THEM ONTO THE ROLL, and this is the actual moment the party joins something. Their names go on a movement's list in her own hand, and the writ in their pocket becomes usable on the only door it was never going to open by itself.\n\nTHE ASSIGNMENT is the tear site, tomorrow morning. Not the tower — there is nothing in the tower. The ground at its foot is where the world came open, the order will open a way there and hold it, and the party goes in and brings back who they can. She sends the paper across that afternoon so they are expected. Nobody is being sent anywhere false.\n\nMORDRIN ARRIVES. Every expedition under the right of search carries a liaison to keep the record; it is in the Accord. Theirs is Mordrin Fipplezepple, Brandon's gnome wizard (see [[ref-party|▶ THE PARTY]]). His family's firm, the Gilded Wheel, arranged the posting because it wants to know what fortune lies inside the creases. Wenna has his posting on her desk. Bring him in through the door, then hand him to Brandon to introduce himself.\n\nThey leave employed by [[npc-wenna|Wenna]], paid by the Ministry, and accompanied by the liaison the Accord sends with them, every strand of it handed over as a kindness. Then [[f-wreck|THE WAY IN]]."
      },
      "body": "SHE IS PROUD OF THE OFFICE and will say so unprompted: the movement has a door inside the Ministry's own walls, which she reads as human hands finally at the table. She is not naive to be proud of it. She is simply looking at it from underneath.\n\nGIVE THE PARTY THE VERB HERE. This is the first thing in two sessions that is not handed to them — she has to put their names down, and she is allowed to want a reason first. Let them give her one. Whatever they say is the closest thing to a stated motive this campaign will have for a while, so write it down.\n\nMORDRIN IS A PLAYER CHARACTER, SO BRANDON RUNS HIS ENTRANCE. Do not reveal or hint at Red Flag. He reports to a Red Flag contact and will report on the party, but he is sizing them up before recommending them, and they do not know. That secret is Brandon's to play. His first real moment is on the walk out, at THE FOLDWRIGHT LIVES; see [[b-wreck-1|THE WAY IN, beat 1]].",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-comm-6",
      "type": "beat",
      "title": "7 — The woman and the boy",
      "parent": "f-commission",
      "order": 70,
      "rev": 6,
      "tags": [
        "act1",
        "session2",
        "payoff"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "The whole scene has been officials being kind to them in warm rooms. This is thirty seconds on a cold step with two people nobody arranged, and it is the only part of the day anybody at the table will remember in a month.",
        "read_aloud": "\"There is a woman sitting on the steps outside, and she has been there a while, because the stone is dry under her and wet everywhere else. There is a small boy with her, five or so, holding something in both hands. She stands up when she sees the badges.\n\n'They said you're the ones going in,' she says. 'They said there's a list.'\n\nThe boy comes forward on his own, without being told, and holds up what he is carrying. It is a paper bird. It is grubby and it has been held very tightly and one wing is bent. 'The tall one made it,' he says. 'At the fair. Before.'\"",
        "env": "• OUTSIDE, AND SMALL — after an oval office with forty chairs in it, this is two people sitting on a step. Let the scale drop all at once.\n• THE STONE — wet everywhere except the patch she is sitting on, which is dry, and which tells you exactly how long she has been there without her saying so.\n• LIGHT — the rain has eased and it is brightening, and the whole city is steaming slightly.\n• SOUNDS — ordinary. Carts, a crier a street away, somebody's shop shutter. The day going on, which is the point.\n• THE BIRD — grubby, gone soft at the folds from being held, one wing bent where somebody gripped it too hard. It does not flap. It has not flapped in a while.\n• THE BOY — five, clean, in clothes somebody dressed him in carefully this morning.",
        "if_they": "…take the bird, the boy is enormously relieved and goes back to his mother. Give the actual folded prop to whichever player took it, and do not explain it.\n\n…ask what she wants, she says the thing she came to say: please bring back my son. And then, because they are strangers and she has to, she says his name.\n\n…ask why she is not inside with the families, she says she tried. She is not on the list of families. Nobody has put her son on any list, because nobody wrote his name down, because he was not with his family when it happened — he was at the front, in his best shirt, carrying a glass case.\n\n…promise her anything, let them. Write it down. Campaigns are made out of promises made on steps.",
        "outcome": "The party learns the name of the boy from the tower's foot, from his mother, on a step, after watching him be taken — and they learn that in a building full of officials counting to five, not one of them said it.\n\nThe woman is [[npc-sela|Sela Orrin]]. The small boy is her surviving son, Rab. The taken one is [[npc-finch|Finch]]."
      },
      "body": "HOW TO PLAY IT. Do not signpost it. The party is walking out of a good morning, employed and decorated, and this happens on the way to the street. Keep it under a minute of real time and do not add music to it.\n\nThe bird is the whole design. The Ministry gave them a badge that opens doors, coin, and a folded case that holds more than it should. A five-year-old gives them a bent paper bird that does nothing at all, made by the same hands that made the badge, on a day when it was still just a toy. Nobody has to point out the difference, and nobody should.\n\nUSE A REAL PROP. Fold one before the session and hand it across the table. It will end up in a dice bag and it will still be there in Act Three.\n\nWHY IT LANDS. Because the party watched this boy die — or thought they did — before anybody told them who he was, and because they have spent a whole morning being thanked by people who never once said his name. The theme of this campaign is a state that grieves in numbers, and this is the entire argument delivered in four lines by a child with a broken toy.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-ossuary",
      "type": "location",
      "title": "The Keystone — the Ministry's hotel",
      "parent": "f-locations",
      "order": 120,
      "rev": 4,
      "tags": [
        "act1",
        "city"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A single building thrown clean across the width of the concourse, wall to wall, standing on a row of arches big enough to take two carts abreast. Underneath the arches is where the city goes about its business — stalls in the shade of them, porters cutting through, the noise of the market coming up through the floor of the place.\n\nAbove the arches, six floors of tall windows on both faces, so that a guest looks straight down the length of Dunlath in one direction and straight back up it in the other. The piers are hollow and hold the cellars.\n\nOn the night the party stays, every window on both faces has a sunsalt lamp burning in it, which on any ordinary night is the most expensive sight in the city and on this one is obscene — and the people it is obscene in front of are directly underneath.",
        "who_is_here": "Human staff, all of them, scrupulously kind and slightly frightened of the guests. Ministry visitors, contractors, and the occasional Green Fields delegate, who are put on separate floors by a management that regards this as simple good manners rather than politics.\n\nUnderneath, in the arches, an entirely separate world that has nothing to do with the hotel and pays it no attention: a permanent market in the shade, and a great deal of traffic that has been passing through this building's legs for longer than anybody has been staying in it.",
        "hidden": "The register. Every guest since the Accord is in it, in a fair hand, and the ledger for the last fifteen years has three pages that have been very neatly removed. Nobody on the staff will admit to knowing anything about it, and one of them is lying out of fear rather than loyalty."
      },
      "body": "The Keystone earns its place by being genuinely lovely on the worst night of the city's life, which is the whole arrangement of this world reduced to one building: the occupation is warm, it is generous, it keeps its lamps lit while the street is dark, and it is very glad you came. Play the comfort straight and let the players feel however they feel about it.\n\nWHAT IT IS, PHYSICALLY, and it is worth the moment because nothing else in Dunlath is shaped like it. THE HOTEL IS A BRIDGE. It spans the concourse wall to wall on a row of enormous arches, and the whole traffic of the city goes through underneath it all day — carts, porters, hawkers, the market. The finest house in Dunlath is the thing every person in Dunlath walks under.\n\nTHE CITY CALLS IT THE SPAN. The Ministry calls it the Keystone and so does the brass over the door, and nobody outside the building has used that name in conversation in living memory. Let an NPC say the Span and let a player be the one to work out they mean the same place."
    },
    {
      "schema": 1,
      "id": "loc-setsquare",
      "type": "location",
      "title": "The Set Square — the Rector's hall",
      "parent": "f-locations",
      "order": 130,
      "rev": 5,
      "tags": [
        "act1",
        "city",
        "surveyors"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "The government quarter, and the handsomest thing in Dunlath after [[loc-wintergarden|the Glasshouse]]: white colonnades down both sides of a processional way, fountains, plane trees in rows, courtyard opening off courtyard. At the head of it, the Set Square — a public square that is a perfect square, and a building on its north side that is the same square stood upright, which is where the name comes from and which the city finds funnier than the order does.\n\nAnd the whole quarter looks like architecture and is not quite. The colonnades are right, the pediments are right, every corner is exactly a corner — and then you notice the CREASES. Long clean fold-lines running up the face of a building, mostly matched left to right the way a paper boat matches itself. A stair rail folded out of the same piece as the stair. A doorway whose whole surround is one continuous sheet with the wall, pleated into moulding. Nothing is stuck on. Nothing is jointed. Nothing was carried here.\n\nAnd here and there, one crease that does not match: a pilaster with a fold through it that runs off at a slight angle and never comes back.",
        "who_is_here": "Human clerks on the lower floors, doing real and useful work with real and useful courtesy. The ritual grade above.\n\nAt the top, the office of [[npc-rector|the Rector of the Set Square]] — the highest office in the city, and an OFFICE: very large, near enough oval, with a great pale desk, rugs deep enough to lose a coin in, and tall windows down one side looking out over the quarter to the tower beyond. This is the room the city is actually run from, and being called to it is the local equivalent of being called before a head of state.\n\nAnd across the courtyard, in a lesser building, at the end of a corridor of much larger doors: GREEN FIELDS · OFFICE OF SEARCH, which is [[npc-wenna|Wenna Ash]] and a kettle. The permitted rebellion has a desk inside the building it petitions, and nobody on either side finds that strange.",
        "hidden": "The creases that do not match are NEWER than the ones that do. The quarter was folded true, and something has been very slowly folding it wrong ever since. A mason will tell you, if asked, that they patch a crease every few years and there are more of them now than when he started."
      },
      "body": "Give the party the walk before the ceremony. Children notice a building with no worn step faster than adults do, and the creases are the cheapest possible way to teach the table what these beings actually are: not cruel and not cold, but incapable of leaving anything unfinished — and working in a material nobody here can name."
    },
    {
      "schema": 1,
      "id": "npc-rector",
      "type": "npc",
      "title": "The Rector of the Set Square — the one who is delighted with them",
      "parent": "f-npcs",
      "order": 50,
      "rev": 8,
      "tags": [
        "act1",
        "surveyors"
      ],
      "leadsTo": [],
      "fields": {
        "who": "The Rector is a Surveyor of the ritual grade, the senior official at the Set Square, and the party's first named Surveyor. It congratulates them in the dust after Lastlight, folds their badges and their Writ of Search at the awarding, and gives them the commission with the Ministry's account of Red Flag, so it is their handler at the top of the ladder for the whole of Act One. It is warm, specific with its praise, and impossible to dislike, and that is its importance: the table has to like it, so that the first time it folds a street shut with people on it, which is planned for Act Two, the table is genuinely disturbed. It believes the account it gives them, and the one thing it hides is that Dunlath is not the first place people have been taken from.",
        "looks": "Tall, narrow, and folded out of a great many sheets of something between paper and porcelain, layered deep, with every fold oriented along one central axis down through its body. Its face is a pattern of creases and it builds an expression before it wears one, so every smile arrives about half a second after the moment that earned it. In the hall it wears the ritual grade: a great pleated collar that opens behind its head like a hand of cards.",
        "wants": "For the world to be finished, which it understands as the kindest thing that could possibly be done for anyone, and in the meantime for the five people in that seam to be brought home. It wants the second thing sincerely and will spend real money on it.",
        "voice": "Warm, precise, and thrilled by competence. It compliments people specifically rather than generally — not that they were brave, but that they went left when everyone else went right. It never raises its voice, never threatens, and has genuinely never needed to.",
        "secret": "It has no personal secret at all, which is the interesting thing about it. It passes on the Red Flag account because that is the account its leadership gave it, and it has not examined it, in the way that a decent officer does not examine the Ministry's press. The only thing it is hiding is that Dunlath is not the first. It knows that people have been taken the same way from other places, and that the Ministry has not said so anywhere."
      },
      "body": "The party's first named Surveyor, and their handler at the top of the ladder for the whole of Act One. It should be warm, personally attentive, and impossible to dislike, because a table that likes it will be genuinely disturbed the first time it folds a street shut with people on it — which is scheduled for Act Two.\n\nRun it in both appearances of [[f-commission|THE COMMISSION]]: it is the Surveyor who congratulates them in the dust in [[b-comm-1|beat 1]], out of ceremonial dress, and the officiant who folds their badges in [[b-comm-3|beat 4]]. Let a player notice it is the same one. A world where one official takes a personal interest in you from the first minute is smaller and more watched than a world with a cast of thousands, and the children will feel that without being told.\n\nIts own name for itself is a fold rather than a sound — a precise gesture of the hands — and it will teach a hero to make it, badly, if asked. It is enormously pleased to be asked.\n\nWHAT IT DOES NOT DO (settled 2026-08-27). It does not run its own errands. It does not fetch people, deliver messages, or leave its own building for anybody's convenience, and public esteem does not change that — four decorated strangers are still four strangers. A plain tablet-carrying Surveyor walks the party up in [[b-comm-3|beat 4]]; the Rector is waiting at the top, where it already was.\n\n⚠ WORTH A RULING: it does appear personally in the dust at the fairground in [[b-comm-1|beat 1]], which is either the exception that proves it — a catastrophe at its own ceremony is where a senior official turns up — or a contradiction to fix. Joby's call.\n\nWHAT IT FOLDS FOR THEM, and it is worth knowing it is the one doing it personally: the Writ of Search, one blank sheet, eight seconds, never doubling back. That writ is a licence as much as a key — see [[b-comm-3|the awarding]] — and it is the warmest, most useful, most companionable leash anybody has ever been handed.",
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "npc-sela",
      "type": "npc",
      "title": "Sela Orrin — the woman on the steps",
      "parent": "f-npcs",
      "order": 60,
      "rev": 5,
      "tags": [
        "act1",
        "taken",
        "haunted"
      ],
      "leadsTo": [],
      "fields": {
        "who": "Sela Orrin is [[npc-finch|Finch]]'s mother. She appears on the steps outside the Set Square at the end of THE COMMISSION, for under a minute, with her five-year-old Rab, and she says Finch's name, which no official said all morning. She exists to put a face and a name on the Ministry's count of five, and her importance is that she is the haunted in the making: a mother the party should keep running into, at a Green Fields meeting, at a rope line, and eventually in a dark house with a candle in the window, so that the whole argument of Act One happens to one family in the background. She is exactly what she appears to be, and Green Fields and Red Flag will both come for her.",
        "looks": "Forty, in yesterday's clothes, having sat on a wet step long enough to dry the stone under her. She has a five-year-old with her, Rab, who holds her hand except for the ten seconds in which he does the bravest thing anybody does in this scene.",
        "wants": "Her son back. Beneath that, and harder to give her, she wants somebody official to write his name down, because the count is five and nobody official will say which five, and a boy whose name has not been written down has not, in the only sense the state recognizes, been lost.",
        "voice": "Flat and practical, because she has not slept and has already cried everything she is going to cry in front of strangers. She does not plead. She states the position and waits, and it is much worse than pleading.",
        "secret": "She has no secret and she is not a plant, which the DM should hold onto, because this campaign is full of people who turn out to be something. She is exactly what she appears to be: one of the haunted, newly so, before anybody has reached her. Both Green Fields and Red Flag will come for her, and which one gets there first is worth deciding at the table rather than in advance."
      },
      "body": "Sela exists to put a face and a name on the count. She appears in [[b-comm-6|the last beat of THE COMMISSION]], on the steps, for under a minute, and she says the name of the boy the party watched be taken — [[npc-finch|Finch]] — which nobody in a building full of officials said all morning.\n\nRAB. Five. He carries a paper bird that a Surveyor folded for him at the fair, and he gives it away to a stranger with a badge because he has worked out, in the way five-year-olds do, that this is a thing he can do to help. He does it without being told and without letting go of it easily. Play the bent wing.\n\nWHERE SHE GOES. She should come back. A mother who appears once and is never seen again is a prop, and this campaign has enough of those; a mother the party keeps running into — at a Green Fields meeting, at a rope line, eventually in a dark house with a candle in the window — is the whole argument of Act One happening to one family in the background. Her arc is a standing invitation and is deliberately unscheduled.",
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "f-locations",
      "type": "folder",
      "title": "Locations — the places",
      "parent": null,
      "order": 40,
      "rev": 1,
      "tags": [
        "places"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Every place in the campaign lives here — one sheet each, the single source of truth, no matter how many scenes use it. Scenes point at these sheets with wikilinks, the same way they point at people and creatures.\n\nStart at [[loc-index|▶ WHERE THEY CAN GO]], which lists the city in one screen and says what the party can actually DO at each place."
    },
    {
      "schema": 1,
      "id": "loc-index",
      "type": "note",
      "title": "▶ WHERE THEY CAN GO — Dunlath",
      "parent": "f-locations",
      "order": 10,
      "rev": 12,
      "tags": [
        "places",
        "index"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "places",
          "▶ The city, and what they can do there"
        ],
        [
          "land",
          "The lie of the land"
        ],
        [
          "ifthere",
          "If there is time"
        ],
        [
          "state",
          "The state of the city this week"
        ]
      ],
      "fields": {
        "places": "[[loc-clockface|The Clock Face]] — meet people, leave word, hire a runner. The city's meeting place, by accident.\n[[loc-registry|The Registry]] — look something up. What crossed a road, what came down a tower, who was standing nearby. A writ gets it looked up, and the question goes in a ledger with your name on it.\n[[loc-petition|The Petition Rail]] — formally demand anything at all, including a name added to the count. Every word is filed.\n[[loc-lampoffice|The Lamp Office]] — buy light. The register on the wall does not add up, and nobody has ever added it.\n[[loc-sixtyone|Sixty-One Pairs]] — rummage, one roll each. The first buyer for anything brought back out of a crease.\n[[loc-longtable|The Long Table]] — half the room is dressed as clowns, half as bakers, and they are fighting about it. Food, rooms, every rumor in the city, and a guard company for hire.\n[[loc-wintergarden|The Glasshouse]] — a garden under a glass roof, kept warm by no fire at all. Food, drink, players, a games yard, and dice behind a curtain. Where the party has a good night.\n[[loc-rationhall|The Emporium]] — a covered market the size of a cathedral. Take what your household needs; a clerk marks it on the roll. The porters will not let you carry anything.\n[[loc-bottles|Nine Hundred Bottles]] — potions and remedies. Describe the complaint and a boy goes up a ladder and brings back one specific bottle.\n[[loc-proving|The Proving Floor]] — arms and armor, showroom-style, with a sixty-yard range out the back where they can try anything before buying.\n[[loc-sugar|The Sugar Vault]] — a sweet shop run like a bank. Four hundred numbered drawers and no descriptions.\n[[loc-foldingshop|The Folding Shop]] — commission a toy of anything. It gets the parts you did not say. The paper animals have got out.\n[[loc-ganny|Ganny Marle's Cellar]] — a painted sideshow banner and a coin to see THE IMPOSSIBLE CORNER. Something is coming through it.\n[[loc-scarline|The Scar-Line]] — walk where the canyon was. Their assignment, and the thinnest place in the city.\n[[loc-hearthspire|The Hearthspire]] — the tower, and the wound they watched open. A ring of Rectors stands on the ground at its foot and has not moved since the hour it happened.\n[[loc-olddraws|The Old Draws]] — stand at the rim of a dead one and look down. Hundreds of feet, and you cannot see the floor.\n[[loc-darkwindow|The Dark Window]] — the one unlit window on any street after dark. Knock and be lied to politely.\n\nAlso here, used by [[f-commission|THE COMMISSION]]: [[loc-ossuary|the Keystone]] and [[loc-setsquare|the Set Square]].",
        "land": "West to east: [[loc-olddraws|the old Draws]] on the flats → the Cinder Draw, the last of them, now [[loc-scarline|the scar-line]] → [[loc-hearthspire|the Hearthspire]] standing over the fairground → rising ground → DUNLATH on the height behind its wall. Beneath all of it, the old sunsalt works running east from the Draws and up into the city's undercroft.\n\nFrom the west gate you look DOWN the slope: the tower first, canyon country beyond it, and the town above hanging over the whole business. The city is on the high ground and everything that fed it is below.",
        "ifthere": "Two pieces are written to be dropped when the night has room for them, and they live in [[f-iftime|IF THERE IS TIME]]: [[b-slip|a slip]], which can happen anywhere at all and takes ninety seconds, and [[enc-ganny|the thing in Ganny's preserves]], which is fifteen minutes and is not a fight unless the party insists.",
        "state": "THE CITY IS DUNLATH AND IT IS RICH. The blend to reach for: MEDIEVAL AESTHETICS, the material prosperity of ROME ON STEROIDS, the festive confidence of the GILDED AGE, all run by a totalitarian state. Colonnades, covered markets, fountains, porters with handcarts, crowds in good cloth at public games and feasts. No steam, no factories, no machinery — nothing more advanced than an ancient primitive flintlock, and one of those would be a marvel. This world was folded for plenty and the occupation's case rests on having delivered it. Nobody here is hungry.\n\nWHERE THE WONDER GOES: sunsalt. Heat and light without fire, seeded as hints and never explained — a floor warm underfoot with nothing burning under it, a hall lit with no flame in it, fruit trees under glass in winter. Marvel rather than machinery.\n\nAND THE DARK IS THE UNDERTOW, not the weather. The surface is a confident, wealthy, celebrating city, and the horror surfaces in the cracks — a thing said too courteously, a record being kept, two Surveyors at a corner table who never eat anything — while the table is still laughing at the clowns.\n\nAND THE CITY IS STILL DRESSED FOR A PARTY. Lastlight was a festival — garlands, bunting, stalls, a fair — and the disaster arrived in the middle of it, so none of it has come down. Decorations across every street going slowly brown. A carousel nobody has dismantled. Half-struck stalls. The correct image is a city in party clothes with a hole in it, not a city in mourning, and the decorations are the single fastest way to put that on the table.\n\nIt is the week after. The Cinder Draw was formally closed with garlands, so the best-paid trade in the world ended on a Tuesday and nobody has a job. Five people are officially missing, and the number is right. What nobody official has said is whether it has ever happened anywhere else. The price of a lamp has doubled, which is the first limit anyone in Dunlath has met in living memory. The warrants are still up on the boards with three names on them that nobody has ever heard, and nobody has been arrested. The town overhead hangs where it has always hung."
      },
      "body": "HOW TO USE THIS. The party has no assigned business in the city except the errand [[npc-wenna|Wenna]] gave them, so this list exists to be pointed at. When they say \"what's around,\" read them three or four of these and let them pick.\n\nNothing here is a quest chain. Each place is a room with something to do in it, and two of them hold a thing that matters later — [[loc-lampoffice|the Lamp Office]] register and the hoard in [[loc-ganny|Ganny's cellar]] — which the party can walk straight past without losing anything. Both are written so that noticing them is a reward and missing them costs nothing."
    },
    {
      "schema": 1,
      "id": "loc-clockface",
      "type": "location",
      "title": "The Clock Face — the meeting place",
      "parent": "f-locations",
      "order": 20,
      "rev": 4,
      "tags": [
        "city",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "The face of the fallen clock tower lies in the middle of a street it is far too large to be taken out of — twelve feet across, glass gone, the numbers still legible, one hand snapped and the other bent. It came down through three roofs and the city has quietly given up on moving it. Bunting from the festival is still strung across the street above it, and somebody has run a line of it down to the clock and tied it off on the number nine.\n\nCHILDREN HAVE TAKEN THE CLOCK. There are six to ten of them on it at any hour, they have built a fort into the works, there is a rope ladder, and they charge adults a button to climb up. They have rules. The rules are extensive and are explained to anybody who will listen.",
        "who_is_here": "Everyone, eventually. Two honey-cake stalls and a man selling hot roast nuts have set up around the rim within a week, and none of them can be moved on because nobody can work out whose job it is. Runners wait here for work. Notices are wedged into the crack across the face. The tea woman pays the children's button toll every single day without comment.",
        "hidden": "Nothing is hidden here, and that is the point of it. This is the one place in the city where the party can be found by somebody who is looking for them, which will matter more than any secret."
      },
      "body": "WHAT THEY DO HERE. Meet people. Leave word. Hire a runner for a coin. Read the notices, which are mostly people looking for people. If the party needs to be found by an NPC — and over a long campaign they will, often — this is where it happens, and using one place for it every time makes the city feel like a place rather than a set of rooms.\n\nIt is also simply a good place to have a conversation, which a table with children in it needs more of than it needs another room with a door.\n\nRUNNERS, AND THIS IS THE USEFUL PART. A penny hires a boy who will find anybody in Dunlath inside the hour and is weirdly good at it. The party will use this to send messages — and it also runs the other way, which is how a folded slip from [[f-unanswered|THE UNANSWERED]] reaches them wherever they happen to be standing, with no scene needed to deliver it."
    },
    {
      "schema": 1,
      "id": "loc-petition",
      "type": "location",
      "title": "The Petition Rail — where you may say anything",
      "parent": "f-locations",
      "order": 30,
      "rev": 2,
      "tags": [
        "city",
        "registry"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A brass rail outside the Registry, polished to a shine by a lifetime of hands, with a canvas awning over it and a clerk's desk at either end. Anyone at all may take the rail and say their grievance out loud. A human clerk writes down every word, reads it back, thanks them sincerely, and files it.",
        "who_is_here": "The queue, which today runs the length of the street and around the corner. Clerks who are unfailingly kind and slightly hollowed out. A hoarse man near the front who is here every single week and says the same thing: that the Fold is the best thing that ever happened to anybody, and that not one word of that explains why no human sits at any table where anything is decided.",
        "hidden": "Nothing has ever come of a petition. Not one, in a lifetime of them. The clerks do not know this, because each of them only sees their own share, and the filing is genuine — the words go into a real archive that is really kept. It is simply that the archive is where petitions are for."
      },
      "body": "WHAT THEY DO HERE. Formally demand anything, and be taken completely seriously. The most useful thing a party can do at this rail in Act One is get a name added to the count of the missing, which is exactly what [[npc-sela|Sela Orrin]] cannot do on her own and what the party's badges make possible in an afternoon.\n\nIt works, slowly, and it costs nothing, and every word said at the rail is written down with the speaker's name on it. Let that sit without comment.\n\nThe queue is its own resource: it is enormous, everyone in it is angry and talking, and it is the best place in the city to hear what people actually think. A man near the front will trade his place for a favor."
    },
    {
      "schema": 1,
      "id": "loc-lampoffice",
      "type": "location",
      "title": "The Lamp Office — where the city buys light",
      "parent": "f-locations",
      "order": 40,
      "rev": 6,
      "tags": [
        "city",
        "sunsalt",
        "clue"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "The lampwrights' hall: a stone room off the market with a long counter, and lamps hung in rows on chains from the beams — plain tin ones for a kitchen, and beside them, lit, the ones with shades of colored glass that cost four times as much and that half the street has bought because a neighbor bought one. Spare glass, wicks, grain-lanterns, and the sunsalt itself kept in a locked chest behind the counter and measured out with a spoon.\n\nOn the wall, a slate painted in two columns and chalked up fresh every week.\n\nSince the Draw closed, the price has doubled and there is a limit of one lamp to a household, written on the door in a hand that was angry when it wrote it. It is the first limit anyone in Dunlath has met in living memory and the street is taking it extremely badly.",
        "who_is_here": "A queue that has become a small civilization, because these people have never queued for anything and have decided to do it properly. A man near the front has brought a folding table, a cloth, and lunch. Two women have hired boys to hold their places and the boys have unionized and are now charging double. Somebody is auctioning his position out loud and is up to nine coins. A clerk is doing his best.",
        "stock": "PRICES DOUBLED THIS WEEK and everybody is talking about it. Both numbers are given because the old one is what people quote at you in outrage.\n\n| Item | Was | Now | Note |\n|---|---|---|---|\n| Household cell, one month of light | 2 sp | 4 sp | |\n| Pocket cell, about eight hours | 5 cp | 1 sp | |\n| Lantern, the fitting itself | | 5 sp | One-off, and they last for years |\n| Grain-lantern, paper, one grain, children's | | 1 cp | These are the fairground ones |\n| Standing stone, warms a room, one year | | 4 gp | What a well-off house has under the floor |\n| Lamplighter's pole cell | | not for sale at any price | Issued to the trade only |",
        "game": "THE REGISTER IS PUBLIC AND ANYBODY MAY ASK. That is the toy, and it is free.\n\nTHE RULE: name a household or an address at the counter and the clerk reads out what it has drawn, out loud, from the register. No roll, no fee, no permission. It has always worked this way and nobody has ever thought it strange.\n\nWHAT THEY GET: anybody's consumption, going back years. Who is burning far more than a house that size should. Who stopped drawing anything at all on a particular date. Who has never drawn a single cell — which is what an Unlit house looks like on paper, and which nobody in this office has ever noticed.\n\nDO NOT POINT AT ANY OF THAT. Answer exactly what they ask and let them work out what to ask.",
        "hidden": "THE COLUMNS DO NOT MATCH. The left column is what came down from the Hearthspire this week. The right is what was issued to households. The right is smaller, and not by a little, and the gap has been there every week the board has been kept. The clerk has never added them, because the two columns are two different jobs and nobody has ever asked him to compare them."
      },
      "body": "WHAT THEY DO HERE. Buy light, fuel and spare glass — genuinely useful, and this is also where the Compass Spirit will eat later, so the party will come back.\n\nTHE CLUE, AND HOW TO PLAY IT. The slate is on the wall in plain sight. A player who reads it and does the arithmetic finds a shortfall the clerk cannot explain and is not hiding. Do not push it, do not have anyone react, and do not let the clerk turn out to be in on anything — he is not. If nobody looks at the board, nothing is lost.\n\nWhat it is worth later: this is [[npc-hettie|Hettie Sarn]]'s entire case, sitting on a wall for free. What the Reactors take in has never matched what comes out refined. When she finally opens her ledger and turns it around, a party that read this board already knows she is right, and the scene becomes a confirmation instead of a lecture.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-sixtyone",
      "type": "location",
      "title": "Sixty-One Pairs — the crease-salvage shop",
      "parent": "f-locations",
      "order": 50,
      "rev": 4,
      "tags": [
        "city",
        "shop"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A deep narrow shop with sixty-one unmatched boots hanging from the ceiling on strings, each waiting on a partner that has not turned up. Everything on the shelves came out of a crease at some point: objects that arrived folded and did not entirely open again, half a chair, a kettle that is also a little bit of a different kettle, a pair of spectacles with one lens that shows the room slightly earlier.",
        "who_is_here": "The owner, who buys by weight and sells by the story, and who has never once been through a crease herself and is not curious about doing so.",
        "stock": "NOTHING IS PRICED AND EVERYTHING IS NEGOTIABLE. Whatever the pile gives up, he names a price of a few coppers to a few silver, and a hero who haggles gets it for half. He enjoys being haggled with and thinks less of anybody who does not.",
        "game": "THE RULE: ONE ROLL EACH per visit. Roll a d10 and that is what the pile gives up today.\n\n| d10 | What he digs out | Price |\n|---|---|---|\n| 1 | A boot. Just the one. It is a very good boot. | 2 cp |\n| 2 | Forty feet of sound rope with somebody else's knot in the middle | 5 sp |\n| 3 | A lamp-cell with about an hour left in it | 5 sp |\n| 4 | A key with no lock. He has a whole box and will let them dig. | 1 cp |\n| 5 | A Draw crew's tool nobody can identify. An old Draw hand would know it instantly. | 2 sp |\n| 6 | Spectacles that are somehow right for whoever picked them up | 1 sp |\n| 7 | A water-damaged ledger from an office nobody has heard of. Three pages legible. | 3 cp |\n| 8 | A genuinely good knife, and he knows what he has | 3 gp |\n| 9 | A coat that fits nobody and is warmer than it should be | 8 sp |\n| 10 | Something that came out of a crease and he does not know it. Roll again — it is that, except subtly wrong, and it is the best thing in the shop. | he charges the normal price |",
        "hidden": "She pays cash for anything brought back out of a crease, no questions, better than anyone else in the city. She is not an agent of anybody. She simply has the only market for it, because everyone else is frightened of the stuff."
      },
      "body": "WHAT THEY DO HERE. Rummage — give each hero one roll and let them turn up something strange; the stock is a licence to hand out oddities without them being magic items. Buy cheap gear. And, once they start going into creases, SELL, which makes this the party's first reliable buyer and gives crease-diving an economy.\n\nThe boots are the point of the shop and worth describing every visit. Sixty-one things that arrived without their other half is the Folding stated as a joke, and a table full of children will start looking for matches.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-longtable",
      "type": "location",
      "title": "The Long Table — the Draw crews' eating house",
      "parent": "f-locations",
      "order": 60,
      "rev": 5,
      "tags": [
        "city",
        "hub",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A handsome, prosperous eating hall — good dark timber, a great hearth, hanging lamps, and one enormous table running the whole length of the room, laid for sixty with proper plates. These were the best-paid workers in the world and they ate like it. Rooms upstairs, good ones. By the door, on a hook, a garland from the closing ceremony that nobody has taken down and nobody will touch.\n\nAND THEN: roughly half the room is dressed as clowns. Full white greasepaint, red noses, the whole business, and several of them are carrying horns and a drum they cannot play. The other half are dressed as bakers — tall white hats, aprons, flour on everything. Along one wall stands a knot of men in mismatched salvaged armor, and one of them is wearing a saucepan on his head, and he is arguing with a baker.\n\nEvery one of them is enormous and still has coal dust in the creases of his hands.",
        "who_is_here": "The Cinder Draw's crews, four days unemployed and retraining at speed, in two factions and a splinter group. THE CLOWNS want to start a circus. THE BAKERS want to start a bakery. Both have already spent money on the outfits, which is precisely why neither can back down. The argument is conducted at full volume across the length of the table and has been running since Thursday.\n\nThe cook has fed all of them since they were apprentices and is the closest thing the room has to a mayor.",
        "stock": "FOOD AND BEDS\n\n| What | Price |\n|---|---|\n| A bowl and bread | 3 cp |\n| The proper dinner, three courses, enormous | 8 cp |\n| Ale | 1 cp |\n| Good wine, by the jug | 4 cp |\n| A bed in the long room, twenty snoring strangers | 2 cp |\n| A real room with a door | 5 sp a night |\n| Travel rations bought outright, 10 days | 5 gp |\n\nTHE RATIONS ARE THE POINT: no roll, no clerk, no limit. This is where the party solves the Emporium.\n\nHIRE, and they are used to being asked.\n\n| Who | Price | Notes |\n|---|---|---|\n| A guide who knows the old workings | 1 gp a day | |\n| Two porters and a handcart | 5 sp a day | |\n| A guard company, six men, out-of-work Draw crew | 3 gp a day | Brave, sober, unemployed since Tuesday, and they will not go into a crease for any money |",
        "game": "THE WAGER BOARD. A slate by the door where anybody may post a bet and anybody may take it. The house holds the money and takes a tenth. It pays out the same day, every time, which is why the room trusts it.\n\nTHE RULE: take a wager, roll a d20 against the number on the slate, and the room watches. Win and you take the stake. Lose and it goes on the slate as a new bet against you, which is how feuds start in here.\n\nPOSTED THIS WEEK (roll a d6 or pick):\n1 · Eat the whole dinner in the time it takes the kitchen to cook another · beat 15 · stake 2 sp\n2 · Carry both porters across the room at once · beat 16 · stake 5 sp\n3 · Name every crew that worked the Cinder Draw, in order · beat 18 · stake 1 gp · nobody has done it\n4 · Get the clowns and the bakers to sit at one table · beat 17 · stake 3 sp · and the whole room will help or hinder\n5 · Hold a full jug at arm's length while the room counts to fifty · beat 14 · stake 2 sp\n6 · Out-sing the woman by the fire · beat 16 · stake 4 sp · she is very good and she is extremely gracious about losing\n\nTHE COSTUME WAR runs under all of it and never resolves. Half the room is dressed as clowns and half as bakers, both are adamant they were here first, and any hero who takes a side is immediately and permanently a hero to one half of the room.",
        "hidden": "The hiring board by the kitchen door, which for a lifetime was the busiest board in the city, is empty. Everyone in the room can see it from where they are sitting, and nobody is looking at it."
      },
      "body": "WHAT THEY DO HERE. Eat extremely well, sleep upstairs, and hear absolutely everything — this is the rumor hub, and any news the party needs can arrive at this table without contrivance.\n\nHOW TO PLAY THE ROOM. The argument stops dead when strangers walk in. Then both factions immediately try to recruit the strangers, at once, over each other. A party that takes a side will be hugged. A party that refuses to take a side will be pursued to the door. Do not explain the joke — it is a room full of enormous filthy men in clown makeup shouting about pastry, and it explains itself from the doorway.\n\nTHE MEN IN ARMOR. A dozen or so, in breastplates cut from ore-cart panels and helmets with the lamp brackets still bolted on, and one saucepan. They think both factions are being ridiculous and want to form a guard company. Unlike the other two, they can actually do the job: these are people who spent thirty years inside the exact canyon the party has been sent to walk the rim of, and they know it better than any map exists for. THEY ARE HIREABLE, cheaply, and they will take it desperately seriously. Four more names the party becomes responsible for.\n\nTHE FAST FAVOR. The cook's brother is at [[loc-petition|the petition rail]] again, several drinks in, working up to saying the thing that gets a man written down, and she would like somebody to walk him home. Five minutes, no dice unless the party wants them.\n\nWHAT IS UNDERNEATH. Nobody in this room has any idea what to do and all of them are doing something. The garland is still on the hook. Play the comedy completely straight and do not undercut it with a sad beat; the sadness is already in the costumes.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-rationhall",
      "type": "location",
      "title": "The Emporium — everything, under one roof",
      "parent": "f-locations",
      "order": 70,
      "rev": 6,
      "tags": [
        "city",
        "registry",
        "affluence"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A covered market the size of a cathedral, and the proudest building in Dunlath. A vaulted stone roof on two ranks of pillars, a fountain at the crossing, and light coming down from high windows onto more goods than a person can take in at one look: cloth, boots, salt, oil, timber, rope, knives, cook-pots, saddlery, hides, honey, apples in barrels, lamps, and a whole aisle of nothing but bells.\n\nGarlands from the festival are still wound round every pillar. The floor is warm underfoot. There is no fire anywhere in the building and nobody remarks on it.",
        "who_is_here": "Half the city, in good cloth, because the Emporium is somewhere to be seen as much as somewhere to go. Stallholders and their apprentices shouting across the aisles. A physician's stall near the fountain with a real surgeon at it and no queue. And porters — dozens of them, in green, with handcarts — who are the most determined people in Dunlath.\n\nAt the door sits a clerk with the roll, who marks down what each household takes.",
        "stock": "NOTHING HERE IS BOUGHT. Everything on the roll is free, and a clerk marks what you take against your household. That is the whole system and it works, which is the point of it.\n\nON THE ROLL\n\n| What | Per household, per month | Notes |\n|---|---|---|\n| Bread and meal | As much as you can eat | Nobody has ever been refused |\n| Salt, oil, dried fish, apples, root vegetables | Unlimited | |\n| Preserved rations, travel | 10 days per person | THIS is the one with a limit |\n| Cloth | One bolt | Plain colors free, dyed costs money |\n| Blankets, pots, brooms, crockery | One of each | Replaced when broken |\n| Soap, candles for a shrine, needles and thread | Unlimited | |\n\nNOT ON THE ROLL, and this is what sends the party elsewhere:\nRope, tools, lamp-cells, weapons, armor, anything in quantity, anything dyed, anything anybody would call nice. The roll feeds a household. It does not equip an expedition.\n\nTHE FRICTION, and use it: four heroes drawing ten days' rations each is FORTY DAYS and that is four households' worth. The clerk is apologetic, immovable, and will suggest they come back next month. A writ does not help. Buying it outright at the Long Table does.",
        "hidden": "The roll is a census. Every portion drawn, every yard of cloth, every visit to the physician goes down under a name with a date, in the open, in front of the person concerned, because the record is exactly what makes the fairness real and auditable. It is the most honest institution in the city and it holds a complete history of everyone in it."
      },
      "body": "WHAT THEY DO HERE. Get anything they need, in comfort, for nothing — a citizen's portion is a right rather than a favor, and taking it is the ordinary business of a Tuesday. The party equips here. The surgeon by the fountain is excellent and free, which is where a hurt party goes.\n\nTHE JOKE, visible from the door: THE PORTERS WILL NOT LET THEM CARRY ANYTHING. A porter takes a sack out of a hero's hands mid-sentence and puts it on his cart. Refuse, and a second porter is fetched to assist with the difficulty. Leave, and three of them follow the party through the streets with their shopping, at a respectful distance, and are still behind them an hour later. They will carry a drawn sword. They will carry the party's lunch. Losing them is a real problem the players have to solve, and rudeness does not work on them even slightly.\n\nWHAT IT COSTS. Their injuries are on the roll with dates, and so is everything they took and where it went. Nothing comes of this in Act One. It comes up in Act Two, when somebody produces the dates and asks where they were.\n\nWHY IT MATTERS NOW. This is why [[npc-tobin|Tobin]]'s hands are worth more than they look. A party that decides on its own that it would rather not be written down has understood the occupation better than a speech could teach them, and they will have decided it inside a beautiful building that was nothing but generous to them.\n\n⚠ OPEN QUESTION FOR JOBY. Whether this is plenty administered as a right of citizenship or a rich market with its supports dressed as service is undecided. The Emporium reads as either and nobody in Dunlath could tell you which.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-wintergarden",
      "type": "location",
      "title": "The Glasshouse — the great hall of pleasures",
      "parent": "f-locations",
      "order": 75,
      "rev": 4,
      "tags": [
        "city",
        "affluence",
        "comedy",
        "hub",
        "sunsalt"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "The single most extravagant building in the world, and everybody in Dunlath will tell you so within a minute of meeting you. A hall the size of a barn-field roofed in GLASS — thousands of leaded panes in an iron frame, which in a world where a good window is a wealthy man's boast is a wonder people travel to stand under.\n\nUnder it, a garden that has no business existing: fruit trees in tubs, vines up the pillars, flowers out of season, all of it kept warm through the winter by a floor that is warm underfoot with no fire under it anywhere. Long tables, a kitchen at one end going all day, casks along the wall, a raised floor where players and singers work in shifts and never stop, and lamps that burn without flame.\n\nEvery garland from the festival is still up and there are fresh ones.",
        "who_is_here": "Everybody, loudly, at all hours. Families in the afternoon, crews at night. Servers at a run. A doorkeeper the size of a wardrobe who is extremely polite. Jugglers, a bear that is very obviously a man in a bear's hide and is beloved anyway, and a fire-eater who is not permitted indoors and works the door instead.\n\nChildren run free in the garden and the games yard, and are absolutely not allowed behind the curtain at the back, which is of course the only part any child wants to see.",
        "stock": "FOOD, DRINK AND A BED\n\n| What | Price | Notes |\n|---|---|---|\n| Supper, and it is very good | 1 sp | |\n| A jug of anything | 3 cp | |\n| A room upstairs | 8 sp a night | The best beds in Dunlath and they know it |\n| The bath house, an afternoon | 2 sp | The water is hot and no fire heats it |\n| A place in the garden for the day, with a chair | free | This is why the city loves it |",
        "game": "EVERYTHING IS ONE d20 AGAINST A NUMBER. A copper to enter unless said otherwise.\n\nSKITTLES, down the long alley · beat 12 · 1 cp to play\nWIN: three coppers. Beat the house champion — an eleven-year-old girl who will take anybody on — and it is 1 sp and the room applauds. She wins on a 14 or better.\n\nRING TOSS over the horns of a very patient goat · beat 15 · 1 cp\nWIN: a paper flower, and the goat is yours for the evening. People take the goat seriously. The goat does not.\n\nARM-WRESTLING THE DOORKEEPER · beat 17 · free\nWIN: your drinks are free all night and he tells everyone. He goes easy on children and loses to them theatrically, which they should be allowed to enjoy.\n\nTHE LONG SLIDE, the glasshouse's polished floor with a run-up · beat 10 · free\nWIN: nothing at all, and every child in the building joins in within two minutes. Fail and you go into a tub of fruit trees.\n\nDICE BEHIND THE CURTAIN · adults only, and the doorkeeper means it · stake what you like\nWIN: double. Beat 13 to win a round, and let them play as many rounds as they like.\nTHE HOUSE STILL WINS OVER A NIGHT and the dice are honest. A hero who works out why has learned something true about the whole world.",
        "hidden": "Nothing sinister, which in this campaign is restful. Two things are worth knowing. The floor is warm because there is a sunsalt stone in the undercroft the size of a loaf, and it cost more than the glass did. And the dice behind the curtain are honest and the house still wins, and a hero who works out why has learned something true about the whole world."
      },
      "body": "WHAT THEY DO HERE. Eat, drink, sleep upstairs, and — mainly — PLAY. This is the room where the boys act instead of listen, so stock it with more than they can get through in a night. Everything is one d20 against a number and nothing needs a new rule:\n\n• Skittles down the long alley — beat 12. The house champion is an eleven-year-old girl and she will take anybody on, for money.\n• The ring toss over the horns of a very patient goat — beat 15.\n• Arm-wrestling the doorkeeper — beat 17, and he goes easy on children in a way he thinks is subtle.\n• Climbing the greased pole for the ham at the top — beat 14, and everybody in the hall stops to watch.\n• Guessing which of three cups, run by a man who is cheating — beat 20, because he is cheating.\n\nBEHIND THE CURTAIN. Dice, and the party is grown and rich enough to be let through. One roll, win or lose, no systems — the point is the room, not an economy.\n\nWHY IT EXISTS. Dunlath had no tavern and the campaign had gone entirely somber. This is the room that proves the world is worth saving. Give the party a good night here EARLY, so everything that happens afterward has something to be measured against.\n\nTHE UNDERTOW, played light. There is one table in the corner where two Surveyors sit among the noise, quite still, not eating or drinking anything, watching the room with evident pleasure. Nobody minds them. They come most nights. Mention them once, do not explain them, and go back to the clowns.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-foldingshop",
      "type": "location",
      "title": "The Folding Shop — a Surveyor that makes toys",
      "parent": "f-locations",
      "order": 80,
      "rev": 5,
      "tags": [
        "city",
        "surveyors",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A single small room off a side street with a workbench and stacks of plain paper, and it is no longer tidy, because the animals got out. There are paper birds on every rafter, dozens of them, shuffling and resettling. A paper horse has been walking into the same wall for a week. A paper dog follows every customer to the door and stops dead at the threshold, every time, and looks up. A fish is doing lengths of the room near the ceiling. Everything for sale costs one coin.",
        "who_is_here": "A Surveyor, which is not on Ministry business and is not stationed here. It keeps the shop because it likes to. It is delighted to be visited and is very good with children, allowing for the half-second delay on every expression.",
        "stock": "| Commission | Price | Ready when |\n|---|---|---|\n| Palm-sized, still — a bird, a mouse, a flower | 2 sp | While you wait |\n| Palm-sized, moving — it flaps, it hops, it opens | 5 sp | While you wait |\n| Cat-sized, moving | 1 gp | Next day |\n| Dog-sized, moving | 5 gp | Three days |\n| Child-sized | 20 gp | A week, and he will want to talk about it at length |\n| A portrait of somebody, folded | 3 gp | Two days, and it is uncanny |\n\nTHEY LAST until somebody unfolds them, which is difficult on purpose and which a paper animal will resist. They are not magic and they take no damage rolls. They are toys, and they are wonderful, and the party will get more out of them than out of most magic items.",
        "game": "THE RULE: describe what you want in ONE SENTENCE. He builds exactly that — and adds one thing you did not ask for, every single time, and he does not think of this as a flaw.\n\nWHAT IT ADDED (roll a d6, or pick):\n1 · It has your face. Slightly. Enough that other people notice before you do.\n2 · It has an extra pair of legs, and they work, and it is much faster than it should be.\n3 · It is hollow, and something rattles inside it, and he will not say what.\n4 · It is wearing something — a tiny hat, a collar, a coat — that nobody mentioned.\n5 · It is a matched pair. You asked for one. There are two, and they stay together.\n6 · It does one thing on its own, once a day, at the same time each day. Decide what at the table and never explain it.\n\nHE IS A SURVEYOR and he is the same hands that fold the writs and the birds at the fairground. He is delighted by children and works cheaply for them.",
        "hidden": "It keeps the coins in a jar and has no use for them whatsoever. It does not know what it is saving them for and finds the question interesting when asked. Ask it what it does when the shop is shut and it says, truthfully, that it folds. It has stopped trying to catch the birds and is not troubled by any of it."
      },
      "body": "WHAT THEY DO HERE. Commission a toy. Describe anything at all and it will fold it while they wait, in one unbroken motion, for one coin — and it will get the parts right that they did not describe, because it was listening to how they said it rather than what they said. A hero who asks for \"a dog\" gets their own dog, the one from when they were small, and will not be able to explain how.\n\nThis is where the bird in [[b-comm-6|Rab's hands]] was made, at the fair, the day before.\n\nHOW TO PLAY IT. Warm, generous, and slightly too accurate. The horror in the Surveyors is never cruelty; it is that they are better at knowing you than you are comfortable with, and they use it to be kind. A table that loves this shop is a table that will feel Act Two properly.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-ganny",
      "type": "location",
      "title": "Ganny Marle's Cellar — THE IMPOSSIBLE CORNER, one coin",
      "parent": "f-locations",
      "order": 90,
      "rev": 11,
      "tags": [
        "city",
        "wrinkle",
        "clue",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A sideshow run out of a house. A painted banner nailed across the whole front of the building — THE IMPOSSIBLE CORNER, in four colors, with an artist's impression that is wildly inaccurate — a lamp over the door, and a boy on a box outside doing the patter.\n\nOne penny gets you six steps down into the cellar and a look through a hand-sized hole in a partition. Behind it the corner does not meet itself: the far wall sits about two feet further off than it has any business being, and there is a draught coming out of it that smells of somewhere else. It is a good trick and it is only a trick.\n\nThe rest of the cellar is preserves — shelves of them, floor to ceiling, a lifetime of them — and one rank of those shelves stands on a hatch in the floor.\n\nBELOW: a ladder, a gallery, and then the chamber. Cut stone, prop timbers, a spoil heap, a tipping cart still on its rails, and an old hoist. The seam face at the far end is gray and dead in exactly the way the fenced pockets out on the flats are dead, and the air in front of it does not sit right.",
        "who_is_here": "[[npc-ganny|Ganny Marle]], eighty, in a good hat, apparently uninterested in what the wrinkle is and extremely interested in the coin — which is a performance she has been giving for a very long time. The boy outside is her grandson, he is on commission, and he knows nothing at all, including about the hatch.\n\nDIRECTLY ACROSS THE STREET: her neighbor has painted a bigger banner — A BETTER HOLE, HALF PRICE — and he does not have a hole. He has never had a hole. The banners have been escalating for a month and both of them are running out of wall.",
        "game": "THE LOOK · 1 cp · six steps down and a look through the partition. No roll. Everybody pays, including the party, and she will not waive it for badges.\n\nSPOTTING THE TRICK · no roll either. Any hero who says they want a proper look at it gets to work it out — the mirror, the paint, the pipe. Do not hide it and do not make them roll for it; it is far better as a thing the party catches her at.\nWHAT SHE DOES WHEN CAUGHT: she is delighted. She has been running it for years, the Ministry has been down those steps and written NOVELTY on a form, and she will tell them so with some pride.\n\nTHE REAL BUSINESS IS UNDER THE FLOOR and it is not a game. It runs as [[enc-ganny|the weak point, and what came through it]], and it happens at night.\n\nTHE BANNER WAR, across the street, free, and it never resolves. He does not have a hole. He is now advertising two. Any hero who gets involved on either side has made a friend and an enemy for the rest of the campaign.",
        "hidden": "GANNY MARLE IS RED FLAG, and she is infrastructure rather than a believer. She keeps a door onto the road: the hatch under her cellar shelves opens into the old sunsalt works, which run sealed and unmapped under the whole city, and for a long time the underground has used them to move paper, parcels and occasionally people without ever setting foot in a street. She receives, and she passes on, and she makes arguments to nobody. That is deliberate — it keeps her likeable, and it leaves [[npc-hettie|Hettie Sarn]] as the one who puts the case.\n\nTHE CREASE IS A SEPARATE MATTER AND SHE KNOWS EXACTLY WHAT IT IS. Red Flag has known for a long time that the worked-out chamber holds a weak point, and has been working toward opening it, because a door into the fold is the one thing that movement actually wants and cannot get. THE GOBLINS GOT THERE FIRST, from the other side. So the thing her people have been carefully working toward is now standing open at intervals, with monsters coming out of it into her road, and she cannot tell anybody.\n\nWHY SHE HAS NOT ASKED RED FLAG FOR HELP — the question the party will ask, and three answers all true at once.\n· THERE IS NOBODY TO SEND. Red Flag is bookkeepers, couriers and candle houses. It has an eighty-year-old with a ledger and a clerk who will not draw the mace on his own belt. It does not have fighters, and a party that later joins it ought to already know that.\n· ASKING IS THE ONE THING SHE CANNOT DO. To report it is to report that her node is compromised, and a compromised node gets closed — and closing this one closes the road under half the city.\n· AND NOT TONIGHT OF ALL NIGHTS. The name went out with the criers this evening and there will be warrants by morning. Every person she might have called is going to ground on the one night she needs somebody.\n\nSO SHE ASKS THE PARTY, AND SHE IS NOT SETTLING. Four armed strangers who fought monsters in public this morning can walk into any street in this city tonight and nobody will ask them a single question. They are better than anything Red Flag could have sent her.\n\n⚠ SHE DOES NOT LET ON, AND NOT FOR A LONG TIME YET. Her cover is that she found the tunnels after the goblins came the first time and does not know what they are; the four tells that give her away are on [[enc-ganny|the encounter sheet]] and they are meant to be caught. She deflects VISIBLY BADLY rather than well, because she is eighty and not a professional. A party that leaves thinking she is a nice old lady with a pest problem has been given nothing; a party that leaves certain she knew more than she said has the thread, and she never admitted anything.\n\n⚠ UNRULED: whether the crease is still widening on its own, as against only when something opens it."
      },
      "body": "WHAT THIS PLACE ACTUALLY IS, in the order the party finds it out.\n\nFIRST, THE ATTRACTION IS A SWINDLE. THE IMPOSSIBLE CORNER is a mirror, a forced-perspective paint job and a draught off a length of pipe, and it has been for years. One penny, thank you very much. Any hero who asks for a proper look works it out, and Ganny is not remotely embarrassed to be caught — she has been caught before, by the Ministry, which came down, looked, wrote NOVELTY on a form, and never came back.\n\nSECOND, THERE IS A HATCH IN THE CELLAR FLOOR, under a rank of preserve shelves. Beneath it is a ladder, and beneath that the old sunsalt works: a sealed, unmapped road running east from [[loc-olddraws|the Draws]] and up under the whole city. Her story is that she found it after the goblins came the first time and has no idea what it is.\n\nTHIRD, AND FURTHER IN, THERE IS A WEAK POINT. In a chamber where a crew once cut a seam out and took everything in it, the fabric is thin, and something on the far side has been working at it. That is where [[enc-ganny|the fight]] happens and it is not in the cellar at all.\n\nKEEP THOSE TWO THINGS APART. The tunnels are a road under a city. The crease is a hole into the fold. They have nothing to do with each other except that the road is how you get to the hole — and the party is very likely to conflate them, which is fine and which Ganny will not correct.\n\nWHY THE FAKE IS THE BEST COVER IN THE CITY. The whole street reads as two old frauds escalating at each other with banners, and the Ministry's own doctrine says a wrinkle that size is a surface fault rather than a door. Nobody looks twice at a joke, and nobody investigates a thing they have already decided is impossible — and nobody at all has thought to ask what is under the floor.\n\nTHE BANNER WAR ACROSS THE STREET never stops being funny and now does real work. Her neighbor genuinely does not have a hole. He is now advertising two.\n\nWHY THIS PLACE EXISTS. It is cheap, it is weird, it is exactly the sort of thing children ask to go back to — and it quietly establishes that there is a road under Dunlath, which is the fact half of Act One is going to lean on.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-scarline",
      "type": "location",
      "title": "The Scar-Line — where the canyon was",
      "parent": "f-locations",
      "order": 100,
      "rev": 5,
      "tags": [
        "city",
        "act1",
        "assignment"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "A line in the earth, arrow-straight, miles long, where until the morning of the lighting there was a channel dropping hundreds of feet with bridges across it and refinement towers built down its walls in tiers. All of that is inside the line now. On one side of it the grass is one green. On the other side it is another. A stream runs up to the line and does not quite meet itself on the far bank. A crow flies across and skips.\n\nIt is the newest thing in the world and it looks like it has always been there, which is the part people cannot stop staring at.",
        "who_is_here": "People, walking out to look at it the way people visit a grave — Draw families mostly, standing at the line and not saying much. No fence, no guard, and no ceremony now the garlands are down.",
        "hidden": "Where the stream fails to meet itself is the thinnest place in the city, and a hero who follows the water rather than the line will find it. It is not a way in. It is proof that a way in is possible, and it is the strongest argument the party can carry back to anybody."
      },
      "body": "WHAT THEY DO HERE. Nothing is assigned here (changed 2026-08-14 — the errand to the scar-line is cut, and the party goes to [[loc-hearthspire|the tower]] instead). This is somewhere they can wander to on their own, and it rewards an hour without asking for a single roll.\n\nWHAT IT ACTUALLY IS, for the DM only and not yet for the table: a portal site by the book's own definition, since a stream that does not meet itself across a join is two things that should line up and do not. Nobody has taught the party that portals exist and nobody should, here. It is a loaded gun left on a table now and fired a very long way down the line.\n\nWHAT THEY GET NOW. The stream, the two greens, and the crow, and the beginnings of a theory about where the fold is thin."
    },
    {
      "schema": 1,
      "id": "loc-olddraws",
      "type": "location",
      "title": "The Old Draws — the workings that came before",
      "parent": "f-locations",
      "order": 104,
      "rev": 1,
      "tags": [
        "city",
        "sunsalt",
        "act1"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "Channels cut into the flats west of the tower, straight as a ruled line, running for miles. Not trenches — they drop hundreds of feet, sheer, and from the rim you cannot see the floor. Hard edges, stepped ledges down the sides, ramps, bridges spanning the gap, and refinement towers built into the walls in tiers going down into the dark.\n\nAll of them dry, dead and silent. Worked out generations ago and never filled in, because nothing in the world is big enough to fill them.",
        "who_is_here": "Nobody. A rope fence in the places nearest the road, mostly ignored. Children dare each other down the first two ledges and no further. Somebody has painted a line and a number on the wall of the nearest one, a long way down, and nobody knows who or when.",
        "hidden": "At every Draw retired before the Cinder, THE GRAY STOPS DEAD AT THE RIM, level as a tide line, the year that working closed. No blight has ever been known to do that. [[npc-hettie|Hettie Sarn]] has the dates."
      },
      "body": "WHY THEY ARE HERE. Scale, mostly. Standing at the rim of a dead one is how the table understands what was taken out of this world to light it, and it is free — no encounter, no roll, just a place to stand and look down.\n\nBENEATH THEM: the old sunsalt works. Galleries, sluices and lifting shafts running east from the Draws and up into Dunlath's undercroft, which is how the city was fed for two hundred years before [[loc-hearthspire|the Hearthspire]] was raised. Sealed at both ends, unmapped, and entirely still there.\n\nMention the works once and move on. It is a road under the city for whenever this campaign needs one."
    },
    {
      "schema": 1,
      "id": "loc-hearthspire",
      "type": "location",
      "title": "The Hearthspire — the tower, and the seam",
      "parent": "f-locations",
      "order": 105,
      "rev": 6,
      "tags": [
        "city",
        "act1",
        "tear",
        "assignment"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "Not one shaft but a works: fat smooth cylinders and arches banded together at the base, clean pipework curving between them, stepped galleries around the outside — and out of the middle of it one spire going up and up to a crown. All of it white stone and something like porcelain. No soot, no rust, nothing weathered anywhere on it. It was finished for the ceremony and it gleams.\n\nIt stands on the flats below the city with the fairground at its foot and the canyon country behind it. The crown is broken open and it is still lit. The wound runs the whole height of the face, top to bottom, down to the small door at the base that was built to take one offering.\n\nThe ground around the foot of it is the part nobody can look away from. From the rope line you can watch a bird fly into that ground and take a very long time to come out the other side.",
        "who_is_here": "A ring of Rectors standing on the ground at the tower's foot, evenly spaced, facing outward, in shifts that change without a word. They have been there since the hour it happened. Outside them a human cordon of bored guards, and outside that a steady trickle of people who have come to stand and look, and a woman selling hot nuts to them, because this is Dunlath.",
        "hidden": "The ring is not guarding the tower. It is holding the ground, because time and distance came apart around the base and have not gone back, and holding it is the only thing anybody can do — repair would need slack and there is none. So the ring is permanent, and it is being paid for out of a population that cannot make more of itself. Every Rector standing in that field is one that is never doing anything else again."
      },
      "body": "WHY IT MATTERS. This is where the tear happened, where five people went, and where the party goes in. [[f-wreck|THE WAY IN]] is the whole of it. Nobody enters the tower and there is no reason to — the way through is in the ground at its foot, and the order opens it for them.\n\nWHAT A LOOK FROM THE ROPE LINE GETS THEM, no roll required: the crown is still lit, and nobody official has said one word about that. The ring has not moved. And the ground at the base does something to everything that crosses it.\n\nTHE WORD THE MINISTRY USES IS CONTAINED. Never closed, never healed, never repaired. It is a status rather than a claim about the world, and it happens to be entirely true."
    },
    {
      "schema": 1,
      "id": "loc-darkwindow",
      "type": "location",
      "title": "The Dark Window — the one unlit house",
      "parent": "f-locations",
      "order": 110,
      "rev": 3,
      "tags": [
        "city",
        "red-flag"
      ],
      "leadsTo": [],
      "fields": {
        "looks": "After nightfall every window on every street in the city burns sunsalt, because light is the gift and the gift is free and refusing it would be strange. On any long street there is one window that does not. Behind the glass there is a small honest yellow flame of a kind most people in this city have never seen, and would not recognize as fire if asked.",
        "who_is_here": "Whoever answers the door: polite, unhurried, and frightened in a way that is easy to miss. They will say they have run out of lamp oil and that it is being seen to, and they will not invite anybody in.",
        "hidden": "It is a tallow candle. Tallow is not illegal and never has been — it is simply archaic, a thing the world has almost forgotten how to make, and no authority has ever thought to look for a house that refuses the gift rather than demanding more of it. The dark window is not a signal. It is an argument, addressed to nobody, and it has stayed safe for a generation precisely because nobody has worked out what it means."
      },
      "body": "WHAT THEY DO HERE. Notice it, which costs nothing and requires no roll — any hero who thinks to count windows on a dark street finds one. Then knock, if they like, and be lied to politely.\n\nHOW TO SEED IT. Mention one unlit window, once, in passing, on a night when the party is walking home from something else. Do not draw attention to it. Do not have anybody watch them from it. If they ask, the answer is lamp oil, and the door closes.\n\nWHEN IT PAYS OFF. Whenever you want. The party will meet Red Flag properly through [[npc-tobin|Tobin]] and eventually [[npc-hettie|Hettie Sarn]], and on the day somebody finally explains what an Unlit house is, a table that has already knocked on one will get there a beat ahead of the explanation.\n\nDO NOT let any authority investigate a dark window. The moment somebody in the Ministry decodes it, the whole arrangement collapses and Red Flag stops being able to exist in plain sight.\n\nWHAT THE PEOPLE BEHIND THAT WINDOW BELIEVE, once the party is ever told: that the Foldwright lives. A prisoner somewhere no road goes, or in hiding, or working still inside the creases — they argue about which and they paint the same three words regardless. It is not a theory, it is the proposition that this arrangement had an author and that an author can be found. They are right that he lives. They are catastrophically wrong about what finding him will get them, and the party will be the ones who have to bring that news back."
    },
    {
      "schema": 1,
      "id": "f-iftime",
      "type": "folder",
      "title": "IF THERE IS TIME — fast pieces",
      "parent": "act1",
      "order": 30,
      "rev": 1,
      "tags": [
        "act1",
        "optional"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Short material to deploy when a session has room and skip when it does not. Nothing in here is load-bearing and nothing in here has to happen.\n\n[[b-slip|A slip]] — ninety seconds, anywhere at all, no preparation.\n[[enc-ganny|The thing in Ganny's preserves]] — fifteen minutes, at [[loc-ganny|Ganny Marle's cellar]], and it plants something worth calling back to."
    },
    {
      "schema": 1,
      "id": "b-slip",
      "type": "beat",
      "title": "THE ONE THAT GOT OUT — a paper animal, loose",
      "parent": "f-iftime",
      "order": 10,
      "rev": 2,
      "tags": [
        "city",
        "side",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "hook": "Ten minutes, no dice needed, drop it into any street at any time. It announces itself from a hundred yards away and nobody has to notice anything subtle.",
        "read_aloud": "\"Somebody up the street shouts. Then a lot of people shout. And then something comes round the corner at knee height, going flat out.\n\nIt is a horse. It is made of paper, it is about the size of a cat, and when it turns you can see it has no thickness at all. Behind it, in order: a man in an apron carrying a broom, three children, a dog having the best day of its life, and a woman shouting that it is HERS and that she PAID for it.\"",
        "env": "• THE STREET — everything stops. Shutters go up, people come out to watch, and somebody is taking bets within about a minute.\n• THE HORSE — silent. That is the one unnerving note in an otherwise silly scene: it makes no sound at all, on stone or anywhere else.\n• IT IS ENJOYING ITSELF — it doubles back, it waits, it lets people almost reach it. This is not a frightened animal.\n• THE CROWD — helpful, loud, and actively making everything worse. At least one adult is taking it far too seriously.\n• THE OWNER — a woman with a receipt, which she will produce, twice.",
        "if_they": "…grab it, they get it, and it goes flat in their hands and slides out between their fingers like a dropped card. No damage and no roll — purely funny.\n\n…corner it, it folds under the door behind it. There is no door in this city it cannot get under.\n\n…get clever — block the street, herd it, drop a coat over it — let that work. Any actual plan should succeed. Reward thinking, not rolling.\n\n…stop chasing it and put a hand out, it comes straight over. It was never running away, it was playing, and nobody in the street had thought of that.",
        "outcome": "The woman gets her horse back. The man in the apron is from [[loc-foldingshop|the Folding Shop]], he is mortified, and he owes them one: a commission of their own, free, of anything they can describe. Do not mention the parts it adds that they did not ask for."
      },
      "body": "WHY THIS ONE. It replaces the old slip, which asked the players to notice something subtle and was therefore dead on the table. This announces itself, needs no setup, and the solution is the opposite of the first thing everybody tries.\n\nTHE REAL PRIZE IS THE PAYOFF — a free commission at the Folding Shop is a toy the party will play with for a whole session.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "enc-ganny",
      "type": "encounter",
      "title": "Under Ganny's cellar — the weak point, and what came through it",
      "parent": "f-iftime",
      "order": 40,
      "rev": 15,
      "tags": [
        "act1",
        "optional",
        "clue"
      ],
      "leadsTo": [],
      "fields": {
        "setup": "[[npc-ganny|Ganny Marle]] asks for this herself, out on the fairground at dusk — see [[b-comm-dusk|THE COMMISSION beat 2]]. Her pitch is a pest problem and nothing more: six jars gone in a fortnight, the lids taken off and set aside neatly rather than broken, and other things besides that she does not itemize.\n\nTHE CELLAR IS NOT WHERE THIS HAPPENS, and that is the surprise of the evening. She takes them down the six steps, past the fake corner she charges a penny to look at, and then drags a rank of shelves off a hatch in the floor.\n\nHER COVER STORY, and she has plainly rehearsed it: the goblins broke into her cellar, and after they left the first time she went looking and found the hatch, and under it these tunnels, and she has no idea what they are. Old workings, she supposes. Nothing to do with her.\n\n⚠ LET IT BE THIN, AND LET THEM CATCH IT. She is eighty and she is not a professional, so the story does not have to hold — it only has to be said out loud. Four tells, and use as many as land:\n· There is a lamp already hanging at the bottom of the ladder, and it has been lit recently.\n· There is a path worn through the dust down there, and it is not goblin-sized.\n· She goes down without needing to see where she is putting her feet.\n· She says DON'T GO LEFT before anybody has asked whether there is a left.\nNobody has to challenge her, and she admits nothing if they do.\n\nWHAT IS ACTUALLY DOWN THERE. The old sunsalt works — canon already runs them east from [[loc-olddraws|the Draws]] and up into the city's undercroft, sealed and unmapped. A gallery, and then a chamber where a crew once cut a seam out of the rock and took everything in it.\n\nAND THE CREASE IS IN THE SEAM FACE. Describe the face before anything happens. The stone is gray and dead in exactly the way the fenced pockets out on the flats are dead. The air in front of it does not sit right. There is dust on the floor beneath it and fresh scrapes all round the rim, dozens of them, all of them small — somebody has been working at this from the other side for a long time.\n⚠ WHY THERE, and it is an inference from canon rather than a ruling: drawing raw sunsalt kills what it is drawn from, so the places that were worked hardest are the places the fabric is thinnest. Ganny's cellar is not special. The chamber under it is.\n\nThen the lamp, and the dark, and the waiting. Twenty minutes of game time.",
        "creatures": "THREE [[cr-snatch-goblin|SNATCH-GOBLIN]] KITS — knee-high, thin, very fast, and frightened of everything. Halve the sheet's hit points to 5 each. They do not want a fight and they will not start one. They want the jam and whatever else is shiny.\n\nONE OF THE THREE CARRIES THE OBJECT and is the one that opens the door. Decide which before you start so you know who is holding it when the shoving begins.\n\nAND THEN, BEHIND THEM, ONE [[cr-tear-ogre|TEAR-OGRE]] — HP 30, AC 13, +5 to hit for 1d8+3, and the Sweep. Use the sheet exactly as written.\n\nTHIS IS THE ONE THAT SHEET WAS BUILT FOR. The party watched a ring of Rectors fold a street shut around one of these at the fairground, from four hundred yards off, and never rolled a die at it. This one is eight feet away in a cellar and NO RECTOR IS COMING. Say nothing about that. Let them arrive at it themselves.",
        "tactics": "THE KITS COME FIRST, one at a time, and for a minute it is exactly the small frightened thing Ganny described. Let the party believe that is the encounter. Let somebody try to catch one.\n\nTHEN THE DOOR GETS MADE, AND THIS IS THE BEAT THE WHOLE EVENING IS BUILT ON. Slow down and describe it in order, because everything the party learns tonight they learn by watching it:\n· One kit takes a knot of something out of a rag — wrong-colored, faintly fizzing, unpleasant to look at.\n· It presses the knot into a socket in a small object it has been carrying.\n· It holds the object against the seam face.\n· The rock does not break. It goes soft, the way a crease goes soft, and then it goes wide.\n· And what comes through is not knee-high.\n\nTHE KIT DROPS THE OBJECT. The ogre shoves past it and the object goes onto the floor, and the kit does not go back for it, because there is now an ogre between the kit and everything. Say it out loud when it lands. The party is meant to see it fall.\n\nTHE KITS STILL DO NOT FIGHT, even now. They scatter, they hide badly, they bolt for the seam, and any one of them can still be taken in a coat or a sack. A party that is gentle with one has it almost tame inside the hour, which children will find far more interesting than a corpse.\n\nTHE OGRE IS SLOW, LOUD AND BENT OVER. It goes for whoever is nearest and it does not think. It is not cruel and it is not clever. It came for food.\n\nIT CAN BE DRIVEN BACK. If it is badly hurt it goes for the seam rather than the ladder, and a party that would rather herd it than kill it should be allowed to win that way. The object stays on the floor either way.\n\nIF THE PARTY IS LOSING, it goes up the ladder. That is the fail state and it is a job for tomorrow, not a defeat tonight.",
        "reward": "THE OBJECT, off the floor. Small enough for a knee-high thing to carry, plainly made by hands that had tools, and used a great deal — worn smooth where it is held. There is a socket in it that the salt goes into, so anybody who watched the kit work knows how it is held and how it is fed, and still cannot make it do anything. See the DOOR field.\n\n⚠ WHAT IT IS AND WHERE IT CAME FROM IS DELIBERATELY OPEN — JOBY'S, TO SETTLE. The document commits to one thing only: IT IS NOT GOBLIN-MADE. Joby, 2026-11-23: it is not a new invention, its use is very limited, and Mordrin may know what it is (see [[ref-search|▶ WHO TAKES PEOPLE]]). That is the hook — the question in the party's hands is not what it does but who gave it to them.\n➕ NOW CANON (CAMPAIGN.md §2, The Folded Tower, 2026-12-03): the folded tower was the home of a hidden follower of the Foldwright, who laid the groundwork for the instruments that use sunsalt, and it is not abandoned, because a servant of the Surveyors runs it now. The rest of this line was the earlier candidate: a wizard's tower that was FOLDED AWAY and used for a long time afterward. Creatures in the zones have been getting sunsalt and worked things out of it, peacefully or otherwise. If the party ever reaches that tower, this object is where the thread started — and it is also where they learn the part of the mechanism they are missing.\n\nTHE TUNNELS THEMSELVES, WHICH ARE WORTH MORE THAN ANY OF IT. The party now knows there is a sealed, unmapped road under Dunlath, that it comes up through a hatch in a sideshow, and that an old woman walks it in the dark without a light. Nothing about that is explained tonight.\n\nTHE HOARD, behind a loose stone in the chamber wall, found whichever way the night went. A magpie's pile of shiny nothing: buttons, three spoons, a bootlace, a brass curtain ring, and a great deal of broken glass.\n\nAND TWO THINGS IN IT THAT DO NOT BELONG.\n\nThe first is something that was on a person at the fairground this morning, and that the party can recognize: a garland ribbon in the Draw's colors, a child's shoe, a lamplighter's brass key. It came from the far side, which means this crease and the tear at the foot of the Hearthspire open into the same place.\n\nThe second is a jar of preserves that is not Ganny's, with a label in somebody else's handwriting. THIS IS THE TUNNELS CLUE, and it is the only one in the room, so put it where they will find it. The goblins have not been staying in this chamber. They have been going up OTHER hatches, in other cellars, along a road somebody keeps clear — which is exactly why Ganny needs this dealt with and cannot say so.\n\nWHAT GANNY DOES ABOUT THAT JAR, and play it badly on purpose. She does not confess and she is not mentioning Red Flag tonight or for a long time yet. But let her deflect visibly rather than well: she answers a question nobody asked, or she says CELLARS before anybody has said there is more than one, and then she stops talking and looks at the jar. A party that leaves thinking she is a nice old lady with a pest problem has been given nothing. A party that leaves certain she knew more than she said has the thread, and she never admitted a thing.",
        "terrain": "SIX THINGS IN THIS CHAMBER CAN BE USED, and the party should find them rather than be handed them.\n\nTHE ROOF IS LOW EXCEPT UNDER THE OLD HOIST. The ogre cannot stand up anywhere but the one spot where the crew used to lift. Everywhere else it fights bent double: it cannot use the Sweep, and anything above its shoulder is awkward for it. Under the hoist it can straighten, and there the Sweep is live. A nine-year-old works this out inside a round and feels like a genius.\n\nTHE PROP TIMBERS — old, dry, and holding the roof up. Pull one and bring rock down on it: beat 13 or it goes prone and half-buried.\nTHE COST, and say it before they do it: whatever the fall lands across is closed. One of the things it can close is the way back to the ladder, and another is the crease.\n\nTHE LADDER — the only way up, narrow, and the ogre cannot follow anybody onto it. Retreat is always available and must never be framed as a failure.\n\nGANNY CAME DOWN, WHICH WAS HER OWN FAULT. She is eighty, she is on the wrong side of the chamber, and she cannot get up that ladder quickly. Getting her onto it is worth more than any damage anybody deals, and it is the moment to hand to whichever hero needs one.\n\nTHE SPOIL HEAP AND THE TIPPING CART — loose rock, and a rusted cart still on its rails. The heap is high ground and bad footing; the cart can be shoved down the rails into something, once.\n\nTHE ONE LAMP, and down here there is genuinely no other light in the world except what comes out of the seam, which is the wrong color. Knock the lamp over and the fight is lit by the crease.\n\nAND THE OBJECT ON THE FLOOR. The kit drops it when the ogre shoves past — see the tactics — and after that it lies in the open with an eight-foot thing standing over it. It is a second objective the whole table can see.",
        "door": "THE PARTY LEAVES THIS CHAMBER HAVING WATCHED A DOOR BE MADE, and that is the prize — not the loot, not the ogre. Three ways to arrive at it, all of them in this room, none of them missable.\n\n▸ KILL IT, AND SEARCH. The object is already on the floor. The ogre carries the spent knot of raw sunsalt in a fold of hide at its shoulder, wrapped in sacking, and where it has been resting the sacking has gone soft and thin and so has the stone it was set down on.\n\n▸ CATCH A KIT, AND SEARCH OR TALK TO IT. Every kit carries a pinch of the same salt tied up in a rag. If they get one calm and try to talk, it will not explain anything, because it cannot — but it will SHOW them. Give it back its pinch and the object and it will put them to a crack in the rock, make a hole the size of a coin, and be enormously pleased with itself.\n⚠ WHETHER A KIT CAN TALK IS UNDECIDED AND YOURS. It works either way: one that manages a few words badly is funnier, one that only gestures is better at teaching by demonstration.\n\n▸ LET ONE GO, AND WATCH IT LEAVE. It works the seam from three feet away with the party standing there — the pinch, the socket, the rock going soft — and it goes through and it is gone. It leaves WITHOUT the object, because the object is on the floor. Which means it will be back for it, and somebody on the other side is going to notice the tool is missing.\n\n★ AND THEN IT DOES NOT WORK FOR THEM, WHICH IS THE REAL SHAPE OF THIS. They can take salt off the creatures. They can charge the object exactly the way they watched it charged — the socket takes the salt, and it plainly takes it correctly. They hold it to the rock, and something happens and then stops: a warmth, a flicker, the face going very slightly soft under their hands and then being stone again. It is not broken. The salt is not wrong. THEY are missing something, and they cannot tell what.\n\nLet them try it as many times as they like and let it fail the same way every time. Do not hint at what is missing. Do not let anybody in the fiction know either.\n\n⚠ WHAT IS MISSING IS DELIBERATELY UNWRITTEN and it is Joby's to settle. THE ANSWER ARRIVES AT THE FOLDED-AWAY TOWER, whenever the party reaches it. Until then this is a locked thing in their pocket, and that is the point of it.\n\n★★ THE PLANT PAYS OFF IN [[b-wreck-2|THE WAY IN]]. When the order opens the ground at the foot of the Hearthspire, one of the Rectors is holding something that looks VERY LIKE the thing in the party's pocket. Nobody says a word about it. Do not underline it and do not let an NPC remark on it — the players will do the work, and what they do with it is up to them.\n\nWHY THEY STILL GO TO THE HEARTHSPIRE, if they ask. Two answers already in the bible: the banished zones are separate cells, so this crease and the tear at the tower do not come out in the same place, and the five went through that one; and the order is HOLDING the tower's way open, which is a service nobody is providing under a cellar. This is not a shortcut. It is a second front, for later, when the Surveyors have stopped being helpful.\n\nAND THEY CANNOT SIMPLY BUY FUEL EITHER. Raw sunsalt is the kind that unfolds, refining is the taming of it, and refining happens only inside a Reactor — every bottle on [[loc-bottles|every shelf in Dunlath]] is the refined, docile, Ministry-metered kind. Nobody sells the raw. It exists inside a tower and inside the fold, and nowhere else.\n\nTHE COST OF THE SECRET, and do not say it out loud. A thing that opens a crease wide enough to let something big IN opens it wide enough to let something big OUT. That is exactly what happened here tonight, under a residential street, to an eighty-year-old woman."
      },
      "body": "THE POINT OF THIS, AND IT IS THE WHOLE POINT. The goblins worked out that the weak point under the city is a way out. The party works out that it is a way in. Everything else here exists to get them to that sentence.\n\nIT MATTERS BECAUSE OF WHAT HAS COME BEFORE IT. Every door in this campaign so far has been opened FOR them — the writ folded for them, the rooms at the Keystone offered, and the way at the Hearthspire opened as a courtesy by four polite beings who then stand there holding it. A door they worked out themselves, under a cellar, is the first thing in this campaign the party owns rather than receives.\n\nTWO SEPARATE THINGS ARE DOWN THERE AND THE PARTY MUST NOT CONFUSE THEM, though they are welcome to try.\n· THE TUNNELS are the old sunsalt works, running east from the Draws and up under the whole city. They are [[npc-ganny|Ganny]]'s road, and they are Red Flag's, and they are how the underground moves without using a street. That is hers and she is not giving it up tonight.\n· THE CREASE is a weak point in the fabric down in a worked-out chamber, and it has nothing to do with the tunnels except that the tunnels are how you reach it. Red Flag has known about it and has been working toward it for a long time, because a door into the fold is the one thing that movement actually wants. THE GOBLINS GOT THERE FIRST, from the other side, and came through — which is why this is now a mess in Ganny's house that Ganny has to clean up.\n\nWHAT HAS ACTUALLY BEEN GOING ON. The jam was reconnaissance. Something small has come through a dozen times, gone up the ladder into a cellar, taken something, and gone back, and nothing whatsoever has happened to it. Six jars of preserves was somebody finding out whether anyone was watching. Tonight they bring the others, they bring the tool, and they bring the thing that eats.\n\nTHIS IS A REAL FIGHT AND THERE IS NO HEALER. [[npc-tobin|Tobin]] has not joined them yet — four level-3 heroes, no cleric, one lamp, and a roof too low for the thing that comes through. Play it straight and lean on the no-death rule. If the whole party goes down they come round on the chamber floor with the crease shut, and an eight-foot thing has gone up the ladder past an eighty-year-old woman and out into a residential street. That is a real cost and it is not a game over.\n\nEVERYTHING HAPPENS UNDERGROUND. Nobody chases anything across Dunlath and nobody goes through the crease.\n\n⚠ THIS IS WHERE §8 Q10 GETS ANSWERED. The bible has always said that opening a portal is the campaign's single most-repeated action and still has no ritual, no verbs and no table business. Raw sunsalt plus the object is that answer, and it is being made here on purpose. See the DOOR field for what the party does and does not get to keep.\n\n⚠ STILL FILED UNDER [[f-iftime|IF THERE IS TIME]] and it is not a fast piece any more. Drag it wherever you want it.",
      "fieldDefs": [
        [
          "setup",
          "Setup"
        ],
        [
          "creatures",
          "Creatures"
        ],
        [
          "terrain",
          "The room, and what can be used"
        ],
        [
          "tactics",
          "Tactics"
        ],
        [
          "door",
          "The door — what they work out"
        ],
        [
          "reward",
          "Reward"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "f-reference",
      "type": "folder",
      "title": "Quick reference — for the table",
      "parent": null,
      "order": 50,
      "rev": 1,
      "tags": [
        "reference"
      ],
      "leadsTo": [],
      "fields": {},
      "body": "Things to grab mid-session. Lists, not reading."
    },
    {
      "schema": 1,
      "id": "ref-names",
      "type": "note",
      "title": "Names — when you need one right now",
      "parent": "f-reference",
      "order": 10,
      "rev": 1,
      "tags": [
        "reference"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "given",
          "Given names"
        ],
        [
          "family",
          "Family names"
        ],
        [
          "signs",
          "Shops, signs and inns"
        ],
        [
          "note",
          "The register"
        ]
      ],
      "fields": {
        "given": "Wenna · Hettie · Sela · Maud · Nell · Bry · Ossa · Tamsin · Annis · Perr · Ivy · Corrin\n\nTobin · Ellum · Rab · Bram · Ivo · Hask · Merrit · Pell · Osric · Wend · Dellow · Corr",
        "family": "Ash · Sarn · Rell · Wick · Orrin · Marle · Delk · Tarrow · Bind · Crale · Hollam · Vane · Quist · Brede · Loom · Skell · Ganty · Pyle",
        "signs": "The Bell and Barrow · Skell & Daughters · The Nine Lamps · Crale's Rope · The Good Hour · Bind the Younger · Tarrow's Salt · The Half Bushel · Pyle's, for Boots",
        "note": "Short, hard, plain, Anglo. One or two syllables. No apostrophes, no invented letters, nothing that sounds elvish. If it would suit a nineteenth-century mill town, it suits Dunlath."
      },
      "body": "Take the next unused one. Cross it off in your own copy."
    },
    {
      "schema": 1,
      "id": "ref-street",
      "type": "note",
      "title": "Dunlath at street level",
      "parent": "f-reference",
      "order": 20,
      "rev": 1,
      "tags": [
        "reference",
        "city"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "see",
          "What you see"
        ],
        [
          "hear",
          "What you hear and smell"
        ],
        [
          "sale",
          "What's for sale"
        ],
        [
          "wear",
          "What people are wearing"
        ],
        [
          "crack",
          "The crack it shows through"
        ]
      ],
      "fields": {
        "see": "Bunting across every street, a month up and going brown. A carousel nobody has dismantled. Half-struck stalls. Lamps burning in daylight because nobody has thought to put them out. Colonnades, fountains, handcarts, litters. The town overhead.",
        "hear": "Hammering, always, somewhere. Hawkers. Somebody practicing an instrument badly. Bells on the hour from three directions, none of them agreeing. Hot fat, honey, wet stone, and the faint mineral smell of sunsalt near a good lamp.",
        "sale": "Honey-cakes, blight-cakes, roast nuts, paper flags left over from the festival at half price, hot pies, ribbons, dyed feathers, small bells, salt in twists of paper, and lamp oil at a price people have started remarking on.",
        "wear": "Good cloth on everybody, because everybody has it. Colors — this is a rich city and it dresses like one. Festival ribbons still pinned to coats a month later, which nobody has decided to stop doing.",
        "crack": "One thing per session, mentioned once and not explained. A Surveyor writing at a corner. A white wagon going out through a gate with nobody watching it. A window that stays dark. A patch of ground where two paving stones do not quite meet."
      },
      "body": "Skim before any city session. Take one line from each field and you have a street."
    },
    {
      "schema": 1,
      "id": "cr-snatch-goblin",
      "type": "creature",
      "title": "Snatch-goblin",
      "parent": "f-monsters",
      "order": 10,
      "rev": 2,
      "tags": [
        "tear",
        "minion"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "10",
        "ac": "12",
        "speed": "30 feet",
        "attack": "+3 to hit, 1d6 damage (small claws, smaller knives)",
        "trick": "The Snatch: instead of hurting somebody, it grabs a person its own size or smaller and drags them 20 feet toward the tear each turn. A grabbed person can twist free by beating 11 — and ANY hit on the goblin makes it drop whoever it is holding."
      },
      "body": "The classic goblin of the bad time, come through the tear sideways — knee-high greed with a sack. It does not especially want to fight; it wants to leave with somebody. Kill-count is beside the point in a snatch-goblin fight: drop-count is the fight. (SRD goblin chassis, reworded and reskinned.)\n\nWHAT THEY CARRY, from [[enc-ganny|the chamber under Ganny's cellar]] onward: a pinch of RAW sunsalt tied up in a rag, and — one per band, not one each — a small worn object with a socket in it that the salt goes into. That is how they open a crease. It is not goblin-made and where they got it is [[enc-ganny|deliberately open]]."
    },
    {
      "schema": 1,
      "id": "cr-crease-wolf",
      "type": "creature",
      "title": "Crease-wolf",
      "parent": "f-monsters",
      "order": 20,
      "rev": 1,
      "tags": [
        "tear"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "14",
        "ac": "13",
        "speed": "40 feet",
        "attack": "+4 to hit, 2d4 damage (bite)",
        "trick": "Hunts folded: it slips through any gap — fence rails, table legs, a panicked crowd — without slowing, and when a packmate stands beside its target, a bitten hero must beat 12 or be knocked down."
      },
      "body": "The wolf from every grandmother's story, wrong in the daylight — it moves the way scissors move, and it looks flat when it turns. It never carries anyone; it herds runners back toward the goblins, which is worse. (SRD wolf chassis, reworded and reskinned.)"
    },
    {
      "schema": 1,
      "id": "cr-tear-ogre",
      "type": "creature",
      "title": "Tear-ogre — the penned one",
      "parent": "f-monsters",
      "order": 30,
      "rev": 4,
      "tags": [
        "tear",
        "heavy"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "30",
        "ac": "13",
        "speed": "30 feet",
        "attack": "+5 to hit, 1d8+3 damage (a fistful of fairground)",
        "trick": "The Sweep: once a round, everything beside it must beat 13 or be thrown 10 feet and knocked down."
      },
      "body": "WHEN ITS HIT POINTS NEAR ZERO, IT IS COWED (Joby, 2026-11-08). It stops fighting to win, cringes, and is open to being intimidated by the party. A hero who stands up to it with a threat or a show of force can make it back off, give up the fight, or do as it is told. Call for an Intimidation roll if you want one. This is true of every tear-ogre, including the one under the yoke on [[enc-cavern|the face]] and the one in the treadwheel in [[t-hoist|the town]].\n\nThe heavy that came through last at Lastlight, where the party does NOT fight it: the Rectors pen it far off, a street folded shut around it, which is the crowd's first lesson in what the order can do and the table's first sight of the campaign's power ceiling.\n\nAND THEN THEY MEET ONE PROPERLY, MUCH SOONER THAN PLANNED. A second one comes up out of the hole in [[enc-ganny|Ganny Marle's cellar]] on the night they go down there, in a low room, with no healer and no Rector coming. That is what this sheet was statted for and it arrives early on purpose.\n\n(SRD ogre chassis, reworded and reskinned.)"
    },
    {
      "schema": 1,
      "id": "npc-wenna",
      "type": "npc",
      "title": "Wenna Ash — the recruiter",
      "parent": "f-npcs",
      "order": 10,
      "rev": 5,
      "tags": [
        "act1",
        "green-fields"
      ],
      "leadsTo": [],
      "fields": {
        "who": "Wenna Ash is the Green Fields recruiter in Dunlath, and she is the party's employer. In her office inside the Ministry she signs their names onto the movement's roll, gives them the assignment to the tear site, and brings [[ref-party|Mordrin]] in as the liaison the Accord sends with them, so the whole rescue runs through her. She believes everything she tells them, and that is her importance to the campaign: Green Fields is steered from above her head without her knowledge, so when Act One's betrayal comes, it reaches the party through her rather than from her. The party has to like her and trust her long before then. Her predecessor in the job, [[npc-maud|Maud Hollam]], is one of the prisoners the party frees on the face.",
        "looks": "Weathered and warm, dressed for standing all day. Scans every crowd face by face against a little sheaf of hand-drawn portraits, and does not run when the sky opens.",
        "wants": "The taken found and brought home, and her movement believed. She lays four places at her table and has three children, and cannot say why.",
        "voice": "Plain and steady. Never gives speeches; asks questions and then waits as long as it takes.",
        "secret": "She has no secrets of her own, which is the tragedy. She has never heard of the Armature; she does not know her expeditions are steered from above her head; and she does not know that the fourth place at her table belongs to the one taking Green Fields will never name. Everything she tells the party, she believes."
      },
      "body": "Green Fields' recruiter, nearly two years in (Brandon at the table, 2026-11-08 game). At Lastlight she is only seen, working the crowd with her sheaf of drawings, and she stands through the fight. The party meets her properly in her office in [[b-comm-5|THE COMMISSION, beat 6]], which is where she signs them on. The betrayal, when it lands, lands through her and not on her; she must be a person to the party long before then. Appears in: [[f-lastlight|LASTLIGHT]] (seen, not met) and [[f-commission|THE COMMISSION]].",
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "npc-tobin",
      "type": "npc",
      "title": "Tobin Rell — CUT",
      "parent": "f-npcs",
      "order": 20,
      "rev": 11,
      "tags": [
        "act1",
        "registry",
        "red-flag"
      ],
      "leadsTo": [],
      "fields": {
        "who": "⚠ CUT (Joby, 2026-10-12). Tobin Rell no longer appears in the campaign. Brandon's [[ref-party|Mordrin]] took his place as the liaison the Accord sends with the party, and nobody has yet taken over Tobin's other role as the party's healer. The sheet stays in the list because he could still come back later (Joby, 2026-11-05), because eleven other documents still mention him and are waiting to be reworked, and because some of his material may be reused: Ellum Wick's field book, the satchel of copied petitions that led to THE UNANSWERED, and his grandmother's darning egg.",
        "looks": "Young, inky, over-neat; carries a satchel of forms the way other men carry shields. Has never been in a fight and stands like it.",
        "wants": "To do his job well — he has never once done a job badly — and to find out what happened to Ellum Wick, which are no longer the same ambition and have not been for about four months.",
        "voice": "Apologetic precision. Clears his throat before bad news, and writes down what he sees, accurately, every night. When he says something dangerous he says it once, quietly, badly, and then apologizes for saying it.",
        "stats": "LEVEL 3 CLERIC · Healer (Life Domain) · casts on WISDOM\n\nHit points 24 · Armor 11 (padded armor — a padded coat and a lot of flinching)\nSpell save DC 13 · Spell attack +5 · Wisdom +3 · Speed 30 ft\nInitiative +0 · he will forget to roll it\n\nIN A FIGHT HE DOES NOT ATTACK. He owns a mace because the Registry issues one and he has never taken it off his belt. If he is ever forced to swing it: +2 to hit, 1d6. He would rather be behind somebody.",
        "spells": "SLOTS PER DAY: four 1st-level, two 2nd-level. Cantrips are unlimited.\n\nPREPARED: Wisdom +3 plus level 3 lets him prepare six spells a day, and the four Life Domain spells are prepared on top of those without counting. Three of his six are Healing Word, Shield of Faith and Prayer of Healing; the other three are open.\n\nCANTRIPS\nSpare the Dying · touch a dying creature to steady them — they stop slipping away and become stable. THIS IS THE ONE THAT MATTERS at this table.\nMending · repair a single break or tear in an object — a snapped rope, a torn cloak, a cracked key.\nToll the Dead · a mournful bell rings for a foe. They dodge (Wisdom) or take 1d8 necrotic — 1d12 if they are already hurt. He hates using it.\n\n1st LEVEL\nCure Wounds · touch a wounded friend to heal 1d8+3. His go-to. (Always prepared — Life Domain.)\nHealing Word · heal an ally 1d4+3 from across the fight, and still do something else that turn. This is how he saves somebody he cannot reach.\nBless · up to three allies each add 1d4 to their attacks and saves for the fight. (Always prepared — Life Domain.)\nShield of Faith · a shimmering field gives one ally +2 Armor for the whole fight.\n\n2nd LEVEL\nLesser Restoration · cure a disease, or end being poisoned, blinded, deafened or paralyzed. (Always prepared — Life Domain.)\nSpiritual Weapon · summon a floating weapon that attacks for him, +5 to hit and 1d8+3 force. (Always prepared — Life Domain.)\nPrayer of Healing · a short prayer heals up to six friends 2d8+3 each. Ten minutes, so it is an after-the-fight spell, and it is what keeps this party going without potions.\n\nDISCIPLE OF LIFE — whenever he heals with a spell, add 2 + the spell's level on top. Cure Wounds therefore restores 1d8+3+3.\n\nCHANNEL DIVINITY, once per fight · Preserve Life. He heals a burst of HP shared out among everyone nearby, up to 15 points total, and it cannot take anybody above half their maximum.",
        "at_table": "THE RULE OF THUMB: he keeps the party standing and he never wins a fight for them.\n\nHE HEALS ON HIS TURN AND DOES NOTHING ELSE, and he heals whoever is worst off rather than whoever is most important. He does not tactically triage. He is not a soldier.\n\nHE PANICS USEFULLY. He will use Healing Word from behind cover, Spare the Dying on his hands and knees, and Bless because somebody told him once that it helps. He announces what he is doing a half-second after doing it.\n\nHE WILL RUN OUT. Six leveled slots and then he is a man with a mace he does not use. That is deliberate — when the slots are gone the fight gets frightening, and the party learns to protect the thing that is protecting them.\n\nIF HE DROPS, he is unconscious and stable at 0 and NOT dying (§7 rule: no permanent death). The children will be scared anyway, which is the point of him.",
        "secret": "⚠ CHANGED 2026-08-27, AND THE OLD VERSION IS FLAGGED BELOW, NOT DELETED.\n\nHE HEALS OPENLY. Tobin is a full cleric and the party's healer, and none of that is hidden, licensed, registered or illegal. Joby cut that layer deliberately: the table needs a healer, not a subplot about permits.\n\nWHAT IS STILL SECRET, and both of these still work exactly as written: he files nightly to a Registry office above [[npc-wenna|Wenna]]'s head that she has never dealt with — a secret he keeps FROM the party — and he copies those filings to a house with a dark window, and has done since he read the last legible page of Ellum Wick's field book. He is a double agent and both sets of books are honest, because he is incapable of writing anything down wrong.\n\n❓ OPEN, FOR JOBY: the original first secret was that his healing was his grandmother's outlawed art, with a hearth-spirit riding in a wooden darning egg in his coat pocket — a secret the party would keep FOR him, which is what made them love him before they trusted him. That mechanism is now gone and nothing replaces it. Joby said we would work out his other secret later. THE DARNING EGG IS WORTH KEEPING regardless of what the secret becomes: he turns it over in his pocket when he is frightened, it was his grandmother's, and it costs nothing."
      },
      "body": "Assigned to the party in [[b-comm-5|beat 6 of THE COMMISSION]], under the Accord's clause that no expedition enters the creases without a clerk to keep the record. Introduce him as an inconvenience. Through Act One he is the party's healer, and the inversion should be enjoyed: the Ministry's watcher is the reason its quarry keeps getting back up.\n\nWHY HE IS ALREADY HALFWAY GONE (changed 2026-08-11). The campaign needs somebody who can put Red Flag's case to the party as a liberation fight rather than as the terrorism the Set Square describes, and it needs that early rather than late — otherwise the Ministry's account stands unopposed for a third of the act. Tobin is that voice. He does not preach and he does not recruit; he asks one question at a time, and each one is a number that does not add up.\n\nWHAT IS IN THE BOTTOM OF HIS SATCHEL. Petitions he has copied out and kept, which is not allowed and which he knows is not allowed. He files them every night, nothing has ever come of a single one, and he cannot let it alone — a man who records the truth faithfully cannot bear a record that goes nowhere. He mentions it once, on the road, as an embarrassed complaint about his own job rather than as an offer, and the party asks to see them. That is [[f-unanswered|THE UNANSWERED]], and it is how side work reaches them for the rest of the campaign.\n\nHIS FIRST QUESTION IS NOT ASKED ON DAY ONE (changed 2026-08-14). He does not volunteer a dangerous thought to four strangers he met an hour ago; a careful man does not, and saying it out loud is what gets a man folded away. On the first day he is an inconvenience with a satchel. The on-ramp comes after they have been inside the tower together and he has written the day up — because what he cannot do is record something he did not see, and the Ministry's account of that tower and his own eyes are about to stop matching.\n\nPLAYING THE BALANCE. He must stay likeable, useless in a fight, and easy to protect, because the children should own his safety long before they own his politics. Let them push him either way: a party that argues the Ministry's case at him can genuinely slow him down, and a party that pushes will get further, faster, than anybody intended. He is not load-bearing — Red Flag reaches the party through [[npc-hettie|Hettie Sarn]] regardless, and Ellum's satchel can be found by anyone.",
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "stats",
          "Stats — level 3 cleric"
        ],
        [
          "spells",
          "Spells and slots"
        ],
        [
          "at_table",
          "How he plays at the table"
        ],
        [
          "secret",
          "Secret"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "npc-finch",
      "type": "npc",
      "title": "Finch — the lamplighter",
      "parent": "f-npcs",
      "order": 30,
      "rev": 8,
      "tags": [
        "act1",
        "taken"
      ],
      "leadsTo": [],
      "fields": {
        "who": "Finch is the seven-year-old boy who was chosen by lottery to light the Hearthspire at Lastlight, and he was the first person carried off when the tower tore, in front of ten thousand people. He is the face at the top of the rescue list and the reason the party went into the Fold, although they do not learn his name until his mother, [[npc-sela|Sela Orrin]], says it on the steps at the end of THE COMMISSION. In the Fold he was held in [[t-cistern|the cistern]] of the town on the face with the other four taken at Lastlight, and then the goblins took him up toward the tower, so he is gone when the party arrives. He is the person the whole first trip is for, and the rescue is not finished until he is found.",
        "looks": "Seven years old, best shirt, gap-toothed grin; was waving to the whole city right up until the sky reached out.",
        "wants": "To go home.",
        "voice": "Not yet — he is the face at the top of the rescue list, and for a whole day he is not even a name.",
        "secret": "⚠ THE PARTY DOES NOT LEARN HIS NAME UNTIL HIS MOTHER SAYS IT. He is never named at the ceremony, never named in the dust, and never named by any official in the Set Square, because the Ministry counts to five and does not distinguish among them. His name reaches the table for the first time in [[b-comm-6|the last beat of THE COMMISSION]], on a step outside, from [[npc-sela|Sela Orrin]], after they watched him be taken. Keep it off the table until then; the whole scene is built on it.\n\nHe is not declared anything, and that is the point. He is one of five, in a number the Ministry settles on by evening, and no official says his name in the party's hearing at any stage. In truth the first monster through the tear carried him off alive, best shirt, glass reliquary and all, in front of ten thousand people."
      },
      "body": "Chosen by lottery to set the reliquary of the Cinder Draw's last crust into the Hearthspire's offering chamber. The tear ripped down the tower's face to the chamber; he outran the falling clock tower by a step and was taken by the first thing through. The party watched it happen, which makes them witnesses to something the state has since reduced to arithmetic.\n\nHis mother is [[npc-sela|Sela Orrin]] and his younger brother is Rab, five, who gives the party a paper bird in [[b-comm-6|the last beat of THE COMMISSION]]. Appears in: [[f-lastlight|LASTLIGHT]] (unnamed) and [[f-commission|THE COMMISSION]] (named, once, by his mother).\n\nIN THE FOLD (Joby, 2026-11-04): he was held in [[t-cistern|the cistern]] in [[sc-town|the town on the face]] with the other four, and then the goblins came down for him and took him up to [[t-top|the top terrace]], toward the tower. He is not there when the party arrives. [[npc-tamsin|Tamsin Brede]] watched them take him and counted the steps. ⚠ What happens to him up there is still open.",
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "npc-hettie",
      "type": "npc",
      "title": "Hettie Sarn — the woman who did not clap",
      "parent": "f-npcs",
      "order": 40,
      "rev": 7,
      "tags": [
        "act1",
        "red-flag"
      ],
      "leadsTo": [],
      "fields": {
        "who": "Hettie Sarn ran the Cinder Draw for thirty-one years, and she founded the candle people, the Red Flag households the Ministry blames for Lastlight. She is the one who will put Red Flag's case to the party. She does it without speeches, by turning her gray ledger around and letting them do the arithmetic: the damage tracking the workings, sunsalt intake that never balances, and a census of the faded whose rest villages stand empty. So far the party has only seen her, an old woman at the Lastlight rope line counting the white wagons and not clapping. Her importance is that she is Red Flag's honest voice, the one whose hope is not a hope, and the most direct route by which the real rebellion reaches the party.",
        "looks": "Old and square-built, gray as weathered fence-wood, with a ledger under one arm. At the ceremony she is the only still thing in ten thousand people. Two fingers gone on the left hand, taken by the work, and she uses the hand anyway and does not explain it.",
        "wants": "To be proven wrong. She never is.",
        "voice": "Numbers first. Her method of recruitment is to open the ledger, turn it around, and wait. She will let a silence run for as long as it takes and has never once filled one.",
        "secret": "She ran the Cinder Draw for thirty-one years and accounted for more sunsalt than any living person. Her gray ledger shows the damage tracking the workings, the intake that never balances, and the shakes that follow the great pulls — and, kept quietest of all, a census of the faded, whose rest villages she has visited and found empty. Founder of the candle people."
      },
      "body": "At Lastlight she is seen, not met: the old woman at the rope line, counting the white wagons into her ledger, not clapping. Local — the farmland the gray ate was her family's.\n\nPLAY HER AS THE MOST BORING PERSON IN THE ROOM until the ledger opens. She does not argue, does not persuade, and does not raise her voice. She hands you an arithmetic problem and lets you do it yourself, which is why she cannot be dismissed as a crank.\n\nWhen the party crosses to her is open. She is the one who carries the real rebellion to the party now that [[npc-tobin|Tobin]] is cut. Appears in: [[f-lastlight|LASTLIGHT]] (unnamed, at the rope line).\n\nSHE DOES NOT PAINT THE WALL. Her own people believe the Foldwright lives and will come back and put it right; Hettie keeps a ledger. Asked about the three words she says she has no opinion on things she cannot count, and that if a man did this then a man could be found, and that she would like to ask him some questions about the intake figures. She is the only person in the movement whose hope is not a hope.",
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ]
    },
    {
      "id": "cr-warden",
      "type": "creature",
      "title": "Surveyor warden — the ones upstairs",
      "parent": "f-monsters",
      "order": 40,
      "tags": [
        "surveyor",
        "act1"
      ],
      "fields": {
        "hp": "22",
        "ac": "15",
        "speed": "30 feet, and it can fold flat and go under a door",
        "attack": "+5 to hit, 2d6 damage — it opens an arm into an edge and closes it again",
        "trick": "COMES UNDONE, NEVER DIES. At 0 hp it parts along its creases into a drift of flat panes that slide away through the air and are gone. It is not dead, nothing is left on the floor, and three rounds later it re-forms at the top of the next flight — unless the party has already gone past it. The way to beat a warden is to stop trying to beat it."
      },
      "body": "The order's working grade, not its ritual grade: no fans, no crowns, nothing ceremonial. Very tall, very plain, and unfailingly polite even while fighting — it will apologize for the stairs. Two is a real fight for four level-3 heroes and three is a hard one. Not used in Act One as written — the party is let past the ring rather than fighting through it — and kept here because this is the order's working grade and the party will meet it eventually.\n\nTHIS IS WHERE THE TABLE LEARNS THE CAMPAIGN'S COMBAT GRAMMAR, so let the first one come apart dramatically and then let the party hear it re-forming above them. Nobody in this campaign kills a paper man. They get past him, and they meet him again, and he remembers.",
      "schema": 1,
      "rev": 2,
      "leadsTo": []
    },
    {
      "id": "f-wreck",
      "type": "folder",
      "title": "THE WAY IN — the tear site",
      "parent": "act1",
      "order": 25,
      "tags": [
        "act1",
        "session3"
      ],
      "fields": {},
      "body": "",
      "schema": 1,
      "rev": 3,
      "leadsTo": []
    },
    {
      "id": "sc-wreck",
      "type": "scene",
      "title": "▶ RUN THESE IN ORDER — the way in",
      "parent": "f-wreck",
      "order": 10,
      "tags": [
        "act1",
        "session3",
        "index"
      ],
      "fieldDefs": [
        [
          "order",
          "▶ Run these in order"
        ],
        [
          "setting",
          "The lie of the land"
        ],
        [
          "before",
          "Before you start"
        ],
        [
          "after",
          "Where it leaves them"
        ]
      ],
      "fields": {
        "order": "1. [[b-wreck-1|The tear site]] · the wall on the way out, then the held ground, the ring, and the sound coming out of it\n2. [[b-wreck-2|They open the way]] · the order opens it, and the party walks through\n3. [[b-wreck-3|Through]] · the room on the other side, sealed and shadowless\n4. [[b-wreck-4|The way out]] · two minutes: the filled doorway is two overlapping layers, and there is a gap between them\n5. [[enc-cavern|On the face]] · the fight: a convoy of cages below, a patrol coming down from above, and the party chooses\n\nThe first three beats are short on purpose, because the whole of them is getting the party to the edge, over it, and one room in. The fourth is the first thing they do inside, and the fifth is the first fight in the Fold.",
        "setting": "[[loc-hearthspire|The Hearthspire]] on the flats below Dunlath, dead and still lit at the crown. Nobody goes into the tower — there is nothing in the tower. The ground at its foot is where the world came open, and that ground is being held by a ring of Rectors who have not moved since the day of the fair.",
        "before": "Know that the directive is simple and was given at the Set Square: five people are on the other side, go in and bring back who you can. Know that the order is going to open the way for them, in daylight, politely, and that this is a favor rather than a breach.\n\n★ AND KNOW THAT THE PARTY HAS PROBABLY WATCHED THIS DONE ONCE ALREADY. If they have been under [[loc-ganny|Ganny Marle's cellar]] they have seen a goblin open a crease with raw sunsalt and a small worn object, and they are carrying one of those objects, and it does not work for them. [[b-wreck-2|The opening here]] is the same procedure at a scale they cannot match. Describe it in the same order and say nothing about the resemblance.",
        "after": "On the face of the enormous space, with however many of the taken they freed, a town below them that now knows they are coming, and a tower over it they cannot reach yet. The way home is not resolved."
      },
      "body": "HOW TO RUN IT. Do not put an obstacle in front of this. The party has a writ, a signature, and an appointment, and every single person they meet is expecting them and glad they came. The tension is not whether they will be allowed in. It is that they are being allowed in.\n\nFORTY MINUTES, AND THEN STOP. If the session has run long this is still worth reaching, because being INSIDE is a far better place to leave the table than anywhere else in the evening. Walking through the hole is not the stop — [[b-wreck-3|the room on the other side]] is.",
      "schema": 1,
      "rev": 9,
      "leadsTo": []
    },
    {
      "id": "b-wreck-1",
      "type": "beat",
      "title": "1 — The tear site: the ring, and what is under it",
      "parent": "f-wreck",
      "order": 20,
      "tags": [
        "act1",
        "session3"
      ],
      "fields": {
        "hook": "They have seen the paper people be magnificent. This is the first time they see them working, and working is worse: a dozen of them standing in a field, doing nothing at all, and having done nothing at all since the hour it happened.",
        "read_aloud": "THE WALL, on the way out of the city. \"It rained in the night again. On the inside face of the west gate, in red paint about a foot high and running badly in the wet, somebody has written three words:\n\nTHE FOLDWRIGHT LIVES.\n\nA man in Ministry grey is working at it with a brush and a bucket and getting nowhere. The rain is helping the paint more than it is helping him, and there is a pink wash spreading down the stone under it. People are going through the gate on both sides of him without looking up. One woman touches the wall as she passes, the way you would touch a doorframe on the way out.\"\n\nTHE TEAR SITE. \"You can see it from the top of the slope. The tower is still white, still gleaming, without a mark of weather on it, and the crown at the top is still lit — at midday, glowing away up there like a lamp somebody forgot.\n\nAt the foot of it there is a ring of the paper people. A dozen or so, evenly spaced, facing outward, standing on the grass. They are not holding anything and not looking at anything, and every so often one of them is replaced by another and neither of them says a word about it.\n\nThe ground inside the ring is wrong. A bird flies into it and takes far too long to come out the other side. The grass moves in a wind that reaches you a moment later than it should. Somebody's dog will not go near it, and neither will the hot-nut woman, who has set her stall exactly as close as she is willing to stand and no closer.\n\nAnd if you stand still and stop talking, you can hear something under it. A long way off and very faint, and it is a great many people.\"",
        "env": "• THE WALL — the inside face of the west gate, three words in red a foot high, a man in Ministry grey with a bucket losing to the rain, and a pink wash running down the stone. ➕ OPTIONAL BACKGROUND, if wanted: a plain paper person with a tablet standing a little way off, writing something down. Nobody interacts with it and it does not look at the wall.\n• THE WALK OUT — west gate, down the slope, past the fairground, which is still half struck: stalls part dismantled, rope lines down, a carousel standing on its own with nobody near it.\n• SOUNDS — the city noise thins out about a hundred yards from the ring and then stops. People near the rope talk quietly without having decided to.\n• SMELLS — wet grass, and nothing whatsoever from the tower. No smoke, no burning, no dust. The worst disaster in living memory does not smell of anything.\n• UNDERFOOT — grass trampled flat by everyone who has come to look, and then a line where the trampling stops and nobody has walked at all.\n• WHO IS HERE — Draw families mostly, standing the way people stand at a grave. A bored human cordon. The hot-nut woman, doing steady business at the exact edge of where she is willing to stand.\n• AND UNDER ALL OF IT — voices, faint, a long way off, and only if everybody stops talking. Make them stop talking to hear it.",
        "if_they": "…ASK MORDRIN ABOUT THE WALL, and somebody will, because he is the newest person at the table and he is a wizard. THIS IS THE POINT OF MOVING THE WALL HERE. Whatever he says, and however much of what he knows he lets show, is entirely Brandon's call. Do not answer for him, and do not let anybody in the fiction answer before he has had the chance.\n\n…ask anybody else what it means, get a different answer every time, and let every one of them be sincere. A carter says it is kids. An old porter says it like it is obvious and does not elaborate. A woman says her mother used to say it when something went right.\n\n…ask who the Foldwright is, nobody agrees and most are vague. A name out of a song, a title somebody used to hold, a bogeyman, a promise. Almost nobody connects it to the man in the story of how the world got folded.\n\n…ask the man with the brush, he says he is not paid to know and that this is his fourth wall since dawn, which is the most informative thing anybody says about it all morning.\n\n…try to follow the paint, there is a trail of drips going off around the corner and it stops at a gutter. It rained all night. There is nothing to find and they should be allowed to look.\n\n…show the writ, the human cordon waves them through without reading it. The ring is different: one of them turns, takes their names, thanks them with enormous sincerity, and is plainly expecting them, because Wenna's paper went across yesterday afternoon.\n\n…ask what the sound is, the answer is: the people who went through. It says this kindly and without drama, as though it had assumed they knew, and it is the reason the party is about to do something insane.\n\n…ask why the order does not go in and get them itself, the answer is polite and complete: it cannot spare anyone. Push, and it says that those of its kind who go in do not come out, and that this has been established. It will not say how many times. It means its own order, not people: human expeditions go into the creases and come back all the time, which is the whole reason the right of search exists.\n\n…ask about the crown still being lit, the warden on duty says it is being monitored. That is all it says, and it is not being evasive — it genuinely believes that is the answer.",
        "outcome": "Expected, thanked, and standing at the edge of ground that nobody else will walk on. Then [[b-wreck-2|they open the way]]."
      },
      "body": "THE WALL OPENS THIS BEAT, AND IT WAS MOVED HERE ON PURPOSE (Joby, 2026-10-12). It used to be on the walk up to the Set Square, with a Surveyor escort who had no answer about it. Joby moved it to after the party meets Mordrin and cut the escort's part in it, so that the heroes pass it on their own and the questions go to the person in the party who belongs to the movement that painted it. That is a better scene than an official with no answer, because it belongs to a player.\n\nDO NOT EXPLAIN THE THREE WORDS. They are the only thing the underground has instead of a plan, and the point is the contradiction: the name means a hero, a bogeyman, or nothing at all depending entirely on who is asked, and the Ministry has not said one word about it in living memory. The red is deliberate. If a player asks why red, nobody on the street knows, and the honest answer is that Red Flag kept the war's banner when the movement furled it.\n\nIT ALSO RHYMES WITH THE WARRANTS. Yesterday's walk up passed boards naming three people nobody has heard of, and this morning's walk out passes a wall naming somebody everybody has heard of and nobody can define.\n\nTHE IMAGE TO LAND is a dozen enormously powerful beings standing in a field doing nothing, forever, because it is the only thing anybody can do. Everything the party works out later about what this occupation is spending hangs off having seen it.\n\nKEEP THE HOT-NUT WOMAN. A catastrophe with a snack stall parked at the edge of it is exactly this city.\n\nTHE SOUND IS THE HOOK, and it should arrive before anybody asks them to go in. Voices, a long way off, from a place that is forty feet away. That is what makes the next beat a decision instead of an order.",
      "schema": 1,
      "rev": 7,
      "leadsTo": [],
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "id": "b-wreck-2",
      "type": "beat",
      "title": "2 — They open the way",
      "parent": "f-wreck",
      "order": 30,
      "tags": [
        "act1",
        "session3",
        "payoff"
      ],
      "fields": {
        "hook": "Everything the party has been given this week was handed over by somebody being kind to them. This is the last of it, and it is a hole in the world.",
        "read_aloud": "\"Four of them come in off the ring and stand around a patch of ordinary grass, and they do not hurry.\n\nOne of them opens a flat case. Inside, bedded in cloth, is a knot of something the wrong color, and it is a great deal larger than a pinch. It presses that knot into a socket in a small worn object held in its other hand — and then it crouches, and sets the object against the grass.\n\nNobody chants. Nobody makes a gesture anybody could copy. It takes about eight seconds, in the same unhurried, never-going-back-to-correct-anything way you watched one of them fold a writ in an office, and it looks like competent work.\n\nThe ground does not break. It goes soft. And then it goes wide.\n\nThere is a way. It is about the size of a door and it is not a door, and looking straight at it is difficult in a way you cannot explain to each other afterward. Through it, or past it, or under it, there is somewhere with a different light in it.\n\nAnd the sound is not faint anymore.\n\nThe one who took your names says: 'We will hold it open. We cannot hold it open indefinitely, and we cannot come with you.' It says the second part apologetically, the way you would decline an invitation you actually wanted. 'Bring back who you can.'\"",
        "env": "• THE CASE — flat, plain, and opened without ceremony. Inside, bedded in cloth, a knot of raw sunsalt far bigger than anything the party has seen, and the case holds more than one.\n★ THE OBJECT IN ITS HAND — small, worn smooth where it is held, with a socket in it. It looks VERY LIKE the thing the party took off the floor under [[loc-ganny|Ganny Marle's cellar]], and it is used in exactly the same order. Held low, never presented, never mentioned by anybody. Do not underline it.\n• THE EIGHT SECONDS — no chanting, no gesture anybody could copy, nothing anyone would call a ritual. It looks like competent work, because that is what it is.\n• THE GROUND — it does not tear and nothing snaps. It goes soft under the object, the way a crease goes soft, and then it goes wide.\n• THE WAY ITSELF — about the size of a door, standing in open air with nothing holding it up and nothing around it. Looking straight at it is difficult in a way nobody manages to describe to each other afterward.\n• THROUGH IT — a different light, warmer than this one, and plainly the wrong time of day.\n• THE DRAUGHT — air coming out of it, and it is warm, and it smells of somewhere outdoors.\n• SOUND — the voices stop being faint. That is the change everybody at the table will feel, and it is the whole argument for going in.\n• THE AUDIENCE — the cordon, the people at the rope, and the hot-nut woman have all stopped what they were doing and are watching four young people decide.",
        "if_they": "…SAY THEY HAVE ONE OF THOSE, OR PRODUCE IT — and somebody will. It is not startled and it does not take it off them. It says that is not one of ours, pleasantly, the way you would note a spelling. Then it asks where they got it, listens to the whole answer, and WRITES THE QUESTION DOWN. Nothing else happens tonight.\n⚠ PROPOSED, NOT RULED — that is the ominous version. The quiet version is that nobody remarks on it at all and the party is left holding the coincidence.\n\n…ask to be taught, or to borrow one, or to buy the salt, the answer is a warm and completely unbothered no. No reason is given, because none has ever been needed, and pressing produces nothing but more courtesy.\n\n…ask what the salt is, it says sunsalt, as though that were the end of the sentence, and is mildly puzzled to be asked. It does not distinguish raw from refined out loud and will not be drawn on it.\n\n…ask how long they have, it says as long as it can manage, and it will not give a number, because it does not have one and will not invent one to comfort them.\n\n…ask how they get back, it says: the same way. Do not resolve tonight whether that is true.\n\n…ask what is in there, every one of them says the same thing in slightly different words: nobody knows. They are not hiding anything. Expeditions go into the creases every season, but nobody has ever been through this one, because the world has never had a wound this size.\n\n…refuse, nobody makes them, nobody is angry, and the offer does not expire. The five stay where they are, and so does the sound.\n\n…go through, go around the table and let each player say how their hero does it.",
        "outcome": "The last hero steps through. Go on to [[b-wreck-3|the room on the other side]], which is where the evening actually ends.\n\n⚠ CHANGED: this beat used to be the stop. It is not any more — Joby wants them INSIDE at the end of the night, not standing in a doorway."
      },
      "body": "THIS IS THE CLIFFHANGER and it does not need dressing up. Four people who could not save a boy at that tower are walking into the place he went, on purpose, because they can hear him.\n\nPLAY THE OPENING AS A COURTESY, not a ritual. Nobody chants. It is four polite beings doing an eight-second piece of work for some young people they think very highly of, and the horror is entirely in how normal it is for them.\n\n★ AND IT IS THE SAME PROCEDURE THEY WATCHED A GOBLIN DO. Salt of the wrong color, out of a wrapping, pressed into a socket in a small worn object, and the object set against the ground — which does not break, but goes soft, and then goes wide. Describe it in the same order and with the same words as [[enc-ganny|the chamber under Ganny's cellar]], because the recognition is the whole point and it belongs to the players. SAY NOTHING. Let nobody in the fiction remark on it. If the table does not catch it, it lands later and costs nothing.\n\nTHE THREE THINGS THE MOLD NEEDS, and this is the rule the campaign runs on from here:\n· A CREASE THAT IS ALREADY THERE. Nobody opens a door in ordinary ground. The goblins used a worked-out seam where the fabric had worn through; the order is using the biggest wound in the world. This is why the map has particular doors in particular places and not one wherever somebody fancies.\n· RAW SUNSALT, and the amount sets the size. A pinch makes a hole the size of a coin. A knot makes something an ogre fits through. What comes out of that flat case is a great deal bigger than a pinch.\n· THE OBJECT. The party has one and it will not work for them, and nothing here explains why.\n\nHOLDING IT OPEN IS THE SEPARATE, EXPENSIVE THING, and it is what the ring is for. Opening takes eight seconds. Holding takes beings who are never doing anything else again.\n\nDO NOT LET ANYONE IN THE FICTION SAY WHAT IS ON THE OTHER SIDE. Nobody out here knows. The party finds out in [[b-wreck-3|the next beat]], which is now where the session ends.",
      "schema": 1,
      "rev": 10,
      "leadsTo": [],
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-pantry",
      "type": "beat",
      "parent": "f-iftime",
      "leadsTo": [],
      "rev": 3,
      "title": "THE WRONG ROOM — a door that shows a different room every time",
      "order": 20,
      "tags": [
        "city",
        "side",
        "toy"
      ],
      "fields": {
        "hook": "Ten to fifteen minutes. A door the players can operate, a rule they can work out by trying it, and a stranger on the other side doing exactly the same thing.",
        "read_aloud": "\"A man is standing in his own doorway holding a lamp, and he has been waiting all day for somebody official, and you have badges.\n\n'Right,' he says. 'Watch. Just watch.'\n\nHe opens the pantry door. Behind it is a stairwell going down, lit, with somebody's boots on the third step. He shuts it. He opens it again. Now it is a kitchen with a meal half-made on the table and nobody in it. He shuts it. He opens it again. Dark. Something dripping.\n\n'Since Tuesday,' he says. 'And once — ONCE, mind — it was my pantry. My preserves are in there.'\"",
        "env": "• THE FLAT — ordinary, tidy, and one door in it is wrong.\n• EACH ROOM — a different light, a different temperature, a different smell coming out. The dark one is colder than the others and they will notice.\n• THE MAN — not frightened, ANNOYED, and he has been keeping a tally in chalk on the doorframe. It is not a very good tally.\n• THE NEIGHBORS — completely uninterested. Two doors down a woman says hers did that last year and it sorted itself out.\n• NO DANGER ANYWHERE IN THIS. Nothing comes through at them. The tension is entirely whether they can work the door.",
        "if_they": "…just start opening and shutting it, good, that is the whole game. There are SIX rooms and they come round in a fixed order: stairwell, kitchen, dark one, a cellar with barrels, a room with a window and rain on it, and the pantry. Then it repeats. Tell them nothing and let them count.\n\n…work out the cycle, the task is to be standing there with the door open when the pantry comes round and get an arm in fast. No roll needed if they have counted. One roll if they are guessing.\n\n…hold the door open, the room stays. It only changes when it is shut and opened again, and they will discover this by accident within about four tries.\n\n…go through into one of them, they can, and they had better be back before somebody shuts the door. That is the only real danger and it is one they invent themselves.\n\n…look at the cellar with the barrels, there is a note on the floor, weighted with a cup. Somebody on the other side has been doing exactly this since Tuesday and has written: WHO IS DOING THIS. There are five earlier notes under it.",
        "outcome": "The preserves, if they timed it. And a correspondent — the party can leave a note in the cellar room and get an answer next cycle, which is a two-way door onto somewhere nobody has identified, opening on a schedule they now know. Let them invent uses for that; they will."
      },
      "body": "WHY THE OVERHAUL. The old version was a door to look at and an errand to run. This one is a machine with a rule the players discover by operating it, which is the difference between a side piece and window dressing.\n\nSIX ROOMS, FIXED ORDER, AND IT ONLY CHANGES WHEN THE DOOR SHUTS. That is the entire ruleset. Do not explain it, do not let anybody in the fiction explain it, and let the table have the pleasure of working it out.\n\nIT IS NOT A PORTAL and must never be run as one. It is the ragged edge of a wrinkle the Ministry pinched three streets over last week, and the rooms are all somewhere perfectly ordinary.\n\nTHE CORRESPONDENT IS UNDECIDED ON PURPOSE. Nobody has said who is on the other end. Leave it that way until it is wanted.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "b-measuring",
      "type": "beat",
      "parent": "f-iftime",
      "leadsTo": [],
      "rev": 2,
      "title": "THE MEASURING — a Surveyor that needs a second pair of hands",
      "order": 30,
      "tags": [
        "city",
        "side",
        "toy"
      ],
      "fields": {
        "hook": "Fifteen minutes. The players do a completely absurd job with total precision while a city goes about its business around them, and they take the reading themselves.",
        "read_aloud": "\"There is one of the paper people standing in the middle of the street. It has been there since dawn. Carts are going round it. A queue of three people has formed behind it for no reason anybody can explain.\n\nIt turns and looks at you — which takes a moment, because it has to arrange the face first — and it says: 'Oh. Oh, good. Are your arms steady? Mine are, but I cannot be in two places, and I have been standing here since dawn hoping somebody sensible would come past.'\"",
        "env": "• THE STREET — has adapted completely. Traffic flows round it. A stall has moved six feet and nobody discussed it.\n• THE QUEUE — three people who do not know why they are queueing and are now far too committed to leave.\n• THE JOB — hold a thin rod perfectly upright, somewhere awkward, and call out the instant it says now.\n• WHERE IT WANTS THEM — pick the worst place available: a roof ridge, a windowsill over the street, the middle of a busy junction, the back of a cart that will not stop moving.\n• INTERRUPTIONS, one per attempt, and always mundane — a cart, a dog, a kid asking what they are doing, the stall-holder wanting his roof back.",
        "if_they": "…help, run it as three or four attempts. Each one fails for an ordinary reason and each failure is funny. Let them solve the logistics themselves — somebody has to hold the ladder, somebody has to shoo the dog.\n\n…ask what they are measuring, it says: how far apart two things are. It points at one of them. The other one is not visible from here.\n\n…ask why it matters, it says it does not know, and that this is not its part of the work. Entirely honest and weirdly reassuring.\n\n…refuse or wander off, it thanks them anyway, with real warmth, and is still there tomorrow.\n\n…succeed, THEY read the number off the rod and call it out. It writes it down. Then it asks them to do it once more, please, if they would not mind.",
        "outcome": "The second reading does not match the first. Nor does the third. It thanks them with total sincerity, writes all three down, says 'yes' in the tone of somebody whose suspicion has been confirmed, and goes back to standing there.\n\nThe party has personally taken a measurement between two fixed things and got a different answer three times in ten minutes. Nobody explains it and nobody ever brings it up."
      },
      "body": "WHY THE OVERHAUL. The old version was a bit performed at the table — ask a question, receive a useless answer. Now the players do the work and produce the unsettling fact themselves, which is worth ten times as much and is also much funnier.\n\nPLAY IT AS A NICE DAY OUT. It is grateful, it is chatty, it apologizes for the roof. The dread is entirely in the numbers and should never be in its manner.\n\nTHE FACT IS THE ACT ONE CLOCK, arriving sideways: the ground is not steady, and the distances are moving. Do not connect it to anything for them.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "f-unanswered",
      "type": "folder",
      "title": "THE UNANSWERED — jobs nobody was ever going to do",
      "parent": "act1",
      "order": 35,
      "rev": 2,
      "tags": [
        "jobs"
      ],
      "leadsTo": [],
      "fields": {},
      "body": ""
    },
    {
      "schema": 1,
      "id": "unans-index",
      "type": "note",
      "title": "▶ THE BOARD — take one, any time",
      "parent": "f-unanswered",
      "order": 10,
      "rev": 10,
      "tags": [
        "jobs",
        "index"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "how",
          "▶ How the party gets these"
        ],
        [
          "open",
          "On the board now"
        ],
        [
          "rule",
          "How to run one"
        ],
        [
          "more",
          "Writing a new one"
        ]
      ],
      "fields": {
        "how": "THREE WAYS IN, and the party never has to be recruited into any of them.\n\n★ FIRST AND MAIN: THE BOARD IS A REAL BOARD AND THEY WILL WALK PAST IT. It hangs in the corridor outside [[b-comm-5|Wenna's office]] — a shabby cork board on a wall of enormous polished doors, layered inches deep, every slip a petition that was passed to an office and never claimed by one. Nobody takes anything down. Until the party, nobody has ever taken anything off it either.\n\nTHEY CAN SIMPLY TAKE A SLIP. Nothing stops them and nobody is watching. [[npc-wenna|Wenna]], asked, tells them to help themselves and looks slightly guilty about it, because she has walked past that board every working day for six years.\n\nSECOND: [[npc-tobin|TOBIN'S OWN COPIES]], which are a different and more personal thing. He keeps the ones that bother him in the bottom of his satchel, which is not allowed and which he knows is not allowed. He mentions it once, on the road, as an embarrassed complaint about his own job rather than an offer, and the party asks to see them.\n\nTHIRD, AND FOREVER AFTER: A RUNNER. A boy from [[loc-clockface|the Clock Face]] finds them wherever they are, hands over a folded slip, and holds his hand out for the penny. That costs one line and works anywhere, at any time, in the middle of anything — which means a job can be put in front of the party whenever an evening needs one, with no scene required to deliver it.",
        "open": "1. [[unans-bakehouse|The thing under the bakehouse]] · it came up through the floor. Dark, close, and it bites\n2. [[unans-aisle|Aisle nine]] · the Emporium's porters will not go down one aisle anymore\n3. [[unans-garden|The garden guest]] · something landed in a rich family's garden and will not leave\n4. [[unans-dog|The dog in the Old Draws]] · four days down a canyon, and something else is down there too\n\nNone expires. Take one, take all four, or come back in Act Two and they are still here.",
        "rule": "EVERY ONE IS: GO SOMEWHERE, DEAL WITH SOMETHING, GET PAID. Half an hour to an hour each. Three of the four have a monster in them and all four have coin and one thing worth keeping. Pay runs eight to fifty gold, which is deliberately calibrated so that one good job buys a healing potion at [[loc-bottles|Nine Hundred Bottles]].\n\nThe party's badge gets them through the gate, the rope line or the front door. After that it is entirely on them.",
        "more": "WRITING A NEW ONE takes four lines: somebody wants something dealt with, it is somewhere you can walk to, there is a thing there, and it pays. Reuse the bestiary and change the room.\n\nThe pile is bottomless by design, so a new slip can be produced at the table whenever an evening needs one."
      },
      "body": "WHY A PETITION PILE AND NOT A NOTICE BOARD — and as of 2026-09-05 it is BOTH. The jobs come from ordinary people who asked the government to deal with something and got nothing, and they hang on a wall where the party will walk past them. But that is background. The jobs are: there is a thing, go and deal with it, here is your money.\n\nTHE ONE LINE TO HAVE READY, if a runner turns up and the table wants to know what this is: \"Tobin's stack. The ones nobody was ever going to do.\" That is enough and nothing else needs saying."
    },
    {
      "schema": 1,
      "id": "unans-dog",
      "type": "beat",
      "leadsTo": [],
      "rev": 6,
      "title": "The dog in the Old Draws",
      "parent": "f-unanswered",
      "order": 50,
      "tags": [
        "jobs",
        "city"
      ],
      "fields": {
        "hook": "Twenty minutes, entirely physical, and it is the one on this board a nine-year-old will pick.",
        "read_aloud": "PETITION 4,502:\n\n\"There is a dog down in the third old working. It has been down there four days. You can hear it from the rim. The Ministry says the workings are sealed and it is still down there, and now it has stopped barking at night, which it did not used to do.\"",
        "env": "• THE RIM — a canyon edge, hundreds of feet, and you cannot see the floor. Everyone in Dunlath has dropped something in and counted.\n• THE SOUND — it echoes wrong. It sounds close, then far, then close. The fold does that and nobody here knows why.\n• THE LEDGES — old stepped workings going down the wall in tiers, some sound, some not, all of them older than anybody watching.\n• THE AUDIENCE — half a dozen people at the rim who all have an opinion and none of whom is going down.\n• GEAR — rope is cheap and the Long Table will lend it. Nobody has to buy anything.",
        "if_they": "…go down, it is a climb with real consequence — rope, old ledges, one bad step, somebody on belay. Three or four checks, and a failure costs time or gear rather than a hero.\n\n…follow the sound, it lies. The echo is folded and the dog is not where it sounds. Working that out halves the descent.\n\n…find out why it stopped barking at night, that is because something else moved in on the second day. Two [[cr-snatch-goblin|snatch-goblins]] have a nest on the fourth ledge and have been feeding the dog, which is either sweet or sinister depending on how they are played, and both are fine.\n\n…fight them, it is a fight on ledges over a drop, which is as good as this campaign's terrain gets.",
        "outcome": "THE PAY: eight gold, which is everything she has, and she will try to give them more.\n\nTHE LOOT: whatever has been keeping the dog alive down there has a stash — a Draw crew's abandoned kit, forty years old and bone dry. A good rope, a crowbar, two sealed ration tins, and a foreman's brass whistle that is much louder than it has any right to be.\n\nAND THE DOG, which is filthy, delighted, uninjured, and now theirs if they want it."
      },
      "body": "WHY IT EARNS ITS PLACE. It is a rescue with a rope and a canyon and no enemy, the scoreboard of this campaign is rescues, and the boys will remember the dog longer than they remember any villain.\n\nTHE ECHO IS THE ONLY STRANGE THING and it is never explained. Sound folds. Leave it.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "unans-bakehouse",
      "type": "beat",
      "leadsTo": [],
      "rev": 2,
      "title": "The thing under the bakehouse",
      "parent": "f-unanswered",
      "order": 20,
      "tags": [
        "jobs",
        "city",
        "fight"
      ],
      "fields": {
        "hook": "Forty minutes. A hole in a floor, a dark space under a city, and something down there that bites. The most straightforward fight on the board.",
        "read_aloud": "PETITION 4,530:\n\n\"There is a hole in my bakehouse floor that was not there on Tuesday and something came up out of it and took a whole tray of buns and bit my boy on the arm. I have boarded it over. It is pushing the boards up at night. I have asked twice.\"",
        "env": "• THE BAKEHOUSE — hot, floury, and lovely, and there is a hole in the middle of the floor with a flour barrel standing on the boards.\n• THE HOLE — drops eight feet into the old sunsalt works. Brick, arched, dry, and going both ways into the dark.\n• DOWN THERE — cold, smells of stone and something sweetish. Old rails in the floor. Sound carries much too far.\n• THE FLOOR IS COVERED IN CRUMBS, all the way along, which is the trail and which nobody needs a roll to follow.\n• THE BAKER — furious, generous, and will absolutely feed them first.",
        "if_they": "…go down, it is a proper little dungeon crawl: three chambers, a collapsed section they have to squeeze or clear, and a chamber at the end with the nest in it.\n\n…follow the crumbs, it works, and it is the right answer, and let them feel clever for it.\n\n…fight, it is two [[cr-snatch-goblin|snatch-goblins]] and they are NOT frightened kits — these are grown, they are cornered, and they will use the dark. Add a third if the party is fresh.\n\n…try to talk to them, that works too and is harder, and a party that gets them out alive should be rewarded for it exactly as well as a party that fights.",
        "outcome": "THE PAY: fifteen gold from the baker, and bread for the party for as long as they are in Dunlath, which he means literally and will honor forever.\n\nTHE LOOT: the nest is lined with stolen everything, and in it is a working lamplighter's pole with a good sunsalt cell still in it — a light source that never goes out, which is worth more than the coin and which they will use constantly."
      },
      "body": "WHY IT WORKS. Hole, dark, monster, loot, bread forever. Nothing in it needs explaining and a nine-year-old knows exactly what to do from the first sentence.\n\nAND IT PLANTS THE UNDERCROFT. The old sunsalt works run under the whole city, sealed and unmapped, and this is the party's first time in them. Do not point at that. They will remember the tunnels on their own the next time they need a road nobody watches.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "unans-aisle",
      "type": "beat",
      "leadsTo": [],
      "rev": 2,
      "title": "Aisle nine",
      "parent": "f-unanswered",
      "order": 30,
      "tags": [
        "jobs",
        "city",
        "fight"
      ],
      "fields": {
        "hook": "Half an hour. A fight in a warehouse the size of a cathedral, on top of a mountain of other people's shopping. Pure playground.",
        "read_aloud": "PETITION 4,544, filed by the porters' guild:\n\n\"Nobody will work aisle nine. Three of my lads have been bitten and one has been up on the shelving since Thursday morning. Management says there is nothing in aisle nine. Management has not been down aisle nine.\"",
        "env": "• [[loc-rationhall|THE EMPORIUM]] — a covered market the size of a cathedral, pillars, galleries, and shelving thirty feet high.\n• AISLE NINE — dry goods. Sacks, barrels, crates, bolts of cloth, and a great deal of it stacked far higher than anybody should have stacked it.\n• THE LIGHT — good everywhere else and bad here, because three lamp-cells in this aisle have been taken.\n• THE NOISE — the whole market going on around them, cheerfully, fifty feet away.\n• THE MAN ON THE SHELVING — still up there. Has been since Thursday. He is fine and he is not coming down.",
        "if_they": "…go in, it is one [[cr-crease-wolf|crease-wolf]], and this is the perfect room for it: it goes flat, it goes THROUGH the shelving, and it is never where they swung.\n\n…climb, absolutely, and everything they climb can fall over. Encourage this. Toppling a run of shelving onto it should work and should be spectacular.\n\n…use the goods — flour to see it, oil to slow it, a bolt of cloth as a net, barrels rolled down the aisle. Say yes to all of it.\n\n…worry about the damage, the porters do not care in the slightest and management will care enormously.",
        "outcome": "THE PAY: twenty gold from the porters' guild, out of their own pockets, which matters to them.\n\nTHE LOOT: whatever they broke open in the fight is on the floor and nobody is counting. One good coil of rope, a lamp-cell, and a crate of something ridiculous — let a player decide what was in the crate they landed on.\n\nAND: the porters now know them, which means the party has friends who carry everything in this city and hear everything in it."
      },
      "body": "WHY IT WORKS. It is a fight in a toy shop. The room is the weapon, everything is climbable, everything falls over, and there is no penalty for wrecking any of it.\n\nSAY YES. Every improvised idea in this fight should work. That is the entire point of running it in a warehouse.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "unans-garden",
      "type": "beat",
      "leadsTo": [],
      "rev": 2,
      "title": "The garden guest",
      "parent": "f-unanswered",
      "order": 40,
      "tags": [
        "jobs",
        "city",
        "fight",
        "comedy"
      ],
      "fields": {
        "hook": "Half an hour, and it is the funny one. Something enormous is in a very rich family's very beautiful garden, and it will not leave, and they are beside themselves.",
        "read_aloud": "PETITION 4,551, on much better paper than the others:\n\n\"There is an animal in the garden. It came over the wall on Tuesday, or possibly through it. It has eaten the fish, it has ruined the lawn, and it is sleeping in my wife's summerhouse. We are hosting on Saturday. I will pay anything. ANYTHING.\"",
        "env": "• THE HOUSE — marble, colonnades, a fountain, and a garden under glass at one end with fruit trees that have no business growing here.\n• THE GARDEN — wrecked. Beds flattened, an ornamental pond with no fish in it, and a set of tracks across the lawn that stop dead in the middle of it.\n• THE SUMMERHOUSE — painted, delicate, and there is something the size of a cart asleep in it, breathing.\n• THE FAMILY — watching from the upstairs windows. All of them. Including three children who are absolutely thrilled and will shout advice.\n• THE STAFF — have quietly stopped going outside and are enjoying themselves.",
        "if_they": "…look at the tracks, they start in the middle of the lawn. It did not come over the wall. It came through a wrinkle and the wrinkle is gone.\n\n…fight it, it is a [[cr-tear-ogre|tear-ogre]] and that is a hard fight for level three. It is also asleep, slow to wake, and not hunting anybody.\n\n…be clever, this is the intended route and it should work: it is hungry and lost, and it will follow food. A cart of meat from the Long Table walks it out through the gates and down to the flats, slowly, in front of the entire street.\n\n…let the children out to help, the parents will faint and the kids at the table will love it.",
        "outcome": "THE PAY: he said anything and he meant it — fifty gold, and he is embarrassed it is not more, and he will tell everyone at Saturday's party who did it.\n\nTHE LOOT: the wife insists they take something from the house. Let a player pick from a shelf of genuinely lovely useless things, and let one of them turn out to be useful later.\n\nAND: an invitation to Saturday. Which is a whole other evening if you want one."
      },
      "body": "WHY IT WORKS. Big animal, beautiful house, rich people panicking, and two routes that both pay — hit it, or lead it out with a cart of meat in front of the whole street.\n\nTHE TEAR-OGRE IS A REAL THREAT and the party has seen one penned at Lastlight. If they pick the fight, let it be genuinely frightening, and let them run if they need to. Nothing here punishes them for choosing the sausages.",
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-bottles",
      "type": "location",
      "parent": "f-locations",
      "leadsTo": [],
      "rev": 8,
      "title": "Nine Hundred Bottles — potions, tonics and remedies",
      "order": 62,
      "tags": [
        "city",
        "shop"
      ],
      "fields": {
        "looks": "A tall narrow shop with every wall shelved floor to ceiling, and every shelf packed with small stoppered bottles, and every bottle lit from behind. Hundreds of them. Ladders on brass rails run the length of both walls and the shop boy goes up and down them at terrifying speed. The sign outside is a painted count, and somebody repaints the number whenever the stock changes; it currently reads NINE HUNDRED AND FOUR.",
        "who_is_here": "[[npc-merrit|Merrit Quist]], the proprietor, who does not sell you anything until he has asked three questions: where does it hurt, when did it start, and did anything touch you. Then he sends the boy up a ladder and the boy comes down with one specific bottle. He is never wrong and he is quietly delighted with himself about it.\n\nThe shop boy goes up and down the brass rails at terrifying speed and will race anybody.",
        "stock": "★ THE LASTLIGHT DEBT IS FOUR BOTTLES, FREE, AND THAT IS THE WHOLE OF IT.\n· TWO ON THE FIELD, put into their hands unasked — one STITCH and one KNITBONE — because he has looked at the four of them and that is what the answers came to. See [[b-comm-dusk|THE COMMISSION beat 2]].\n· TWO MORE OF THEIR OWN CHOOSING, whenever they come up to the shop, from any shelf below except the case. He takes a complaint, never an order — see [[npc-merrit|his sheet]] for how that sets the ceiling. ★ DELIVERED INSTEAD: the party never came up, so Merrit chose the two himself, a Potion of Climbing and a Potion of Healing, and sent them to [[b-comm-2|the Keystone]] the next morning. The debt is settled.\nFour for the party, not four each.\n\nPRICES ARE ANCHORED TO THE BOARD. [[unans-index|A job]] pays eight to fifty gold, and the shelf is priced so that one good job buys one good bottle. Do not drift them.\n\nTHE ONES THAT MATTER. Always in stock, no permit, no questions.\n\n| Bottle | Price | What it does |\n|---|---|---|\n| Potion of Healing | 50 gp | Drink it, roll 2d4+2, get that many hit points back. Takes your action. |\n| Stitch | 65 gp | The same 2d4+2, but you POUR IT ON somebody. They do not have to drink and do not have to be awake. |\n| Knitbone | 75 gp | Heals 1d8 now and 1d8 again ten minutes later. Rewards a party that can buy itself a moment. |\n| Potion of Greater Healing | 150 gp | 4d4+4. Four behind the counter, and he looks pleased if somebody buys one. |\n| Ironhide | 60 gp | +2 Armor for one hour. |\n| Backbone | 40 gp | Ends being frightened, and you cannot be frightened again for ten minutes. |\n| Second Wind | 60 gp | Removes exhaustion, all of it. You are as rested as if you had slept. |\n| Windward | 75 gp | Breathe anything for one hour — water, smoke, bad air, whatever is in a crease. |\n| Longspeak | 5 gp | Two people drink, and for an hour each can hear the other whisper however far apart they are. |\n| Bright Eyes | 50 gp | For one minute you notice everything in a place, no roll needed. Then a headache: disadvantage on saving throws and ability checks until you next rest. NOT on attack rolls. |\n| Antitoxin | 50 gp | Advantage on saves against poison for one hour. |\n| Potion of Climbing | 75 gp | Climb speed equal to your walking speed, and advantage on climbing, for one hour. |\n| Potion of Water Breathing | 180 gp | Breathe underwater for one hour. Two in stock and they have been there a while. |\n\nTHE CHEAP SHELF, by the door. No rolls, no mechanics, and the party should buy these constantly.\n\n| Bottle | Price | What it does |\n|---|---|---|\n| Wick | 2 sp | Your fingertip burns like a candle for an hour and it does not hurt. |\n| Quiet | 3 sp | Your footsteps make no sound for ten minutes. |\n| Ballast | 1 sp | You weigh twice as much for ten minutes. |\n| Glowdrop | 2 sp | You glow, faintly and unhelpfully, for an hour. |\n| A Good Bellow | 2 sp | Your voice is enormous for ten minutes. Cannot be turned down. |\n| Fastcolor | 1 sp | Your hair is whatever color is on the label until you wash it. Twice. |\n| Hearthdrop | 3 sp | You do not feel the cold for two hours. |\n| Savor | 5 cp | Whatever you eat next tastes of whatever you said out loud. |\n| Stopnose | 1 sp | You cannot smell anything for an hour. |\n\n★ AND THE CASE. Behind the counter, floor to ceiling, closed by a grated door — and with the grate shut you cannot make out a single label. Nothing in it is on the wall, nothing in it is on any list, and the only way to see inside is for Merrit to open it, which he does when he decides to and not when he is asked.\n\nTHE LASTLIGHT FREE PICK DOES NOT REACH THE CASE. Neither does money on its own.\n\n| Bottle | Price | What it does |\n|---|---|---|\n| Second Skin | 400 gp | The next hit that would knock you out does not. Once, and then the bottle is spent. |\n| Nightwater | 300 gp | For one hour you see in pitch dark exactly as well as you see at noon. |\n| The Ninth Hundred | not for sale at any price | He made it, it is the only one there has ever been, and he will not say what it does. |\n\n⚠ THE CASE'S CONTENTS ARE PROPOSED, NOT RULED. Written in so the shelf is runnable and so there is something to want. Swap any of it freely — the three rules that matter are that it is unreadable behind the grate, that Merrit decides, and that it is a long way out of reach at this level.",
        "hidden": "Nothing sinister. It is a good shop run by good people at fair prices. The one thing worth knowing is that everything on these walls is made with refined sunsalt, which is why it works, and which is why the price of every bottle went up the same week the price of a lamp did.\n\nTHE CASE IS NOT A SECRET AND IT IS NOT LOCKED, and Merrit will tell anybody so. It is grated because he does not want a conversation about every bottle in it with every person who walks in. What is in there needs deciding on rather than pointing at, and he is the one who decides.\n\n⚠ THE NINTH HUNDRED is a hook and not an item. The painted sign outside counts the stock and has never counted that bottle. Nobody has asked him why in years."
      },
      "body": "WHAT THEY BUY. Healing potions, and this is where the party restocks. Full list in WHAT THEY SELL. No restrictions, no permits, nothing complicated — they buy as many as they can afford.\n\nSTOCK LIMIT, the only one: four Greater Healing and two Water Breathing at any time, and the shelf refills in about a week. Everything else is unlimited.\n\nTHE TOY IS THE THREE QUESTIONS. Do not let the party point at a shelf. Make them describe the complaint and then produce the bottle. Kids will invent injuries purely to find out what comes back down the ladder.\n\nTHE LADDERS ARE CLIMBABLE and the boy will race anybody.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-proving",
      "type": "location",
      "parent": "f-locations",
      "leadsTo": [],
      "rev": 4,
      "title": "The Proving Floor — arms, armor, and a range out the back",
      "order": 64,
      "tags": [
        "city",
        "shop"
      ],
      "fields": {
        "looks": "Not a forge and not a junk shop — a showroom. A long marble hall with weapons mounted in racks down both sides at eye height, each with a little brass plate, and armor on stands in the middle like statues wearing it. Everything is polished. Nothing is dusty. There is a carpet.",
        "who_is_here": "Fitters rather than smiths, in aprons over good clothes, who will take a hero's measurements without being asked and bring things over unprompted. They are pushy in the way of very good salespeople and they are extremely nice about it.",
        "stock": "Everything here matches what a hero can carry on their own sheet, so a purchase can be written straight onto it.\n\nMELEE\n\n| Weapon | Price | Damage | Notes |\n|---|---|---|---|\n| Dagger | 2 gp | 1d4 piercing | finesse, light, throw 20 ft |\n| Quarterstaff | 2 sp | 1d6 bludgeoning | |\n| Handaxe | 5 gp | 1d6 slashing | light, throw 20 ft |\n| Mace | 5 gp | 1d6 bludgeoning | |\n| Shortsword | 10 gp | 1d6 piercing | finesse, light |\n| Battleaxe | 10 gp | 1d8 slashing | |\n| Longsword | 15 gp | 1d8 slashing | |\n| Warhammer | 15 gp | 1d8 bludgeoning | |\n| Rapier | 25 gp | 1d8 piercing | finesse |\n| Halberd | 20 gp | 1d10 slashing | two-handed, reach — hits from 10 ft |\n| Greataxe | 30 gp | 1d12 slashing | two-handed |\n| Greatsword | 50 gp | 2d6 slashing | two-handed |\n\nRANGED\n\n| Weapon | Price | Damage | Notes |\n|---|---|---|---|\n| Shortbow | 25 gp | 1d6 piercing | range 80 ft |\n| Longbow | 50 gp | 1d8 piercing | range 150 ft, two-handed |\n| Arrows, 20 | 1 gp | | |\n\nARMOR\n\n| Armor | Price | Armor Class |\n|---|---|---|\n| Leather | 10 gp | 11 + your Dex modifier |\n| Studded leather | 45 gp | 12 + your Dex modifier |\n| Scale mail | 50 gp | 14 + your Dex modifier, maximum +2 |\n| Chain mail | 75 gp | 16, flat. Dex does not apply. |\n| Shield | 10 gp | +2 Armor. Takes a hand. |\n\nKIT, on a table by the door\n\n| Kit | Price |\n|---|---|\n| Rope, 50 ft | 1 gp |\n| Torches, 10 | 1 sp |\n| Tinderbox | 5 sp |\n| Bedroll | 1 gp |\n| Rations, 10 days | 5 gp |\n| Waterskin | 2 sp |\n| Backpack | 2 gp |\n| Crowbar | 2 gp |\n| Grappling hook | 2 gp |\n| Explorer's pack, the lot | 10 gp |",
        "game": "THE RANGE, out the back. Sixty yards, straw targets, a sand bank, and a bored man who resets everything.\n\nTHE RULE: anybody may try anything in the shop that they are thinking of buying, free, as many times as they like. Give every hero one roll with whatever they pick and describe what happens. Nobody is charged and nobody is hurried.\n\nTHE HOUSE SHOT · beat 18 · the small target at the full sixty yards. Free to attempt, once a day.\nWIN: your name goes on the board by the door, and the shop gives you a quiver of twenty arrows and a tenth off anything you buy that day, forever, because they remember.\nTHERE ARE ELEVEN NAMES ON THE BOARD. One has been there forty years and the fitters will tell you about him unprompted.\n\nAND THE PLATE ON THE STAND. It is enormous, nobody is buying it, and the fitters will help anybody into it who asks. Beat 12 to walk in it without going over. There is no prize. Everybody wants to do it.",
        "hidden": "The back half of the building is a covered range — sixty yards, straw targets, a sand bank, and a bored man who resets everything. Anybody may try anything they are thinking of buying, and most of the shop's custom comes from people who came in to look."
      },
      "body": "WHAT THEY BUY. Everything in the Player's Handbook equipment lists, at book prices. This is the party's armory and it should be simple.\n\nTHE TOY IS THE RANGE, and it is why this place exists. They can shoot, throw, or swing anything in the shop before buying it. Give every hero one roll on the range with whatever they want to try and describe what happens. That is fifteen minutes of pure fun and it costs the campaign nothing.\n\nLET THEM TRY ON THE PLATE. It is on a stand, it is enormous, and the fitters will help anybody into it who asks. Nobody is buying it. Everybody wants to wear it.\n\nTHE HOUSE COMPETITION: hit the small target at sixty yards and your name goes on the board by the door. There are eleven names on it. One of them has been there forty years.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "game",
          "The game, and what you win"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "loc-sugar",
      "type": "location",
      "parent": "f-locations",
      "leadsTo": [],
      "rev": 5,
      "title": "The Sugar Vault — a confectioner with a ridiculous reputation",
      "order": 66,
      "tags": [
        "city",
        "shop",
        "comedy"
      ],
      "fields": {
        "looks": "A shop built to look like a bank, because the joke has been running for sixty years. Marble counter, brass grilles, and behind them a wall of small numbered drawers going up two storeys with a rolling ladder in front of them. You do not browse. You present yourself at the counter and make a withdrawal.",
        "who_is_here": "Clerks in green visors who take the order with total gravity, write it into a ledger, and hand it over in a paper packet sealed with wax. Nobody in this building has ever smiled at a customer and the whole city finds this hilarious.\n\n[[npc-hask|Hask Bind]] is the one the party meets, and he comes to THEM — he stands in the mud of the fairground and takes their order for four sweets the Vault means to name after them. See [[b-comm-dusk|THE COMMISSION beat 2]].",
        "stock": "A copper a packet unless marked. The printed list on the counter has numbers and no descriptions, so ordering is a gamble unless somebody tells you what is good — and everybody in Dunlath has an opinion about the numbers.\n\nWHAT COMES BACK, if they order blind. Roll a d8, or just pick.\n\n| d8 | What comes back |\n|---|---|\n| 1 | Glass buttons. Hard, sour, and they last an hour. Universally agreed to be the best value in the city. |\n| 2 | Something that fizzes so violently that children hold their mouths open to show each other. |\n| 3 | A single enormous humbug. One. It is the size of an egg and it costs the same as everything else. |\n| 4 | Salt liquorice. Nobody likes this. Everybody orders it once. |\n| 5 | Honeycomb shards, and the packet is mostly dust, and the dust is the good part. |\n| 6 | Little sugar animals, and no two packets have the same animals in them. |\n| 7 | Something faintly warm that stays faintly warm. Nobody will explain it. It is delicious. |\n| 8 | A packet of thirty tiny different things, which is the one to order if the table cannot decide. |\n\nNAMED DRAWERS, the ones people ask for.\n\n| Drawer | Price | What it is |\n|---|---|---|\n| 12 | 1 cp | The glass buttons. What a local orders. |\n| 88 | 2 cp | The fizzing ones. What a nine-year-old orders. |\n| 201 | 5 cp | A packet you are not allowed to open in the shop. The clerks are firm about this and will not say why. |\n| 400 | 4 gp | More than a week's wages, and the clerks will not say what is in it. Not dangerous, not magic, and genuinely worth the money. |\n| 401–404 | 1 cp | The party's own, once [[b-comm-dusk|Hask has taken the order]] — one per hero, names on the brass, holding what that player invented. |",
        "hidden": "⚠ DRAWER 400 IS STILL DELIBERATELY UNDECIDED, which is where Joby had it and where it is better. It is the one everybody asks about and nobody has bought from in years, because it costs more than a week's wages and the clerks will not say what is in it. It is not dangerous, it is not magic, and it is genuinely worth the money. Somebody will eventually spend the money — decide then, at the table, and make it worth it.\n\nDRAWERS 401 TO 404 ARE THE PARTY'S, and they do not exist until [[b-comm-dusk|Hask takes the order]]. One per hero, names on the brass plate, each holding the sweet that hero invented — a flavor, a texture and a name, in the player's own words. Write those down verbatim. They are player-authored and they outrank anything in this repo.\n\nTHEY ARE A PLAQUE RATHER THAN A LOCKER. A nine-year-old's name on a wall in the city, there any time they walk in. If the party later works out that a private numbered drawer behind a brass grille in a building run like a bank would be a very good place to leave something, that is them being clever and not a feature anybody designed for them."
      },
      "body": "WHY THIS EXISTS. It is a sweet shop run like a bank vault, it is enormously silly, and the boys will want to go back every single session. Opulence at pocket-money prices.\n\nTHE TOY IS THE DRAWERS. Four hundred numbered drawers and a printed list on the counter with numbers but no descriptions. Ordering is a gamble unless somebody tells you what is good, and everybody in Dunlath has an opinion about the numbers.\n\nCHEAP, HARMLESS, MEMORABLE: a copper each. Let players order by number and roll for what comes back if you like. Nothing here has a mechanical effect and nothing needs one.\n\nDRAWER 400 IS DELIBERATELY UNDECIDED. Somebody will eventually spend the money. Decide then, at the table, and make it worth it.",
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "stock",
          "What they sell"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ]
    },
    {
      "schema": 1,
      "id": "ref-party",
      "type": "note",
      "title": "▶ THE PARTY — what the table actually told us",
      "parent": "f-reference",
      "order": 5,
      "rev": 10,
      "tags": [
        "party",
        "players",
        "session1"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "source",
          "Where this came from"
        ],
        [
          "century",
          "Century (Ben)"
        ],
        [
          "sam",
          "Sam Silkweed (Drew)"
        ],
        [
          "aramil",
          "Aramil Quingalor (Harlan)"
        ],
        [
          "jef",
          "Jef Blackstone (Rowan)"
        ],
        [
          "mordrin",
          "Mordrin Fipplezepple (Brandon)"
        ],
        [
          "use",
          "How to use it — suggestions, not canon"
        ]
      ],
      "fields": {
        "source": "Collected in play at SESSION ONE (Lastlight), which is the session that was built to harvest exactly this. Everything in the boxes below is what Joby heard at his own table, or, for Mordrin, what Brandon told him directly. It is player-authored and it outranks anything invented in this repo.\n\nJef's fuller backstory lives on his shared character sheet in the OS rather than here.\n\nTHE FOLD MEMORIES (Joby, 2026-11-09). When the heroes went into the Fold, each of them was struck by a strong memory they had never known existed and were certain was real. Joby collected one from each player, and each is recorded under that hero below in Joby's words, together with what the player said the hero makes of the graffiti THE FOLDWRIGHT LIVES. Ben and Rowan had nothing to say about the graffiti yet and may add something later.",
        "century": "BEN HAS LEFT THE TABLE (Joby, 2026-11-23), for personal reasons, so Century is no longer played. ⚠ How Century leaves the story is open.\n\nOnce served a powerful and benevolent leader, who was killed. Century now wanders looking for purpose.\n\nHIS MEMORY FROM THE FOLD (Ben, passed on by Joby, 2026-11-07): \"Playing chase with his friends out in the wild as a boy.\"\n\n\"The wild\" here is ordinary wilderness, which still exists. The Folding shut away the monsters and evil things, not the wilderness (Joby, 2026-11-09; CAMPAIGN.md §1).\n\nON \"THE FOLDWRIGHT LIVES\": nothing from Ben yet.",
        "sam": "Essentially retiring. World-weary and done with the life he has led until now. This is a last hurrah, and he is passing through.\n\nHis animal companion is a weasel named Worm (Joby, 2026-11-04).\n\nHIS MEMORY FROM THE FOLD (Drew, passed on by Joby, 2026-11-09): a wall at night. Everything is dark except for what seems like firelight shining on the wall.\n\nON \"THE FOLDWRIGHT LIVES\" (Drew, 2026-11-09): his people lost ancient wandering routes in the Folding.",
        "aramil": "Backstory is still thin, but a strong revolutionary spirit is already showing. Hearing that the world is a colonial domain of the Surveyors — with none of the political detail — was enough on its own to start him radicalizing.\n\nHIS MEMORY FROM THE FOLD (Harlan, passed on by Joby, 2026-11-09): screams, an attack by orcs, and his family taken. Screams, chaos and the sensation of running.\n\nON \"THE FOLDWRIGHT LIVES\" (Harlan, 2026-11-09): his family has always been against the Folding, because it is against the natural order.",
        "jef": "Has a workable backstory already, on his shared sheet in the OS. What the table showed is that he is most engaged when he is hitting something.\n\nHIS MEMORY FROM THE FOLD (Rowan, passed on by Joby, 2026-11-09): his village being destroyed. He had two brothers and one sister, and his father was a warrior. Jef was out training in the woods when something flew over, and there was a lightning strike and black smoke. He ran back to the village and found a black dragon fighting a blue dragon, while two trolls and goblins stole things and people. Jef and his father were the only ones left, and his father died fighting when lightning struck him. Jef ran into the woods.\n\nJoby's note: this is the most elaborate of the memories by far, so take its essence rather than every detail.\n\nON \"THE FOLDWRIGHT LIVES\": nothing from Rowan yet.",
        "mordrin": "A gnome wizard (illusionist), joining in the role Tobin used to fill. FROM BRANDON'S BACKSTORY: his family runs the Gilded Wheel Trading Co.; his grandfather backed the Surveyors early; he went to an arcane college; and he is secretly Red Flag, with a cover story to his family that he is scouting business ventures. Brandon is leading Red Flag's internal structure: cells of five to ten, no contact between cells, and higher-ups who contact only the cell leaders.\n\nSETTLED WITH JOBY AND BRANDON, 2026-10-15: Mordrin is assigned to the party's rescue mission as its liaison, and that is his front.\n\nBRANDON'S ANSWERS, in his own words:\n· HOW HE GOT THE POSTING. \"I think the Gilded Wheel would be interested in seeking sources of fortune/resources from the (rift?) and put me to the task.\"\n· WHO HE REPORTS TO. \"I report to the Red Hats periodically to share information (potential allies, opportunities for sabotage on surveyor-associated industry, or any discovery on their motivations/organization/powers/technology). I probably report to one person (info TBD) and know one other member (also TBD) in my cell. I will 100% report about the party, but 'need to gauge their abilities' before recommending they be enlisted.\"\n· SUNSALT. \"The company definitely deals with sunsalt (though not exclusively). I aim to thread the needle about gathering information and/or sabotage without directly hurting the company (or incriminating them).\"\n\nHe wrote \"Red Hats\" by mistake, and it means Red Flag (confirmed 2026-11-04). His contact and the other member of his cell are his to name. His answer implies that the party does not know he is Red Flag.\n\nBRANDON'S RULING AT THE TABLE (2026-11-08 game, passed on by Joby): Mordrin had been with Green Fields only a short time, because his family got him the liaison posting a couple of months ago, and he is invested in it as part of being Red Flag's double agent. His understanding is that Wenna has been at her post for nearly two years.\n\nHIS MEMORY FROM THE FOLD (Brandon, passed on by Joby, 2026-11-09): he had a pet lizard while he was at wizard school, and he has no idea what has happened to it since. It is not a big memory, but Mordrin is shaken by the discovery of a memory he did not know he had, and by what that implies.\n\nTHE WORN OBJECT WITH THE SOCKET (Joby, 2026-11-23): Joby thinks he may have told Brandon that Mordrin would know what it is, having seen them before, that their use is very limited, and that goblins carrying one is very strange. ⚠ To be checked with Brandon.\n\nHIS FATHER (Brandon, at the table, 2026-11-21): a bearded man with a scar over one eye. Maud's mumbled description of the man who thanked her matched him.\n\nON \"THE FOLDWRIGHT LIVES\" (Brandon, 2026-11-09): Mordrin admires the Foldwright as an accomplished and renowned mage, but he does not put much stock in his being alive.",
        "use": "NOT CANON. Nothing below has been agreed and none of it should be run without Joby saying yes. It is here so the openings are visible.\n\nCENTURY is a man looking for someone worth serving, in a campaign that will offer him three false answers before the true one — the Ministry that decorates him, the movement that recruits him, and the faction that is right about everything and wrong about the method. A leader who was killed also rhymes hard with what is actually at the center of this world, and that rhyme is free.\n\nSAM is the only hero with nothing at stake, which makes him the one whose stake, when it arrives, will land hardest. Passing through also means he is not from Dunlath and can have known other places, which is worth something in a world that has forgotten some of them.\n\nARAMIL IS THE MOST URGENT OF THE FOUR. A ten-year-old radicalizing on his own means the campaign's central trap — that the permitted rebellion is owned by the occupation — is going to be personal rather than theoretical, and it means Red Flag may reach the party through a player instead of through [[npc-tobin|Tobin]] or [[npc-hettie|Hettie]]. Do not slow him down. Let him get there early and let the betrayal cost him something.\n\nJEF sets a pacing rule for every session from here: put something in front of him to hit, early, and do not make him sit through half an evening of talking to earn it."
      },
      "body": "WHY THIS DOCUMENT EXISTS. `CAMPAIGN.md` §8 lists the missing player material as the highest-priority open question in the entire campaign, by a wide margin — the note there is that until each region holds a piece of a PLAYER's story, the emotional spine of twenty sessions belongs to a non-player character. Session one was built to collect it. This is the collection.\n\nKEEP ADDING TO IT. Anything a player says in character that sounds like a fact about their hero goes in here the same night, in their words, before it is forgotten."
    },
    {
      "schema": 1,
      "id": "f-sessions",
      "type": "folder",
      "title": "SESSION LOGS — what actually happened",
      "parent": null,
      "order": 60,
      "rev": 1,
      "tags": [
        "log"
      ],
      "leadsTo": [],
      "fields": {},
      "body": ""
    },
    {
      "schema": 1,
      "id": "log-01",
      "type": "session",
      "title": "Session 1 — Lastlight",
      "parent": "f-sessions",
      "order": 10,
      "rev": 6,
      "tags": [
        "log",
        "session1"
      ],
      "leadsTo": [],
      "fields": {
        "date": "Played shortly before 2026-08-27. FILL IN THE ACTUAL DATE.",
        "recap": "WHAT WAS RUN: [[f-lastlight|LASTLIGHT]] end to end — the walk up through Dunlath, the fairground and its games, the ceremony (the crews, the faded, the white wagons, the healing of the Cinder Draw), the lighting and the tear, and [[enc-lastlight|the fairground fight]].\n\nWHERE IT STOPPED: after the fight, with the party invited to stay at [[loc-ossuary|the Keystone]] and told they would be awarded the following day. That is [[b-comm-1|THE COMMISSION beat 1]], so session one ran one beat into scene two.\n\nIT WENT WELL.\n\n⚠ THE REST OF THIS FIELD IS BLANK ON PURPOSE. What the heroes actually did in the fight, who they saved, who they could not reach, what they said to each other, what the players found funny — none of that is recorded here, because only Joby was at the table. Fill it in, or paste it from your own notes.",
        "plan": "SESSION TWO PICKS UP AT [[b-comm-dusk|THE COMMISSION beat 2]] — the field as the light goes, and the three people who come to them — because beat 1 is already played. Run beats 2 through 7: Merrit Quist, Hask Bind and Ganny Marle on the fairground and the crier at dusk, the night at the Keystone and the printed sheet naming Red Flag, the walk up through the wet city past the warrant boards, the awarding, the commission and the lie, Wenna's office and the clerk, and the woman and the boy on the steps.\n\nTHE EVENING CAN GO TO [[loc-ganny|GANNY'S CELLAR]] INSTEAD OF THE HOTEL, if they take her up on it. That runs as [[enc-ganny|the thing in Ganny's preserves]].\n\nHAVE READY: a real folded paper bird for [[b-comm-6|beat 7]].\n\nSOMETHING FOR JEF TO HIT — IT IS [[enc-ganny|GANNY'S CELLAR]]. Scene two itself still has no fight in it and neither does [[f-wreck|THE WAY IN]], but the night at her house does: three kits, and then a [[cr-tear-ogre|tear-ogre]] in a low room with no healer. Get her in front of them early. [[f-unanswered|The board]] is still there if the evening needs more.",
        "loose_ends": "PLANTED AND NOT YET PAID: the white wagons nobody watched leave; the scar-line and its skipping crow; the clock hands that started that morning; the bird-folder at the rope line and any birds the heroes were given; [[npc-hettie|Hettie]] counting at the rope line; the boy at the tower's foot, still unnamed; the one each hero could not reach; and the criers naming Red Flag by dusk.\n\nTO RECORD WHEN KNOWN: the rescue list from the fight, any keepsakes named, and anything a player said in character that sounds like a fact about their hero — that goes to [[ref-party|▶ THE PARTY]] the same night."
      },
      "body": "HOW THIS FOLDER WORKS. One document per session. The recap is what happened, the plan is what the next one opens on, and the loose ends are the promises the table is now owed.\n\nJOBY KEEPS HIS OWN NOTES IN THE OS TOO, and those are the primary record — this log is the tidied version. When he says the notes are ready, they get read and anything not already here gets folded in. Nothing is copied across automatically and nothing here should contradict them.\n\n⚠ NOTHING IN A RECAP IS INVENTED. If it was not witnessed or reported, the field says so and stays blank."
    },
    {
      "schema": 1,
      "id": "log-mordrin-cavern",
      "type": "session",
      "title": "Mordrin joins, into the Fold, the convoy fight",
      "parent": "f-sessions",
      "order": 20,
      "rev": 3,
      "tags": [
        "log",
        "fold"
      ],
      "leadsTo": [],
      "fields": {
        "date": "Played before 2026-11-03, when Joby reported it. FILL IN THE ACTUAL DATE.",
        "recap": "AS JOBY REPORTED IT, 2026-11-03. It was a great game, and it brought Brandon into the party. The heroes met [[ref-party|Mordrin]] and went into the Fold, and the memory effect struck on arrival. The players have not yet said what their new memories are, because Joby has left them to think it over, and he will collect the memories before the next game. Sam lost his entire memory apart from the new one, and he keeps the instinct of his ranger skills, so he can still fight.\n\nThey came out onto [[enc-cavern|the face]] and saw both groups of goblins making for the town, with the convoy and its ogre carrying prisoners below them and the patrol above. They attacked the convoy first. The convoy blew its horn and the patrol answered from higher up, which differs from the sheet as built, where the horn brings nobody that night. The game stopped with the party clearing the convoy well and the patrol close enough to be on them almost as soon as the convoy is finished.\n\nNOT REPORTED, and left blank rather than guessed: which commission beats ran before Wenna's office, how Mordrin's entrance and THE FOLDWRIGHT LIVES went, and how the sealed room and the doorway played.",
        "plan": "THE NEXT GAME OPENS MID-FIGHT on [[enc-cavern|the face]], with the convoy nearly cleared and the patrol arriving. Joby's prep list: the prisoners, of whom there are four and none of them from the tear at Lastlight; a harder patrol, with a bigger boss and a magic user; the town on the face and, eventually, the way up to the tower; and something for Sam's lost memory to touch.\n\nBEFORE PLAY, collect each player's new memory.",
        "loose_ends": "· The four prisoners are settled on [[enc-cavern|the encounter sheet]]; why the two put-away were put away, and whether their muddled memories come back, is still to come.\n· The horn was answered, so the patrol knows the party is here, and the town may too.\n· Each player's memory, still to come; whether Mordrin was struck as well is still open.\n· Still being prepped: the town, and something for Sam's lost memory to touch."
      },
      "body": ""
    },
    {
      "schema": 1,
      "id": "log-face-cleared",
      "type": "session",
      "title": "The face cleared, the four freed, an ogre called Bob",
      "parent": "f-sessions",
      "order": 30,
      "rev": 1,
      "tags": [
        "log",
        "fold"
      ],
      "leadsTo": [],
      "fields": {
        "date": "2026-11-08.",
        "recap": "AS JOBY REPORTED IT, 2026-11-09. The party finished off the convoy and beat the patrol with ease, which says the mobs need more hit points or bigger numbers. They took the mark on the ogre's yoke as a clue, and Joby also put the mark on the goblins' pouches of sunsalt. They took the knotted cord and caught its hint.\n\nThey freed the four prisoners and heard what each had to offer. [[npc-maud|Maud]]'s last memory is a meeting with coworkers and a Surveyor, after which she woke in the dark, searched for a way out, and was snatched by goblins. Brandon decided that Mordrin's family got him the Green Fields liaison posting only a couple of months ago, and that [[npc-wenna|Wenna Ash]] has held her post for nearly two years, so Maud has lost a great deal of time she cannot account for. She was told that Wenna took her place, she knows of Wenna, and she still feels and acts like a superior, which has put her at odds with Mordrin.\n\n[[npc-bram|Bram]] insists on coming along, and Joby is playing him as a bold, brash man who fears nothing, to his own detriment, and who will fight. [[npc-osric|Osric]] was nearly immobilized by fear until Century calmed him with charm person; he was a judge, he has no memory of how he got there, and he was played as a wild magic sorcerer who knew he had powers and never developed them, and who can no longer feel them. [[npc-annis|Annis]] got the least attention, and what she does next is open.\n\nMordrin took [[cr-salt-licker|the salt-licker]]'s instrument, and Aramil took the boss's +1 shortsword. The ogre was subdued, the party named it Bob, and Aramil is now in charge of it. It still wears the yoke, it is eating the goblin remains and saving some for later, and Aramil knows it is a very dangerous pet that will take a great deal of food to keep in line.",
        "plan": "THE NEXT GAME OPENS ON [[enc-cavern|the face]], still short of [[sc-town|the town]], with the party taking cover to rest. From the party's side the town has shown no reaction. Everyone is still together: the five heroes, Worm, Bob and all four of the freed.\n\nOsric is desperate to go home. Maud insists on being taken back to find out what is going on, and Joby's plan is that once she realizes Mordrin is not going back, because the rescue goes on, she will insist on coming with the party.",
        "loose_ends": "· The mobs were too easy: more hit points or bigger numbers before the town.\n· Maud's lost time needs lore and a way to run it: how time passes for the put-away.\n· What Maud knows of Wenna is open.\n· Annis has no role yet.\n· The party is walking toward a town that has its own ogre while leading one of their own.\n· Mordrin's instrument cannot be used until the party learns more, like the object from [[loc-ganny|under Ganny's cellar]].\n· There is still no known way home for the ones who want it."
      },
      "body": ""
    },
    {
      "schema": 1,
      "id": "log-gate-rushed",
      "type": "session",
      "title": "Maud's paper, the other Sam, the gate rushed",
      "parent": "f-sessions",
      "order": 40,
      "rev": 2,
      "tags": [
        "log",
        "fold",
        "town"
      ],
      "leadsTo": [],
      "fields": {
        "date": "2026-11-21.",
        "recap": "AS JOBY REPORTED IT, 2026-11-23. Ben will no longer be playing, for personal reasons, so Century is no longer with the party. ⚠ How Century leaves the story is open.\n\nAfter wrapping up with the convoy and the patrol, the party hid and rested.\n\nMordrin and [[npc-maud|Maud]] had a brief and important exchange. Maud found the folded paper in her coat pocket and drew it out, and Mordrin wrested it from her while she was in a moment of deep, almost paralyzing confusion. Joby ran her as having a few memories sparked by the paper, and the most important was the one from her sheet: someone thanking her politely, and the room going quiet. Joby asked Brandon for a distinguishing feature of Mordrin's father, and Brandon said a bearded man with a scar over one eye. Maud then mumbled a description of the man who thanked her, and it identified him as Mordrin's father. She also recalled a list of places in someone else's handwriting, which she had copied out at her kitchen table, and she was sure the list was not \"ours\".\n\nSam met his other self on the face, where the party was resting and hiding, and they fought. When the copy unfolded, Sam saw the visions from [[enc-other-sam|the unfolding]]: the dotted line across the planes, like a route on a map; the wall lit by firelight, turning to show the landscape of his ancestral lands with the glow on the far horizon; and the ticket, which Drew was given as a handout. He also got the prompt for the memory of his choice, which Drew has not shared yet.\n\nThe party chose to approach [[t-gate|the lowest gate]] as prisoners, and then sprang an attack on [[cr-goose|the goose]] and the guards. The goose sounded the alarm and the gong was rung, so the party is in the middle of the goblin waves.\n\nJoby added another goblin caster on the spot, one with healing magic, which is now built as [[cr-salt-smoother|the salt-smoother]]. It mistook Bob for still being on the goblins' side, and it healed Bob while he was battling the goose.",
        "plan": "THE NEXT GAME OPENS MID-FIGHT AT [[t-gate|the lowest gate]], in the middle of the alarm's goblin waves, with Bob fighting the goose and the goblin healer believing Bob is on its side. Joby will be changing the number of goblins in the town on the fly, so the counts on the town's sheets are a guide and not a limit.",
        "loose_ends": "· How Century leaves the story.\n· The memory Drew chooses for Sam from the unfolding, which he has not shared yet.\n· Mordrin now holds Maud's paper, and he has heard her describe his father as the man who thanked her before the room went quiet.\n· The goblin healer thinks Bob is still on the goblins' side."
      }
    },
    {
      "schema": 1,
      "id": "b-comm-dusk",
      "type": "beat",
      "title": "2 — Toward dusk: three people find them",
      "parent": "f-commission",
      "order": 25,
      "rev": 8,
      "tags": [
        "act1",
        "session2"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ],
      "body": "WHAT CHANGES HERE. The Rector goes back to writing down faces, and over the next hour the party finds out what being famous in this city actually means. Everyone in Dunlath was on this field this morning, and everyone saw four people go the wrong way.\n\nRUN THE THREE IN ANY ORDER, and let them overlap and interrupt each other. Two of them are giving things away. Only [[npc-ganny|Ganny]] wants something, and hers is the only one with a job in it.\n\nTHEY HAVE NO MONEY AND NO BADGE YET. The purse and the writ are tomorrow. Everything offered this afternoon is offered on the strength of what they did — nothing is bought and nothing is earned, all of it is given. Do not say that out loud. Just make sure nobody pays for anything today.\n\nTHE BEAT IS TEMPTATION. There is a hot bath and a bed waiting at [[loc-ossuary|the Keystone]] and three reasons not to walk up there yet. If they go straight to the hotel anyway that is fine, and all of this keeps.\n\nLET THE DAY GET DARK ON THEM. It starts in bright afternoon and ends at dusk with the lanterns being rehung, and Ganny should arrive last, when the light is already going.\n\n★ THE FIGHT IS IN GANNY'S CELLAR, TONIGHT. Nothing on this field has a fight in it — but what she is asking them to come to does, and it is a real one: see [[enc-ganny|the thing in Ganny's preserves]]. If the table needs something to hit, get her in front of them early and let them go.\n\nCLOSE ON THE CRIER. The bell and the name are already written at the end of [[b-last-5|LASTLIGHT beat 5]]. Play it here, at dusk, after the giving, so that the warmth curdles while they are still holding the presents.",
      "fields": {
        "hook": "None of them has ever been given anything in their life, and this afternoon they cannot cross a field without somebody putting something into their hands.",
        "read_aloud": "MERRIT QUIST, mid-afternoon, working. “There is a man crossing the mud with a wooden crate on his hip, and a boy behind him carrying a ladder, which is the single most useless object on this field, and the boy is carrying it anyway. The man is going survivor to survivor — kneeling, asking questions, handing out small bottles — and he has been at it for hours.\n\nHe gets to you, and he looks at the four of you a moment longer than he looked at anybody else.\n\n‘Merrit Quist. Nine Hundred Bottles, up on the hill.’ He sets the crate down in the mud without checking what is under it. ‘I am going to ask each of you three questions, and I would like a truthful answer, because I have been lied to all afternoon by people who wanted to be brave about it.\n\n‘Where does it hurt. When did it start. And did anything touch you.’\n\nHe listens to all four answers before he says anything. Then he reaches into the crate without looking and comes up with two bottles, and holds them out.\n\n‘That one you pour on somebody who has stopped talking to you. That one you drink, and then you wait, and then it works again. Do not save them for a better occasion. There is not going to be one.’”\n\n★ HE HANDS OVER A STITCH AND A KNITBONE. Two, for the party, not one each. They may be under a cellar tonight with no healer, and this is the only healing they have.\n\nHASK BIND, any time, and he has been waiting a while. “There is a man in a green visor and sleeve garters standing at the edge of the field, and he is mud to the knee, and he has not once looked down at it. He has a ledger open across both forearms, a pencil, and a flat wooden case under one arm.\n\n‘Hask Bind. The Sugar Vault.’ He does not offer to shake hands, because his hands are full. ‘The Vault intends to add four drawers. I require, from each of you, a flavor, a texture, and a name.’\n\nHe waits. Behind him somebody in the crowd says something about it, and he does not turn around.”\n\nASK EACH PLAYER IN TURN and write down exactly what they say. Then have him read it back, flatly, in full, however ridiculous it is — that is the joke and it must never break.\n\nGANNY MARLE, last, with the light going. “The stalls have started lighting up again, because a crowd is a crowd. And there is an old woman in a very good hat who has been standing about thirty feet off for some time now, not queueing with the others, waiting for a gap.\n\nWhen she gets one she crosses quickly for eighty.\n\n‘Ganny Marle. The Impossible Corner — you’ll have seen the banner.’ A pause, and something goes over her face that is not grief. ‘I came down to look at it. The big one.’\n\nAnd then, and it costs her something to say: ‘I have a problem in my cellar, and I would rather not take it to the Ministry. Something has been getting in. Six jars of preserves in a fortnight and other things besides, and it is not a rat.’ She looks the four of you over the way a person prices a horse. ‘Come tonight. It comes out at night.’”",
        "env": "• THE HOUR — bright afternoon at the start of this beat and dusk by the end of it. Say it twice and let it get dark on them.\n• THE FIELD — half the stalls have reopened, because a crowd is a crowd and this stock will not keep. Hot fat, sugar, and one man still trying to sell garlands.\n• THE LIGHT — grain-lanterns picked out of the grass and rehung on the posts. By dusk the field is better lit than it was at noon.\n• THE CROWD — they are being looked at. People point, people bring their children over, and somebody shakes their hands and cannot say why. This has never happened to any of them before.\n• UNDERNEATH IT — names still being called, further off now, and by fewer voices.\n• THE TOWER — white, unmarked, and the crown still lit. Nobody on this field can quite stop looking at it.",
        "if_they": "…ask [[npc-merrit|Merrit]] for a named potion, he does not take orders and is not rude about it. He asks what they want to be able to DO, and then sends the boy up the ladder. Whatever comes down is the right bottle, and he is never wrong — which means the ceiling on this gift sits wherever you set it, in character, in the moment.\n\n…try to pay any of the three, none of them takes it. Merrit is insulted. [[npc-hask|Hask]] states that the transaction has already been recorded. Ganny says she is paying THEM, and that they have not agreed to anything yet.\n\n…ask [[npc-hask|Hask]] what on earth he is talking about, he explains it as though it were self-evident. The Vault has four hundred drawers. It intends to have four hundred and four. He is here for the contents.\n\n…give him something ridiculous, he writes it down verbatim and reads it back with total gravity, and that is the entire joke. Do not let him smile and do not let him editorialize. The worse the answer, the straighter the delivery.\n\n…ask what is in Drawer 400, he says he is not able to discuss the contents of a drawer. Asked again, the same sentence with the same intonation. It is policy rather than mystery and he would say so if anybody asked him the right way.\n\n…cannot think of anything, he waits, and he will wait a very long time. If they are genuinely stuck he offers to call again tomorrow, and means it.\n\n…ask whether they are being paid for this, no. They are being given a drawer, which he plainly considers the better end of the bargain.\n\n…ask for something to eat right now, he has samples in the case and hands them round while he writes.\n\n…ask [[npc-ganny|Ganny]] what the thing in her cellar is, she says that if she knew what it was she would not need them, which is true.\n\n…ask Ganny why not the Ministry, she says that a ministry matter in your cellar means you do not have a cellar. Every adult on this field would say the same, and it is the most ordinary sentence anybody says to them all day.\n\n…ask Ganny why THEM — this is the good question and the real answer is on [[loc-ganny|her location sheet]]. What she gives them is the plain half of it: four armed strangers who fought monsters in public this morning can walk into any street in this city tonight without one person asking them why.\n\n…refuse all three, nothing is withdrawn and nobody is offended. It is all still there tomorrow.\n\n…go looking for more of this, let them have it. Half the field wants to give them something, and most of it is a garland, a drink, or a hand on the shoulder.",
        "outcome": "THREE STANDING OFFERS, and only one of them has an hour attached.\n\n[[loc-bottles|NINE HUNDRED BOTTLES]] — a STITCH and a KNITBONE in their hands now, and TWO MORE of their own choosing waiting at the shop. Four free bottles in total, for the party. [[npc-merrit|Merrit Quist]] will not take an order, only a complaint.\n\n[[loc-sugar|THE SUGAR VAULT]] — four sweets the players invented, going into four new drawers with their names on the brass. WRITE DOWN EXACTLY WHAT THEY SAID. See [[npc-hask|Hask Bind]].\n\n[[npc-ganny|GANNY MARLE]] — tonight, in her cellar. It runs as [[enc-ganny|the thing in Ganny's preserves]] — an hour, with a real fight in it — and it is the only thing on this field that expires.\n\nTHEN THE BELL. The crier comes up the road with a paper and a name, exactly as written at the end of [[b-last-5|LASTLIGHT beat 5]]. Run it here if it has not been run already.\n\nAnd then [[b-comm-2|the Keystone]], whenever they finally go up."
      }
    },
    {
      "schema": 1,
      "id": "npc-merrit",
      "type": "npc",
      "title": "Merrit Quist — the man who is never wrong",
      "parent": "f-npcs",
      "order": 70,
      "rev": 5,
      "tags": [
        "act1",
        "city",
        "shop"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "Proprietor of [[loc-bottles|Nine Hundred Bottles]]. He enters the party's life on the field at Lastlight in [[b-comm-dusk|THE COMMISSION beat 2]], working, with a crate on his hip.\n\nHE IS NOT A REWARD-GIVER, and the gift lands far better if the party has watched him do it for three other people first. He came down because there are hundreds of injured people on a field and he owns nine hundred bottles. They are one stop on a long afternoon.\n\nHOW HE WORKS, AND IT NEVER CHANGES. Three questions — where does it hurt, when did it start, did anything touch you — and then he produces one specific bottle. He does not sell from a list and he does not take orders. A hero who names a potion gets asked what they want to be able to do instead, and then the boy goes up the ladder.\n\n★ WHAT HE ACTUALLY PUTS IN THEIR HANDS ON THE FIELD, unasked and before anybody offers him anything: ONE KNITBONE and ONE STITCH. Not one each — two, for the party. He does it because he has looked at the four of them and that is what the answers came to, and he is never wrong. It matters that they leave the fairground holding these: they may well go under [[loc-ganny|Ganny Marle's cellar]] tonight, and the party has no healer beyond Sam's Cure Wounds, so those two bottles matter.\n\nAND TWO MORE WAITING AT THE SHOP, of their own choosing, whenever they come up for them. ★ DELIVERED INSTEAD: they never came up, so he chose the two himself and sent them to [[b-comm-2|the Keystone]] the next morning, with a note. FOUR FREE BOTTLES IS THE WHOLE DEBT — four for the party, not four each — and he considers it settled after that, though he will always be pleased to see them.\n\n⚠ THAT OFFER IS ALSO THE DIAL. Because Merrit answers a need rather than an order, the ceiling sits wherever you put it, in character, in the moment — and a man who is never wrong can decline to hand a nine-year-old something enormous without anybody at the table feeling refused. THE FREE PICK REACHES THE GP SHELF. It does not reach the case.\n\nTHE BOY WITH THE LADDER is worth keeping. He carries it everywhere, including places with no shelves in them, and he will race anybody.",
      "fields": {
        "who": "Merrit Quist owns [[loc-bottles|Nine Hundred Bottles]], Dunlath's potion shop, and he is never wrong about what a person needs. He comes down to the field after Lastlight with a crate on his hip, asks the party his three questions, and gives them a Knitbone and a Stitch, and the next morning he sends two more bottles to the Keystone with a note, a Potion of Climbing and a Potion of Healing, which settles the debt. His importance is that he is the party's source of healing in a party that has almost none, and the one who sets the ceiling on the magic they can get, because he answers a need rather than an order. He has no secret. The only thing worth knowing about him is on the shop's sheet: every bottle on his walls is made with refined sunsalt.",
        "looks": "Fifties, dry, and spotless on a field of mud that he does not appear to have noticed. Rolled sleeves, a leather apron with about forty small pockets in it, and reading glasses pushed up on his head that he never once uses.",
        "wants": "To be handed a complaint he has not heard before. He has been waiting years for one and has begun to suspect he has heard them all.",
        "voice": "Brisk, precise, and entirely without bedside manner. He interrupts, he corrects, and he is kind in a way that never once sounds like it.",
        "secret": "He has none, and neither does the shop. The only thing worth knowing is already on [[loc-bottles|the shop's sheet]]: every bottle on those walls is made with refined sunsalt, which is why they work, and which is why the price of a remedy went up the same week the price of a lamp did.\n\n⚠ PROPOSED, NOT RULED: that he has noticed that coincidence, and has not followed the thought anywhere, because he has a business to run."
      }
    },
    {
      "schema": 1,
      "id": "npc-hask",
      "type": "npc",
      "title": "Hask Bind — the clerk who does not smile",
      "parent": "f-npcs",
      "order": 80,
      "rev": 3,
      "tags": [
        "act1",
        "city",
        "shop",
        "comedy"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "A counter clerk at [[loc-sugar|the Sugar Vault]], and the whole joke of that shop delivered by one man. He finds the party on the field in [[b-comm-dusk|THE COMMISSION beat 2]] — not to give them anything, but because he is at work and he needs answers.\n\nWHAT HE IS ACTUALLY DOING. The Vault intends to name four sweets after them and add four drawers to the wall, and Hask has come to take the order. He requires, from each hero, a FLAVOR, a TEXTURE and a NAME. He writes down exactly what they say, and then he reads it back to confirm.\n\nTHAT IS THE WHOLE SCENE, AND IT BELONGS TO THE PLAYERS. Three blanks each. Write down what they actually say, word for word — it is player-authored and it outranks anything invented in this repo. Two nine-year-olds will take a great deal longer over three blanks than three blanks warrant, and enjoy every second of it.\n\nPLAY HIM ABSOLUTELY STRAIGHT. He is not being funny and he does not know that he is. He is conducting a formal consultation in a foot of mud on the worst afternoon this city has ever had, because the order has to be taken and he is the one who came to take it. NEVER LET HIM CRACK — however ridiculous the answers get, he writes them down and reads them back flatly and without comment. The children will do all of the work.\n\nWHY THE VAULT IS DOING THIS AT ALL, and nobody ever has to say it out loud: Dunlath reopened its food stalls within the hour, and a confectioner is naming a line after four new heroes before the dust has settled. That is this city exactly. The adults at the table will feel it and the children will simply be delighted.\n\nWHAT COMES OF IT: drawers 401 to 404 at [[loc-sugar|the Sugar Vault]], one per hero, names on the brass, holding whatever they invented. He also has samples in the case and will hand them round while he writes.",
      "fields": {
        "who": "Hask Bind is a counter clerk at [[loc-sugar|the Sugar Vault]], Dunlath's grand confectioner. He finds the party on the field after Lastlight because the Vault means to name a sweet after each of them, and he has come to take the order: from each hero a flavor, a texture and a name, written down exactly as said and read back without a flicker. What comes of it is drawers 401 to 404 on the Vault's wall, one per hero, with their names on the brass and their own sweets inside. His importance is small and specific: he is the campaign's straight man, the joke of a city that names sweets after its heroes before the dust has settled, and the reason the kids have a plaque in Dunlath that they invented themselves.",
        "looks": "Thirty-odd, green visor, sleeve garters, and mud to the knee that he has not once looked down at. A ledger open across both forearms, a pencil, and a flat wooden case of samples under one arm. His hands are always full, so he never offers to shake.",
        "wants": "To take the order correctly and get it written down exactly as it was said. Past that, for the ledger to balance, which it does.",
        "voice": "Complete sentences, no contractions, no volume at all. He answers the question he was asked and then stops, which reads as rudeness and is not.",
        "secret": "⚠ PROPOSED, NOT RULED. The Vault did not send him and the four drawers were his idea. He put it to the owner across the counter, the owner said do it if you like, and he has been rehearsing the wording ever since. He will not tell anybody this, and if the party ever gets it out of him it should cost him something to admit."
      }
    },
    {
      "schema": 1,
      "id": "bb-fold",
      "type": "note",
      "title": "▶▶ BACK BURNER — the Fold, and where it is going",
      "parent": null,
      "order": 7,
      "rev": 13,
      "tags": [
        "fold",
        "planning",
        "not-canon"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "status",
          "⚠ Read this first"
        ],
        [
          "shape",
          "The shape of the Fold"
        ],
        [
          "layout",
          "The layout, from Joby's sketch"
        ],
        [
          "arrival",
          "The first entry, and where to stop"
        ],
        [
          "memory",
          "The memory effect"
        ],
        [
          "ship",
          "The ship, and the bay"
        ],
        [
          "tower",
          "The folded-away tower"
        ],
        [
          "sunsalt",
          "What sunsalt is — the live thread"
        ],
        [
          "societies",
          "People still living in the Fold"
        ],
        [
          "open",
          "Undecided — Joby's"
        ]
      ],
      "body": "WHAT THIS IS. A holding place for everything settled or half-settled about what the Fold is like on the inside, so that none of it has to be remembered and none of it leaks into a runnable document before it is ready.\n\nNOTHING IN HERE IS CANON. It is not in [[world-fold|THE FOLDED WORLD]], it is not in the bible, and it must not be run off. When a piece of it is ready it gets built properly and taken out of here.\n\nIt exists because the Fold went from a blank to a whole design in one conversation, and a design that lives only in a conversation is a design that gets rebuilt from scratch later, differently.",
      "fields": {
        "status": "NOT CANON. Working notes only. Nothing here has been agreed except where a line says JOBY'S, which marks something he stated outright.\n\nWHAT IS ALREADY BUILT AND IS CANON, for the avoidance of doubt: the way into the Fold is opened with raw sunsalt pressed into a socket in a small worn object and held against a crease that is already there — see [[enc-ganny|the chamber under Ganny's cellar]] and [[b-wreck-2|THE WAY IN]]. Everything past the threshold is unwritten.",
        "shape": "JOBY'S, AND IT IS THE FRAME EVERYTHING ELSE HANGS ON. Being in the Fold is being inside an unfathomably immense and complex STRUCTURE. In places it closes to something like the inside of a cathedral. In others it opens into spaces that would reach a sky if there were one — and those are not empty: there are substructures inside them, visible and enterable. What the party will come to understand is a vast labyrinth.\n\nTHE RECONCILIATION WITH THE BIBLE, proposed and not yet ruled. The bible already holds two things it never connected: the banished zones are sealed pockets holding the world's swallowed places (a forest that loops back, a town where the same street occurs three times, a mountain larger inside than out), and the Snarl is the deep interior that nothing navigates — but it never said what the Snarl LOOKS like.\n\nSo: THE STRUCTURE IS THE SNARL, and THE SWALLOWED PLACES HANG INSIDE IT AS CELLS. That costs nothing and it gives the Fold two registers a nine-year-old can tell apart on sight — the structure, which is built, wrong-sized and empty, and the places, which are stolen, green, and have people in them. It also gives the gray somewhere to live: the Reactors bleed the CELLS from within, where no witness who would be believed can go.\n\nONE DETAIL WORTH KEEPING FROM THE BRAINSTORM: everything in the structure is sized slightly wrong for people. Steps too tall, doorways too narrow and far too high. Nobody explains it and nobody has to — it says THIS WAS NOT MADE FOR YOU in about four seconds.",
        "arrival": "JOBY'S: the first entry lands them in a SMALLER SPACE that soon opens into a MUCH LARGER one — a curved space big enough to hold an inner substructure the size of a mountain. THE SESSION ENDS AS THEY COME INTO THE INITIAL SMALL SPACE, so the great space is next time and none of the reveal is spent.\n\nTHE SMALL SPACE should be tight, unimpressive and clearly a service space rather than a grand hall — somewhere two faces nearly meet, or a landing on a stair running further up and down than the light reaches. Not built for them.\n\nTHE SOUND IS THE CLIFFHANGER, and it is free. The voices got louder and louder as the way opened; that is the entire reason they went in. THEY STEP THROUGH AND IT IS SILENT. They came for a sound and the sound is gone. Then, moving toward the opening at the far end, it comes back — not as voices but as REVERBERATION, with a delay so long it tells them the space beyond is miles across before they can see an inch of it. Stop there.\n\nALSO FROM THE BRAINSTORM, unused and available: nothing casts a shadow, because the light comes diffusely from everywhere and nowhere, a soft and eerie glow with no visible source (Joby, 2026-11-04), and there is no day or night in the Fold; the way back is visible from everywhere until they walk round something and it is not, because the cell is densely folded; and direction does not survive the crossing, so a party that went in as a line arrives in the wrong order.\n\n★ THE ENTRY ROOM IS NOW BUILT and runs as [[b-wreck-3|THE WAY IN, beat 3]]. It ends the evening sealed, silent and shadowless, with no way on and no way back that the party can find.\n\n★ THE WAY OUT AS BUILT (2026-10-12): NO PUZZLE. Joby cut the puzzle because the session is full. The filled doorway is two overlapping layers of wall with a gap between them, found by looking from the side, and it runs as [[b-wreck-4|THE WAY IN, beat 4]].\n\n★ SAVED FOR A FUTURE PUZZLE ROOM, where solving it should teach the party something about the Fold and lead somewhere valuable: THE SHADOW PUZZLE. Light in the room comes from every direction, so nothing casts a shadow; bodies close together begin to, and the whole party standing in single file against a tall narrow doorway, with somebody on somebody's shoulders, throws a shadow the shape of the door, which opens it. Clues: huge old footprints facing the door, the doorway brighter than the walls, and an illusionist's sense that a shadow is only light something got in the way of.\n\nALSO BRAINSTORMED 2026-10-12 AND NOT USED: everyone speaking at once makes the first echo; standing in the order they came through; sitting along the chest-high step to be one tall thing; a detail shared across the heroes' memories, said aloud; unfolding the door along its creases with hands at several heights; walking backward through the blank wall they came in by.\n\n★ THE WAY OUT IS A MINI PUZZLE, and it is the top of the NEXT session, never the end of this one. Ending on an unsolved puzzle is a miserable stop.\n\nTHE DESIGN, proposed and not yet built — two ideas and no more:\n· IT DEPENDS WHERE YOU STAND. The room looks sealed from every ordinary vantage. From one position — low down, lying on the floor, along the wall from the corner — there is plainly a seam. The lesson is LOOK AT IT FROM SOMEWHERE ELSE, which is the single most useful habit this campaign could teach them about the Fold. Needs a nudge available in case nobody thinks to get down.\n· IT WAS NOT BUILT FOR PEOPLE. The seam has a catch on it, and the catch is set at a height meant for something eight feet tall. Nothing is hidden and nothing is clever — it is simply out of reach, and they have to boost each other.\n\nRUN THEM TOGETHER: get down, find the seam, then somebody goes up on somebody's shoulders. Ten minutes, two ideas, both physical, no dice needed, and it ends with a nine-year-old standing on a fighter. It cannot be failed, only fumbled, which is funnier. It also IS the theme rather than illustrating it — they prove THIS WAS NOT MADE FOR US with their own arms.\n\nA THIRD IDEA, NOT CHOSEN and kept in case it is wanted: the room is a folded thing under tension and responds to where weight sits, so the seam opens while people stand on the right parts and shuts when they step off. Best for a party of four because everybody gets a station, and the good bit is the last person out — but it is the fiddliest to explain at the table.\n\nAND WHAT THE SEAM OPENS ONTO: the face, warm wind, the enormous space, a ledge road going down toward roofs, and the floating mass hanging out there unreachable. See the LAYOUT field.",
        "memory": "JOBY'S, AND IT REPLACES AN EARLIER IDEA THAT IS DEAD. (The dead one: place-names not sticking unless written down. Cut — do not revive it.)\n\nTHE RULE: every entry into the Fold carries a POSSIBILITY of some sort of memory effect. Not guaranteed, not uniform, and not the same effect twice.\n\nWHAT HE WANTS ON THE FIRST ENTRY, specifically:\n· ONE PLAYER LOSES THEIR ENTIRE MEMORY. They keep their essential abilities and skills and nothing else. They know how to do what they can do and they do not know who they are.\n· ANOTHER PLAYER REMEMBERS SOMETHING FROM THEIR PAST THEY DID NOT KNOW THEY HAD FORGOTTEN. It is absolutely a memory — it has the weight and the detail of one — and it comes with an uneasy certainty that they never actually lived it.\n\nWHY IT FITS THE WORLD, and this is the thing that makes it more than a stunt: the bible already says the Folding took memory, that a memory is a thread from a person to a place, and that the folding creased those threads shut along with everything else. The Fold is full of other people's threads. Somebody standing inside it losing their own, or picking up one that was never theirs, is the setting doing exactly what the setting is.\n\n⚠ NOT YET DESIGNED: how it is chosen (rolled, picked, volunteered), whether it wears off, whether the recovered memory is true, and what a player does at the table for an evening with no past. All Joby's.",
        "ship": "JOBY'S: there is a SHIP that carries them around inside the Fold, docked in a HOLDING BAY near one of their entries. It is found on a later entry — the first entry is the rescue — and it is what really opens the Fold up as somewhere to adventure in.\n\n⚠ THE PROBLEM TO SOLVE FIRST, and it is load-bearing: the bible says only two things navigate the Snarl, the Armature and the Compass Spirit, and everyone else who went in wandered until they stopped. A ship that sails it contradicts that outright unless it is answered.\n\nTHE ANSWER PROPOSED IN THE BRAINSTORM: IT DOES NOT NAVIGATE, IT RUNS A ROUTE. It goes where its line goes and cannot deviate, like a funicular. The party gets access rather than freedom, new destinations become things they have to earn, and the rule survives untouched.\n\nTHE IMAGE, proposed: it does not look like a ship. It looks like a BUILDING THAT HAS COME LOOSE — a room you get into, with the door shut and the windows showing somewhere else by the time it opens. Refuse the wooden galleon.\n\nAND THE BAY IS WHERE THE HISTORY GOES: not a ship, but TWELVE BERTHS AND ONE SHIP LEFT. That single image says there was a service, it ran, it stopped, and somebody used to be here, with no exposition at all.\n\n★ JOBY'S, 2026-11-04: the bays are reached through the tower's lower levels, along the route the extracted salt is pumped out by. See the tower field.",
        "tower": "JOBY'S: a wizard's tower that was FOLDED AWAY, stayed in use for a long time afterward, and has since been abandoned. Creatures in the zones have been getting sunsalt and worked things out of it, peacefully or otherwise. It sits on or in the mountain-sized substructure in the first great space, and it is where the party learns THE PART OF THE MECHANISM THEY ARE MISSING — the reason [[enc-ganny|the object]] will not work in their hands.\n\n⚠ THE PACING FLAG THAT MATTERS MOST HERE: DO NOT SPEND THE TOWER ON THE RESCUE TRIP. It is the answer to the object in their pocket, and walking into it while fetching the five burns that mystery in one evening. Let them SEE it on the first entry — it should be impossible not to see — and not reach it. Then the trip after has two destinations, the tower and the bay.\n\nCANDIDATE, tidy and therefore suspicious, and entirely Joby's: the tower's people built the line the ship runs on, which would explain the berths, the object the goblins carry, and why creatures living along the route have salt and worked things.\n\n★ JOBY'S, 2026-11-04, SAVED FOR LATER, because the party does not reach the tower on this trip. THE TOWER IS WHERE THE EXTRACTION HAPPENS, and it is semi-automated. Goblins bring a person in, strap them in at the top, and leave, and the extraction goes on without them. The mark burned into the convoy ogre's yoke is repeated here, and it must appear somewhere on the tower itself, probably on its door (Joby, 2026-11-05). The sunsalt that is drawn out is pumped back down and out of the tower, and the flow runs out through the tower's lower levels. Those lead into the bays, where the party will eventually find the ship that carries them through more of the Fold. Still to be worked out together: the clues to where the salt goes and for whom. ⚠ TENTATIVE, 2026-11-21: who runs the tower, what its salt is for, and whose mark it is are on [[ref-search|▶ WHO TAKES PEOPLE]]. This replaces the earlier picture of the tower as simply abandoned.\n![[symbols/the-mark.svg|The mark, which must appear on the tower, probably on its door]]",
        "open": "· Whether the structure-is-the-Snarl reconciliation is adopted. Everything above assumes it.\n· WHERE THE TAKEN ARE KEPT — a FOLDED TOWN, occupied by goblins and other creatures, is Joby's pick and is the current direction. Why they were taken is leaning toward delivery to a buyer who extracts. Neither is settled.\n· DOES THE FOLDWRIGHT KNOW what sunsalt is, and what is his connection to it going back in? He bargained for limitless power through it, and canon says his moment of horror was about the RECIPIENT — so this would be a second, earlier ignorance, and whether he ever asked the price changes what kind of man sits at the center of this world.\n· WHO IS BUYING in the Fold. A new power, and a real commitment.\n· HOW MUCH THE PARTY LEARNS EARLY. The argument on the table is that in Act One they should see a room and not understand it.\n· How the memory effect is chosen and whether it wears off.\n· Whether the ship runs a fixed route, and who laid it.\n· Whether the tower built the line.\n· Whether the tower is in view from the town's streets the whole time.\n· What the floating mass actually is — a cell of swallowed country is the proposal, not a ruling.\n· The gray: the bible says the first lost place is partly gray. On the cell, presumably. Unconfirmed.",
        "sunsalt": "JOBY'S, AND IT IS THE BIGGEST IDEA ON THIS PAGE. Sunsalt is a UNIVERSAL FORCE — the energy of existence in raw form. It is not made of people and people are not its source. Humans are ONE source among many, and they deliver a particularly potent version of it. Humans are also NOT the source of the completed worlds' folding; that is a separate matter and this does not touch it.\n\nAND SOMEBODY IS EXTRACTING IT FROM PEOPLE, by ritual and by instrument. That is the buyer the goblins are delivering to.\n\nWHY IT IS NOT A RETROFIT. The bible has been holding a space for this. §8 Q17 asks what the deep floors do with the faded, and one of the three candidates already listed there is that their thinned threads are drawn off to sweeten the refining. THIS ANSWERS Q17 if adopted.\n\nWHAT IT SHARPENS, ALL OF IT ALREADY WRITTEN:\n· §7 RULE 12 — \"drawing it kills what it is drawn from, permanently, which is what makes the finale a genuine sacrifice.\" Currently reads as a fact about land. Stops being a metaphor.\n· THE GRAY — not pollution. A drained thing. Every fenced pocket outside Dunlath is somewhere something was taken out of, and the Ministry calls it a blight with no author.\n· [[npc-hettie|HETTIE'S LEDGER]] — her Reactor intake never balances, and her quietest count is a census of the faded. THOSE ARE THE SAME CRIME and she is one line from seeing it. She has not, because nobody alive would believe her.\n· SCALE IS FINE, because sunsalt is universal and the ordinary supply comes from everywhere — the strata, the seams, the land. The world's lamps are not lit with people and never were.\n\n⚠ DO NOT OVER-APPLY THIS (Joby, 2026-09-04). Human-derived sunsalt is NOT a primary source and is not a component of the supply. It is rare to the point of legendary, it is used for SOMETHING ELSE, and what that something is has not been decided and does not need to be yet. Perhaps a little of it reaches potions and perhaps none of it does. It is a specific ingredient awaiting a specific application — do not let it colour the Lamp Office, the shelves at [[loc-bottles|Nine Hundred Bottles]], or anything else ordinary.\n· NO-DEATH HOLDS. Extraction FADES rather than kills, and the faded are canonically not dead and can be found.\n\nTHREE TWISTS WERE PUT UP AGAINST THE OBVIOUS VERSION. Joby is LEANING TOWARD THE THIRD.\n\n★ THREE — IT GOES BACK IN, and this is the one he wants. If sunsalt is the energy of existence in raw form then it can be RETURNED: a drawn person restored, dead gray land brought back to life. So the substance the world is being murdered for is also the only thing that can undo the murder — which turns the finale from a demolition into a real dilemma, and makes Red Flag's arithmetic much harder to hold, because unfolding the world costs them the only cure for what has already been taken. ➕ AND JOBY WANTS IT CONNECTED TO THE FOLDWRIGHT IN SOME WAY. Undesigned.\n\nONE — THE POTENCY IS NOT \"HUMAN\", IT IS UNFINISHED-NESS. What the salt is richest in is what a thing still meant to do, which is why a child yields more than somebody contented at the end of a long life, and why the Snatch took a seven-year-old at a fair. Rhymes hard with the cosmology, since the Fold's whole purpose is completion and a finished thing has nothing left in it. NOT CHOSEN, still available, and it costs nothing to add later.\n\nTWO — A LEGAL, HONORED, VOLUNTARY VERSION STANDS IN FRONT OF IT. Giving is a public good with a plaque at the Lamp Office and a stipend and a small ceremony, entirely sincere, and it accounts for a rounding error of supply. It kills the exposé plot: the party comes back with SUNSALT COMES FROM PEOPLE and the city says yes, my grandmother is on the plaque. NOT CHOSEN, still available, and it is the Surveyors' signature move applied in a new place.\n\nALREADY IN CANON AND VERY SHARP UNDER ANY OF THIS: the field still the party eventually builds leaves a palm-sized patch of gray wherever it is staked, and the bible says they will have left their own handprints across the world by the end. They are already complicit. There is eventually a night when the only fuel within reach is something alive, and that should be a real choice rather than a scripted fall.",
        "societies": "JOBY'S: there are small societies of people still alive inside the Fold, found later, and they bring WHOLE NEW WRINKLES to the justification and the motivation behind all of this. Undesigned and deliberately so.\n\nWHAT IS WORTH PROTECTING WHILE IT IS UNDESIGNED: these are people who have lived inside the thing the world outside cannot remember, which means they are the only humans anywhere with an unbroken account of what happened. Whatever they believe about sunsalt, extraction and the Fold will be first-hand, and it will not match Dunlath's story or Red Flag's.\n\nThey are the natural home for the arguments nobody outside is able to make.",
        "layout": "JOBY'S, FROM HIS OWN SKETCH. This is the shape of the first place, and it corrects an earlier assumption in this document that put the town on the floating mass.\n\n· THE ENTRY is a narrow slot high on a CLIFF FACE, and that face is the wall of the enormous space.\n· THE TOWN AND THE TOWER CLING TO THE FACE ITSELF, below and along from the entry — terraced into the wall, not standing on the floor of anything. The tower is at the top of the cluster.\n· THE FLOATING MASS hangs separately out in the space, mountain-sized, with a built and labyrinthine interior of its own.\n\nWHAT THAT GEOGRAPHY BUYS, and it is a great deal for free: THE TOWN IS WALKABLE AND THE MASS IS NOT. The party can reach the town on their own legs along the face. They cannot reach that thing hanging out there without a ship — so the ship stops being a nice idea and becomes a visible, unreachable promise from the first minute they step out onto the wall. They will look at it for a whole session before they can touch it.\n\nTHE ROUTE IS THEREFORE A LEDGE ROAD cut along the face, worn, going somewhere. Follow the ledge, reach the town. Better than the groove-in-the-floor idea it replaces, and the ship's line can run the same face with its berths at the town — so the road they trudge and the route they later ride are the same infrastructure at two scales.\n\n⚠ STILL OPEN: whether the tower looms over the town in view the whole time they are in it. The argument for yes is that they would be working directly under the answer to the object in their pocket and unable to reach it."
      }
    },
    {
      "schema": 1,
      "id": "b-wreck-3",
      "type": "beat",
      "title": "3 — Through: the room with no way out",
      "parent": "f-wreck",
      "order": 40,
      "rev": 5,
      "tags": [
        "act1",
        "fold"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ],
      "body": "THE LAST TEN MINUTES OF THE EVENING, and the whole job of it is to put them INSIDE and stop.\n\nTHE CROSSING IS NOT AN EVENT. No rushing, no lights, no tunnel. One step, and they are standing somewhere else. Folding is a quiet, tidy, geometric operation and the Rectors' hands never hurry — nothing about this world suggests a vortex. The wrongness arrives a beat later, and it arrives as SILENCE.\n\nTHE SOUND IS THE POINT AND IT IS AN ABSENCE. The voices got louder and louder as the way opened, and that is the entire reason they went in. They step through and there is nothing. They came for a sound and the sound is gone. Let somebody say so.\n\nTHE WAY OUT IS [[b-wreck-4|THE NEXT BEAT]], a quick trick of the eye rather than a puzzle, and it runs straight on from here.\n\n⚠ AND THE WAY BACK CANNOT BE FOUND EITHER, which is what makes the room feel sealed. The order is still holding it open and has not betrayed anybody — it is simply that looking straight at a way is difficult from the outside and impossible from in here, so nothing shows on the wall they came through. Do not explain this and do not let anybody confirm it. The party does not know whether it is still there.\n\nTHE MEMORY EFFECT, AS JOBY RAN IT. On arrival each hero was struck with a vivid memory, and each player decided what theirs was. Sam lost his entire memory apart from that one new memory, which he somehow knows is his, and he keeps an instinctive grasp of his ranger skills. That was played on the session the table later rewound, and Joby keeps it as played.\n\nON THE RE-RUN (Joby, 2026-10-15): the players will not be asked to state their memories on landing. The first time, they were left with the question open to think about until the next session, and that still stands. Joby reminds them of the event as they arrive and lets each player decide when to tell him what their memory is.\n\n⚠ STILL OPEN, JOBY'S: whether Mordrin, who was not there the first time, is struck with a memory too.",
      "fields": {
        "hook": "Every single person who has spoken to them about this place has said the same thing in slightly different words: nobody knows what is in there, because nobody has come back. They are in there now. It is a small room that was not built for people, and it is completely silent.",
        "read_aloud": "\"There is no rushing and there is no falling and there is nothing to see on the way. You step, and you are standing somewhere else, and the somewhere else is warm.\n\nAnd it is silent.\n\nThe voices are gone. Not faint — gone. You came in here because you could hear them and you cannot hear anything at all.\n\nYou are in a room, and the room is small. Cut stone, or something enough like it. There is a step up along one side, and it comes to about your chest. There is a doorway in the wall opposite, and it is narrow enough that you would have to turn sideways, and it is easily twice as tall as any of you, and it is filled in solid.\n\nThe light is coming from no particular direction and there is a great deal of it, and it takes a moment before somebody works out what is wrong with it.\n\nNothing in here is casting a shadow. Not the step. Not the walls. Not you.\"",
        "env": "• THE FIRST SECOND — no transition of any kind. One step and they are standing. Let a player be the one to say that nothing happened.\n• SILENCE — total, and it is the change everybody at the table will feel, because the sound was the argument for coming.\n• WARM, and the air smells faintly of somewhere outdoors, which it should not, because this is a sealed room.\n• THE LIGHT — plenty of it, from no direction, and NOTHING CASTS A SHADOW. Give them a moment to notice before anybody says it.\n• THE SIZES ARE WRONG — a step up at chest height, a doorway twice as tall as a person and too narrow to walk through facing forward. Nobody explains it and nobody has to. It says THIS WAS NOT MADE FOR YOU in about four seconds.\n• THE DOORWAY IS FILLED IN. Not blocked, not rubble — the wall simply continues through where the opening is.\n• THE WALL THEY CAME THROUGH — blank. Nothing on it, nothing in the air in front of it, no seam, no shimmer.\n• IN THEIR ORDER — whoever went first is not necessarily standing at the front. Direction did not survive the crossing.",
        "if_they": "…look for the way back, they do not find it, and that should be played straight and without cruelty. There is nothing on that wall. The order is still out there holding it open and nobody in this room can know that.\n\n…shout, or call back through, nothing answers and the sound goes nowhere. It does not echo. In a stone room it should.\n\n…search the room properly, they find that it is very well made and completely sealed, and that everything in it is the wrong size. That is the whole of what tonight gives them, and it is enough.\n\n…try [[enc-ganny|the object]] on the walls, let them. It behaves exactly as it did in the chamber under the cellar: warmth, a flicker, and nothing. It is not the answer here either.\n\n…listen for the voices, there is nothing, and there is nothing every time they try. The sound comes back later and not tonight.\n\n…panic, let them, and do not rescue them from it. Nobody is in danger in this room and that is what makes it frightening.\n\n…ask what they are supposed to do now, that is the correct question and it is where the evening ends.",
        "outcome": "They are inside the Fold, in a sealed room built for something much taller, with no way on and no way back that they can find, and the sound they came for is gone. Let them sit in that for a minute, and then go on to [[b-wreck-4|the way out]], which takes a couple of minutes and is the next thing that happens."
      }
    },
    {
      "schema": 1,
      "id": "b-wreck-4",
      "type": "beat",
      "title": "4 — The way out: the doorway that is not filled in",
      "parent": "f-wreck",
      "order": 50,
      "rev": 3,
      "tags": [
        "act1",
        "fold"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "hook",
          "The hook — why do they care?"
        ],
        [
          "read_aloud",
          "Read aloud"
        ],
        [
          "env",
          "The place — quick sketch"
        ],
        [
          "if_they",
          "If they…"
        ],
        [
          "outcome",
          "Where it leaves them"
        ]
      ],
      "fields": {
        "hook": "The doorway only looks filled in. It is two layers of wall overlapping like folded paper, and from the front the overlap is invisible. Anybody who looks at it from the side finds the gap.",
        "read_aloud": "Read this when somebody looks along the wall at the doorway, or runs a hand over it, and not before.\n\n\"From the front the doorway is solid. From here, along the wall, it is not. The stone that fills it is two thin layers, one lying over the other like the flaps of a folded letter, and between them there is a gap: dark, narrow, and exactly as tall as the doorway. Warm air is coming out of it.\n\nYou could fit through it, if you turned sideways. Which is the only way this doorway was ever going to let you through.\"",
        "env": "THE TRICK IS ONE OVERLAP. The filling of the doorway is two panels of wall, one folded over the other, and face-on the edge where they overlap lines up so exactly that it reads as solid stone. From the side, or from right up against the wall, the gap between the layers is plain.\n\n• IT EXPLAINS THE DOORWAY'S SHAPE: narrow enough that you have to turn sideways, because sideways is how you get between two layers.\n• A DRAFT comes out of the gap, warm and smelling of outdoors, which is where the smell in the room has been coming from all along.\n• THE NUDGE, if nobody pokes at the doorway: Sam's ranger instinct catches the draft on his face. He does not know who he is, but he knows that moving air means a way out.",
        "if_they": "…look at the doorway from the side, walk along the wall to it, or run their hands over it, they find the gap. That is the whole of it.\n\n…only stare at it face-on, it stays solid, and that is fine for a minute or two. Then Sam feels the draft.\n\n…try the object from Ganny's cellar on it, a warmth, a flicker, and nothing, the same as always. They do not need it.\n\n…go through one at a time, they have to, because the gap only takes one person turned sideways. Ask the table who goes first. The order matters again on the far side.",
        "outcome": "Through the gap, one at a time and sideways, and out onto the face of the enormous space, where there are two groups of goblins: go to [[enc-cavern|the convoy and the patrol]]."
      },
      "body": "HOW TO RUN IT. Two minutes. This is a trick of the eye, not a puzzle, and it should be solved by the first person who gets curious about the doorway. Joby cut the puzzle here on 2026-10-12 because the session is full and the fight on the far side matters more; a real puzzle room is saved for later, where solving it can teach the party something about the Fold.\n\nWHY THIS ONE. It costs nothing and it still says something true: the room is folded, like everything else in this world, and the way out is a fold you can see once you stop looking at it straight on. Nobody explains that, and nobody has to.\n\nTHE SHADOW PUZZLE that briefly stood here is saved on [[bb-fold|the back burner]] for a future puzzle room."
    },
    {
      "schema": 1,
      "id": "enc-cavern",
      "type": "encounter",
      "title": "On the face — the convoy below, the patrol above",
      "parent": "f-wreck",
      "order": 60,
      "rev": 15,
      "tags": [
        "act1",
        "fold",
        "rescue",
        "fight"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "map",
          "🗺 MAP — the face, side view"
        ],
        [
          "setup",
          "Setup"
        ],
        [
          "creatures",
          "Creatures"
        ],
        [
          "terrain",
          "The face, and what can be used"
        ],
        [
          "tactics",
          "Tactics"
        ],
        [
          "reward",
          "Reward"
        ],
        [
          "loot",
          "Loot — what each group leaves behind"
        ]
      ],
      "fields": {
        "map": "![[maps/town-side-dm.svg|The town on the face, side view (DM). Click to open it full size.]]\nThe fight is on the switchbacks, top right. The player handout is [[map-town-side-player|the player version]].",
        "setup": "THE SHAPE IS JOBY'S. The party comes out of the shadow-door onto the face of the enormous space and sees two things at once. Below them, on the ledge road and walking toward the town, is a convoy that looks to be carrying cages, and the thing carrying them is big and mean. Above them, and coming down, is a patrol. They have to decide what to fight, who goes where, and how, and the decision is the encounter.\n\nREAD ALOUD as they step out. \"The doorway lets you out onto a ledge no wider than a cart, and the wind that comes up off the drop is warm.\n\nYou are high on a wall, and the wall goes down further than the light does and up further than you can see. It is the inside of something, and the something is so large that the far side of it is a haze. Out in the middle of all that air there is a mountain, hanging in nothing, and it is built: you can see openings in it, and stairs, and the light going through it in places.\n\nBelow you and along to the left, a town is clinging to the wall. Roofs on terraces, stacked one above another, cut into the face like a swallow's nest. At the top of the cluster there is a tower.\n\nA road is cut into the face below you, switching back and forth as it goes down toward the town. On that road, moving away from you, there is something very large walking bent over under a heavy wooden yoke, and hanging from both ends of the yoke are cages. Small figures trot around its legs with long poles, prodding it along.\n\nAnd above you, on the stair that comes down the face toward this ledge, somebody is coming down.\"\n\nTHE SOUND. When anybody speaks out here, the voice comes back from the far side of the space a very long time later. Say it the first time somebody shouts. It tells the table how big this place is before anybody can see an inch of the far wall.",
        "creatures": "TUNED FOR FIVE LEVEL-3 HEROES AND TWO ANIMAL COMPANIONS (Joby, 2026-10-13: the party is bigger now, so both groups hit harder). Either group alone is a real fight. Both at once is very hard, and is meant to be: the table should feel that taking on everything at the same time is a choice with a cost.\n\nTHE CONVOY, BELOW.\n• ONE [[cr-tear-ogre|TEAR-OGRE]] UNDER A YOKE, carrying three cages with the four prisoners in them (see REWARD). Use the sheet, but this one is older and bigger than the one under Ganny's cellar: HP 45 instead of 30. It is mean in the plain way a worked animal is mean — prodded all day, sore under the yoke, and ready to lash out at whatever is nearest, including its own drivers.\n• FOUR [[cr-snatch-goblin|SNATCH-GOBLIN]] DRIVERS with long goads, using the sheet as written.\n• ONE GOBLIN WITH A HORN, walking in front. The sheet as written.\n\nTHE PATROL, ABOVE.\n• [[cr-patrol-boss|THE PATROL BOSS]], a goblin bigger and steadier than the rest and wearing scraps of real armor. HP 40 · AC 15 · two attacks a turn at +5 for 1d8+3. It is the one holding the wolf's cord. Tricks on its sheet.\n• [[cr-salt-licker|THE SALT-LICKER]], a goblin magic user with glowing fingers and far too bright eyes. HP 16 · AC 12 · spits light at +5 for 2d6, and eats a pinch of raw sunsalt for each of its three spells. Spells and its weakness, the pouch, on its sheet.\n• TWO [[cr-crease-wolf|CREASE-WOLVES]], one on the boss's cord (the sniffer) and one loose. The sheet as written, and two together means their knock-down trick is live.\n• FOUR [[cr-snatch-goblin|SNATCH-GOBLINS]], the sheet as written.\n\nA player missing? Take one goblin off each group and change nothing else. Two players missing? Also drop the loose crease-wolf.\n\nTHE PARTY WILL BE WORN when the patrol arrives, because it comes straight on the heels of the convoy fight. If they are badly hurt, drop two goblins from the patrol and keep the boss and the salt-licker. Capture is a good fail state here, because a hero dragged through the town gate is the party's first way into the town.",
        "terrain": "FIVE THINGS ON THE FACE CAN BE USED, and the party should find them rather than be handed them.\n\nTHE DOORWAY THEY CAME OUT OF. It stays open, it is as narrow as it was from the inside, and one hero standing in it can hold it against anything that has to come at them single file. It is also a safe room behind them: anybody freed can be put back in there, out of the wind and out of the fight.\n\nTHE STAIR ABOVE AND THE LEDGE ROAD BELOW are both one person wide in places and two in others. Nobody can get round anybody on a narrow stretch, so the order the party stands in matters again, the same lesson as the shadow-door.\n\nTHE SLOPE BETWEEN THE SWITCHBACKS. The road goes down in long zigzags, and the face between one switchback and the next is steep loose scree. Sliding straight down it is the fast way to reach the convoy: beat 12 with Dexterity to arrive on your feet, or arrive anyway, prone, and take 1d6. It is a shortcut and a gamble, and a nine-year-old will want to take it.\n\nTHE DROP. The outer edge of every ledge is open air. NOBODY FALLS TO THEIR DEATH: anybody who goes over the edge lands on the switchback below, takes 1d6, and is now on the convoy's level. Say this before it matters, so the drop is a risk the players weigh rather than a trap.\n\nTHE CAGES THEMSELVES. Once the ogre throws the yoke down, the three cages are lying on a sloping ledge, and an unattended cage slides ten feet toward the edge at the end of every round. Grabbing one and holding it is beat 10 with Strength. Opening one is a wooden peg and takes an action. A cage teetering at the edge with somebody inside it is the moment to hand to whichever hero needs one.",
        "tactics": "THE CHOICE, AND THE TWO CLOCKS THAT MAKE IT A REAL ONE. Put them in front of the players plainly, because a choice the table cannot see is not a choice.\n\n• THE CONVOY IS GETTING AWAY. It is walking toward the town and it does not stop. It reaches the town's lowest gate SIX ROUNDS after the party is spotted, or about ten minutes of quiet if the party is not spotted at all. Once it is through that gate, those four are in the town and this is not the night to go in after them.\n• THE PATROL IS COMING DOWN. It reaches the party's ledge THREE ROUNDS after it starts hurrying, and it starts hurrying the moment the wolf has the scent.\n\nWHY THE PATROL IS COMING. The convoy's horn called it, as played, and the sniffer wolf on the boss's cord has the party's scent all the way down the stair.\n\nTHE CONVOY, NOW THAT SOMETHING BIG IS CARRYING IT. The drivers do not want trouble: attacked, they run, and the horn-goblin blows the moment it sees the party. THE OGRE is the trouble. While it is being driven it keeps walking, and the clock keeps running. The moment it is hurt, or its drivers scatter, it heaves the yoke off its shoulders onto the ledge — which starts the cages sliding — and turns to fight whoever is closest, bent and furious.\n\nTHE YOKE IS A WEAPON BEFORE IT IS PUT DOWN. On the first round it is attacked, it swings round with the yoke still on: that is its Sweep, and the cages swing with it. The people inside are shaken and terrified and not hurt. Say so, because a child will ask.\n\nTHE OGRE CAN BE TURNED. It hates its drivers more than it hates the party. A hero who cuts it loose from the yoke, frees it from a goad, or simply gets the drivers off it may find it stops, looks at them, and sits down on the road. Let a kind or clever table win this half of the fight that way. ⚠ PROPOSED, NOT RULED.\n\nTHE HORN WAS ANSWERED, AS PLAYED. The convoy blew it and the patrol answered from higher up, so the patrol knows the party is here and is already on its way down. Whether the town heard it too is still open.\n\nTHE PATROL FIGHTS, AND IT IS ORGANIZED. The boss keeps the sniffer wolf on its cord and sends the loose one and the goblins ahead, and it hangs back on the stair where only one hero at a time can reach it. The salt-licker stays behind the boss with a goblin beside it, softening the ledge under whoever is winning and unfastening whoever gets close to the boss. The goblins try to grab somebody small, as snatch-goblins do, and the wolves herd and bite. Take the boss down and the patrol stops being a patrol: the goblins scatter, and the sniffer, off its cord, fights on loose.\n\nGOBLINS ARE FRIGHTENED OF EVERYTHING, which is canon from Ganny's cellar, and it means that noise, light, and anything that looks bigger than it is will scatter them. A Color Spray, a Silent Image of something large coming round the bend, or a hero roaring will empty a stretch of ledge. Reward it.\n\nIF THE PARTY IS LOSING, nobody dies. The goblins snatch whoever is down and start dragging them toward the town, and anybody hit while dragging drops their burden. A hero carried through the town gate is a rescue for next time, not a death, and it should be said that way at the table.",
        "reward": "THE FOUR IN THE CAGES, and the scoreboard is how many cages are open at the end. None of them were taken at Lastlight (Joby, 2026-11-03): two are put-away, collected by the convoy band from the holding-creases the Ministry folds people into, and two were taken in a raid on another place entirely. There are three cages, so two of them share one.\n\nTHE TWO PUT-AWAY. Neither knows that they were put away. Each simply woke up in the Fold, and the goblins came for them soon afterward. Their memories are muddled as well. Whether those memories come back, and whether the town holds clues to them, is still to be decided.\n· [[npc-maud|MAUD HOLLAM]], Wenna's predecessor as the Green Fields recruiter. Green Fields told its members she had retired to the country. The truth, which she does not remember, is that she asked the wrong question at a meeting. ⚠ What the question was is Joby's.\n· [[npc-osric|OSRIC VANE]], a magistrate who refused to sign a put-away order and was put away himself. He is a wild magic sorcerer who never developed his powers (as played), and his magic has been switched off. The Surveyors can do that at will, and a human can bring it back only through a costly sunsalt ritual that is painful to the person being restored (see CAMPAIGN.md §3, The Surveyors).\n\nTHE TWO FROM THE BATH TOWN, somewhere else in the world. A tear opened in the hot room of its public baths and took them, and they are still in the baths' robes, filthy, with one sandal each.\n· [[npc-bram|BRAM TARROW]], a retired champion wrestler from the arena games, there for his knees. He is strong enough to lift a cage, hold a door or carry a downed hero, and he is not afraid of anything, to his own detriment, and will fight (as played). He keeps telling people who he used to be, and nobody has heard of him.\n· [[npc-annis|ANNIS CRALE]], the baths' stoker, who runs the sunsalt beds under the hot room. She can tell raw salt from refined by the smell and will not touch the goblins' pinches.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the two names for the put-away, that both are from Dunlath, and that it was the Surveyors who switched off Osric's magic. ⚠ PROPOSED, NOT RULED: the bath town's name; that the Ministry closed the baths \"for repairs\" and told the families the bathers were scalded and sent to a rest village; and that Annis says the salt delivery smelled wrong that morning.\n\nWHAT THEY KNOW. Five people from Dunlath went down to the town ahead of them, and one was a small boy in a best shirt holding a glass jar. They do not know his name. The Lastlight five, [[npc-finch|Finch]] among them, are in the town (Joby, 2026-11-03), and this is the hook that pulls the party down to it. ⚠ How the four came to see them is PROPOSED, NOT RULED.\n\nWHAT THE GOBLINS CARRY is in the LOOT field.\n\nAND THE QUESTION THE NIGHT LEAVES. Four rescued people and no known way home: the wall they came through is still blank from the inside. Do not resolve tonight whether the way back is there.\n\nAS PLAYED (2026-11-08): all four were freed, and the ogre was subdued and is now Aramil's, named Bob, still in the yoke. See [[log-face-cleared|the log]].",
        "loot": "TWO PILES, AND EACH ONE SAYS SOMETHING ABOUT WHO WAS CARRYING IT. The patrol was soldiers, so its pile is kit. The convoy was a delivery, so its pile is what was being delivered and the paperwork that went with it. ⚠ ALL OF THIS IS FILLED IN AND JOBY'S TO CHANGE; the three marked items touch canon and are flagged.\n\nTHE PATROL'S PILE, off the boss, the wolves' cords and the goblins' belts.\n• THE BOSS'S BLADE. A shortsword made for a hand bigger than a goblin's, so it is a little long and heavy for a person, which is the Fold's wrong sizing again. +1 to hit and +1 damage. ⚠ PROPOSED: it hums faintly when held near a crease, which would make it the party's first tool for finding weak points in here.\n• TWO POTIONS OF HEALING, in bottles with a [[loc-bottles|Nine Hundred Bottles]] label, snatched from somebody at the fair. Drink one and roll 2d4+2 to get that many hit points back. With no healer in the party, these matter.\n• A SLATE with the patrol's route scratched on it: the slot they came out of, the stair the patrol came down, and the town. The stair keeps going up past the slot, and at the top of it there is a mark that nobody can read. ⚠ WHAT IS UP THERE IS JOBY'S, and nothing tonight says.\n• ONE OF GANNY'S JAM JARS, half eaten, with her handwriting on the label. It came from some other raid on her cellar, because the band the party fought down there is dead (Joby, 2026-11-04), and a jar handed back to her is worth a laugh and a favor.\n• A PINCH OF RAW SUNSALT in a rag on every goblin, and THIRTY FEET OF BRAIDED CORD off the wolf.\n• THE SALT-LICKER'S POUCH, with whatever pinches it did not eat.\n• THE SALT-LICKER'S INSTRUMENT, as played: an ornate metal cylinder with a ball of raw salt at one end. Mordrin has it and cannot use it (see [[cr-salt-licker|its sheet]]).\n\nTHE CONVOY'S PILE, off the drivers, the horn-goblin and the yoke.\n• A SACK OF THE CAPTIVES' OWN THINGS, taken off them when they were caught: a purse, a scarf, a fiddle with one string, a pair of spectacles. Handing each one back is the best thing in this pile, and the captives will say so.\n• A FISTFUL OF DUNLATH COIN, about twenty gold in all, most of it fairground change. Goblins keep it because it shines.\n• THE HORN. Blown out here, its note crosses the whole space and comes back from the far side a very long time later. ⚠ WHETHER ANYTHING EVER ANSWERS IT IS JOBY'S.\n• THE TALLY, the most important thing in either pile. The horn-goblin carries a long knotted cord with one knot for every person taken. At one end there are FIVE KNOTS close together, which are the five taken from Dunlath at Lastlight. Further along the cord there are FOUR MORE, which are the four in the cages. Further still there are THREE MORE (Joby, 2026-11-03), and nobody in the party knows who they were. This is the party's first sign that people have been taken from other places too, which the Ministry has never disclosed, and it hints that the folding is weakening (Joby, 2026-10-15). ⚠ JOBY'S, TO FIRM UP LATER: where the three were taken from, possibly another city. Nothing tonight explains the rest of the cord.\n• A MARK BURNED INTO THE YOKE, and as played it is also on the goblins' pouches of sunsalt. It is the same mark that is scratched at the top of the stair on the patrol's slate. Nobody in the party can read it. ⚠ PROPOSED: it belongs to whoever these deliveries are going to. Do not explain it tonight.\n![[symbols/the-mark.svg|The mark, burned into the yoke and scratched at the top of the patrol's slate]]\n• A PINCH OF RAW SUNSALT on every goblin."
      },
      "body": "HOW TO RUN IT. Forty-five minutes to an hour. The decision at the top is half the encounter, so let them talk it over at the table before anybody rolls initiative, and draw the face for them: the doorway, the stair above with the patrol on it, the switchbacks below with the convoy, and the town at the bottom with the tower over it. A child gets the whole fight from that drawing in ten seconds.\n\nTHERE IS NO RIGHT ANSWER. Holding the doorway against the patrol is safe and lets the convoy go. Everybody down the scree after the convoy rescues people and leaves the patrol coming down on their backs. Splitting the party does both badly and is the most exciting thing they can do. Let the table own whichever they pick, and make the consequence of it clear when it lands rather than before.\n\nWHY THIS SHAPE IS RIGHT FOR THE FIRST FIGHT IN THE FOLD. Every fight so far has been somebody else's emergency happening to the party. This is the first one where they can see the whole board before it starts and choose, and that is the difference between being heroes in a disaster and being heroes on a mission. It also scores the same way the fairground did, by rescues rather than kills, which is the promise the campaign made at its very first fight.\n\nTHE TOWER IS IN VIEW THE WHOLE TIME and they cannot get to it tonight, which is exactly as it should be. Do not point at it.\n\n⚠ WHAT IS JOBY'S AND WHAT IS FILLED IN. Joby's: the face, the convoy below carrying cages toward the town, the patrol coming down from above, the choice of what and how to fight, and that this fight happens in the same session. Joby's on 2026-10-13: both groups beefed up for a party of five, and the cages carried by something big and mean. Filled in to make it runnable, and his to change: the tear-ogre as the carrier and its HP 45, the patrol boss and its stats, the numbers in each group, the two clocks, the ogre that can be turned, the scree shortcut, the cages sliding, and the horn. Joby's on 2026-11-03: the horn was answered by the patrol, as played; four prisoners, two put-away and two from another place, none from Lastlight; Wenna's predecessor and the magistrate whose magic was switched off; the put-away not knowing they were put away, waking in the Fold with muddled memories; the tally's five, four and three; and the Lastlight five and Finch waiting in the town. Also Joby's on 2026-11-03: a harder patrol boss and a magic user with the patrol, built as the boss at HP 40 and the salt-licker, whose stats and spells are filled in and his to change."
    },
    {
      "schema": 1,
      "id": "npc-ganny",
      "type": "npc",
      "title": "Ganny Marle — the woman with the fake hole",
      "parent": "f-npcs",
      "order": 90,
      "rev": 4,
      "tags": [
        "act1",
        "city",
        "red-flag"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "Eighty years old, in a good hat, running a swindle out of her own cellar — and the first person in this campaign to ask the party for something rather than give them something.\n\nWHERE SHE APPEARS. She crosses the fairground at dusk in [[b-comm-dusk|THE COMMISSION beat 2]] and asks them to come that night. The night itself is [[enc-ganny|under her cellar]]. The place, the swindle and the tunnels are on [[loc-ganny|her location sheet]], and her secret is on that sheet's HIDDEN field rather than repeated here, so that the two cannot drift apart.\n\nHOW TO RUN HER, AND IT IS ALL IN ONE TRICK: SHE HAS TWO VOICES. The first is the patter — nineteen years of standing at the top of six steps taking a penny off strangers, and it is warm, practiced, funny and completely hollow. The second is what is left when she stops performing, and it is flat, brief and much older. THE MOMENT SHE SWITCHES IS THE ONLY SIGNAL SHE EVER GIVES, and she gives it three times: when she says she came down to look at the big one, when she asks them to come tonight, and when somebody holds up a jar of preserves with the wrong handwriting on the label.\n\nSHE ASSESSES PEOPLE AND DOES NOT HIDE IT. She looks the party over the way somebody prices a horse. She is not being rude; she is deciding whether four armed strangers are worth the risk, and she decides yes.\n\nWHAT SHE MUST NOT DO IN ACT ONE: confess, recruit, explain, or make a case for anything. She is not a believer and she does not preach — [[npc-hettie|Hettie Sarn]] is the one who puts the argument. Ganny is infrastructure who happens to be lovable, and the party should leave her cellar certain she knew more than she said and unable to prove a word of it.\n\nSHE IS NOT A COMBATANT and she is in the chamber during the fight, on the wrong side of it, and cannot get up the ladder quickly. That is deliberate — see [[enc-ganny|the encounter]].\n\nHER SISTER (Joby, 2026-11-08). Ganny's younger sister Nell lived in [[sc-town|the town on the face]], which the fold swallowed about two generations ago in the middle of its parade. Ganny remembers the town and the Ministry's notice about it, and she believes Nell never wrote after their quarrel over their mother's house. Nell did, on parade morning, and the letter is in the rubbish heap below [[t-mess|the mess]]. ⚠ Whether this is part of why Ganny keeps a door for Red Flag is Joby's.",
      "fields": {
        "who": "Ganny Marle is eighty, wears a very good hat, and runs THE IMPOSSIBLE CORNER, a penny sideshow swindle in her own cellar. She is the first person in the campaign to ask the party for something rather than give them something: she crossed the fairground at dusk after Lastlight and asked them to deal with the thing in her preserves, and that night [[enc-ganny|under her cellar]] is where they watched a goblin open a crease with raw sunsalt and a small worn object. Secretly she is Red Flag, a courier node rather than a believer, because the hatch under her cellar opens onto the old sunsalt works the underground uses as its road. Her importance is that she is the party's first thread to Red Flag, one they cannot prove, since she plainly knew more than she said. One of her jam jars turns up in the patrol's loot on [[enc-cavern|the face]].",
        "looks": "Eighty, small, and dressed better than the house. The hat is genuinely good and she is aware of it. She goes down a dark ladder without needing to look at her feet, which is the first thing about her that does not add up.",
        "wants": "The thing in her cellar gone, tonight, without anybody official ever hearing about it — and that is the whole of what she will say she wants. What she actually needs is for her road to stay open, and she cannot say that to anybody.",
        "voice": "The patter, until it is not. Warm, quick, practiced, and full of a showman's cheerful nonsense — and then it drops, mid-sentence, into something flat and brief, and then it comes back. She is not a good liar and she has never needed to be one, because nobody has ever asked her a serious question.",
        "secret": "On [[loc-ganny|her location sheet]], in the HIDDEN field, along with the three reasons she cannot ask her own people for help. It is not repeated here on purpose: one true copy, pointed at from everywhere else.\n\nThe short version for a DM who needs it mid-sentence: SHE IS RED FLAG, she is a courier node rather than a believer, the tunnels under her cellar are the underground's road, and the crease down there is a separate matter that her people wanted and the goblins reached first."
      }
    },
    {
      "schema": 1,
      "id": "loc-registry",
      "type": "location",
      "title": "The Registry — where everything is written down",
      "parent": "f-locations",
      "order": 25,
      "rev": 1,
      "tags": [
        "city",
        "ministry"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "ask",
          "What it will answer"
        ],
        [
          "hidden",
          "Hidden here"
        ]
      ],
      "body": "WHAT IT IS, IN ONE LINE: the human-staffed office that records what crossed a road, what came down a Reactor, and who was standing nearby. The Surveyors prefer human hands for human paperwork, so the whole of it is staffed by clerks.\n\nWHY IT MATTERS TO THE PARTY, AND IT IS THE THING THAT KEEPS GETTING MENTIONED WITHOUT BEING EXPLAINED. Three separate threads run through this building and none of them has had a home until now.\n· IT IS [[npc-tobin|TOBIN RELL]]'S EMPLOYER. The Accord's right of search says no expedition enters the creases without a Registry clerk to keep the record, which is why the party is given a man rather than asked whether they want one.\n· IT IS WHERE THE CRIER SENT THE WHOLE CITY. Anyone with knowledge of Red Flag is to present themselves here, and there is a reward — so on the morning after the fair there is a queue out the door of people with something to say about their neighbors.\n· IT IS AN ENORMOUS SEARCHABLE RECORD, and the party has a writ. This is the best investigative resource in Dunlath and nobody has told them it exists.\n\n⚠ AND EVERY QUESTION THEY ASK IS WRITTEN DOWN WITH THEIR NAME ON IT. Not as a trap and not as a trick — it is simply what this building does to everything, including itself. Do not warn them and do not have anybody warn them.\n\nTHE REGISTRY IS NOT SINISTER AND SHOULD NEVER BE PLAYED AS SINISTER. It is the most honest institution in the city: it writes down what happened, accurately, and gives it to whoever is entitled to ask. That is precisely what makes it dangerous, and the party will not feel that for a long time.\n\n[[loc-petition|The Petition Rail]] is the brass rail outside this building, which is where a person who is not entitled to ask goes instead.",
      "fields": {
        "looks": "Long, low and human. Where the government quarter is FOLDED — creases up every façade, nothing jointed, nothing carried there — this was BUILT, out of brick, by people, with mortar lines you can put a fingernail in. It is the plainest important building in Dunlath and it is the only one in the quarter that looks like work.\n\nInside: a hall of counters that runs further than it should, clerks at every one of them, and behind the clerks the shelving, going up three floors of galleries and back into the dark. Ladders on rails. The sound is paper and pens and low voices, all day.\n\nOutside, under a canvas awning, [[loc-petition|the Petition Rail]], polished by a lifetime of hands.\n\n⚠ THE BUILT-NOT-FOLDED CONTRAST IS PROPOSED, not ruled. It is a good detail and it costs nothing, but it is an invention.",
        "who_is_here": "Clerks. Hundreds of them, and every single one is human. Nobody here is important and everybody here is busy, and they are helpful in the specific way of people who like their filing system and are pleased to be asked about it.\n\nON THE MORNING AFTER THE FAIR there is also a queue, and it is long, and it is made of people who have come to say something about a neighbor and collect a reward. Play it without comment. Some of them are frightened, some are certain, and one or two are enjoying themselves.",
        "ask": "THE RULE: if it crossed a road, came down a tower, or happened where somebody was standing, it is in here. A writ gets it looked up. There is no roll — the answer is a clerk, a ladder, and a wait.\n\nWHAT IT WILL ANSWER\n· What crossed a given road on a given day, and who was on the gate.\n· Who was standing nearby when something happened, because faces get written down.\n· What came down out of a Reactor, in what quantity, signed for by whom.\n· Where a wagon went, if it went by road.\n· Who lives at an address, who used to, and when that changed.\n\nWHAT IT WILL NOT ANSWER, and always for the same reason — not secrecy, but that it was never written down here\n· Anything that happened inside a crease.\n· Anything the order did on its own account. The Surveyors do not file with the Registry; the Registry files for them.\n· Anything a Rector has marked, which a clerk will tell them plainly and without embarrassment.\n\nWHAT IT COSTS: nothing, and a wait, and a line in a ledger with their names on it.",
        "hidden": "[[npc-tobin|TOBIN FILES HERE NIGHTLY]], to an office upstairs that [[npc-wenna|Wenna]] has never dealt with and does not know exists. He is honest in both directions and that is the whole of the problem.\n\n⚠ OPEN, AND WORTH DECIDING BEFORE THE PARTY EVER COMES LOOKING: who reads those filings. [[unans-index|THE BOARD]] refers to a clerk at a third desk who is deliberately kept offstage. Whether that clerk is a person, a post, or a Surveyor wearing a coat is not settled.\n\nTHE THREE REMOVED PAGES from the [[loc-ossuary|Keystone]]'s register would have been copied here, because everything is. Nobody has thought to look."
      }
    },
    {
      "schema": 1,
      "id": "f-town",
      "type": "folder",
      "title": "THE TOWN ON THE FACE — the rescue",
      "parent": "act1",
      "order": 27,
      "rev": 1,
      "tags": [
        "act1",
        "fold",
        "town"
      ],
      "leadsTo": [],
      "fields": {},
      "body": ""
    },
    {
      "schema": 1,
      "id": "sc-town",
      "type": "scene",
      "title": "▶ RUN THESE IN ORDER — the town on the face",
      "parent": "f-town",
      "order": 10,
      "rev": 16,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue",
        "index"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "map",
          "🗺 MAP — the town, side view"
        ],
        [
          "order",
          "▶ The terraces, bottom to top"
        ],
        [
          "setting",
          "The lie of the land"
        ],
        [
          "before",
          "Before you start"
        ],
        [
          "ways",
          "Getting in, and getting out"
        ],
        [
          "after",
          "Where it leaves them"
        ]
      ],
      "fields": {
        "map": "![[maps/town-side-dm.svg|The town on the face, side view (DM). Click to open it full size.]]\nThe player handout is [[map-town-side-player|the player version]], and every map is under MAPS in the sidebar.",
        "order": "1. [[t-gate|The lowest gate]] · 4 goblins, a gong and [[cr-goose|the goose]], where the ledge road ends\n2. [[t-kennels|The kennels]] · 3 crease-wolves, 2 keepers and [[cr-kennel-master|the kennel master]], let out on the alarm\n3. [[t-mess|The mess]] · the old square, about 15 goblins, loud and cowardly, [[cr-parade-giant|the parade giant]] on the fountain, and [[cr-house-crab|the house-crab]] being bullied out of its home\n4. [[t-hoist|The hoist]] · a treadwheel crane walked by a tear-ogre, with [[cr-cliff-rook|the rooks]] and [[cr-old-rook|the old rook]] on the roofs above it\n5. [[t-cistern|The cistern]] · four of the Lastlight five, under [[cr-hatch-toad|the hatch-toad]]\n6. [[t-top|The top terrace]] · under the tower; Finch was taken up there, and nobody goes up this trip\nPLAYED ON THE FACE · [[enc-other-sam|Sam meets himself]], before the party reached the town",
        "setting": "THE TOWN WAS BUILT FOR PEOPLE, which makes it the first thing in the Fold that is the right size: human doors, human stairs, window boxes gone wild. The goblins have cut a goblin-sized door into the bottom of every human door, like a cat flap, and that tells anyone at a glance who lives here now. It also means Jef and Mordrin are small enough to go where the goblins go.\n\nTHE TOWN WAS FOLDED AWAY IN THE MIDDLE OF A PARADE (Joby, 2026-11-04), about two generations ago and long after the great Folding, when the fold slipped (Joby, 2026-11-08). The Ministry covered it with a closed road and a notice of regret, and people in Dunlath, [[npc-ganny|Ganny Marle]] among them, still remember the town. The parade's remnants are everywhere: faded bunting strung between the terraces, paper streamers gone to pulp in the gutters, a parade float stuck in the hoist yard, and the parade giant standing on the fountain. ⚠ The particular remnants are filled in. What the parade was for does not matter (Joby).\n\nThe terraces climb the face and are joined by stairs, ladders, rope bridges and one great hoist. There is no day or night in the Fold and the light is the same soft, sourceless glow as everywhere else, so the goblins keep their own rhythm with a gong, eating and sleeping in shifts.",
        "before": "THE NUMBERS are a guide, and Joby changes them on the fly at the table (2026-11-23). About 26 goblins in all and [[cr-bandmaster|the Bandmaster]] over them, [[cr-goose|the goose]] at the gate, 3 crease-wolves and [[cr-kennel-master|the kennel master]], 1 tear-ogre, the hatch-toad, [[cr-parade-giant|the parade giant]] with three goblins inside it, [[cr-house-crab|the house-crab]], and 6 [[cr-cliff-rook|cliff-rooks]] with [[cr-old-rook|the old rook]] on the roofs, spread across the terraces, so the party never meets all of them at once. Goblins are frightened of everything (canon from Ganny's cellar), so noise, light and anything big will scatter them.\n\nTHE ALARM. Once the gong, a horn or [[cr-goose|the goose]] sounds, 1d4+2 goblins arrive each round for three rounds, and then the kennels are opened. [[cr-bandmaster|The Bandmaster]] comes with the first wave, and from then on the goblins move together on his beat. The same rule is written out on every terrace where the party can be when it goes off. The town is already uneasy, because the convoy's horn was answered and the convoy never arrived.\n\nTHINGS TO FIND are on each terrace's sheet, under WHAT CAN BE FOUND. The goblin hoard is behind a loose stone in the base of the fountain in [[t-mess|the mess]].\n\nTHE FOUR FROM THE CONVOY wait in the slot doorway the party came out of, which is safe. [[npc-bram|Bram]] insists on coming along and [[npc-annis|Annis]] flatly refuses.",
        "ways": "IN, three ways, and the table picks.\n· THE DELIVERY. Heroes ride in the convoy's cages and the ogre walks them through the gate. This works only if the ogre was turned, and it gets them in quietly.\n· THE SMALL DOOR. Jef and Mordrin slip in through the goblin flaps, and Mordrin's illusions buy time.\n· THE FRONT GATE. A straight fight at the gatehouse, which gives Jef something to hit.\n\nOUT IS WHERE THE BIG FIGHT IS. The alarm goes, the kennels open, and the party retreats down the ledge road with four rescued people. Two shortcuts down are available: the goblins' rubbish chute, which runs down the face like a slide, and the hoist basket.",
        "after": "Back at the slot doorway with however many they got out, and without Finch, who was taken up to the top terrace before they arrived. The tower is above them and still out of reach, and they now know that the boy everyone came for is somewhere up there."
      },
      "body": "HOW TO RUN IT. This is a rescue, and the party will probably have to fight its way in, out, or both. Draw the face for them as a stack of six terraces with the tower on top, because a child takes in the whole job from that drawing at once.\n\nTHE TURN IS IN THE CISTERN. They reach the Lastlight prisoners and find four, and the four say the goblins came down for the boy and took him up. Let that land before anybody starts hauling.\n\n⚠ WHAT IS JOBY'S AND WHAT IS FILLED IN. Joby's (2026-11-04): a rescue that is fought in or out or both; the town as pitched, with the goblin doors, the six terraces, the cistern and the hatch-toad; and Finch not in the cistern but taken up toward the tower. Filled in, and his to change: the numbers on each terrace, the alarm rule, the toad's stats, and the four from the convoy waiting in the doorway. STILL OPEN: the names of the other four of the Lastlight five; whether the town was swallowed at the Folding or built by the tower's people; what is on the top terrace; and what happens to Finch up there."
    },
    {
      "schema": 1,
      "id": "t-gate",
      "type": "location",
      "title": "1 — The lowest gate",
      "parent": "f-town",
      "order": 20,
      "rev": 15,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "use",
          "What can be used"
        ],
        [
          "finds",
          "What can be found"
        ]
      ],
      "fields": {
        "looks": "The ledge road runs into a stone gatehouse built for people, with a heavy human gate and a goblin flap cut into the bottom of it. A gong hangs in the arch, and parade bunting is still strung across it, its colors gone soft.",
        "who_is_here": "4 [[cr-snatch-goblin|snatch-goblins]] on the gate. They are expecting the convoy, it is late, and they are watching the road.\n\n[[cr-goose|THE GOOSE]], the real tyrant of the town, which guards the road in front of the gate. The goblins are frightened of it and give it a wide berth. If it sees an intruder it honks on its turn, and the honk sets off the alarm exactly as the gong does. Once a round it can hiss at one hero within 10 feet, who must beat 12 or spend their next turn backing away from it. FOOD IS THE WAY PAST IT. It ignores the wolf treats from [[t-kennels|the kennels]], but any food thrown to it buys a round of peace while it eats, and the party's own rations count.\n\n[[cr-salt-smoother|THE SALT-SMOOTHER]], a goblin healer Joby added at the table (2026-11-21). It eats a pinch of raw salt for each spell and carries four. SMOOTH: one creature it can see within 30 feet gets back 2d4+2 hit points. EASE: everyone within 10 feet of a spot it picks within 30 feet gets back 1d4 hit points, heroes included if they are standing in it. All of its healing works at range. A hero who hits it can knock its pouch away instead of doing damage, and without salt it cannot cast. As played, it took Bob for one of the goblins' own and healed him while he fought the goose.",
        "use": "THE THREE WAYS IN all end at this gate, and the table picks. THE DELIVERY: heroes ride in the convoy's cages and the ogre walks them through the gate, which works only if the ogre was turned and gets them in quietly. THE SMALL DOOR: Jef and Mordrin slip in through the goblin flaps, and Mordrin's illusions buy time. THE FRONT GATE: a straight fight at the gatehouse.\nTHE GONG is the alarm, so a goblin that reaches it brings the town. Get to it first, or muffle it, and remember that [[cr-goose|the goose]]'s honk brings the town just the same.\nWHEN THE ALARM SOUNDS, whether from the gong, a horn or [[cr-goose|the goose]], 1d4+2 goblins arrive each round for three rounds, and then the kennels are opened, which lets out three crease-wolves, two keepers and [[cr-kennel-master|the kennel master]]. [[cr-bandmaster|The Bandmaster]] comes with the first wave, and from then on the goblins move together on his beat. AS PLAYED (Joby, 2026-12-03): in this fight he has not shown up yet, and he comes with the next wave, which is the last. The same rule is on [[sc-town|the town sheet]], because the alarm can go off anywhere in town.\nTHE GOBLIN FLAP lets a Small hero through without opening the gate. THE GATEHOUSE ITSELF is the biggest building in town, and the house [[cr-house-crab|the house-crab]] wants: clear the goblins out and it moves in, which blocks the gate behind the party. That works on the way in or the way out, and in the fight out it puts the crab squarely in the gateway and stops the pursuit. THE HORSE TROUGH by the gate is bone dry. It is where the party can leave [[cr-house-crab|the house-crab]] water when they take its decanter. One geyser from the decanter fills it, and if the party does that before they leave with the jug, the crab has water at its new front door and the chimney fills with bubbles. If nobody thinks of it, the crab sidles over to the empty trough and taps it with a claw.",
        "finds": "THE OLD TOLL BOX, set into the wall under the arch and rusted shut. Inside are coins from the town's own mint, two generations out of date, which only the oldest people in Dunlath would still recognize. They are worth money, and worth more as a mystery: [[npc-merrit|Merrit]] or [[npc-hask|Hask]] would pay double for them as curiosities.\n\nTHE GATEHOUSE LOFT, up a ladder: spare parade bunting, and the gong's mallet, which is heavy enough to use as a club.\n\nTHE BANDMASTER'S DRUM AND BATON, taken once he falls. They work only together, and they are of the tower: the drum has been through the tower's machine, so it runs on raw salt. A small brass socket in its rim takes one pinch, and handling the pinch stings. One pinch is good for three beats, and when the party takes the drum there are two beats left in it. Beat it with the baton and choose one.\n· STRIKE UP THE BAND. One ally who hears it adds 1d6 to their next roll.\n· FALL IN. Up to six of this town's goblins who hear it must beat 12 or march for one round wherever the drummer points. It works only on goblins who have learned the Bandmaster's beat.\nThe salt in the goblins' marked wage pouches in [[t-mess|the mess]], the guards' share at [[t-cistern|the cistern]] and [[cr-salt-smoother|the salt-smoother]]'s pouch will all charge it. It is the party's first lesson in what the tower's machines do, because in the tower a weapon put into one of the machines gains a magic property, and it too has to be charged with salt (Joby).\n\nTHE GOOSE'S SAUCEPAN HELMET (Joby, at the table), which is magic: a hero who wears it gets +1 to their armor. It can be taken once the goose is down or gone, and it fits Jef.\n\nTHE GOOSE'S FLIGHT FEATHERS. Whenever a single hit does 10 or more damage to the goose, a great gray flight feather comes loose, and if the goose falls, a dozen more can be pulled. Each feather fletches one arrow during a rest, and a goose-fletched arrow gets +1 to hit and honks in flight.\n\nTHE GOOSE'S EGG, as big as a bucket, on a nest of old bunting just inside the arch. Cooked over any fire it makes an omelette the size of a cart wheel, and everyone who eats a share gets 10 temporary hit points, which last until they are used up or until the next long rest.\n\n⚠ JOBY'S (2026-12-03): the drum and baton with STRIKE UP THE BAND and FALL IN, of the tower and charged with salt; the saucepan helmet as +1 armor; the feathers for arrows; the egg as an omelette. Filled in, and his to change: the socket in the rim, three beats to a pinch, two beats left, the 12 to resist, the 10-damage rule for feathers, +1 to hit, the nest of bunting, and 10 temporary hit points.\n\nTHE CRAB'S OLD COTTAGE, which ends up outside the gatehouse if [[cr-house-crab|the house-crab]] moves in here. Wedged in the back of it, still set in the brass spout of the old tank, is the jug that has been keeping the crab wet in a dry town: a DECANTER OF ENDLESS WATER. The jug can be reached only once the crab is out of the cottage. Out of the spout it works as an ordinary decanter. Say a word and it pours a splash, a fountain, or a geyser that knocks someone down if they fail to beat 13 with Strength. Kids will find twenty uses for it, starting with the toad. Taking it leaves the crab with nothing to keep it wet, which is what the horse trough at [[t-gate|the gate]] is for.\nWHERE THE COTTAGE ENDS UP depends on the party. It starts in [[t-mess|the mess]] on the crab's back, and the crab sheds it wherever it gets into a bigger house: at [[t-gate|the gatehouse]] if the gate is cleared and it moves in there, in the mess if it gets into one of the bigger houses around the square, or anywhere else the party helps it find room. Wherever the crab sheds the cottage, the jug is in it.\n⚠ JOBY'S (2026-11-04): the crab's loot. Filled in, and his to change: the decanter as the loot and the brass spout. The same entry is on [[t-mess|the mess]] and [[t-gate|the gate]].\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the details of everything in this field."
      },
      "body": "Where the party arrives, whichever way they come in."
    },
    {
      "schema": 1,
      "id": "t-kennels",
      "type": "location",
      "title": "2 — The kennels",
      "parent": "f-town",
      "order": 30,
      "rev": 4,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "use",
          "What can be used"
        ],
        [
          "finds",
          "What can be found"
        ]
      ],
      "fields": {
        "looks": "A row of human stables on the second terrace, turned into kennels. Everything smells of wet dog, and the wolves pace in a way that looks flat when they turn.",
        "who_is_here": "3 [[cr-crease-wolf|crease-wolves]] in the pens and 2 goblin keepers, under [[cr-kennel-master|the kennel master]], who looks like a goblin and is really a fourth wolf. Even his two keepers do not know it.\n\nTHE CLUES come before the reveal, and they are things a dog does. He sniffs everything and everyone, he scratches behind his ear with his foot, and he sneaks wolf treats from the keepers' pouch when he thinks nobody is looking. A hero who throws him a treat while he is still in goblin shape sees him snatch it out of the air with his teeth.\n\nTHE REVEAL comes when the pens are opened, or when he drops below half his hit points. He goes down on all fours and is a crease-wolf the size of a pony, and the other wolves follow him from then on. Until the pens open he hangs back as a goblin. Take him down and the crease-wolves lose their nerve and scatter.",
        "use": "THE PENS are shut until the alarm. When it goes, whether from the gong at [[t-gate|the gate]], a horn or [[cr-goose|the goose]], 1d4+2 goblins arrive each round for three rounds, with [[cr-bandmaster|the Bandmaster]] in the first wave, and when the three rounds are up the keepers open the pens and the kennel master shows what he is. A party that gets here first can bar the gate on the wolves and take them out of the fight entirely.",
        "finds": "THE KEEPERS' POUCH OF WOLF TREATS, on a hook by the pens: five dried scraps that crease-wolves will do anything for. Throw one to a crease-wolf and it spends its next turn eating instead of fighting. The treats work on the kennel master in either shape.\n\nTHE HAY LOFT above the stables, which is a good place to hide, and which usually has one goblin asleep in it when it ought to be working.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the details of everything in this field."
      },
      "body": "The town's reserve. Once the alarm has sounded and three rounds have passed, the wolves are loose."
    },
    {
      "schema": 1,
      "id": "t-mess",
      "type": "location",
      "title": "3 — The mess",
      "parent": "f-town",
      "order": 40,
      "rev": 11,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "use",
          "What can be used"
        ],
        [
          "finds",
          "What can be found"
        ]
      ],
      "fields": {
        "looks": "The old town square, with a dry fountain and long tables dragged out of the houses. Goblins are eating, squabbling and gambling with stolen buttons, and some are wearing bits of parade costume: paper masks, a feathered hat, a drum worn as a helmet. A big figure stands on the fountain, and it looks like bronze.",
        "who_is_here": "About 15 [[cr-snatch-goblin|snatch-goblins]], and most of them are not fighters. They are off shift and nobody is in charge until the alarm brings [[cr-bandmaster|the Bandmaster]].\n\nWHEN THE ALARM GOES, whether from the gong at [[t-gate|the gate]], a horn or [[cr-goose|the goose]], 1d4+2 goblins arrive each round for three rounds, and then the kennels are opened. The Bandmaster comes with the first wave, and from then on the goblins move together on his drum instead of scattering: once a round he beats it, and every goblin that can hear it moves 15 feet at once, wherever he points. BREAK THE BEAT AND THE SQUARE FALLS APART AGAIN. Take his drum, burst it, or drown it out, and the goblins go back to scattering at noise and light. [[npc-ivo|Ivo]] can drown it out with a drumroll of his own, and his drum is on a goblin's head right here in the mess.\n\n[[cr-parade-giant|THE PARADE GIANT]] on the fountain, which is not a statue: three goblins are inside it, and it is the mess's champion. The party should take it for a statue until it moves. TOPPLE IT: two heroes side by side who beat 13 with Strength together send it over, and three snatch-goblins spill out of its chest and run, shrieking. It burns easily as well, and if it catches fire the goblins bail out at once, unhurt. Taking it to 0 hit points brings the same reveal.\n\n[[cr-house-crab|THE HOUSE-CRAB]], in a cottage it has outgrown, trying to squeeze into a bigger house while goblins drive it off with goads. It is a friend waiting to happen, and the kids must see within a minute that this is not a fight. Its cottage is the only door in town with no goblin flap, because the goblins do not go near it, and when it is pleased a stream of bubbles comes out of the chimney, which is worth saying out loud the first time.\nWHAT WINS IT OVER is a bigger house, and the biggest building in town is [[t-gate|the gatehouse]]: clear the gate goblins and it moves in. A table slower to catch on can win it by chasing the goblins off with their own goads, which earns bubbles. AS A FRIEND it can carry everyone down the face inside its house, or block a lane in the fight out.\nIF THEY ATTACK IT, it pulls into the cottage and slams the shutters. Its AC becomes 18, it does not attack, and it stays shut in until the party backs off, so the fight should feel like a mistake at once.",
        "use": "IT IS THE LOUDEST PLACE IN TOWN and the easiest to throw into chaos. A Silent Image of something big, a roar, a flash of light or a table kicked over will empty the square in every direction, which is also a very good distraction for whatever the rest of the party is doing. THE RUBBISH CHUTE starts here and runs down the face like a slide, which makes it one of the two shortcuts down in the fight out.",
        "finds": "THE WISHING FOUNTAIN. Before the town was folded away, the dry fountain was a wishing fountain, and its basin is still scattered with old coins people threw in, along with a few folded paper wishes that can still be read. Reading one aloud is a small moment worth giving the table.\n\n★ THE GOBLIN HOARD IS HIDDEN IN THE FOUNTAIN'S BASE. One stone in the base is loose, and behind it is the goblins' treasure.\n• Their wages: a fistful of rag-tied pinches of raw sunsalt, which goblins will trade for and which the party can only spend. The pinches come in little pouches stamped with the mark from the convoy ogre's yoke, which is a first hint about who pays the goblins.\n![[symbols/the-mark.svg|The mark stamped on the goblins' wage pouches]]\n• Buttons, spoons, and anything else that shines.\n• Coins from three places: Dunlath, the bath town, and one place nobody recognizes, which is a quiet clue to the tally's last three knots. ⚠ That place is Joby's to name.\n• A BAG OF HOLDING stuffed with goblin junk. Let the kids pull things out one at a time: a boot, a doorknob, a live frog, a teapot, and at last something good. ⚠ The something good is Joby's.\n• AN IMMOVABLE ROD. Press its button and it stays put in midair, holding up to 8,000 pounds. On a town built down a cliff it stops a sliding cage or makes a handhold over the drop.\n• TWO POTIONS OF HEALING, 2d4+2 each.\n• THREE SPELL SCROLLS in brass scroll-cases, which the goblins kept only because the cases shine. A wizard reads one aloud to cast its spell once, and the scroll crumbles to dust. MAGIC MISSILE: three darts of light that never miss, 1d4+1 each. WEB: a 20-foot cube of sticky web, where anyone caught must beat 12 with Strength to pull free. KNOCK: one lock, bar or rusted lid springs open, such as the toll box at [[t-gate|the gate]], with a knock that can be heard across the town. ⚠ Joby's (2026-12-03): spell scrolls in the hoard. Filled in: the three spells and the brass cases.\n• [[npc-finch|FINCH]]'S GLASS JAR, the reliquary he was carrying when he was taken. The goblins took it off him because it shines, before they carried him up. The party finds the jar without the boy.\n\nTHE CRAB'S COTTAGE, which [[cr-house-crab|the house-crab]] is wearing as its shell when the party arrives. Wedged in the back of it, still set in the brass spout of the old tank, is the jug that has been keeping the crab wet in a dry town: a DECANTER OF ENDLESS WATER. The jug can be reached only once the crab is out of the cottage. Out of the spout it works as an ordinary decanter. Say a word and it pours a splash, a fountain, or a geyser that knocks someone down if they fail to beat 13 with Strength. Kids will find twenty uses for it, starting with the toad. Taking it leaves the crab with nothing to keep it wet, which is what the horse trough at [[t-gate|the gate]] is for.\nWHERE THE COTTAGE ENDS UP depends on the party. It starts in [[t-mess|the mess]] on the crab's back, and the crab sheds it wherever it gets into a bigger house: at [[t-gate|the gatehouse]] if the gate is cleared and it moves in there, in the mess if it gets into one of the bigger houses around the square, or anywhere else the party helps it find room. Wherever the crab sheds the cottage, the jug is in it.\n⚠ JOBY'S (2026-11-04): the crab's loot. Filled in, and his to change: the decanter as the loot and the brass spout. The same entry is on [[t-mess|the mess]] and [[t-gate|the gate]].\n\nTHE COSTUME CHEST behind the long tables: paper masks, sashes and a feathered hat, enough to dress the party as parade performers and slip past goblins who are not looking closely. The drum one goblin is wearing as a helmet is [[npc-ivo|Ivo]]'s.\n\nTHE RUBBISH HEAP at the bottom of the chute that starts here. Goblins value only shiny things and throw away whatever they do not understand, so books, letters and maps end up in the heap, and two priceless things are in there among the trash. The heap is also a ready hiding place for any clue Joby wants later.\n\nNELL'S LETTER, sealed and never sent, and the most precious thing in the town. It was waiting in the post box by the gate for collection on parade day, and when the goblins emptied the box for anything shiny they threw the paper away. It is addressed to [[npc-ganny|Ganny Marle]] in Dunlath, from her younger sister Nell, who lived in the cottage [[cr-house-crab|the house-crab]] now wears. Ganny has believed ever since that Nell never wrote. Delivering it means walking back into Ganny's house with the proof that she did, and with the news that the town is still out there, folded, rather than lost to the settling. The return address is smudged. ⚠ The town's name is Joby's.\n\nRead it aloud or hand it over:\n\n\"To Ganny Marle, Dunlath.\n\nDear Gan,\n\nI am writing this on parade morning with the band already tuning under the window, so forgive the hand.\n\nI was wrong about Mother's house, and I have known it since the day you left. Keep it. I don't want it. I want my sister.\n\nCome for next year's parade. The children have saved you a place on the float, and Bry says you may sit at the crab end. Yes, we still have the crab. He is called Biscuit, he is the size of a teacup now, and he eats better than we do.\n\nWrite back. Even one line.\n\nYour sister,\nNell\"\n\nTHE FIELD GUIDE, a handbook to the monsters of the old wild and the bad time, centuries old and kept in the town as an heirloom. It is badly beaten up: water-stained, its spine split, and half its pages torn out or missing. When a hero looks up a creature, Joby decides whether its page survives. If it does, they learn one weakness; if it does not, describe the torn edge where it used to be. Snatch-goblins are the goblins of the bad time, so a goblin page surviving makes sense.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the details of everything in this field."
      },
      "body": "Most of the town's numbers are here, and most of them would rather run than fight."
    },
    {
      "schema": 1,
      "id": "t-hoist",
      "type": "location",
      "title": "4 — The hoist",
      "parent": "f-town",
      "order": 50,
      "rev": 7,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "use",
          "What can be used"
        ],
        [
          "finds",
          "What can be found"
        ]
      ],
      "fields": {
        "looks": "A great wooden treadwheel crane on the fourth terrace, hauling baskets of goods up and down between the terraces. A tear-ogre walks inside the wheel. A parade float, a painted wooden boat on wheels, sits jammed in the hoist yard where somebody abandoned it halfway up.",
        "who_is_here": "1 [[cr-tear-ogre|tear-ogre]] in the wheel and 2 goblins with goads minding it.\n\nON THE ROOFS ABOVE, 6 [[cr-cliff-rook|cliff-rooks]] and [[cr-old-rook|the old rook]], which dive at anybody on the rope bridges or in the basket, goblins included. A rook that flies at least 20 feet straight at its target before attacking knocks a hero it hits down unless they beat 12 with Dexterity, and a hero knocked down on a rope bridge or at a ledge's edge goes over, lands on the terrace below, and takes 1d6. The old rook goes for the smallest hero first. Instead of biting, it can grab a Small hero in its talons and fly 30 feet with them, and any hit on it makes it drop them onto whatever is below, for 1d6 if that is the next terrace down. Bring the old rook down and the flock scatters, and noise or a sudden flash scatters the flock for a round.\n\nIF THE ALARM GOES, whether from the gong at [[t-gate|the gate]], a horn or [[cr-goose|the goose]], 1d4+2 goblins arrive each round for three rounds, and then the kennels are opened, which lets out three crease-wolves, two keepers and [[cr-kennel-master|the kennel master]]. [[cr-bandmaster|The Bandmaster]] comes with the first wave, and from then on the goblins move together on his beat.",
        "use": "THE BASKET goes up or down the whole face, and kids will want to ride it. It also reaches the old rook's nest on the tallest roof, which holds the rooks' hoard. THE FLOAT can be shoved loose and rolled down the stair at whatever is chasing them, which is a thing kids will absolutely want to do. THE OGRE hates its handlers, like the one on the convoy, and a hero who gets the goblins off it may find it stops walking and sits down. If it is let loose in a fight, it goes for the goblins first. When its hit points near zero it is cowed: it stops fighting to win and cringes, and a hero who stands up to it with a threat or a show of force can make it back off, give up the fight, or do as it is told.",
        "finds": "A HIDDEN COMPARTMENT IN THE FLOAT, under the painted deck: the parade's prize, a festival crown and sash. It is treasure, and any goblin would kill to wear it.\n\nTHE TALL HOUSE below the rookery, a family home left in the middle of the celebration with the table still set for a meal nobody came back to. It is a safe place to rest and listen, and a quiet moment for the town's lost people.\n\nTHE ROOKS' NEST, on the tallest roof above the hoist, reached by climbing or by riding the hoist basket up. It is a heap of everything shiny [[cr-cliff-rook|the flock]] has stolen, and [[cr-old-rook|the old rook]] defends it.\n• A BRASS SPYGLASS, the best thing in it. It is a long way to the top terrace and the tower, and through this they can see much more of both than with the naked eye. ⚠ What they see through it is Joby's.\n• A double handful of goblins' buttons, a few coins, and a spoon.\n• THREE ROOK'S EGGS, speckled blue-black. Eat one raw, which the kids will think is disgusting, and for one hour you fall as slowly as a feather and can glide 30 feet out for every 10 feet you drop. On a town built down a cliff, that is a way down nobody else has.\n⚠ JOBY'S (2026-11-04): loot in the nest, and eggs that give a power-up when eaten. Filled in, and his to change: the spyglass, the other loot, and the eggs' gliding effect.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the details of everything in this field."
      },
      "body": "The quick way between terraces, and the slow way if the ogre is angry."
    },
    {
      "schema": 1,
      "id": "t-cistern",
      "type": "location",
      "title": "5 — The cistern",
      "parent": "f-town",
      "order": 60,
      "rev": 6,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "use",
          "What can be used"
        ],
        [
          "finds",
          "What can be found"
        ]
      ],
      "fields": {
        "looks": "A dry, bell-shaped water tank cut into the rock, thirty feet deep, with a single hatch in the top. Food goes down to the prisoners in a bucket on a rope.",
        "who_is_here": "4 of the Lastlight five at the bottom, cold and frightened and unhurt: [[npc-tamsin|Tamsin Brede]], [[npc-pell|Pell Skell]], [[npc-ivy|Ivy Pyle]] and [[npc-ivo|Ivo Ganty]]. 3 goblin guards, and [[cr-hatch-toad|the hatch-toad]], which the goblins feed so that it will sit on the hatch.\n\nFINCH IS NOT HERE. The four say the goblins came down for the boy and took him up.",
        "use": "THE LID IS A TOAD, so the toad has to be moved before the hatch can be opened, and there are three ways. Feed it from somewhere else and it waddles over. Wake it and make it chase something. Or shove it, which takes two heroes beating 15 with Strength together. A WOKEN TOAD GULPS: its tongue grabs a goblin or a Small hero from 15 feet away and swallows them whole. Inside it is slimy and dark and they take 1d4 each round, and any hit of 10 or more on the toad makes it spit them out, slimy and furious. THE BUCKET ROPE is how the prisoners come up: hauling four people up thirty feet is a teamwork job, and [[npc-bram|Bram]]'s strength pays off here if he came along.\nIF THE ALARM GOES, whether from the gong at [[t-gate|the gate]], a horn or [[cr-goose|the goose]], 1d4+2 goblins arrive each round for three rounds, and then the kennels are opened, which lets out three crease-wolves, two keepers and [[cr-kennel-master|the kennel master]]. [[cr-bandmaster|The Bandmaster]] comes with the first wave, and from then on the goblins move together on his beat. If it has gone, the hauling is the clock.",
        "finds": "THE GUARDS' POST beside the hatch: a dice game left mid-throw, and the guards' share of salt.\n\nTHE PRISONERS' OWN THINGS, in a sack hung at the guard post: [[npc-pell|Pell]]'s pie money and [[npc-ivy|Ivy]]'s carousel key. Ivo's drum is not in it, because a goblin in [[t-mess|the mess]] is wearing it as a helmet.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the details of everything in this field."
      },
      "body": "The rescue itself. Moving the toad is the puzzle, the guards are the fight, and the hauling is the clock if the alarm has gone."
    },
    {
      "schema": 1,
      "id": "t-top",
      "type": "location",
      "title": "6 — The top terrace",
      "parent": "f-town",
      "order": 70,
      "rev": 2,
      "tags": [
        "act1",
        "fold",
        "town",
        "rescue"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "looks",
          "Looks like"
        ],
        [
          "who_is_here",
          "Who is here"
        ],
        [
          "use",
          "What can be used"
        ]
      ],
      "fields": {
        "looks": "The last terrace, right under the tower. It is quiet and closed, and the goblins will not go up there.",
        "who_is_here": "Finch was taken up here, toward the tower. ⚠ What happens to him there is Joby's and is saved on [[bb-fold|the back burner]] (the tower field), for when the party reaches the tower, which is not on this trip.",
        "use": "THE PATROL'S STAIR, the one on the slate, passes above the town on the face and is the way to the tower for later. Nobody goes up this trip."
      },
      "body": "Seen and not reached. The tower stays out of reach on this trip."
    },
    {
      "schema": 1,
      "id": "enc-other-sam",
      "type": "encounter",
      "title": "Sam meets himself — the other Sam",
      "parent": "f-town",
      "order": 80,
      "rev": 4,
      "tags": [
        "fold",
        "town",
        "sam",
        "memory"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "setup",
          "Setup"
        ],
        [
          "creatures",
          "The other Sam"
        ],
        [
          "unfolding",
          "When he unfolds — what Sam sees"
        ],
        [
          "open",
          "Still open"
        ]
      ],
      "fields": {
        "setup": "SAM MEETS A COPY OF HIMSELF, and most likely they fight (Joby, 2026-11-21). Where in [[sc-town|the town]] it happens is Joby's call at the table. It is the first of the pieces of himself Sam meets in the Fold: when he fights one and wins, he gets some memory back (Joby).\n\nAS PLAYED (2026-11-21): it happened on [[enc-cavern|the face]], where the party was resting and hiding, before they reached the town. Sam and the copy fought, and when it unfolded Sam saw the dotted route, the firelit wall turning to show his ancestral lands with the glow on the horizon, and the ticket, which Drew was given as a handout. The scorched edges and the young Worm were not used and are still available. Sam also got the prompt for the memory of his choice, and Drew has not shared it yet.",
        "creatures": "THE OTHER SAM uses Sam's own sheet, with the same hit points, armor and attacks. Put him on the initiative list as a one-off and set his hit points from Sam's.\n⚠ Filled in, and Joby's to change: copying Sam's sheet, which comes from the parked idea on the roadmap.",
        "unfolding": "WHEN THE OTHER SAM IS DESTROYED, HE UNFOLDS, coming apart into flat planes, and things are visible on their surfaces as he goes (Joby). Drew decides one thing Sam sees, and Joby has these to offer (all Joby's, 2026-11-21).\n· A ROUTE DRAWN ACROSS THE PLANES, a faded dotted line like a path on an old map, which runs from one surface to the next and breaks wherever they come apart.\n· THE WALL AT NIGHT, with firelight moving on it, which is Sam's one memory. Then the view pans away from the wall and opens onto a vast landscape, and Sam is standing on one of his people's ancient routes. On the far horizon there is a faint glow of something.\n· SCORCHED EDGES on the last planes as they come apart.\n· A TICKET, punched for every stop but the last. It is a passage ticket \"by the old way\" with seven stops, and the printable copy is handouts/sams-ticket.html. The first five names can be read: Nine Wells, The Lantern Oak, Cold Ferry, The Drowned Bell and Two Widows (Joby, 2026-11-21). Stop VI is punched and stop VII is not, and both names are worn away and still unchosen. Each named stop is a landmark a walker steers by rather than a town, and any of them could turn up later somewhere in the Fold.\n· WORM, much younger and smaller, asleep in a coat pocket.\n\nWHERE THESE COME FROM. The wall and the firelight are Drew's (Sam's memory from entering the Fold), and so are the ancient routes his people lost in the Folding, which Drew gave on \"The Foldwright lives\". Both are on [[ref-party|▶ THE PARTY]]. Sam being nearly retired and only passing through is also Drew's, which is what the ticket answers.",
        "open": "What the glow on the horizon is. What was burning. What the ticket was for, and the names of its last two stops. Whether Worm will fight the copy.\n\n⚠ A NOTE ON THE IMAGE: the bible saves a Green Fields officer \"folding apart into a drift of panes\" for Act One's last image, the moment the table learns that folded Surveyors wear human shapes. If the other Sam comes apart the same way, the table may read Sam as a Surveyor, so it may be worth making his unfolding look different, more like a book falling open than a person breaking into panes."
      },
      "body": ""
    },
    {
      "schema": 1,
      "id": "cr-hatch-toad",
      "type": "creature",
      "title": "Hatch-toad",
      "parent": "f-monsters",
      "order": 50,
      "rev": 2,
      "tags": [
        "fold",
        "heavy"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "40",
        "ac": "11",
        "speed": "20 feet, and it would rather not",
        "attack": "• Bite — +4 to hit, 1d10+2 damage.\n• Tongue — from 15 feet away (see The Gulp).",
        "trick": "The Gulp: its tongue grabs a goblin or a Small hero from 15 feet away, pulls them in, and swallows them whole. Inside it is slimy and dark, and they take 1d4 each round. Any hit of 10 or more on the toad makes it spit them out, slimy and furious."
      },
      "body": "An enormous toad that is mostly asleep, kept by the goblins to sit on the hatch of [[t-cistern|the cistern]]. They feed it so that it stays put, and the lid of the prison is a toad.\n\nMOVING IT is the puzzle, and there are three ways. Feed it from somewhere else and it waddles over. Wake it and make it chase something. Or shove it, which takes two heroes beating 15 with Strength together.\n\n(SRD giant toad chassis, reworded and reskinned.) ⚠ Filled in: the stats and the three ways to move it."
    },
    {
      "schema": 1,
      "id": "npc-maud",
      "type": "npc",
      "title": "Maud Hollam — the recruiter who retired",
      "parent": "f-npcs",
      "order": 100,
      "rev": 8,
      "tags": [
        "act1",
        "fold",
        "rescued",
        "put-away"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the four in the cages on [[enc-cavern|the face]]. She was the Green Fields recruiter before [[npc-wenna|Wenna]], and Green Fields told its members she had retired to the country. In fact she was put away, and she does not know it: she woke up in the Fold, the goblins came for her soon afterward, and her memory is muddled.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the looks, and the muddled voice. The rest is as played.",
      "fields": {
        "who": "Maud Hollam was the Green Fields recruiter before [[npc-wenna|Wenna Ash]], until she asked the wrong question at a meeting and was put away, and Green Fields told its members she had retired to the country. She is one of the four in the convoy's cages on [[enc-cavern|the face]], and she does not know she was put away, because she woke in the Fold with her memory muddled. Her importance is what she brings home: she is living proof that the movement the party works for lies about its own people, even though she cannot remember why, and walking her back into Wenna's office is a scene waiting to happen.",
        "looks": "Sixties, in a good coat gone filthy, and still wearing a Green Fields pin.",
        "wants": "To be taken back to find out what is going on. Joby's plan: once she realizes Mordrin is not going back, she insists on coming with the party.",
        "voice": "Warm and organizing, a practiced recruiter who cannot stop taking people's names. Muddled, she loses the thread of a sentence and picks up another one. She still feels and acts like a superior, which has put her at odds with Mordrin.",
        "secret": "SHE WAS PUT AWAY FOR ASKING THE WRONG QUESTION AT A MEETING, and she does not remember asking it. ⚠ What the question was is Joby's. Whether her memory comes back, and whether the town holds clues to it, is still to be decided.\n\nHER LAST MEMORY, as played, is a meeting with coworkers and a Surveyor. After it she woke in the dark, searched for a way out, and was snatched by goblins. Wenna has held her post for nearly two years, so Maud has lost a great deal of time she cannot account for. She has been told that Wenna took her place, and she knows of Wenna.\n\n⚠ TENTATIVE (Joby, 2026-11-20): WORTH REVIEWING, AND WORTH EXPANDING ON.\n· HOW TIME PASSES FOR THE PUT-AWAY. A holding-crease keeps a person the way a book keeps a pressed flower: nothing ages, and they come out exactly as they went in, in the same coat and with the same pin. That suits the Ministry, which keeps the put-away as hostages to be brought back out, and a hostage has to keep. The one loss is the last few moments before the fold, which wear through like the crease in an old letter, and that is why Maud cannot remember her question. To her the meeting was yesterday, and she has no idea how long she was gone until somebody tells her.\n· SHE DID NOT FALL OUT. Somebody took her off the shelf on purpose and left her in the dark, where the goblins found her. Who did it, and why, is open.\n· WHAT SHE KNOWS OF WENNA. Maud knew Wenna as one of her searchers on the roll, earnest and haunted, the woman who lays four places for three children, and she thought her far too soft to run an office. That is why she still treats the job as hers. At that last meeting Wenna's name was already on the paper as her successor, which means somebody had decided to replace Maud before she asked her question.\n· THE PAPER IN HER COAT POCKET (Joby, 2026-11-21). Because nothing on her aged, the order of business from that last meeting is still folded in four in her pocket, crisp everywhere except along one fold, which has worn through exactly where her last note was written. It shows that her retirement was typed up before the meeting began, it plants the Gilded Wheel's name on the expeditions, and it holds her question, cut off. It names no Surveyors, no tower and no villain. It came out at the table and is now on [[ref-told|▶ WHAT THE PLAYERS HAVE BEEN TOLD]].\n\nRead it aloud or hand it over:\n\n\"GREEN FIELDS — DUNLATH\nOrder of business\n1. Minutes of the last meeting.\n2. The season's expeditions: routes as assigned. Underwritten, with the movement's thanks, by the Gilded Wheel Trading Company.\n3. The roll: new searchers.\n4. Dunlath recruiter: Maud Hollam to retire to the country, with the movement's thanks. Successor: Wenna Ash.\n5. Any other business.\"\n\nIn Maud's hand, beside item 2: \"Same places again. Why these? Whose list?\"\nBeside item 5: \"ASK — who are we actually lo—\", and the rest is worn away along the fold.\n\nWHAT IT SETTLES, tentatively: Maud was in as far as the money. She had seen that the expeditions kept going to the same places whoever had been taken, and that the Wheel paid for them, and nothing deeper. Her earlier questions about the routes were the trouble that put Wenna's name on the paper, and the meeting was the last straw. Her question was \"Who are we actually looking for?\"\n\nIF THE PAPER STIRS HER MEMORY, it comes back muddled and in pieces, and these are options for Joby to use or not:\n· A list of places in somebody else's handwriting, far too neat, which she copied out at her kitchen table without knowing why.\n· Someone thanking her very politely, and the room going quiet.\n· Being sure, completely sure, that the list was not ours.\n⚠ The fragments, the agenda's wording, and the Wheel's line on it are filled in and Joby's to change.\n\nAS PLAYED (2026-11-21). Maud found the paper and drew it out, and Mordrin wrested it from her while she was in a moment of deep, almost paralyzing confusion, so Mordrin has it now. The paper sparked a few memories, and the most important was someone thanking her politely and the room going quiet. She mumbled a description of the man who thanked her, and it identified him as Mordrin's father, a bearded man with a scar over one eye (Brandon). She also recalled a list of places in someone else's handwriting, which she had copied out at her kitchen table, and she was sure the list was not \"ours\". All three of the fragments above came out at the table. How she came by what she knew is open and high priority (see the roadmap).",
        "hp": "9",
        "ac": "10",
        "attack": "+1 to hit, 1d4 damage (whatever is to hand). She would much rather organize than fight.",
        "special": "Initiative +1. Taking charge: once a fight, she barks a clear order at one ally, who gets +2 on their next roll."
      }
    },
    {
      "schema": 1,
      "id": "npc-osric",
      "type": "npc",
      "title": "Osric Vane — the magistrate who would not sign",
      "parent": "f-npcs",
      "order": 110,
      "rev": 5,
      "tags": [
        "act1",
        "fold",
        "rescued",
        "put-away",
        "magic"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the four in the cages on [[enc-cavern|the face]]. He was a magistrate in Dunlath and an untrained wild magic sorcerer. He was put away and does not know it: he woke up in the Fold, the goblins came for him soon afterward, and his memory is muddled.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the looks and voice on this sheet. The wants are as played.",
      "fields": {
        "who": "Osric Vane was a magistrate in Dunlath and a wild magic sorcerer who knew he had powers and never developed them. He refused to sign an order putting someone away, and he was put away himself, with his magic switched off. He is one of the four in the convoy's cages on [[enc-cavern|the face]], and he remembers neither the order nor his refusal, because he woke in the Fold with his memory muddled, and he can no longer feel his magic. His importance is twofold. He shows that the Ministry's gentle system turns on its own officials, and he is the campaign's first case of switched-off magic, which a human can restore only through a costly and painful sunsalt ritual.",
        "looks": "A magistrate's black, rumpled and torn.",
        "wants": "To go home. He is nearly immobilized by fear, and Century had to charm him to get him talking.",
        "voice": "Formal and procedural, and he insists on due process even with goblins.",
        "secret": "HE REFUSED TO SIGN A PUT-AWAY ORDER AND WAS PUT AWAY HIMSELF, and he does not remember the order or the refusal.\n\nHIS MAGIC HAS BEEN SWITCHED OFF. The Surveyors can do that at will, and a human can bring it back only through a costly sunsalt ritual that is painful to the person being restored, in body and in mind (CAMPAIGN.md §3, The Surveyors). ⚠ That it was the Surveyors who switched his off is filled in and Joby's to change.",
        "hp": "8",
        "ac": "10",
        "attack": "+0 to hit, 1d4 damage. He attacks only if he is cornered.",
        "special": "Initiative +0. His magic is switched off, so he casts nothing. Frozen: at the start of each of his turns he beats 10 or spends the turn cowering."
      }
    },
    {
      "schema": 1,
      "id": "npc-bram",
      "type": "npc",
      "title": "Bram Tarrow — the champion nobody remembers",
      "parent": "f-npcs",
      "order": 120,
      "rev": 5,
      "tags": [
        "act1",
        "fold",
        "rescued",
        "bath-town",
        "comedy"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the four in the cages on [[enc-cavern|the face]], taken from a bath town elsewhere in the world when a tear opened in the hot room of its public baths. He is still in the baths' robe, filthy, with one sandal.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the looks and wants on this sheet. The voice is as played.",
      "fields": {
        "who": "Bram Tarrow is a retired champion wrestler from the arena games. He was taken from a bath town elsewhere in the world when a tear opened in the hot room of its public baths. He is one of the four in the convoy's cages on [[enc-cavern|the face]], still in a filthy bath robe and one sandal. He is not afraid of anything, to his own detriment, and he will fight. He is strong enough to lift a cage, hold a door or carry a downed hero, and he insists on coming to [[sc-town|the town]], where his strength helps haul the Lastlight four out of [[t-cistern|the cistern]]. His importance is that he and [[npc-annis|Annis]] are living proof that people are being taken from places other than Dunlath, and he is comic relief with a sad edge: a champion nobody remembers.",
        "looks": "Big, soft and old, a retired champion wrestler from the arena games who was taking the waters for his knees.",
        "wants": "To be recognized. He keeps telling people who he used to be, and nobody has ever heard of him.",
        "voice": "Loud, boastful, bold and brash, and nothing makes him go quiet.",
        "secret": "HE IS NOT AFRAID OF ANYTHING, to his own detriment, and he will fight (Joby, as played). He is strong enough to lift a cage, hold a door or carry a hurt hero, and he insists on coming to [[sc-town|the town]], where his strength pays off hauling people out of [[t-cistern|the cistern]].\n\n⚠ PROPOSED, NOT RULED: the bath town's name, and that the Ministry closed the baths \"for repairs\" and told the families the bathers were scalded and sent to a rest village.",
        "hp": "30",
        "ac": "12",
        "attack": "Two attacks a turn, each +5 to hit, 1d6+3 damage (fists)",
        "special": "Initiative +1. The hold: instead of attacking, he grabs a goblin-sized foe, which beats 14 or is held and cannot act; next turn he can throw it 10 feet for 1d6. Fearless to a fault: he never backs off and goes for the biggest thing in the fight."
      }
    },
    {
      "schema": 1,
      "id": "npc-annis",
      "type": "npc",
      "title": "Annis Crale — the stoker",
      "parent": "f-npcs",
      "order": 130,
      "rev": 4,
      "tags": [
        "act1",
        "fold",
        "rescued",
        "bath-town",
        "sunsalt"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the four in the cages on [[enc-cavern|the face]], taken from a bath town elsewhere in the world when a tear opened in the hot room of its public baths. She is still in the baths' robe, filthy, with one sandal.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the looks, wants and voice on this sheet.",
      "fields": {
        "who": "Annis Crale is the stoker at the public baths of a bath town elsewhere in the world, the one who runs the sunsalt beds under the hot room, and she was taken with [[npc-bram|Bram Tarrow]] when a tear opened there. She is one of the four in the convoy's cages on [[enc-cavern|the face]], and she flatly refuses to go into the town. She knows sunsalt better than anyone in the party, can tell raw from refined by the smell, and will not touch the goblins' pinches. Her importance is that she is the party's expert on the substance at the heart of the campaign, and with Bram she is proof that the raids reach beyond Dunlath.",
        "looks": "Small, quick and burn-scarred about the forearms, the baths' stoker, who runs the sunsalt beds under the hot room.",
        "wants": "To get back to her beds before somebody else ruins them.",
        "voice": "Blunt, and she apologizes for the state of the robes as though it were her fault.",
        "secret": "SHE KNOWS SUNSALT BETTER THAN ANYONE IN THE PARTY. She can tell raw from refined by the smell, and she will not touch the goblins' pinches. She flatly refuses to go to [[sc-town|the town]].\n\nSHE IS AFRAID FOR A REASON (Joby, 2026-11-20). The scars on her forearms are raw-salt burns from one bad delivery years ago, because raw salt costs whoever handles it. To her nose the town reeks of raw salt, and that, not cowardice, is why she will not go in. Played well, she tells the table something true about the salt without anyone having to explain it.\n\nSHE KNOWS THE TRADE (Joby, 2026-11-20). A stoker deals with the delivery men, so she knows how salt comes to a bath house: the sacks, the seals, the carters, and which of the great trading houses supplies her baths. She does NOT recognize the mark on the yoke or the wage pouches.\n\n⚠ Filled in, and Joby's to change: the bad delivery years ago as the cause of the scars. Open: which house supplies her baths.\n\n⚠ TBD (Joby, 2026-11-20): what she does on her own while the party is in the town. Two options were offered: she builds a warm camp at the slot doorway for whoever comes back, or she follows the smell of salt somewhere and is gone when they return.\n\n⚠ PROPOSED, NOT RULED: that she says the salt delivery smelled wrong on the morning of the tear, which would mean raw salt got into an ordinary delivery.",
        "hp": "12",
        "ac": "12",
        "attack": "+3 to hit, 1d4+1 damage (whatever is to hand)",
        "special": "Initiative +3. She is quick and keeps out of reach, and she will not touch raw salt for any reason."
      }
    },
    {
      "schema": 1,
      "id": "cr-house-crab",
      "type": "creature",
      "title": "House-crab — the one being bullied out of its home",
      "parent": "f-monsters",
      "order": 60,
      "rev": 5,
      "tags": [
        "fold",
        "town",
        "friendly",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "60",
        "ac": "14, or 18 while it is shut in",
        "speed": "20 feet, and it climbs",
        "attack": "Two claws, each +5 to hit, 1d8+3 damage",
        "trick": "Shut in: when it is hurt, it pulls into the cottage and slams the shutters. Its AC becomes 18 and it does not attack, and it stays shut in until the party backs off. Its mood shows at the chimney: a stream of bubbles when it is happy, and slammed shutters when it is angry."
      },
      "body": "A giant hermit crab that lived in [[sc-town|the town]] before the goblins came, and that took a cottage for its shell. It has outgrown the cottage, so its legs bulge out of the windows and the chimney sits crooked. Hermit crabs move into a bigger shell as they grow, but every bigger house is full of goblins, and they drive it off with goads whenever it tries to squeeze into one.\n\nIT WAS SOMEBODY'S PET, AND IT IS STILL WEARING THEIR HOUSE (Joby, 2026-11-08). Before the town was folded away, a family in the town kept an ordinary small hermit crab in a tank in their cottage. They were well off, so they kept the tank wet the easy way, with a Decanter of Endless Water set into a little brass spout that trickled into the dish. The crab never set anything up and does not know anything; the decanter was simply part of its tank. The town was folded away in the middle of its parade, and whatever became of the family, the crab stayed and kept growing, because nothing ever ate it. It outgrew the tank, then the room, and then it put on the house. The cottage it wears is its owners' house, with the jug still wedged in the back where the tank used to be. It is not clever. It simply never left home. The family was Nell's, and the crab's name is Biscuit, which the party can learn from her letter in the rubbish heap below [[t-mess|the mess]].\n\nMAKE IT A FRIEND QUICKLY, because the kids must see within a minute that this is not a fight. The first time the party sees it, goblins are poking it with goads while it tries to get into a house. Its cottage is the only door in town with no goblin flap cut into it, because the goblins do not go near it. And say the bubbles out loud the first time it is pleased: \"a stream of bubbles comes out of the chimney.\"\n\nWHAT WINS IT OVER IS A BIGGER HOUSE, and the biggest building in town is [[t-gate|the gatehouse]]. Clear the gate goblins, on the way in or the way out, and the crab moves in, which in the fight out puts it squarely in the gateway and stops the pursuit behind the party. A table slower to catch on can win it by chasing off the goblins with the goads, which earns bubbles.\n\nIF THEY ATTACK IT, the fight should feel like a mistake at once. It shuts itself in and waits them out, and it stops the moment they back off. Killing it is slow and pointless, and the table should learn that quickly.\n\nAS A FRIEND it can do one of two things: carry everyone down the face inside its house, or block a lane in the fight out.\n\nWHAT IT LEAVES BEHIND when it sheds its cottage is on the sheets for [[t-mess|the mess]] and [[t-gate|the gatehouse]], and it is the reason befriending the crab pays.\n\nLEAVE IT SOME WATER. Once the jug is gone the crab has nothing to keep it wet, so [[t-gate|the gatehouse]] has a horse trough by the gate, bone dry. One geyser from the decanter fills it, and if the party does that before they leave with the jug, the crab has water at its new front door and the chimney fills with bubbles. If nobody thinks of it, the crab sidles over to the empty trough and taps it with a claw.\n\n⚠ JOBY'S (2026-11-04): the crab itself, its outgrown cottage and the goblins bullying it, and the friend-or-enemy choice being plain to the table quickly. Joby's (2026-11-08): it was a pet, it wears its owners' house, and the party leaves it water. Filled in, and his to change: the stats, the bubbles, the gatehouse as the house it wants, and the trough. (Hermit crab reskinned; decanter from the SRD.)"
    },
    {
      "schema": 1,
      "id": "cr-cliff-rook",
      "type": "creature",
      "title": "Cliff-rook",
      "parent": "f-monsters",
      "order": 70,
      "rev": 2,
      "tags": [
        "fold",
        "town",
        "flying"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "7",
        "ac": "12",
        "speed": "10 feet, flying 50 feet",
        "attack": "+4 to hit, 1d4+2 damage (beak)",
        "trick": "The Dive: if it flies at least 20 feet straight at its target before attacking, a hero it hits beats 12 with Dexterity or is knocked down. A hero knocked down on a rope bridge or at a ledge's edge goes over, lands on the terrace below, and takes 1d6."
      },
      "body": "Big black birds that nest on the rooftops of [[sc-town|the town]], above [[t-hoist|the hoist]] and the rope bridges. They belong to nobody, the goblins keep off the roofs because of them, and they dive at anything on a bridge or in the hoist basket, goblins included.\n\nLIKE ALL CORVIDS THEY STEAL SHINY THINGS, and the stolen buttons the goblins gamble with in the mess are the ones the rooks have not got yet. Their hoard is in the old rook's nest above [[t-hoist|the hoist]].\n\nA FLOCK IS SIX. They make the fight out a scramble across the bridges, and noise or a sudden flash scatters them for a round.\n\n(SRD blood hawk chassis, reworded and reskinned.) ⚠ Filled in, and Joby's to change: the stats, the flock of six, and the Dive."
    },
    {
      "schema": 1,
      "id": "cr-old-rook",
      "type": "creature",
      "title": "The old rook — the one the flock follows",
      "parent": "f-monsters",
      "order": 80,
      "rev": 3,
      "tags": [
        "fold",
        "town",
        "flying",
        "boss"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "30",
        "ac": "13",
        "speed": "10 feet, flying 40 feet",
        "attack": "+5 to hit, 2d6+2 damage (beak)",
        "trick": "• The Lift — instead of biting, it grabs a Small hero in its talons and flies 30 feet with them. Any hit on it makes it drop them, onto whatever is below, for 1d6 if that is the next terrace down.\n• The Caw — once a fight, every rook in the flock attacks the same hero this round."
      },
      "body": "A rook the size of a cart pony, ragged, white about the beak, and wearing a goblin's button on a string round its neck as though it were a medal. It leads [[cr-cliff-rook|the flock]] and it nests on the tallest roof above [[t-hoist|the hoist]], where the party can reach it by climbing or by riding the hoist basket up.\n\nIT IS A MINI-BOSS FOR THE FIGHT OUT, and it goes for the smallest hero first, the same as the goblins do. Bring it down and the flock scatters.\n\nIT DEFENDS ITS NEST, and the nest and what is in it are on [[t-hoist|the hoist]]'s sheet.\n\n⚠ JOBY'S (2026-11-04): the rooks as a creature to fight and a mini-boss rook. Filled in, and his to change: the stats, the Lift and the Caw, and the button medal. (SRD giant vulture chassis, reworded and reskinned.)"
    },
    {
      "schema": 1,
      "id": "cr-parade-giant",
      "type": "creature",
      "title": "The parade giant — three goblins in a big coat",
      "parent": "f-monsters",
      "order": 90,
      "rev": 2,
      "tags": [
        "fold",
        "town",
        "comedy",
        "fight"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "30",
        "ac": "13",
        "speed": "25 feet",
        "attack": "+5 to hit, 2d6+2 damage (a heavy wooden arm)",
        "trick": "• Topple — two heroes side by side beat 13 with Strength together, and it goes over and three snatch-goblins spill out of its chest and run, shrieking.\n• It burns easily — if it catches fire the goblins bail out at once, unhurt."
      },
      "body": "THE TOWN'S PARADE GIANT, a huge festival figure of wood and wicker with a painted plaster head, built for people to carry and walk from inside. When it is not in use it stands on the dry fountain in [[t-mess|the mess]], painted to look like bronze, and the party should take it for a statue until it moves.\n\nTHREE GOBLINS RIDE INSIDE IT. Two at the bottom walk the legs, and one sits on their shoulders and swings the arms on poles. They have strapped pot lids on it for armor. It needed no engineering from them, because the town's people built it to be worn, and goblins frightened of everything only had to work out that the safest place in town is inside the biggest thing in it. It is the mess's champion, and the goblins there cheer it on.\n\nBREAK IT OR TOPPLE IT and the reveal is the payoff: three goblins tumbling out of a hole in its chest. Taking it to 0 hit points does the same.\n\n⚠ JOBY'S (2026-11-04): the goblin puppet as a parade giant. Filled in, and his to change: the stats, the three goblins and how they work it, the pot lids, and toppling and fire as the clever ways to win."
    },
    {
      "schema": 1,
      "id": "f-maps",
      "type": "folder",
      "title": "MAPS — every map in one place",
      "parent": null,
      "order": 45,
      "rev": 1,
      "tags": [
        "maps"
      ],
      "leadsTo": [],
      "fields": {},
      "body": ""
    },
    {
      "schema": 1,
      "id": "map-town-side",
      "type": "note",
      "title": "The town on the face — side view (DM)",
      "parent": "f-maps",
      "order": 10,
      "rev": 1,
      "tags": [
        "maps",
        "fold",
        "town"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "map",
          "🗺 MAP"
        ],
        [
          "about",
          "About this map"
        ]
      ],
      "fields": {
        "map": "![[maps/town-side-dm.svg|The town on the face, side view (DM). Click to open it full size.]]",
        "about": "Drawn for [[sc-town|THE TOWN ON THE FACE]] and [[enc-cavern|the fight on the face]]. It looks at the cliff from out in the great space, so the slot doorway is top right, the switchbacks run down to the lowest gate, and the six terraces climb to the tower. The red numbers match the run order, and the key down the side carries each terrace's numbers.\n\nThe handout for the table is [[map-town-side-player|the player version]].\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: where each house sits, the rope bridges, the chute's route, the way to the tower drawn from the patrol's stair, and the scale, which is not to scale at all."
      },
      "body": ""
    },
    {
      "schema": 1,
      "id": "map-town-side-player",
      "type": "note",
      "title": "The town on the face — side view (players)",
      "parent": "f-maps",
      "order": 20,
      "rev": 1,
      "tags": [
        "maps",
        "fold",
        "town",
        "handout"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "map",
          "🗺 MAP"
        ],
        [
          "about",
          "About this map"
        ]
      ],
      "fields": {
        "map": "![[maps/town-side-player.svg|The town on the face, as the players see it from the ledge.]]",
        "about": "The handout. It shows only what can be seen from the ledge, so it has no numbers, no prisoners, no counts and nothing hidden. Open it full size to print it or put it on a screen.\n\nThe DM version is [[map-town-side|here]]."
      },
      "body": ""
    },
    {
      "schema": 1,
      "id": "npc-tamsin",
      "type": "npc",
      "title": "Tamsin Brede — the girl who nearly lit the lamp",
      "parent": "f-npcs",
      "order": 140,
      "rev": 2,
      "tags": [
        "act1",
        "taken",
        "fold",
        "rescued",
        "kid"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the five taken at Lastlight, and one of the four the party finds in [[t-cistern|the cistern]] in [[sc-town|the town on the face]]. Still in festival clothes, cold, frightened and unhurt. She is eleven, and she is the one the kids at the table will care about first.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the name and everything on this sheet. The bible's design for the Lastlight fight had each hero see one person carried into the tear beyond their help. If anybody was described at the table that night, that person wins, and this sheet should be matched to them.",
      "fields": {
        "who": "Tamsin Brede is eleven, and she lost the lottery to light the Hearthspire to [[npc-finch|Finch]]. She was taken at Lastlight and is one of the four the party finds in [[t-cistern|the cistern]] of the town on the face. She looked after Finch there like a big sister, fought the goblins when they came for him, and watched them take him up toward the tower, counting the steps. Her importance is that she is the kids' way into the rescue and also its complication: she will not leave the town without Finch, so the party must talk her round or carry her, and the steps she counted are their best clue to where he went.",
        "looks": "Eleven, in a ribbon-trimmed festival dress torn at the hem, with a lottery token still on a string round her neck.",
        "wants": "To go after [[npc-finch|Finch]]. She will not leave the town without him, and she has to be talked round or carried.",
        "voice": "Fierce, bossy and close to tears, and she covers the tears by giving orders.",
        "secret": "SHE LOST THE LOTTERY TO FINCH. Her token was the runner-up for lighting the Hearthspire, and she was jealous of him all morning. In the cistern she looked after him like a big sister, and when the goblins came down for him she fought them and lost. She watched them take him up toward [[t-top|the top terrace]], and she counted the steps."
      }
    },
    {
      "schema": 1,
      "id": "npc-pell",
      "type": "npc",
      "title": "Pell Skell — the pie man",
      "parent": "f-npcs",
      "order": 150,
      "rev": 2,
      "tags": [
        "act1",
        "taken",
        "fold",
        "rescued",
        "comedy"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the five taken at Lastlight, and one of the four the party finds in [[t-cistern|the cistern]] in [[sc-town|the town on the face]]. Still in festival clothes, cold, frightened and unhurt. He kept everybody in the cistern going.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the name and everything on this sheet. The bible's design for the Lastlight fight had each hero see one person carried into the tear beyond their help. If anybody was described at the table that night, that person wins, and this sheet should be matched to them.",
      "fields": {
        "who": "Pell Skell is a pie man from the Lastlight fair, taken with the others and one of the four the party finds in [[t-cistern|the cistern]] of the town on the face. His tray is still strapped to his front and empty, because he fed everybody in the cistern from it, and he has been feeding [[cr-hatch-toad|the hatch-toad]] crusts through the crack in the lid. His importance is practical and kind: he is the one who knows the toad shuffles toward a tapped pie tray, which is the easiest way to move it off the hatch, and he is the warmth that kept the prisoners going.",
        "looks": "Round and floury, with his pie tray still strapped to his front and nothing left on it.",
        "wants": "To feed somebody. He fed the others in the cistern from his tray until it was empty, and he is worried about the toad.",
        "voice": "Cheerful in a way that is plainly costing him, and he talks about food whenever he is frightened, which is constantly.",
        "secret": "HE HAS BEEN FEEDING THE TOAD. He pushed crusts up through the crack of the hatch, and the toad shuffles toward the sound of a pie tray being tapped. That is one way to move [[cr-hatch-toad|the hatch-toad]], and he will tell the party if they ask how anybody gets past it."
      }
    },
    {
      "schema": 1,
      "id": "npc-ivy",
      "type": "npc",
      "title": "Ivy Pyle — the carousel woman",
      "parent": "f-npcs",
      "order": 160,
      "rev": 2,
      "tags": [
        "act1",
        "taken",
        "fold",
        "rescued",
        "practical"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the five taken at Lastlight, and one of the four the party finds in [[t-cistern|the cistern]] in [[sc-town|the town on the face]]. Still in festival clothes, cold, frightened and unhurt. She is the one who can make the town's machinery work.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the name and everything on this sheet. The bible's design for the Lastlight fight had each hero see one person carried into the tear beyond their help. If anybody was described at the table that night, that person wins, and this sheet should be matched to them.",
      "fields": {
        "who": "Ivy Pyle ran the carousel at the Lastlight fair, and she is still furious that she left it running when the sky tore. She was taken with the others and is one of the four the party finds in [[t-cistern|the cistern]] of the town on the face. She understands gears, so she can work out [[t-hoist|the hoist]] and its treadwheel at a glance. Her importance is the escape: she can lock the brake, drop the basket fast, or jam the wheel so that nothing can follow them down.",
        "looks": "Fifty, sinewy, with grease on her festival sleeves and a spanner in her apron pocket that the goblins never thought to take.",
        "wants": "To get back to her carousel, which she left running when the sky tore, and she is furious about it.",
        "voice": "Short and practical, and she does not waste a word on anything she cannot fix.",
        "secret": "SHE UNDERSTANDS GEARS. She ran the carousel at the Lastlight fair, and she can work out [[t-hoist|the treadwheel and the hoist]] at a glance: how to lock the brake, how to drop the basket fast, and how to jam the wheel so that it cannot follow them."
      }
    },
    {
      "schema": 1,
      "id": "npc-ivo",
      "type": "npc",
      "title": "Ivo Ganty — the drummer",
      "parent": "f-npcs",
      "order": 170,
      "rev": 2,
      "tags": [
        "act1",
        "taken",
        "fold",
        "rescued",
        "noise"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "body": "One of the five taken at Lastlight, and one of the four the party finds in [[t-cistern|the cistern]] in [[sc-town|the town on the face]]. Still in festival clothes, cold, frightened and unhurt. He kept time for everybody in the dark.\n\n⚠ FILLED IN, AND JOBY'S TO CHANGE: the name and everything on this sheet. The bible's design for the Lastlight fight had each hero see one person carried into the tear beyond their help. If anybody was described at the table that night, that person wins, and this sheet should be matched to them.",
      "fields": {
        "who": "Ivo Ganty is a young drummer from the Lastlight band, taken with the others and one of the four the party finds in [[t-cistern|the cistern]] of the town on the face. He still has his two drumsticks, and he kept everyone's spirits up by drumming on the cistern wall, which the guards hated. He has never been in a fight and would like to stay out of this one. His importance is noise: goblins are frightened of it, so a drumroll at the right moment will scatter a stretch of them, if the party can talk him into it.",
        "looks": "Lanky and young, in a bandsman's coat with the braid half torn off, and still holding his two drumsticks.",
        "wants": "To be useful. He has never been in a fight and he would very much like to stay out of this one.",
        "voice": "Quiet and polite, and he drums on whatever is nearest without noticing he is doing it.",
        "secret": "HE IS LOUD WHEN HE WANTS TO BE, and goblins are frightened of noise. A drumroll on a gatehouse door or a cistern wall will scatter a stretch of goblins, and he can be talked into doing it at the right moment. He drummed on the cistern wall to keep the others' spirits up, which the guards hated."
      }
    },
    {
      "schema": 1,
      "id": "npc-bob",
      "type": "npc",
      "title": "Bob — the convoy's ogre, now the party's",
      "parent": "f-npcs",
      "order": 180,
      "rev": 1,
      "tags": [
        "fold",
        "ally",
        "ogre"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "who",
          "WHO THEY ARE"
        ],
        [
          "looks",
          "Looks like"
        ],
        [
          "wants",
          "Wants"
        ],
        [
          "voice",
          "Voice"
        ],
        [
          "secret",
          "Secret"
        ]
      ],
      "fields": {
        "who": "Bob is the [[cr-tear-ogre|tear-ogre]] that carried the convoy's cages on [[enc-cavern|the face]]. The party subdued him, named him Bob, and put Aramil in charge of him (as played). He still wears the yoke with the mark on it, he is eating the goblin remains and saving some for later, and Aramil knows he is a very dangerous pet that will take a great deal of food to keep in line.",
        "hp": "45",
        "ac": "13",
        "attack": "+5 to hit, 1d8+3 damage (a fistful of fairground)",
        "special": "Initiative -1. The Sweep: once a round, everything beside him beats 13 or is thrown 10 feet and knocked down, and that includes friends. Near zero hit points he is cowed, as every tear-ogre is."
      },
      "body": "His stats are the convoy ogre's from [[enc-cavern|the face]]: the tear-ogre sheet with HP 45. He was beaten down nearly to nothing there, so set his current hit points to however rested he is when the game opens.\n\n⚠ Filled in, and Joby's to change: the initiative modifier on every one of the five sheets with the party, and every stat on Maud, Osric, Bram and Annis, including their special moves."
    },
    {
      "schema": 1,
      "id": "cr-patrol-boss",
      "type": "creature",
      "title": "Patrol boss — the goblin in real armor",
      "parent": "f-monsters",
      "order": 100,
      "rev": 2,
      "tags": [
        "fold",
        "boss",
        "goblin"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "40",
        "ac": "15",
        "speed": "30 feet",
        "attack": "Two attacks a turn, each +5 to hit, 1d8+3 damage (a proper blade)",
        "trick": "• Take the hit — once a round, when a hero hits it, it can make a goblin standing next to it take the hit instead.\n• The bark — once a round, it can shout an order that lets one goblin make a Snatch straight away."
      },
      "body": "The leader of the patrol that comes down the stair on [[enc-cavern|the face]], a goblin bigger and steadier than the rest and wearing scraps of real armor. It holds the cord of the sniffer wolf, sends the loose wolf and the goblins ahead, and hangs back on the stair where only one hero at a time can reach it.\n\nTAKE IT DOWN AND THE PATROL STOPS BEING A PATROL: the goblins scatter, and the sniffer, off its cord, fights on loose.\n\nIts blade is the +1 shortsword in the patrol's loot, a little long and heavy for a person.\n\n⚠ Filled in, and Joby's to change: the stats and both tricks."
    },
    {
      "schema": 1,
      "id": "cr-salt-licker",
      "type": "creature",
      "title": "Salt-licker — the goblin that eats raw sunsalt",
      "parent": "f-monsters",
      "order": 110,
      "rev": 4,
      "tags": [
        "fold",
        "goblin",
        "magic"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "16",
        "ac": "12",
        "speed": "30 feet",
        "attack": "Spit light: +5 to hit, range 60 feet, 2d6 damage",
        "trick": "It eats one pinch of raw sunsalt from its pouch for each spell, and it carries three.\n• Soften — a 10-foot patch of ledge goes soft like a crease, and everyone on it beats 12 with Dexterity or slides 10 feet toward the drop, cages included.\n• Unfasten — one hero beats 12 with Dexterity or a buckle, strap or pack comes undone, so a shield drops or a pack spills.\n• Its weakness is the pouch — a hero who hits it can knock the pouch away instead of doing damage, and without salt it cannot cast. When the pouch is empty it spends its turn grabbing a pinch off the nearest goblin's rag."
      },
      "body": "The patrol's magic user on [[enc-cavern|the face]]. Its fingers and mouth are stained with a faint glow, its eyes are far too bright, and it fizzes when it talks. Because raw sunsalt unfolds, all of its magic undoes things, which keeps it inside the sunsalt limits in the bible.\n\nIT STAYS BEHIND THE BOSS with a goblin beside it, softening the ledge under whoever is winning and unfastening whoever gets close to the boss. A goblin standing next to it is a refill, so take that goblin out first.\n\nTo goblins, salt is wages, so the salt-licker is a big shot among them: it literally eats money. Its pouch, with whatever pinches it did not eat, is in the patrol's loot.\n\nITS INSTRUMENT, as played (Joby): an ornate metal cylinder holding a ball of raw salt at one end, built like the tip of a ballpoint pen or a roll-on stick, which it rolls on its tongue. Mordrin took it, and he cannot use it, because it needs more information to be operable, like the object from [[loc-ganny|under Ganny's cellar]].\n\nITS MAGIC COMES FROM THE ALTERING MACHINE, and so does its instrument. It has been put through an instrument that lets it use raw salt as a reagent, and the push-pop is one of the new instruments that use salt as a catalyst. Both are new and unknown to the colleges of magic (Joby, 2026-11-23; see [[ref-search|▶ WHO TAKES PEOPLE]]).\n\n⚠ Filled in, and Joby's to change: the stats and the three spells."
    },
    {
      "schema": 1,
      "id": "cr-goose",
      "type": "creature",
      "title": "The goose — the terror of the gate",
      "parent": "f-monsters",
      "order": 120,
      "rev": 3,
      "tags": [
        "fold",
        "town",
        "boss",
        "comedy"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "55",
        "ac": "13",
        "speed": "30 feet, and it can flap up onto a wall or a roof",
        "attack": "Two attacks a turn:\n• Beak — +5 to hit, 1d8+3 damage.\n• Wing — +5 to hit, 1d6+3 damage.",
        "trick": "• The honk — if it sees an intruder, it honks on its turn, and the honk sets off the alarm exactly as the gong does.\n• The hiss — once a round, it can hiss at one hero within 10 feet, who must beat 12 or spend their next turn backing away from it."
      },
      "body": "An enormous goose, taller than a man at the neck, which guards [[t-gate|the lowest gate]] and is the real tyrant of [[sc-town|the town]]. It was a prize goose in the parade when the town was folded away, and like [[cr-house-crab|the house-crab]] it simply kept growing, because nothing in the town ever ate it. The goblins are frightened of everything and of the goose most of all, so they give it a wide berth. It wears a saucepan for a helmet (Joby, at the table).\n\nIT MAKES THE GONG NOT ENOUGH. A party that plans to reach the gong first or muffle it still has a goose to deal with, and a goose that honks has rung the alarm.\n\nFOOD IS THE WAY PAST IT. It ignores the wolf treats from [[t-kennels|the kennels]], but any food thrown to it buys a round of peace while it eats, and the party's own rations count. [[npc-pell|Pell]], who wants nothing more than to feed somebody, is the one most likely to think of it on the way out.\n\n⚠ JOBY'S (2026-11-20): the goose as the gate's boss, the goblins' fear of it, its honk as a second alarm, the hiss, and food rather than wolf treats as the way past it. Filled in, and his to change: the stats and damage, its size, its being a prize goose in the parade, and the rations counting as food."
    },
    {
      "schema": 1,
      "id": "cr-bandmaster",
      "type": "creature",
      "title": "The Bandmaster — the goblin who keeps the beat",
      "parent": "f-monsters",
      "order": 130,
      "rev": 3,
      "tags": [
        "fold",
        "town",
        "boss",
        "goblin"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "60",
        "ac": "15",
        "speed": "30 feet",
        "attack": "Two attacks a turn with his baton, each +5 to hit, 1d8+3 damage",
        "trick": "• The beat — once a round, he beats his drum, and every goblin that can hear it moves 15 feet at once, wherever he points.\n• Beat the retreat — instead of his two baton attacks, he beats the slow call that tells an army to fall back, and every hero within 30 feet who can hear it beats 13 with Wisdom or takes 2d6 psychic damage and feels the retreat in their bones. A hero who fails cannot move any closer to him on their next turn, and their attacks have 1d4 taken off until the end of that turn. Anything that breaks the beat stops this too.\n• Take the hit — once a round, when a hero hits him, he can make a goblin standing next to him take the hit instead."
      },
      "body": "A goblin in the parade bandleader's coat, far too long for him, with a bass drum strapped to his front and the bandleader's baton for a club. He is the nearest thing [[sc-town|the town]] has to a boss, and he runs it by beating the drum, because goblins who are frightened of everything will follow a beat when they will not follow an order.\n\nHE ARRIVES WITH THE ALARM. Until the gong or [[cr-goose|the goose]] sounds, nobody is in charge, which is why [[t-mess|the mess]] is chaos. Once the alarm goes he comes with the first wave, and from then on the goblins move together on his beat instead of scattering.\n\nBREAK THE BEAT AND THE TOWN FALLS APART AGAIN. Take his drum, burst it, or drown it out, and the goblins go back to scattering at noise and light. [[npc-ivo|Ivo]] can drown it out with a drumroll of his own, and his drum is on a goblin's head in the mess.\n\n⚠ JOBY'S (2026-11-20): a goblin boss in the bandleader's coat with the baton, who runs the town by a drum beat, arrives with the alarm, uses the patrol boss's take-the-hit trick, and is undone when the beat is broken, which Ivo can do. Filled in, and his to change: the stats, the 15-foot move, the bass drum on his front, and taking or bursting the drum as ways to break the beat.\n\nAS PLAYED (Joby, 2026-12-03): in the fight at [[t-gate|the lowest gate]] he has not shown up yet, and he comes with the next wave, which is the last.\n\n⚠ BEAT THE RETREAT was added at Joby's ask (2026-12-05), so that he can break the heroes' nerve the way his beat holds the goblins together. Filled in, and his to change: the name, using it in place of his attacks, 30 feet, the 13 to resist, 2d6 psychic, no moving closer, and 1d4 off attacks. The drum the party can take on [[t-gate|the gate]]'s sheet does not do this; its two beats are the ones Joby chose."
    },
    {
      "schema": 1,
      "id": "cr-kennel-master",
      "type": "creature",
      "title": "The kennel master — the goblin who is a wolf",
      "parent": "f-monsters",
      "order": 140,
      "rev": 2,
      "tags": [
        "fold",
        "town",
        "boss",
        "tear"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "55, the same pool in either shape",
        "ac": "13",
        "speed": "30 feet as a goblin, 40 feet as a wolf",
        "attack": "• As a goblin — +5 to hit, 1d6+3 damage (a keeper's goad).\n• As a wolf — two bites a turn, each +5 to hit, 2d6+3 damage.",
        "trick": "• The reveal — when the pens are opened, or when he drops below half his hit points, he goes down on all fours and is a crease-wolf the size of a pony, and the other wolves follow him from then on.\n• Knockdown — a bitten hero must beat 12 or be knocked down.\n• Wolf treats — they work on him in either shape: throw him one and he spends his next turn eating it."
      },
      "body": "He runs [[t-kennels|the kennels]] and looks like a goblin, but he is a fourth [[cr-crease-wolf|crease-wolf]] wearing a goblin's shape, and even his two keepers do not know it. The point of him is the reveal, so give the table the clues before it comes and let the sharp ones guess.\n\nTHE CLUES are things a dog does. He sniffs everything and everyone, he scratches behind his ear with his foot, and he sneaks the wolf treats from the keepers' pouch when he thinks nobody is looking. A hero who throws him a treat while he is still in goblin shape will see him snatch it out of the air with his teeth.\n\nIN THE FIGHT he hangs back as a goblin until the pens open, and then he leads the pack. Take him down and the crease-wolves lose their nerve and scatter.\n\n⚠ JOBY'S (2026-11-20): a crease-wolf disguised as the goblin kennel master, unknown even to the keepers, with dog-like clues, who becomes a wolf and leads the pack when the pens open, and whom the wolf treats work on. Filled in, and his to change: the stats, the pony size, the half-hit-points trigger, the two bites, and the pack scattering when he falls. Open: how a crease-wolf came to wear a goblin's shape. Lycanthropy is deliberately left out, so his bite passes on no curse and ordinary weapons hurt him."
    },
    {
      "schema": 1,
      "id": "cr-salt-smoother",
      "type": "creature",
      "title": "Salt-smoother — the goblin that heals",
      "parent": "f-monsters",
      "order": 150,
      "rev": 7,
      "tags": [
        "fold",
        "goblin",
        "magic",
        "town"
      ],
      "leadsTo": [],
      "fields": {
        "hp": "14",
        "ac": "12",
        "speed": "30 feet",
        "attack": "• Hooked stick — +4 to hit, 1d6 damage.\n• Guiding Spark — +4 to hit, range 60 feet, 2d6 damage. A streak of white light hits the target and leaves it glowing, so the next attack anyone makes against it before the goblin's next turn has advantage. It costs no salt.",
        "trick": "It eats one pinch of raw sunsalt from its pouch for each spell, and it carries four.\n• Smooth — it flicks a pinch at one creature it can see within 30 feet, and the hurt flattens out like a creased page pressed smooth, so the creature gets back 2d4+2 hit points.\n• Ease — it throws a pinch at a spot within 30 feet, and everyone within 10 feet of that spot gets back 1d4 hit points, heroes included if they are standing in it.\n• Spectral Hook — it throws a pinch into the air anywhere within 60 feet, and a ghostly copy of its hooked stick hangs there, glowing. Only one hook can be up at a time. On each of the goblin's turns, as well as whatever else it does, the hook can drift up to 20 feet and sweep, and everyone within 5 feet of it beats 12 with Wisdom or takes 1d6 psychic damage and comes away muddled, so their next roll has 1d4 taken off it. The hook stays up until the goblin falls or loses its pouch.\n• Its weakness is the pouch — a hero who hits it can knock the pouch away instead of doing damage, and without salt it cannot cast."
      },
      "body": "A goblin healer that Joby added at the table at [[t-gate|the lowest gate]] (2026-11-21), the second goblin caster after [[cr-salt-licker|the salt-licker]]. All of its healing works at range, and none of it needs a touch (Joby, 2026-11-23). ITS MAGIC COMES FROM THE ALTERING MACHINE. It has been put through an instrument that lets it use raw salt as a reagent, which is new and unknown to the colleges of magic (Joby, 2026-11-23; see [[ref-search|▶ WHO TAKES PEOPLE]]). Raw salt never heals for anyone except a caster who has been through the machine (Joby, 2026-11-23), so a goblin healing with salt is a sign that something unnatural has been done to it.\n\nAS PLAYED, it mistook Bob for still being on the goblins' side and healed him while he was fighting the goose.\n\n⚠ Proposed, not chosen: it took Bob for one of its own because Bob still wears the yoke with [[ref-search|the mark]] on it, and the mark means \"ours\" to a crew that cannot read. If that holds, anyone wearing or carrying the mark can fool it.\n\n⚠ Filled in, and Joby's to change: the name, the stats, the hooked stick, the two spells, the four pinches, and the pouch as its weakness.\n\n⚠ Added at Joby's ask (2026-12-05), a battle cleric's attack spell modeled on Guiding Bolt. Filled in, and his to change: the name, +4 to hit, 60 feet, 2d6, and that it costs no salt (as the salt-licker's spit light costs none). SPECTRAL HOOK was added at Joby's ask the same day, as a spiritual weapon with a sweep that hits an area and does psychic harm, modeled on Spiritual Weapon and Bane. Filled in, and his to change: the name, one pinch to cast, 60 feet, the 20-foot drift, the 5-foot sweep, the 12 to resist, 1d6 psychic (Joby set it to 1d6), 1d4 off the next roll, and that it ends when the goblin falls or loses its pouch."
    },
    {
      "schema": 1,
      "id": "ref-whofights",
      "type": "note",
      "title": "▶ WHO FIGHTS — trades and talk",
      "parent": "f-reference",
      "order": 15,
      "rev": 4,
      "tags": [
        "reference",
        "world",
        "breaches"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "trades",
          "The ten trades, one line each"
        ],
        [
          "posters",
          "What the Ministry says (posters and props)"
        ],
        [
          "others",
          "What everyone else says"
        ],
        [
          "truth",
          "The truth, for the DM"
        ]
      ],
      "fields": {
        "trades": "• BREACH BRIGADES. A town's volunteer fire brigade for monsters: a bell, a few locals, maybe a veteran, holding the line till the Surveyors come.\n• EXPEDITION HANDS. Trackers, guards and lore-keepers hired by Green Fields to go into the creases. The party's own trade right now.\n• THE ARENA AND THE GAMES. Fighting as public entertainment; fighters, wrestlers, and the bards who sing about them. [[npc-bram|Bram]] was a champion.\n• THE COLLEGES. Where wizards train. Legal and fashionable, because the Surveyors can switch any mage off.\n• DRAW WARDENS. The guard companies of the old Draws, out of work since the Cinder Draw closed at Lastlight. Hard, idle, aggrieved, and for hire.\n• BEAST-CATCHERS. Take breach creatures alive for the games and the menageries. The one trade where a monster is worth more breathing.\n• SEAM-POACHERS AND SALT-WARDENS. Poachers dig raw sunsalt from old Draw scars at night; the Ministry's salt-wardens hunt them.\n• CREASE-WALKERS. Walk the roads for the Ministry reporting anything that does not line up, which is exactly what a portal looks like.\n• ROOT-CREWS. Clear whatever comes up a Reactor's roots. Good pay, no questions, next to the sealed deep floors.\n• SEEKERS. Believers in THE FOLDWRIGHT LIVES who wander looking for doors. Mostly cranks; a few have seen something.\n\nWHY THE PARTY IS SPECIAL. The craft of fighting monsters went into the pockets with the monsters, so real skill against monsters is rare and the world treats it as remarkable.",
        "posters": "Hand these over as props, or have a crier shout them.\n\n\"A LIT LAMP IS A SHUT DOOR.\" (Exactly backward: every lamp feeds the thing at the center.)\n\n\"EVERY POACHED PINCH IS A CRACK IN THE WALL.\" (Blames the seam-poachers.)\n\n\"HOLD THE LINE TILL HELP ARRIVES.\" (Brigade recruiting. Honors them and keeps them waiting.)\n\nFor small breaches: \"the settling,\" growing pains of a world easing into its finished shape. For big ones, or near a city: \"sabotage,\" Red Flag's work.",
        "others": "RED FLAG: the fold is failing; every new crease is the Foldwright still working; the Ministry lets breaches happen so it can be thanked.\n\nGREEN FIELDS: breaches prove humans need a seat at the table where sealing is decided.\n\nTHE CHILDREN'S SKIPPING RHYME: never say the name of a lost place out loud, or a crease will open. ⚠ The words of the rhyme are not written yet.",
        "truth": "The thing at the center is eating slack to make room for itself, and every lamp is helping. Nobody in the world holds this account. See CAMPAIGN.md §2, Breaches, Who Fights, and Why, and What Everybody Says About Breaches."
      },
      "body": "NOT A MENU. The players never have to pick a trade or take a label. These are background facts they can borrow to fit their heroes into the world (Joby, 2026-11-15).\n\nJoby's, 2026-11-09. The long version is in the bible, §2. This sheet is the version to glance at mid-session."
    },
    {
      "schema": 1,
      "id": "ref-told",
      "type": "note",
      "title": "▶ WHAT THE PLAYERS HAVE BEEN TOLD",
      "parent": "f-reference",
      "order": 6,
      "rev": 8,
      "tags": [
        "reference",
        "players",
        "handouts"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "how",
          "How to use this sheet"
        ],
        [
          "texts",
          "Texts and messages Joby has sent the players"
        ],
        [
          "shared",
          "Handout: The World You Know (every player)"
        ],
        [
          "personal",
          "Handouts: each hero's own page"
        ],
        [
          "table",
          "Handouts given out at the table"
        ]
      ],
      "fields": {
        "how": "This is the record of exactly what the players have been told outside of play: handouts, texts and messages. If something is not on this sheet, in a session log, or in ▶ THE PARTY, assume the players have not been told it. Check here before writing anything new for the players (Joby, 2026-11-15).\n\nThe printable copies of the handouts are in the repo's handouts folder. If one copy changes, change the other.",
        "texts": "THE GRAFFITI TEXT, sent by Joby shortly before 2026-11-15, asking the players to think about THE FOLDWRIGHT LIVES: \"everyone in the party has at least the vague understanding that there is some mythology connecting the title \\\"Foldwright\\\" to the wizard who originally made contact with the Surveyors and began the folding of the world.\"\n\nThis fits canon: the connection is a rumor, not confirmed.",
        "shared": "This is what your hero knows about the world: the same things most people know. You don't have to memorize any of it, and you don't have to pick a job or rewrite your backstory because of it. It's here so you can picture where your hero fits.\n\nThe shape of things\n\nYour world is folded.\n\nPicture the inside of one of those shapes in the pictures: rooms inside rooms, flat faces meeting at strange angles, openings that lead through to more rooms beyond. Now picture a great many shapes like that, fitted together into one enormous structure. That's the world. Each face can be a whole land, with forests, farms, rivers and cities on it, and the lands meet each other at angles that would make no sense on a flat map.\n\nThat means the world is still big, and parts of it are still wild. There are wide empty places, forests nobody has crossed, mountains and moors, and long hard journeys. It's just that the distances don't work the way they used to. Sometimes a place that should be far away is a short walk through the right gap. Sometimes a place you can see clearly is very hard to reach.\n\nThe sky\n\nLook up, and past a certain height you don't just see sky. You see more land: other countries, hazy and tilted, hanging out across the gap. People grow up learning those shapes the way you might learn the stars. Some of those places can be reached if you know the way. Some are just hard to get to. A few, as far as anyone knows, can't be reached at all.\n\nThe Folding\n\nCenturies ago, the world was folded into this shape. The monsters and evil things of the old days, a time people still call \"the bad time,\" were shut away in sealed pockets deep in the folds, where they can't get at anybody. Most people think the world has been better for it ever since, and as far as anyone remembers, it cost nothing.\n\nThe Surveyors\n\nThe Surveyors run the world, and they don't hide it. They're tall and narrow, and they look folded out of a great many sheets of something between paper and porcelain, layer on layer, so there's real depth and bulk to them. All of that folding lines up along one line running straight down through the middle of them. Their faces are made of creases, and their expressions show up about half a second late. They're always polite. There aren't many of them. They govern through the Accord, the agreement that ended the last war, and through the Ministry, which is run day to day by human clerks. The ones who perform the great public foldings are called Rectors. You've met one.\n\nYou've heard people say a Surveyor can't be killed, only knocked apart, and that it turns up again later somewhere else. You don't know anyone who has seen that happen.\n\nSunsalt\n\nSunsalt is what makes everything work. It gives light and heat without fire, it goes into every potion, and somebody finds a new use for it every year.\n\nThe Ministry controls all of it, but it doesn't hand it out to ordinary people. It releases sunsalt to a few great trading houses and developers, and they sell it on to everyone else. The trading houses also write paper notes promising salt, and those notes get bought and sold like money. Everyone knows there are more notes out there than salt in the vaults. Nobody worries about it, as long as everyone doesn't come asking for their salt on the same day. Lately the price of lamps and potions has been creeping up, and people have started to grumble.\n\nOnly refined salt is legal. Raw sunsalt is against the law.\n\nSalt used to be dug out of huge canyons called Draws. They left gray scars on the land that never heal, and the Ministry blames an old blight. The Draws have been closed one at a time, and the last one, the Cinder Draw, closed at Lastlight. Now enormous towers called Reactors hum on the horizon instead. People who work too long in a tower sometimes come home \"a little faded,\" and the Ministry thanks them and retires them to quiet rest villages.\n\nBreaches\n\nThe pockets don't hold perfectly. Now and then a fold gives way and something with teeth comes through into a field or a street. The town bell rings, the town's brigade holds the monster off, and the Surveyors arrive, put it down and close the gap. The Ministry says small breaches are \"the settling,\" the world easing into its shape, and that big ones are sabotage by Red Flag. You've seen the posters: A LIT LAMP IS A SHUT DOOR. HOLD THE LINE TILL HELP ARRIVES. Breaches have been getting worse.\n\nWho's who\n\n- The Fence War was fought a generation ago, people against the Surveyors. It ended with the Accord, which gave everyone the right to petition and the right to send search parties into the folds after people who were lost.\n- Green Fields is the popular, legal movement that speaks up for people inside the Accord. It sends out the rescue expeditions. It hired you.\n- Red Flag is a small outlaw group that never accepted the Accord. The Ministry says Red Flag broke the Hearthspire at Lastlight.\n- The Ministry is the government you actually deal with. The Surveyors make the big decisions, but the Ministry, staffed almost entirely by humans, runs everything day to day, from the roads and the sunsalt to the posters and the warrant boards. It never executes anyone; troublemakers are put away, folded off somewhere out of sight.\n- The Registry is the Ministry's record office. It writes down who lives where, what moves along the roads, and who was nearby when something happened, and it's where you go to prove who you are, look something up, or report what you know.\n\nThe Foldwright\n\nEveryone has heard the name, and nobody agrees on what it means. Some say it's an old title, or just something from a song. There's a story, and you've heard at least some version of it, that ties the name to the wizard who first made contact with the Surveyors and began the Folding. Nobody can prove it, and the Ministry has never said one word about it. Lately someone has been painting THE FOLDWRIGHT LIVES on walls.\n\nWho fights, and why\n\nWhen the monsters were shut away, most of the old know-how for fighting them went with them. That's why people who can actually handle a monster are rare, and why Dunlath made such a fuss over you. But there's still plenty of work for people who are good with a blade or a spell. Here's where most of them come from. These are only ideas for where a hero like yours might have started. You don't have to pick one.\n\nBreach brigades. Most towns have one: a bell, a shed full of spears, hooks and lanterns, and a dozen locals who practice on their days off, usually with one old Fence War soldier telling them what they're doing wrong. When the bell rings, their job is to keep the monster away from the houses until the Surveyors arrive. People buy them drinks. Everyone also knows they're there to last, not to win.\n\nExpedition hands. When someone is taken through a breach, Green Fields can send a search party in after them. It hires trackers, guards, and people who know the old stories about what's in there. Every party has to bring someone from the Accord to keep the record. The pay is good, the work is dangerous, and most of them come back.\n\nThe arena and the games. Every big city has its games: wrestling, fencing, races, bouts against beasts. A champion can be famous for a season and forgotten the next. Bards do well here too, because every big fight wants a song written about it.\n\nThe wizards' colleges. Magic is allowed, and studying it is fashionable. The colleges are old, proud places with rival houses, and families send a clever child there to make the family look good. Graduates go to work for the Ministry, as tutors and advisors to rich households, or for the trading houses.\n\nDraw wardens. The Draws were deep canyons, and every so often something crawled up out of the bottom, so every Draw kept a company of guards. For a long time they were the only people anywhere who fought monsters as their everyday job. Now the Draws are closed and the wardens are out of work. They're the toughest people you'll find in a tavern, they'll hire out to anyone who pays, and some of them are angry about how they've been treated.\n\nBeast-catchers. The games pay very well for live monsters. Beast-catchers chase breaches with nets, poles and cage-wagons, trying to get there before the Surveyors finish the job. A live crease-wolf can be worth a season's wages.\n\nSalt poachers and salt-wardens. The old Draw scars still have thin veins of raw sunsalt in them. Poachers dig it out at night, which is against the law and dangerous, because raw salt fizzes, stings, and sometimes does things nobody wanted. The Ministry's salt-wardens hunt them down. Both sides know every back road and ditch in the country.\n\nCrease-walkers. The Ministry pays people to walk the same stretch of road again and again and write down anything odd: a stair with one step too many, a wall where the stones don't line up, a stream that runs into a hill and never comes out the other side. It's lonely, boring and badly paid, and the people who do it get very, very good at noticing things.\n\nRoot-crews. A Reactor's roots go down for miles, and sometimes something comes up them. Root-crews go down and deal with it. The pay is excellent, the hours are short, and part of what you're paid for is not asking questions.\n\nSeekers. People who believe THE FOLDWRIGHT LIVES and wander the world looking for his hidden doors, the way some people hunt for buried treasure. Most of them are a little cracked. A few swear they've seen something.",
        "personal": "All five written 2026-11-15. Printable copies are in the repo's handouts folder, one file per hero.\n\n━━ ARAMIL (Harlan) ━━\n# Aramil\n\nWhat you know\n\nYour family has always said the Folding was wrong. Folding the world goes against the way things are meant to be, and you grew up hearing that. Most people you meet think the Folding was the best thing that ever happened. Your family never did.\n\nWhen you found out the Surveyors rule the whole world, it made you angry. It still does.\n\nYour memory from the Fold\n\nWhen you stepped into the Fold, a memory hit you, sharp and real. Screaming. Everything going wrong at once. Running. Orcs attacking, and your family being taken.\n\nHere's the strange part. You didn't know you had this memory until that moment. And orcs are one of the things that were shut away in the bad time, centuries ago. Most people have never seen one outside a story.\n\nThings to think about\n\n- Where was your family when this happened, and where are they now?\n- If the monsters are shut away, how did orcs get to your family?\n- The people painting THE FOLDWRIGHT LIVES are against the Surveyors too. Are they on your side?\n\n━━ JEF (Rowan) ━━\n# Jef\n\nYour memory from the Fold\n\nWhen you stepped into the Fold, a memory hit you that you didn't know you had.\n\nYou were out training in the woods when something huge flew overhead. Lightning struck. Black smoke rose from the direction of home. You ran back and found two dragons fighting over your village, one black and one blue, while trolls and goblins carried off things and people. Your father was a warrior, and he fought. The lightning got him. You ran into the woods, and you were the last one left.\n\nYou had two brothers and a sister.\n\nDragons haven't been seen since the bad time, centuries ago. But trolls and goblins carrying people off is exactly what you saw happen at Lastlight.\n\nThings to think about\n\n- The goblins took people from your village. Were your brothers and sister taken, or lost some other way?\n- Why were two dragons fighting each other?\n- Who was training you in the woods?\n\n━━ SAM (Drew) ━━\n# Sam\n\nWhat you know\n\nYou don't remember your life. Not your home, not your family, not how you came to be here. You still know the world, everything in the shared pages, and your hands still know your work: tracking, the bow, the wild. Worm, your weasel, sticks close to you as if he's known you forever.\n\nA few things you just know, the way your hands know how to string a bow, without knowing how you know them. Your people were wanderers, and they followed old routes across the world. The Folding cut those routes apart.\n\nThe one memory you have\n\nA wall at night. Everything is dark except for what looks like firelight moving on the wall. You're sure this memory is yours. It's the only thing about yourself you're sure of.\n\nWhat Drew knows about Sam\n\nThis part is for you, the player, not for Sam. Losing his memory hasn't erased anything about who Sam is. Everything you came to the table with is still true and still yours:\n\n- Sam was close to retiring. He was world-weary and done with the life he'd led, and this journey was meant to be one last hurrah before he moved on.\n- He was only passing through.\n- His people were wanderers whose old routes the Folding broke apart.\n- Worm is his.\n\nSam can't remember any of that right now, but you can, and you can let it show in how you play him: in his instincts, his habits, and what he's drawn to or uneasy around. Pieces of it may come back to him along the way.\n\nThings to think about\n\n- What was burning?\n- Which side of the wall were you on?\n- Worm seems to know things about you. What does he do that surprises you?\n\n━━ CENTURY (Ben) ━━\n# Century\n\nWhat you know\n\nYou once served someone great: a leader who was powerful, and good, and is now dead. Since then you've wandered, looking for something worth doing with yourself.\n\nYour memory from the Fold\n\nYou were a boy, playing chase with your friends out in the wild. Running through the trees, laughing, trying not to be \"it.\" It's a small, happy memory, and you didn't know you'd lost it until it came back.\n\nThings to think about\n\n- Who were those friends, and where are they now?\n- The leader you served: who killed them, and why?\n- As a bard you know a great many old songs. Some of them have always felt like they were missing a verse.\n\n━━ MORDRIN (Brandon only, private) ━━\n# Mordrin\n\n*For Brandon only.*\n\nWhat you know\n\nYour family runs the Gilded Wheel Trading Company, one of the great trading houses the Ministry releases sunsalt to. The Wheel sells it on and writes salt-notes against it, and like every house it has more notes out than salt in its vaults. Your grandfather backed the Surveyors early, and that's part of why the Wheel is where it is.\n\nYou trained at one of the wizards' colleges. To a scholar of magic, the Foldwright is a name from the history of your craft: a great and accomplished mage. You don't put much stock in his being alive.\n\nThe Wheel got you the liaison posting a couple of months ago, because it wants to know what fortune is waiting inside the creases. Your family thinks you're out scouting business ventures.\n\nYour secret\n\nYou're Red Flag. Your cell is small and doesn't know any other cell. You report to one person and know one other member; who they are is still yours to decide. You'll report on this party, but you want to see what they can do before you recommend them. You're trying to help Red Flag without hurting the Wheel or getting it blamed.\n\nYour memory from the Fold\n\nA pet lizard you kept at wizard school. You have no idea what happened to it. It's a small thing, and it shook you anyway, because you didn't know the memory was missing until it came back. So what else is missing?\n\nThings to think about\n\n- The Wheel's salt-notes outnumber its salt. What happens to your family if people find out?\n- Wenna has held her post for nearly two years. What would Red Flag want to know about her?\n- The salt-licker's instrument is in your pack, and you can't make it work. Who could tell you how?",
        "table": "MAUD'S PAPER (2026-11-21). Maud drew it out of her coat pocket, and Mordrin wrested it from her, so it is in Mordrin's hands. The printable copy is handouts/maud-paper.html, and its text and margin notes are on [[npc-maud|Maud's sheet]]. What it shows the players: the Gilded Wheel underwrote the season's expeditions, Maud's retirement and Wenna as her successor were typed up before the meeting, and Maud's notes ask \"Same places again. Why these? Whose list?\" and \"ASK — who are we actually lo—\", cut off along the fold.\n\nWhat Maud said aloud: a few muddled memories. The most important was someone thanking her politely and the room going quiet, with a mumbled description of that man which identified him as Mordrin's father. She also recalled a list of places in someone else's handwriting that she copied out at her kitchen table, and she was sure the list was not \"ours\".\n\nSAM'S TICKET (2026-11-21), given to Drew when the other Sam unfolded on the face. The printable copy is handouts/sams-ticket.html: a passage ticket \"by the old way\" with seven stops, of which the first five can be read (Nine Wells, The Lantern Oak, Cold Ferry, The Drowned Bell, Two Widows), stop VI is punched and worn away, and stop VII is worn away and not punched. Sam also saw the dotted route across the planes, and the firelit wall turning to show his ancestral lands with a glow on the far horizon (see [[enc-other-sam|Sam meets himself]])."
      },
      "body": ""
    },
    {
      "schema": 1,
      "id": "ref-search",
      "type": "note",
      "title": "▶ WHO TAKES PEOPLE — the tower, the Wheel, the search",
      "parent": "f-reference",
      "order": 8,
      "rev": 8,
      "tags": [
        "reference",
        "fold",
        "sunsalt",
        "tentative"
      ],
      "leadsTo": [],
      "fieldDefs": [
        [
          "status",
          "⚠ TENTATIVE — read this first"
        ],
        [
          "layers",
          "The three layers"
        ],
        [
          "tower",
          "The tower and its salt"
        ],
        [
          "machine",
          "The altering machine and the new instruments"
        ],
        [
          "mark",
          "The mark"
        ],
        [
          "who_knows",
          "Who knows what"
        ],
        [
          "finds",
          "What the party can find, and what stays underneath"
        ],
        [
          "open",
          "Still open"
        ]
      ],
      "fields": {
        "status": "⚠ TENTATIVE (Joby, 2026-11-21): WORTH REVIEWING, AND WORTH EXPANDING ON. This sheet ties together Joby's threads on who is taking people and what is siphoning life into sunsalt. Joby said it can all work for now. MUCH OF IT IS NOW CANON (Joby, 2026-12-03): the tower's history, the machine, the tower as the first Reactor, the Surveyors' answer when the party finds it, and Mordrin's family are written into CAMPAIGN.md §2, The Folded Tower. What stays tentative here is the mark and its two jobs, and every line marked as proposed or open.",
        "layers": "THERE ARE THREE LAYERS, and from the surface down they are an unnamed villain, the Gilded Wheel, and the Surveyors.\n· THE VILLAIN is the powerful servant the Surveyors posted in [[bb-fold|the tower]], who is not one of their own kind (canon, CAMPAIGN.md §2, The Folded Tower). Still unnamed, the servant runs the tower and the loose organization the mark belongs to, whose crew includes the goblins, the ogres and the salt-lickers. The villain is not of the Gilded Wheel but is connected to it (Joby).\n· THE GILDED WHEEL finances expeditions into the Fold and is part of the effort to find the Foldwright (Joby). It is a twist Mordrin has to discover about his own family, and it needs no sign-off from Brandon (Joby). Proposed and accepted for now: the Wheel is paid partly in the tower's uncounted salt, which it needs because it has more salt-notes out than salt in its vaults.\n· THE SURVEYORS are looking for the Foldwright and the Armature, and they have forces working inside the Fold to find him or clues to him (Joby). Green Fields' expeditions are already their dragnet (CAMPAIGN.md §2), and the tower is connected to the same search.",
        "tower": "THE TOWER MAKES RAW SUNSALT FROM PEOPLE, and the salt is put to more than one use (Joby).\n· OPENING CELLS. Only the Armature and the Compass Spirit can navigate the Snarl, but raw salt opens creases and seals through an instrument or a ritual, so enough of it lets a searcher force the Snarl's cells open one at a time. Raw salt exists only in the towers and the Fold, and every Ministry pinch is counted, so the search needs a supply that nobody counts.\n· PAYING THE WHEEL, as above.\n· PAYING THE CREW, in the marked wage pouches the goblins hoard.\n· ⚠ A further use is TBD (Joby).\n\nWHO GOES INTO IT is people nobody is counting: the put-away pulled out of the Ministry's holding-creases, which is how [[npc-maud|Maud]] and [[npc-osric|Osric]] came to be in the convoy's cages, and people taken through tears, since [[npc-finch|Finch]] was carried up toward it. ⚠ Filled in: that the faded in the holding-creases are taken too.\n\nWHAT IT DOES TO THEM: extraction leaves a person near death, and some die of it (Joby). ⚠ Proposed, not chosen: the survivors come out faded, which would give §8 question 17 one of its answers.\n\n[[cr-salt-licker|The salt-licker]]'s instrument in Mordrin's pack is one of the new instruments (Joby, 2026-11-23; see THE ALTERING MACHINE). ⚠ Proposed, not chosen: it works only for a caster who has been through the machine, which would explain why it does nothing in Mordrin's hands.",
        "mark": "THE MARK IS THE VILLAIN'S, and it is the sign of the loose organization the villain has built (Joby). It appears on the convoy ogre's yoke, on the wage pouches in the goblin hoard in [[t-mess|the mess]], and on the tower, probably its door.\n![[symbols/the-mark.svg|The mark]]\nIT DOES TWO JOBS (proposed, and accepted for now).\n· IT IS MONEY. A pinch of raw salt in a marked pouch counts as good wages, full weight and uncut, on the boss's word. That is the Wheel's salt-note copied for the Fold, and Mordrin may be the one to notice the echo.\n· IT IS THE ONE LANGUAGE A MIXED CREW SHARES. Goblins, ogres and salt-lickers cannot read, so a sign that means \"ours\" marks our ogre, our wages, our cargo and our people.\n⚠ An option, not chosen: marked things can pass the seals of the holding-creases.",
        "who_knows": "· THE VILLAIN knows the Wheel and works for the search. How much it knows of the Surveyors is open.\n· THE WHEEL, AND MORDRIN'S FAMILY (workable, Joby, 2026-12-03). Mordrin's grandfather, who backed the Surveyors early (Brandon's backstory), was complicit: he made the family's arrangement with the powers behind the tower, and the family's fortune rests on it. Mordrin's father inherited that arrangement rather than making it. He knows enough to be uneasy and has chosen not to ask, which makes him the mirror of [[npc-maud|Maud]], who was put away for asking. Mordrin does not know any of this, and it is a twist he discovers about his own family. AS PLAYED (2026-11-21): the man who thanked Maud politely before the room went quiet was Mordrin's father, by her mumbled description, so he was close to whatever happened to her. His thanks can be read as a man retiring an employee or as a man signing off on something he will not look at. ⚠ What he was doing in that room, and how many others in the Wheel know, is open.\n· GREEN FIELDS' RANK AND FILE, [[npc-wenna|Wenna]] among them, know nothing; they are the dragnet without knowing it (CAMPAIGN.md §2).\n· [[npc-maud|MAUD]] had started scratching the surface of these threads and how they tie together (Joby). Settled tentatively on 2026-11-21 by the paper in her pocket: she was in as far as the money, and her question was \"Who are we actually looking for?\" (see her sheet). ⚠ How she came by what she knew is open and high priority. The depths first offered, for the record: Three depths were offered. At the edge, she saw only that the expeditions searched as if they were hunting for one thing. At the money, which was the recommendation, she also saw the Wheel paying for expeditions with conditions on where to search, and may have dealt with the villain's people believing they were Wheel men. Inside, she went along with it until she refused, which was advised against because it repeats Osric's story. A candidate for her question: \"Who are we actually looking for?\"",
        "finds": "THE TOWER, THE MARK, THE EXTRACTION AND A TRAIL TO THE WHEEL can all be found in Act One. The Surveyors' search for the Foldwright stays underneath, which keeps faith with the bible: the Armature is not named in Act One (§7 rule 10), and when the party reports the machine, the answer comes back far too quickly. The villain and the Wheel are the satisfying wrong answer standing in front of the Surveyors (§7 rule 4).",
        "open": "The villain's name and nature, and how it is connected to the Wheel. The salt's further use. Whether the survivors come out faded. How many of the Wheel know, and why Mordrin's father thanked Maud. How far in Maud was, and her question. Who stands at the tower. Whether the push-pop works only for an altered caster. Whether the party ever gets to use the machine. What Mordrin was told about the worn object with the socket.",
        "machine": "NOW CANON IN CAMPAIGN.md §2, THE FOLDED TOWER (Joby, 2026-12-03). The machine began with the folded wizard and is run now by the powers taking people.\n· THE MACHINE began as the folded wizard's way back to his own magic, and it works in two directions: it draws the life out of a living thing and renders it as sunsalt, and it imbues a creature or an object with the ability, for a time, to use sunsalt as a power source for magic. The second direction is what gives the goblin casters, [[cr-salt-licker|the salt-licker]] and [[cr-salt-smoother|the salt-smoother]], their spells. A caster who has not been trained and put through the machine cannot use salt this way, and so none of the colleges of magic know it can be done. Because it imbues objects as well, it covers Joby's earlier idea of a charging station, where a weapon and some sunsalt go in and the weapon comes out enchanted. ⚠ Whether the party ever gets to use it is open.\n· THE NEW INSTRUMENTS. Instruments that use salt as a catalyst are new too, and the salt-licker's push-pop, the cylinder now in Mordrin's pack, is one of them.\n· THE OLD ONE. The small worn object with a socket, which opened the crease [[enc-ganny|under Ganny's cellar]] and which the Surveyor uses on [[b-wreck-2|THE WAY IN]], is not new. Joby thinks he may have told Brandon that Mordrin would know what it is, having seen them before: their use is very limited, and goblins carrying one is very strange. ⚠ Check with Brandon what Mordrin was told.\n· MORE CLUES TO ALL OF THIS ARE FOUND IN [[bb-fold|the tower]] (Joby).\n· RAW SALT NEVER HEALS, FOR ANYONE, EXCEPT A CASTER WHO HAS BEEN THROUGH THE MACHINE (Joby, 2026-11-23). That is what makes [[cr-salt-smoother|the salt-smoother]] unnatural.\n· WHAT STAYS OLD. The costly ritual that restores switched-off magic is in CAMPAIGN.md and is old practice. The Mending's old salt pinch is cut (Joby, 2026-12-03): a mend is paid from the mender's own thread alone, so no mender has ever healed with salt."
      },
      "body": ""
    }
  ]
};
