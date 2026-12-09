export default {
  id: 'kings-gambit',
  title: "King's Gambit",
  side: 'white',
  family: "King's Gambit",
  icon: '♔',
  requires: ['scotch'],
  tagline: 'Give up the f-pawn, take the centre and the f-file.',
  bigIdea:
    "You offer the f-pawn on move two to drag Black's e-pawn away from the centre. In return you want a big pawn centre with d4, quick development, and an open f-file pointing at f7. The price is a draughty king, so every move has to do something.",
  lines: [
    {
      id: 'kings-gambit-kieseritzky',
      name: 'Kieseritzky Gambit',
      goal: 'Break up the ...g5 pawn chain with h4 and plant a knight on e5.',
      moves: 'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4',
    },
    {
      id: 'kings-gambit-modern',
      name: 'Modern Defence (...d5)',
      goal: 'Win the f4 pawn back and keep the better centre when Black returns the pawn.',
      moves: 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4',
    },
    {
      id: 'kings-gambit-declined',
      name: 'Declined with ...Bc5',
      goal: 'Build the c3 and d4 centre against the bishop that stops you castling.',
      moves: 'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2',
    },
    {
      id: 'kings-gambit-falkbeer',
      name: 'Falkbeer Countergambit',
      goal: 'Remove the cramping e4 pawn and neutralise Black\'s active pieces.',
      moves: 'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5 Nc3 Qe7 Be3',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'Put a pawn in the centre. It controls d5 and f5 and opens lines for your queen and light-squared bishop.',
      hint: 'The centre is empty and your pieces have no open lines yet. Claim central space with a pawn that also frees two of your pieces.',
    },
    'e4 e5': {
      tag: 'center',
      why: 'Black takes an equal share of the centre and stops your pawn from advancing.',
    },
    'e4 e5 f4': {
      tag: 'center',
      why: "This is the King's Gambit. You attack the e5 pawn from the side. If Black captures, their centre pawn is gone and you can play d4 and open the f-file.",
      hint: "Black's central pawn holds your centre back. Offer a wing pawn to lure it away, even though that loosens your own king a little.",
      deep: 'The f-pawn is the one pawn that shields your king, so moving it is a real commitment. You are trading king safety for time and the centre.',
      alt: { Nf3: "The standard developing move, and a good one. This course is about the King's Gambit, so we push the f-pawn first." },
    },

    'e4 e5 f4 exf4': {
      tag: 'material',
      why: 'Black accepts the gambit. The pawn on f4 is extra material and it also takes the f3 and g3 squares away from you, but Black no longer has a pawn in the centre.',
    },
    'e4 e5 f4 exf4 Nf3': {
      tag: 'development',
      why: 'Develop and stop the queen check on h4, which was the main threat. The knight also prepares d4 and eyes the e5 square.',
      hint: "Black's queen has a nasty check waiting on the diagonal that leads to your king. Develop a piece that takes that checking square away.",
      deep: 'Before any attacking move, ask what your opponent threatens. Here the answer is a queen check on your open diagonal, so you cover h4 first.',
      alt: { Bc4: "The Bishop's Gambit. It is sound, but it allows the queen check and your king has to step to f1. Our repertoire keeps things simpler with the knight." },
      wrong: {
        d4: 'Black checks with the queen on h4. You cannot block with the g-pawn because the f4 pawn takes it, so your king has to walk to e2.',
      },
    },
    'e4 e5 f4 exf4 Nf3 g5': {
      tag: 'material',
      why: 'Black protects the extra pawn with the g-pawn and threatens to push it again to chase your knight away.',
    },
    'e4 e5 f4 exf4 Nf3 g5 h4': {
      tag: 'structure',
      why: 'Hit the g5 pawn at once. It is the support of the f4 pawn, and Black has not had time to back it up with a pawn on h6.',
      hint: "Black's extra pawn on f4 is held up by the pawn on g5, and that pawn has no support yet. Hit the supporter with a pawn before the chain is complete.",
      deep: 'Attack a pawn chain before it is complete. One move later Black would have a bishop on g7 and a pawn on h6, and h4 would achieve nothing.',
      wrong: {
        Bc4: 'Not bad, but it gives Black time for the bishop to g7 and the pawn to h6. Then the pawn chain is solid and h4 no longer breaks it.',
        d4: 'Natural, but Black pushes the g-pawn. When your knight moves away from f3, the queen check on h4 is back. Deal with the g5 pawn first.',
      },
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4': {
      tag: 'tempo',
      why: 'Black cannot hold g5, so the pawn runs forward and attacks your knight. The pawns on f4 and g4 are now far advanced and loose.',
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5': {
      tag: 'attack',
      why: 'Jump forward to the centre. From e5 the knight attacks the g4 pawn and the weak f7 square, and it can always retreat.',
      hint: "Your attacked piece has to move. Look for an advanced central post where it hits Black's loose pawn and the weak spot beside Black's king.",
      wrong: {
        Ng5: 'The knight is trapped here. Black plays the pawn to h6 and the knight has no safe way back, so you must give it up on f7 for an attack that is not quite enough.',
      },
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6': {
      tag: 'development',
      why: 'The best reply. Black develops, attacks your e4 pawn, and lets the g4 pawn go rather than waste more time on pawn moves.',
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4': {
      tag: 'attack',
      why: 'Develop with a threat. Bishop and knight both aim at f7, so Black has to react before taking on e4.',
      hint: "The weak square next to Black's king is already under fire once. Bring out a new piece that aims at the same square, so Black has to respond.",
      alt: { d4: 'The other main move, building the centre and attacking f4. Both are good. We choose the bishop move because the threat to f7 is easy to understand.' },
      wrong: {
        Nxg4: 'You win the pawn back, but the knight leaves the centre. Black pushes the d-pawn two squares, which uncovers the bishop on c8 against your knight, and takes over the initiative.',
      },
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5': {
      tag: 'defense',
      why: "Black gives back a pawn to block the bishop's diagonal to f7 and to open lines for the queen and the bishop on c8.",
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5': {
      tag: 'material',
      why: 'Take with the pawn. Material is level again, your bishop stays on the board, and the d5 pawn cramps Black.',
      hint: 'Black has put a pawn in the way of your attack. You can remove it in two ways. Choose the one that keeps your attacking piece on the board.',
      wrong: {
        Bxd5: 'You trade off your best attacking piece. After the knight takes and the queen recaptures on d5, the queen attacks both your knight on e5 and the g2 pawn.',
      },
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6': {
      tag: 'development',
      why: 'Black develops the bishop, attacks your knight on e5, and gives the f4 pawn extra protection.',
    },
    'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4': {
      tag: 'center',
      why: 'Support the knight with the pawn and open the diagonal for your bishop to attack f4. You have a strong centre and a fine knight. Next castle and win back the f4 pawn.',
      hint: 'Your advanced piece in the centre is under attack and Black still has the extra pawn on f4. One pawn move supports that piece and opens a line toward f4.',
      deep: "Black's kingside pawns have all moved, so their king will never be fully safe there. You do not need a quick knockout, just open lines and patience.",
      wrong: {
        Nxg4: 'This loses a piece. Black trades knights on g4, and when your queen recaptures, the bishop on c8 takes it.',
      },
    },

    'e4 e5 f4 exf4 Nf3 d5': {
      tag: 'center',
      why: 'The Modern Defence. Black does not try to keep the pawn and strikes back in the centre to free the pieces quickly.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5': {
      tag: 'center',
      why: "Capture. You remove Black's centre pawn, and if the queen recaptures you gain time by attacking her with your knight.",
      hint: "Black has struck at your centre pawn. Do not push past and close the position. Remove Black's pawn and keep the lines open.",
      wrong: {
        e5: 'Pushing past closes the centre, where you want open lines. Black then has time for the pawn to g5 and keeps the extra pawn for good.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6': {
      tag: 'development',
      why: 'Black develops first and plans to take on d5 with the knight, so the queen is not exposed in the centre.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4': {
      tag: 'development',
      why: 'Develop, guard the d5 pawn, and clear the way to castle. If Black takes on d5, your bishop will be attacking the knight.',
      hint: "Your pawn in Black's half needs a defender and your king is still stuck in the middle. Develop a kingside piece that helps with both.",
      alt: { 'Bb5+': 'The other main move. The check lets you hold on to the d5 pawn a little longer. We choose the quieter bishop move, which leads straight to castling.' },
      wrong: {
        c4: 'This holds the pawn but develops nothing. Black hits the pawn chain with the c-pawn and gets a lead in development while your d-pawn is stuck behind.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5': {
      tag: 'material',
      why: 'Black wins the pawn back. The knight is well placed in the centre and it protects the pawn on f4.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O': {
      tag: 'king-safety',
      why: 'Castle. Your king leaves the open e-file, and your rook lands on the f-file, right behind the pawn you want to win back.',
      hint: 'Your king sits on an open file, and the pawn you want back is on the f-file. One move makes the king safe and lines up a heavy piece behind that pawn.',
      deep: "In the King's Gambit castling is an attacking move. The rook on f1 is already on the file that the gambit opened.",
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7': {
      tag: 'development',
      why: 'Black develops modestly, blocks the e-file, and prepares to castle.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4': {
      tag: 'center',
      why: 'Take the centre. The pawn opens the diagonal for your dark-squared bishop, which now attacks the f4 pawn.',
      hint: "Black's pawn on f4 is guarded only by a piece. Take the centre with a pawn, and in doing so open a line for one of your undeveloped pieces to attack f4.",
      alt: { Bxd5: 'Trading on d5 first is fine and usually reaches the same position. We push the d-pawn first so the bishop on c1 is already attacking f4.' },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O': {
      tag: 'king-safety',
      why: 'Black castles. The f4 pawn is attacked once and defended once, by the knight on d5.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5': {
      tag: 'tactic',
      why: 'Remove the defender. The knight on d5 is the only piece guarding f4, so you trade it off and the pawn falls next move.',
      hint: 'The pawn on f4 is attacked once and defended once. Do not take it yet. First get rid of the single piece that defends it.',
      deep: 'When a target is defended exactly as often as it is attacked, look for a way to eliminate one defender. Giving up the bishop pair is a fair price here.',
      wrong: {
        Bxf4: 'The pawn is still protected. The knight takes your bishop, and your rook cannot recapture because your own knight on f3 is in the way.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5': {
      tag: 'material',
      why: 'Black recaptures with the queen, which is now centralised but can be attacked by your knight coming to c3.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4': {
      tag: 'material',
      why: 'Win the pawn back with a threat to c7. Material is level, you have the only centre pawn and an open f-file. Next bring the knight to c3 with tempo on the queen.',
      hint: "The defender is gone and Black's extra pawn stands unprotected. Collect it with a piece that also creates a new threat on Black's queenside.",
      deep: 'Black has the two bishops, so do not drift. Use your lead in development and central space before the bishops find open diagonals.',
    },

    'e4 e5 f4 Bc5': {
      tag: 'development',
      why: 'Black declines the gambit. The bishop takes the diagonal your f-pawn just opened, so you cannot castle kingside while it stays there.',
    },
    'e4 e5 f4 Bc5 Nf3': {
      tag: 'development',
      why: 'Develop and attack the e5 pawn for the second time. The knight also covers h4, so the queen check is no longer possible.',
      hint: "Do not grab the centre pawn yet, because Black's queen has a deadly check on your open diagonal. Develop a piece that stops the check and adds pressure on that pawn.",
      wrong: {
        fxe5: 'A famous blunder. The queen checks on h4. If you block with the g-pawn she takes on e4 with check and wins the rook on h1. If the king goes to e2, she takes on e4 and it is checkmate.',
      },
    },
    'e4 e5 f4 Bc5 Nf3 d6': {
      tag: 'defense',
      why: 'Black defends the e5 pawn solidly and opens the diagonal for the bishop on c8.',
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3': {
      tag: 'center',
      why: 'Prepare d4. The pawn will hit the bishop on c5 and gain time, and it is the first step to shutting that bishop out so you can castle.',
      hint: "Black's bishop on c5 stops your king from reaching safety. Plan a central pawn advance that will hit it with tempo. A quiet supporting pawn move comes first.",
      deep: 'When an enemy piece is annoying, see if a pawn can drive it off with tempo. A pawn centre built with gain of time is worth a quiet preparatory move.',
      alt: { Nc3: 'The classical move, developing first and planning to trade the bishop off with the knight from a4. It is fine. We prefer the direct central plan.' },
      wrong: {
        fxe5: 'After the pawn recaptures you cannot take on e5. The queen comes to d4, threatening mate on f2 and the knight, and Black comes out on top.',
      },
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6': {
      tag: 'development',
      why: 'Black develops and attacks your e4 pawn, which is not protected by anything yet.',
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4': {
      tag: 'center',
      why: 'Carry on with the plan. The pawn attacks the bishop, so Black has no time to take on e4, and you have three pawns across the centre.',
      hint: "Your centre pawn is attacked, but you need not defend it. Carry out the advance you prepared, which attacks Black's bishop so Black has no time to capture.",
      wrong: {
        d3: 'Safe but passive. The bishop on c5 keeps its diagonal, your king stays in the middle, and the move c3 has been wasted.',
      },
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4': {
      tag: 'structure',
      why: 'Black trades in the centre first, so that the bishop will have a check on b4 after you recapture.',
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4': {
      tag: 'center',
      why: 'Recapture with the pawn. You keep a full pawn centre and attack the bishop again.',
      hint: "You have a choice of recaptures. Pick the one that keeps a full pawn centre and puts Black's bishop under attack again.",
      wrong: {
        Nxd4: 'This gives up the whole point of c3. Your pawn centre is gone, the bishop on c5 keeps its diagonal, and Black castles and attacks the loose e4 pawn.',
      },
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+': {
      tag: 'tempo',
      why: 'Black moves the bishop away with check, hoping you will block badly and leave the e4 pawn to the knight.',
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2': {
      tag: 'defense',
      why: 'Block with the bishop. It offers a trade of the piece that has been bothering you, and it leaves c3 free.',
      hint: 'You are in check and must block. Choose the block that offers to trade off the Black piece that has been annoying you, without walking into a pin.',
      wrong: {
        Nc3: 'The knight is pinned to your king, so it does not really guard e4 and you invite complications. Blocking with the bishop trades off the annoying piece cleanly.',
      },
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+': {
      tag: 'material',
      why: 'Black trades bishops, hoping your recapture will leave the e4 pawn undefended.',
    },
    'e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2': {
      tag: 'development',
      why: 'Take with the knight from b1, which develops and protects e4. The annoying bishop is gone and your centre stands. Next come the bishop to d3 and castling.',
      hint: 'You have a choice of recaptures, and your centre pawn on e4 is under attack. Take back in a way that brings out a new piece and guards that pawn.',
      deep: 'When you have a choice of recaptures, pick the one that also solves a problem. Here it develops a piece and guards a pawn in one move.',
      wrong: {
        Qxd2: 'This leaves e4 without a defender. Black takes it with the knight and attacks your queen at the same time.',
      },
    },

    'e4 e5 f4 d5': {
      tag: 'center',
      why: 'The Falkbeer Countergambit. Black ignores your offer and hits back in the centre, ready to give up a pawn for fast development.',
    },
    'e4 e5 f4 d5 exd5': {
      tag: 'material',
      why: 'Take the d-pawn. If the queen recaptures, your knight comes to c3 with tempo. The e5 pawn can wait.',
      hint: "Two of Black's centre pawns can be taken, but one capture lets Black's queen check on your open diagonal. Take the one that keeps your king out of trouble.",
      wrong: {
        fxe5: 'The queen checks on h4. Blocking with the g-pawn loses the rook on h1 after the queen takes on e4 with check, and the king move to e2 runs into a winning attack.',
      },
    },
    'e4 e5 f4 d5 exd5 e4': {
      tag: 'space',
      why: 'Black gives up a pawn and pushes past. The e4 pawn takes away f3 from your knight and makes your f4 pawn look silly.',
    },
    'e4 e5 f4 d5 exd5 e4 d3': {
      tag: 'structure',
      why: 'Challenge the e4 pawn straight away. It is the whole point of Black\'s gambit, so you trade it off before Black can support it.',
      hint: "Black's advanced pawn takes away your best developing square and cramps your kingside. Challenge it with a pawn at once, before Black can support it properly.",
      deep: 'Do not let an advanced enemy pawn settle in your half of the board. Attack it with a pawn while it still has only one defender on the way.',
      wrong: {
        c4: 'Holding on to the d5 pawn costs time. Black develops with the bishop to c5 and the knight to f6, and the pawn on e4 keeps your kingside bottled up.',
      },
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6': {
      tag: 'development',
      why: 'Black develops and supports the e4 pawn, and the knight also eyes your pawn on d5.',
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4': {
      tag: 'material',
      why: 'Remove the pawn. You are two pawns up for the moment, and Black must spend a move taking one back.',
      hint: "Black's cramping pawn is attacked and you can simply remove it. Doing so frees the natural square for your kingside development.",
      alt: { Nc3: 'Also good, adding pressure to e4 before taking. We capture at once because it is the simplest way to clear the f3 square.' },
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4': {
      tag: 'attack',
      why: 'Black recaptures and the knight on e4 is strong. It eyes f2, and the queen check on h4 is in the air again.',
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3': {
      tag: 'development',
      why: 'Develop and take the h4 square away from the queen. With the e4 pawn gone, your knight finally has its natural square.',
      hint: "Black's queen is again threatening a check on the diagonal to your king. Develop a piece to the square that has just been freed, covering that check.",
      wrong: {
        Bd3: 'The queen checks on h4. Blocking with the g-pawn fails because the knight simply takes it, so your king has to move and loses castling.',
      },
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5': {
      tag: 'attack',
      why: 'Black aims bishop and knight at f2. The threat is a bishop check there, which would drag your king into the open.',
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2': {
      tag: 'defense',
      why: 'Cover f2 and pin the knight on e4 to the black king. Black now has to spend moves protecting that knight.',
      hint: "Black aims two pieces at f2, right beside your king. Find a move that guards that square and also pins Black's central knight against its own king.",
      deep: 'The best defensive moves also create a threat. The queen guards f2, and the pin turns Black\'s proudest piece into a liability.',
      wrong: {
        Bd3: 'The bishop gives check on f2 and your king has to move. You lose the right to castle and your king sits in the middle with the queens on.',
      },
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5': {
      tag: 'defense',
      why: 'Black protects the pinned knight with the bishop and develops a piece at the same time.',
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5 Nc3': {
      tag: 'development',
      why: 'Develop and attack the pinned knight again. Black must find another defender, and you are a move closer to castling queenside.',
      hint: "Black's central piece is pinned and cannot run away. Bring out a new piece that attacks it again, so Black has to find another defender.",
      deep: 'Pile up on a pinned piece. It cannot run, so every attacker you add forces your opponent to find another defender.',
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5 Nc3 Qe7': {
      tag: 'defense',
      why: 'Black defends the knight once more and breaks the pin by putting the queen in front of the king.',
    },
    'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5 Nc3 Qe7 Be3': {
      tag: 'plan',
      why: 'Challenge the bishop on c5, the piece that controls f2 and g1. Once it is traded you can castle queenside, and you are still a pawn up.',
      hint: "Black's piece on c5 controls the squares around your king and keeps it in the middle. You are a pawn up, so offer to trade that piece off.",
      deep: 'When you are ahead in material, trade the attacking pieces. Each exchange makes Black\'s compensation smaller and your extra pawn bigger.',
      wrong: {
        Bd2: 'This does not challenge the bishop on c5. It checks on f2, and since taking it would lose your queen to the knight, your king must go to d1.',
      },
    },
  },
};
