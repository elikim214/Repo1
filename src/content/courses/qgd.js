export default {
  id: 'qgd',
  title: "Queen's Gambit Declined",
  side: 'white',
  family: "Queen's Gambit",
  icon: '♗',
  requires: ['qga'],
  tagline: 'Black holds the centre. Pin, press and squeeze.',
  bigIdea:
    "When Black refuses the pawn and props up d5 with the e-pawn, the centre stays locked and Black's light-squared bishop is shut in. You develop behind your pawns, pin the knight that guards d5 with your bishop on g5, and keep more space. Black's whole game is about freeing that cramped position, and yours is about making it hard.",
  lines: [
    {
      id: 'qgd-orthodox',
      name: 'Orthodox Main Line',
      goal: 'Build the classical setup and keep a space edge when Black frees the position.',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7 O-O',
    },
    {
      id: 'qgd-cambridge',
      name: 'Cambridge Springs',
      goal: "Dodge the Elephant Trap and defuse Black's queen raid on a5.",
      moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2 O-O Be2',
    },
    {
      id: 'qgd-tartakower',
      name: 'Tartakower Defence',
      goal: "Fix the pawn structure before Black's bishop reaches the long diagonal.",
      moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6',
    },
    {
      id: 'qgd-tarrasch',
      name: 'Tarrasch Defence',
      goal: 'Give Black an isolated pawn and aim every piece at it.',
      moves: 'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5',
    },
    {
      id: 'qgd-albin',
      name: 'Albin Countergambit',
      goal: 'Take the pawn, sidestep the Lasker Trap, and castle into a safe extra pawn.',
      moves: 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O O-O',
    },
  ],
  notes: {
    d4: {
      tag: 'center',
      hint: 'Nothing stands in the centre yet. Claim it with a pawn, choosing the one that is already protected from behind.',
      why: 'Put a pawn in the centre. It claims space, controls e5 and c5, and opens lines for your queen and dark-squared bishop.',
      alt: { e4: "A fine first move, but this course is about the Queen's Gambit, which starts with d4." },
    },
    'd4 d5': {
      tag: 'center',
      why: 'Black takes an equal share of the centre and stops you from playing e4 for free.',
    },
    'd4 d5 c4': {
      tag: 'center',
      hint: 'Black has matched you in the centre. Attack that pawn from the flank with a pawn, so Black must give ground or spend moves defending.',
      why: "The Queen's Gambit. You attack the d5 pawn from the side, asking Black either to give up the centre or to spend moves defending it.",
      alt: { Nf3: 'A solid developing move, and c4 can follow next. We play c4 at once to pressure d5 immediately.' },
      wrong: {
        Nc3: 'The knight blocks your c-pawn. In queen-pawn openings the c-pawn has to go first so it can fight for the centre.',
      },
    },
    'd4 d5 c4 e6': {
      tag: 'defense',
      why: "Black declines the gambit and supports d5 with a pawn, so the centre stays solid. The price is that the bishop on c8 is now shut in behind the e6 pawn.",
    },
    'd4 d5 c4 e6 Nc3': {
      tag: 'development',
      hint: 'Black has propped up the centre pawn and shut in a bishop to do it. Develop a queenside piece that adds a second attacker to that pawn.',
      why: 'Develop the knight to its natural square. It adds a second attacker on d5 and supports a later e4 push.',
      deep: "Black's shut-in bishop on c8 is the theme of the whole opening. Many of your decisions come down to keeping that bishop bad for as long as possible.",
      alt: { Nf3: 'Just as good, and the two moves usually reach the same positions. We start with the queenside knight to pressure d5 at once.' },
    },
    'd4 d5 c4 e6 Nc3 Nf6': {
      tag: 'development',
      why: 'Black develops and defends d5 again. The knight on f6 is now the key guard of the centre.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5': {
      tag: 'development',
      hint: "Black's centre pawn now relies on the knight on f6. Do not attack the pawn, tie down its guard, and get a piece outside your pawn chain while you can.",
      why: 'Pin the knight that defends d5. Your bishop also gets outside the pawn chain before you play e3, so it will not be locked in.',
      deep: 'Attack the defender. You are not threatening d5 directly, but every piece that guards it is now under strain.',
      alt: {
        Nf3: 'A good developing move, and the bishop can still come to g5 next. We pin first.',
        cxd5: 'The Exchange Variation, a respected system of its own. Our repertoire keeps the tension for now.',
      },
    },

    // Orthodox Main Line
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7': {
      tag: 'defense',
      why: 'Black breaks the pin in the simplest way. The knight on f6 is free to move again and Black is ready to castle.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3': {
      tag: 'development',
      hint: 'Black has broken the pin. Support your centre and protect your flank pawn with one pawn move, which also lets your last bishop out.',
      why: 'Support d4, protect c4, and open the diagonal for your last bishop. Your dark-squared bishop is already outside the chain, so nothing is locked in.',
      alt: { Nf3: 'Also natural, and it reaches the same position after e3 next move.' },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O': {
      tag: 'king-safety',
      why: 'Black castles and tucks the king away before deciding how to free the queenside.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3': {
      tag: 'development',
      hint: "Black's king is safe and Black will look for a freeing pawn break on e5. Bring out the kingside piece that guards your centre and watches that square.",
      why: 'Bring out the kingside knight. It guards d4 and watches the e5 square, which Black would love to use for a freeing pawn break.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7': {
      tag: 'development',
      why: 'Black develops the knight to d7 rather than c6 so the c-pawn stays free to move. From d7 it supports both ...c5 and ...e5.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1': {
      tag: 'plan',
      hint: 'If you develop your last bishop now, Black captures and makes you move it twice. Find a useful waiting move on the file that is likely to open.',
      why: 'Put the rook on the c-file before it opens. It discourages Black from playing ...c5, because the file would open in front of your rook.',
      deep: 'This is a fight for one tempo. If your bishop moves to d3 now, Black takes on c4 and you have spent two moves recapturing. So you make a useful waiting move first.',
      alt: {
        Qc2: 'Another useful waiting move with the same idea. We prefer the rook because it belongs on the c-file anyway.',
        Bd3: 'Perfectly playable. It simply lets Black take on c4 one move earlier.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6': {
      tag: 'defense',
      why: 'Black makes a waiting move too. The pawn gives d5 rock-solid support and blunts your rook on the c-file.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3': {
      tag: 'development',
      hint: "You have run out of useful waiting moves and your king still needs a home. Develop your last minor piece on the diagonal that points at Black's king.",
      why: 'Time to develop the bishop to its best diagonal, pointing at h7. You have run out of better waiting moves and need to castle.',
      wrong: {
        c5: 'Pushing past takes all the pressure off d5. Black is then free to prepare the e5 break, and your advanced pawn becomes a target for ...b6.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4': {
      tag: 'tempo',
      why: 'Black captures only now that your bishop has moved, so you must spend a second bishop move to recapture. This starts the classic freeing plan.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4': {
      tag: 'development',
      hint: 'Black gave up the centre pawn just to gain a move. Simply take the pawn back; you now have more pawns in the centre.',
      why: 'Take the pawn back. Your bishop is active on c4, and with the d5 pawn gone you have a clear majority in the centre.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5': {
      tag: 'plan',
      why: 'Black offers to trade bishops and then knights. A cramped side wants exchanges, because fewer pieces need less room.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7': {
      tag: 'plan',
      hint: "Black's knight jump has left one of your pieces attacked twice. Do not retreat: make the trade that removes Black's good piece and leaves the bad one.",
      why: 'Trade the bishops. Yours was attacked twice, and exchanging it for Black\'s good bishop leaves Black with the bad one on c8.',
      deep: 'When you trade, look at what stays on the board. Black keeps the bishop that is stuck behind its own pawns, and that suits you.',
      wrong: {
        Bf4: 'Black takes the bishop with the knight. You recapture with the e-pawn and are left with doubled f-pawns and no bishop pair.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7': {
      tag: 'development',
      why: 'Black recaptures with the queen, which connects the back rank and supports the freeing push to e5.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7 O-O': {
      tag: 'king-safety',
      hint: 'You have more space and Black is about to simplify. Before anything else, put your king somewhere safe and bring your last heavy piece into play.',
      why: 'Castle. You have more space, safer development and the better bishop. Black will trade knights on c3 and push to e5, so prepare with the queen on c2 and the bishop back on b3.',
      deep: 'You did not win anything by force, and that is normal. A small, lasting edge in space and piece quality is what this opening gives a patient player.',
      alt: { Ne4: 'A famous alternative that dodges the knight trade to keep more pieces on. Castling is simpler and just as sound.' },
    },

    // Cambridge Springs
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7': {
      tag: 'trap',
      why: 'Black backs up the pinned knight with the other knight. It also sets the Elephant Trap: the d5 pawn looks like it can be won, but it is poisoned.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3': {
      tag: 'development',
      hint: "Black's centre pawn looks free to win, but it is poisoned: a pin against the queen is not absolute. Leave it alone and keep building your centre.",
      why: 'Calmly support your centre and open the bishop on f1. You keep building and do not go pawn hunting on d5.',
      deep: 'A pin on the queen is not absolute: the pinned piece can still move if Black gets more than a queen back. Before you cash in on a pin, check what happens when the pinned piece moves anyway.',
      alt: {
        cxd5: 'Trading pawns is fine, but after Black recaptures with the e-pawn never take on d5 with your knight. Black takes the knight, you take the queen, and a bishop check on b4 wins your queen and leaves you a piece down.',
        Nf3: 'A good developing move that reaches the same position after e3.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6': {
      tag: 'plan',
      why: 'Black supports d5 and, more to the point, opens the diagonal from d8 to a5 for the queen.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3': {
      tag: 'development',
      hint: 'Black has opened a path for the queen to swing out to the flank. You know how to meet that, so keep developing: guard your centre and get nearer to king safety.',
      why: 'Develop the knight, guard d4 and get closer to castling. You allow the queen sortie because you know how to meet it.',
      alt: { cxd5: 'Trading on d5 now stops the queen raid before it starts. It is a good practical choice, but we want you to learn the main line.' },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5': {
      tag: 'attack',
      why: 'The Cambridge Springs. The queen steps out of the pin, pins your knight on c3 to your king, and eyes your bishop on g5 along the fifth rank.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2': {
      tag: 'defense',
      hint: "Black's queen eyes two loose pieces of yours, and a jump into e4 would hit both. Find one quiet retreat that covers that square and your flank pawn.",
      why: 'Step back to stop the knight jump to e4 and to cover c4. Now if Black takes on c4, your knight recaptures and hits the queen.',
      deep: 'Black has two loose targets in mind, the knight on c3 and the bishop on g5. One quiet retreat that covers the key squares answers both threats.',
      alt: { cxd5: 'The other main line. It is equally good, but leads to sharper play after Black recaptures with the knight.' },
      wrong: {
        Bd3: 'The natural move loses material. Black plays the knight to e4, attacking the bishop on g5 and the pinned knight on c3 together, and you cannot save both.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4': {
      tag: 'attack',
      why: 'Black piles a second attacker onto your pinned knight on c3.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2': {
      tag: 'defense',
      hint: "Your pinned piece on c3 is now attacked twice and defended once. Add a defender, ideally one that also looks toward Black's king.",
      why: 'Defend the knight a second time. If Black trades on c3 you recapture cleanly, and the queen also takes aim at h7.',
      wrong: {
        Bd3: 'The knight on c3 is attacked twice and defended once. Black takes it with the bishop and then wins the c3 pawn with the queen.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2 O-O': {
      tag: 'king-safety',
      why: 'Black castles and keeps the threat of taking on c4 in reserve, which would uncover the queen against your bishop on g5.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 e3 c6 Nf3 Qa5 Nd2 Bb4 Qc2 O-O Be2': {
      tag: 'development',
      hint: 'Your last kingside piece must come out, but the active square walks into a pawn capture that wins material. Choose the modest square, where no pawn can hit it.',
      why: 'Develop to the modest square and get ready to castle. All of Black\'s tricks are covered, and if Black takes on c4 you trade on f6 and recapture with the knight, hitting the queen.',
      deep: 'The active square is not always the right one. A bishop on e2 cannot be hit by a pawn fork, and here safety matters more than a pretty diagonal.',
      wrong: {
        Bd3: 'This loses a piece. Black takes on c4, and the pawn attacks your bishop on d3 while the queen on a5 is uncovered against your bishop on g5. You cannot save both.',
      },
    },

    // Tartakower Defence
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6': {
      tag: 'tempo',
      why: 'Black asks your bishop where it is going. The pawn move also gives the king an escape square for later.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4': {
      tag: 'plan',
      hint: "A pawn is attacking your pinning piece. There is no need to trade it off yet: step back and keep the pressure on the guard of Black's centre.",
      why: 'Step back and keep the pressure on the knight that guards d5. There is no reason to give up the bishop yet.',
      alt: { Bxf6: 'Taking the knight is a serious system that gives up the bishop pair to speed up your play against d5. We keep the bishop.' },
      wrong: {
        h4: 'Black simply takes the bishop. When you recapture, Black trades rooks on h1 with a pin on your knight, and you end up at least a piece down with no attack.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O': {
      tag: 'king-safety',
      why: 'Black castles. With the pawn already on h6, the king is a little safer from tricks against h7.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3': {
      tag: 'development',
      hint: 'Your kingside is still undeveloped. Bring out the piece that guards your centre pawn, so the rest can follow and your king can get safe.',
      why: 'Develop your last knight, guard d4 and prepare to bring out the bishop and castle.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6': {
      tag: 'plan',
      why: 'The Tartakower Defence. Black solves the problem of the shut-in bishop by preparing to develop it on b7, on the long diagonal.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5': {
      tag: 'structure',
      hint: 'Black is about to put the bishop on the long diagonal. Change the pawn structure right now, so that a black pawn ends up blocking that diagonal.',
      why: 'Trade pawns now, before the bishop reaches b7. If Black ends up with a pawn on d5, that pawn will block the very diagonal the bishop wanted.',
      deep: 'Good timing means making a move at the moment it annoys the opponent most. One move later Black could recapture with the bishop and keep the diagonal open.',
      alt: {
        Bd3: 'Simple development is fully playable. We exchange first because it spoils the diagonal for the bishop.',
        Rc1: 'A useful move that is often played here too. Our line trades in the centre at once.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5': {
      tag: 'plan',
      why: 'Black recaptures with the knight to keep the long diagonal clear and to offer piece trades that ease the cramped position.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7': {
      tag: 'plan',
      hint: "Black's recapture has uncovered an attack on your piece at the edge. Retreating achieves nothing; exchange it and pull Black's queen off her home square.",
      why: 'Trade the bishops. Your bishop was attacked, and the exchange pulls the black queen to e7, away from the defence of the queenside.',
      wrong: {
        Bg3: 'Keeping the bishops looks ambitious, but the bishop has nothing to attack on g3. Black trades knights on c3, develops the bishop to b7 and breaks with the c-pawn with an easy game.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7 Qxe7': {
      tag: 'development',
      why: 'Black recaptures with the queen and keeps the knight on its strong central square for the moment.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5': {
      tag: 'structure',
      hint: 'Black still hopes to keep the long diagonal clear. Make one more exchange in the centre, so that a black pawn has to settle on that diagonal for good.',
      why: 'Take the knight so that Black must recapture with the pawn. That fixes a black pawn on d5 and closes the long diagonal after all.',
      deep: 'You have traded two pairs of minor pieces to get one permanent feature: a fixed pawn on d5 that you can attack for the rest of the game.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5': {
      tag: 'structure',
      why: 'Black has to recapture with the pawn, the only piece that covers d5. The pawn now stands in the way of a bishop on b7.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1': {
      tag: 'plan',
      hint: 'The trades have left you a half-open file with a backward black pawn on it. Take that file with a heavy piece before you finish developing.',
      why: 'Seize the half-open c-file and aim at the backward c7 pawn. Next come the bishop to e2 and castling. If Black pushes the c-pawn, you trade on c5 and attack the hanging pawns.',
      deep: 'Black usually gets pawns side by side on c5 and d5. They control a lot of squares, but nothing protects them, so you put your rooks on the c-file and d-file and lean on them.',
      alt: {
        Be2: 'Developing first is fine. The rook will come to c1 next move anyway.',
        Bd3: 'Also playable, though on d3 the bishop blocks your queen from watching d5.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6 Bh4 O-O Nf3 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1 Be6': {
      tag: 'development',
      why: 'With the long diagonal blocked, Black changes plan and puts the bishop on e6, where it protects d5 and supports the c-pawn advance.',
    },

    // Tarrasch Defence
    'd4 d5 c4 e6 Nc3 c5': {
      tag: 'center',
      why: 'The Tarrasch Defence. Black hits your centre at once and is willing to accept an isolated pawn in return for free, active pieces.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5': {
      tag: 'structure',
      hint: "Black is hitting your centre and will accept a weakness for activity. Trade pawns in the middle so that Black's centre pawn loses its pawn support.",
      why: 'Trade on d5 first. When Black recaptures with the e-pawn, the d5 pawn can no longer be supported by a pawn on e6 and will become isolated.',
      alt: { Nf3: 'A good developing move that keeps the same ideas. Trading at once is the most direct way to get the structure you want.' },
      wrong: {
        dxc5: 'Black pushes the d-pawn to d4 and chases your knight around. The bishop then wins the c5 pawn back and Black owns the centre.',
      },
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5': {
      tag: 'structure',
      why: 'Black recaptures with the pawn. The bishop on c8 is now free, which is the big attraction of this defence.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3': {
      tag: 'development',
      hint: 'Do not grab the flank pawn yet: Black would push forward with tempo. Develop a kingside piece that adds a guard to your own centre pawn.',
      why: 'Develop and add a guard to d4. You will capture on c5 later, at a moment when it costs Black a tempo.',
      deep: 'Wait to take on c5 until the bishop on f8 has moved. Then Black must spend a second bishop move to recapture, and you have gained time.',
      wrong: {
        dxc5: 'Too early. Black pushes the pawn to d4 with tempo on your knight and recaptures on c5 with the bishop in one move, with a lead in development.',
      },
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6': {
      tag: 'development',
      why: 'Black develops with pressure on d4. Every black piece will come out quickly to an active square.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3': {
      tag: 'plan',
      hint: "Black's centre pawn is isolated. Prepare to aim a piece at it along the long diagonal, from a spot where nothing can bother it.",
      why: 'Prepare to put your bishop on g2. From there it stares straight down the long diagonal at the d5 pawn.',
      deep: 'Against an isolated pawn, first blockade or pressure it, then pile up. A bishop on the long diagonal attacks the pawn from a square where nothing can bother it.',
      alt: { e3: 'A solid setup that is perfectly fine. The fianchetto is more ambitious because the bishop attacks d5 directly.' },
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6': {
      tag: 'development',
      why: 'Black develops the knight and gives the d5 pawn a much needed defender.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2': {
      tag: 'development',
      hint: 'Your last pawn move opened a new home on the long diagonal. Occupy it: the isolated pawn becomes a target and your king gets a shelter.',
      why: 'Complete the fianchetto. The bishop bears down on d5 and your king gets a solid shelter for castling.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7': {
      tag: 'development',
      why: 'Black develops the bishop modestly and prepares to castle.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O': {
      tag: 'king-safety',
      hint: 'Your kingside pieces are out and a shelter is ready, but your king is still in the middle. Put it away before the fight over the isolated pawn starts.',
      why: 'Castle. Your king is safe behind the bishop, and the rook is free to come to the centre.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O': {
      tag: 'king-safety',
      why: 'Black castles too. Both sides are developed, and the fight is now all about the d5 pawn.',
    },
    'd4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O Bg5': {
      tag: 'plan',
      hint: "The fight is all about Black's isolated pawn. Do not hit the pawn head on: bring out your last minor piece to bother the knight that defends it.",
      why: 'Attack the knight that defends d5. Next you take on c5, put a rook on c1, and keep piling up on the isolated pawn while Black has to stay active to hold it.',
      deep: 'The same idea as in the main lines: do not attack the weak pawn head on, attack the pieces that defend it.',
      alt: { dxc5: 'Taking at once is the other main move, and Black has already moved the bishop so it gains the tempo. We develop the last minor piece first.' },
      wrong: {
        e3: 'Too passive. It shuts in your bishop on c1 and takes all the pressure off d5, so Black gets free piece play for nothing.',
      },
    },

    // Albin Countergambit
    'd4 d5 c4 e5': {
      tag: 'attack',
      why: 'The Albin Countergambit. Black offers a pawn in order to push the d-pawn forward and cramp your position.',
    },
    'd4 d5 c4 e5 dxe5': {
      tag: 'material',
      hint: 'Black is offering a pawn to disrupt your centre. Black has no quick way to win it back, so accept the gift.',
      why: 'Take the pawn. Black has no good way to win it back quickly, and you can return it later if you need time.',
      wrong: {
        e3: 'This lets Black off the hook. Black trades on d4 and both black bishops come out freely, with a level game and no pawn to show for it.',
      },
    },
    'd4 d5 c4 e5 dxe5 d4': {
      tag: 'space',
      why: 'Black pushes past. The pawn on d4 is a wedge that takes the c3 square from your knight and makes the natural e3 move dangerous.',
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3': {
      tag: 'development',
      hint: "Black's advanced pawn is a wedge, and the obvious pawn move against it walks into a famous trap. Develop a piece that attacks the wedge and guards your extra pawn.",
      why: 'Develop and attack the d4 pawn. The knight also guards your extra pawn on e5 and prepares a kingside fianchetto.',
      deep: 'When an enemy pawn is wedged in your position, do not rush to push it out. Develop around it first and attack it with pieces.',
      wrong: {
        e3: 'The Lasker Trap. Black checks with the bishop on b4, you block with the bishop, and Black takes on e3. If you grab the bishop on b4, the pawn takes on f2 with check and then promotes to a knight on g1 with check, winning.',
      },
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6': {
      tag: 'development',
      why: 'Black defends the d4 pawn and attacks your pawn on e5, hoping to win it back.',
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3': {
      tag: 'plan',
      hint: "The wedge pawn spoils the usual diagonal for your kingside bishop. Prepare it a different home, on the long diagonal aimed at Black's queenside.",
      why: 'Fianchetto the bishop. On g2 it is untouched by the d4 wedge and points down the long diagonal at the queenside, where Black plans to castle.',
      alt: {
        Nbd2: 'A good move that we play next anyway.',
        a3: 'Also popular, stopping the bishop check on b4 and preparing to expand with b4. We choose the fianchetto.',
      },
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6': {
      tag: 'development',
      why: 'Black develops with a threat to the c4 pawn and clears the way to castle queenside.',
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2': {
      tag: 'defense',
      hint: "Black's bishop is attacking your pawn on c4. Defend it with a developing move, remembering that the wedge pawn takes away the usual square.",
      why: 'Defend c4 with a developing move. The knight goes to d2 because the d4 pawn controls c3, and from d2 it can later jump to b3 to attack that pawn.',
      wrong: {
        Bg2: 'This leaves c4 unprotected. The black bishop takes it, your extra pawn is gone, and Black still has the wedge on d4.',
      },
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7': {
      tag: 'plan',
      why: 'Black lines up the queen behind the bishop, preparing to castle queenside and to trade off your strong bishop with a bishop move to h3.',
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2': {
      tag: 'development',
      hint: "Black is lining up on the queenside and plans to put the king there. Finish the setup you prepared, so a piece points down the long diagonal at that king's new home.",
      why: 'Finish the fianchetto. The bishop aims at b7, right in front of where the black king is about to live.',
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O': {
      tag: 'king-safety',
      why: 'Black castles queenside. The rook backs up the d4 pawn, and Black hopes to attack your king with the h-pawn.',
    },
    'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O O-O': {
      tag: 'king-safety',
      hint: "Black's king has gone to the queenside and a pawn storm against yours is coming. You are a pawn up: get your king safe now, then attack on the other wing.",
      why: 'Castle. You are a pawn up with a safe king. Now attack on the queenside with the a-pawn and b-pawn and the queen on a4, where your bishop on g2 already points.',
      deep: 'With kings castled on opposite sides, speed decides. Your attack has a ready-made target and an open diagonal, while Black still has to win back a pawn.',
    },
  },
};
