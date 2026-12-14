export default {
  id: 'qg-defense',
  title: "Defending the Queen's Gambit",
  side: 'black',
  family: "Queen's Gambit",
  icon: '♟',
  requires: ['qgd'],
  tagline: 'Hold the centre, free your pieces, spring the Elephant Trap.',
  bigIdea:
    "As Black you decline the gambit and keep a firm pawn on d5. Your position is solid but a little cramped, so the opening is about patience: develop, castle, then free your game with the c-pawn and find a good job for the bishop on c8. Along the way you set one of the oldest traps in chess.",
  lines: [
    {
      id: 'qg-defense-tartakower',
      name: 'Solid Tartakower Setup',
      goal: 'Solve the problem of the c8 bishop by developing it on b7.',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7 O-O Nbd7',
    },
    {
      id: 'qg-defense-elephant',
      name: 'The Elephant Trap',
      goal: 'Let White win a pawn on d5 and take a whole piece in return.',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8',
    },
    {
      id: 'qg-defense-exchange',
      name: 'Exchange Variation',
      goal: 'Build the classic defensive setup with the knight coming to f8.',
      moves: 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O Nf3 Re8 O-O Nf8',
    },
    {
      id: 'qg-defense-bf4',
      name: 'The Bf4 System',
      goal: 'Strike back with the c-pawn while the knight on f6 is free.',
      moves: 'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2 Nc6',
    },
  ],
  notes: {
    d4: {
      tag: 'center',
      why: 'White opens with the queen pawn, claiming central space and controlling the e5 square.',
    },
    'd4 d5': {
      tag: 'center',
      hint: 'White has put a pawn in the centre and wants to add a second one beside it. Take your own share of the centre and stop that.',
      why: 'Meet a centre pawn with a centre pawn. You take your share of space and stop White from following up with e4.',
      alt: { Nf6: 'A flexible move that also stops e4, and it can still reach this opening. We put the pawn in the centre at once.' },
    },
    'd4 d5 c4': {
      tag: 'center',
      why: "White plays the Queen's Gambit, attacking your d5 pawn from the side to lure it away from the centre.",
    },
    'd4 d5 c4 e6': {
      tag: 'defense',
      hint: 'White is attacking your centre pawn from the side. Do not take the bait; support your pawn so that you can recapture with a pawn if White trades.',
      why: 'Decline the pawn and support d5. If White trades on d5, you recapture with a pawn and keep your place in the centre.',
      deep: 'Every move has a cost. This one shuts in your bishop on c8, and finding that bishop a useful role is your main task for the next ten moves.',
      alt: {
        dxc4: 'Accepting the gambit is sound, as you know from playing the White side. This course teaches the declined setup.',
        c6: 'The Slav Defence, an excellent opening that keeps the c8 bishop free. Our repertoire supports d5 with the e-pawn.',
      },
      wrong: {
        Nf6: 'Now White trades on d5 and you must recapture with a piece. White then pushes the e-pawn with tempo on that piece and takes the whole centre.',
      },
    },
    'd4 d5 c4 e6 Nc3': {
      tag: 'development',
      why: 'White develops the knight and adds a second attacker to your d5 pawn.',
    },
    'd4 d5 c4 e6 Nc3 Nf6': {
      tag: 'development',
      hint: 'White has added a second attacker to your centre pawn. Develop a kingside piece that defends it again and brings your king nearer to safety.',
      why: 'Develop your knight to its best square. It defends d5 a second time and gets you one move closer to castling.',
      alt: { Be7: 'A clever move order that stops the bishop pin on g5 for a moment. The knight move is the simplest.' },
    },

    // Solid Tartakower Setup
    'd4 d5 c4 e6 Nc3 Nf6 Bg5': {
      tag: 'development',
      why: 'White pins your knight to your queen. Since that knight guards d5, the pressure on your centre has grown.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7': {
      tag: 'defense',
      hint: 'White has pinned your knight to your queen, and that knight guards your centre. Break the pin with a developing move that also clears the way for your king.',
      why: 'Break the pin. With the bishop between the knight and your queen, the knight can move freely and you are ready to castle.',
      alt: { Nbd7: 'Also good, and it sets the Elephant Trap. In this line we unpin first and keep that knight flexible.' },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3': {
      tag: 'development',
      why: 'White supports the centre and opens the diagonal for the bishop on f1.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O': {
      tag: 'king-safety',
      hint: 'The pin is broken and your kingside pieces are out. Nothing stops you from putting the king in safety before you commit your queenside pieces.',
      why: 'Castle. Your king is safe, your rook is in play, and you have not yet committed your queenside pieces.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3': {
      tag: 'development',
      why: 'White develops the last knight, guarding d4 and watching the e5 square.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6': {
      tag: 'tempo',
      hint: "White's bishop has been sitting comfortably on your side of the board. Make it declare its intentions, with a small pawn move that also gives your king air.",
      why: 'Ask the bishop a question. It must take your knight or retreat, and you gain an escape square for your king either way.',
      deep: 'This small move matters for what comes next. With the pawn on h6 instead of h7, a white queen and bishop lined up toward your king have nothing to take.',
      alt: { Nbd7: 'The classical developing move, perfectly sound. We push the h-pawn first because it helps the plan with the b-pawn.' },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4': {
      tag: 'plan',
      why: 'White retreats and keeps the bishop pointed at your knight on f6.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6': {
      tag: 'plan',
      hint: 'Your light-squared bishop is shut in behind your own centre pawns. Open a different diagonal for it with a quiet pawn move on the queenside.',
      why: 'The Tartakower Defence. Your problem bishop will come to b7, where it supports d5 and waits for the long diagonal to open.',
      deep: 'A bad piece is only bad on its current square. If a bishop is blocked on one diagonal, look for another diagonal before you look for a trade.',
      alt: { Ne4: 'The Lasker Defence, which frees your game by trading pieces. It is very solid. Our repertoire keeps more tension.' },
      wrong: {
        g5: 'Chasing the bishop again wrecks the pawn cover in front of your own king. The bishop steps back to g3, and White opens the kingside with the h-pawn.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3': {
      tag: 'development',
      why: 'White develops the bishop toward your kingside and prepares to castle.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7': {
      tag: 'development',
      hint: 'You have prepared a new home for your problem piece. Put it there, where it supports your centre and waits on the long diagonal.',
      why: 'Complete the plan. The bishop protects d5, and if the centre opens after a pawn trade it will rake the long diagonal toward the white king.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7 O-O': {
      tag: 'king-safety',
      why: 'White castles. Both sides have nearly finished developing.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 Bd3 Bb7 O-O Nbd7': {
      tag: 'development',
      hint: 'One minor piece is still at home. Develop it, but choose the square that does not stand in front of your c-pawn, your main freeing lever.',
      why: 'Develop your last minor piece. Every piece has a good square and your king is safe. Next push the c-pawn to c5 to challenge the white centre, then bring a rook to c8.',
      deep: 'The knight goes to d7, not c6, so that it never stands in front of the c-pawn. In queen-pawn openings your c-pawn is your main freeing lever.',
      alt: { c5: 'Striking at once is also fine. Developing the knight first means the c-pawn has support when it advances.' },
      wrong: {
        Nc6: 'The knight blocks your c-pawn and your bishop on b7 in one move. Without the c5 break you have no way to challenge the white centre.',
      },
    },

    // The Elephant Trap
    'd4 d5 c4 e6 Nc3 Nf6 cxd5': {
      tag: 'structure',
      why: 'White trades pawns in the centre. This is the Exchange Variation, which fixes the pawn structure early.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5': {
      tag: 'structure',
      hint: 'White has traded pawns in the centre. Take back in the way that keeps a pawn in the middle and opens a diagonal for your shut-in bishop.',
      why: 'Recapture with the pawn. You keep a pawn in the centre, and the diagonal of your bishop on c8 is open at last.',
      wrong: {
        Nxd5: 'Playable, but White pushes the e-pawn with tempo on your knight and owns the centre. The pawn recapture keeps your foothold and frees your bishop.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5': {
      tag: 'development',
      why: 'White pins your knight to your queen. The d5 pawn now has two attackers, and its defender on f6 seems unable to move.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7': {
      tag: 'trap',
      hint: 'White has pinned your defender and your centre pawn seems to need help. Develop a piece that backs up the pinned one, and let the pawn look loose.',
      why: 'Develop and support the pinned knight. It looks as if you have left the d5 pawn hanging, and that is exactly the bait.',
      deep: 'A piece pinned to the queen is still allowed to move. If moving it wins more than a queen, the pin was never real.',
      alt: {
        c6: 'Defending the pawn directly is safe and sound, and you play it next move in the main line anyway.',
        Be7: 'Unpinning at once is also good. The knight move is just as solid and gives White a chance to go wrong.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5': {
      tag: 'trap',
      why: 'White takes the bait. This is a mistake, but a tempting one: your knight on f6 is pinned, so the pawn looks free.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5': {
      tag: 'tactic',
      hint: 'White has grabbed your centre pawn, trusting the pin. But a pin against the queen is not absolute. Count what you get if you ignore it.',
      why: 'Take the knight anyway and let White capture your queen. You are about to win the white queen back and come out a piece ahead.',
      wrong: {
        Be7: 'Meekly unpinning accepts that you have lost a centre pawn for nothing. Trust the calculation and capture the knight.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8': {
      tag: 'material',
      why: 'White takes your queen. There was nothing better, because otherwise White is simply a knight down.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8 Bb4+': {
      tag: 'tactic',
      hint: 'Do not recapture yet. Look for a check first: the white king has no escape squares, so the only way to block is a very expensive one.',
      why: 'The point of the trap. The check comes before you recapture, and the only way White can block it is by putting the queen on d2.',
      deep: 'This is an in-between move. Before making the obvious recapture, look for a check. A check must be answered, so it can change everything.',
      wrong: {
        Kxd8: 'Recapturing first throws the trick away. You would have two minor pieces for your queen and a lost position. Give the check first.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8 Bb4+ Qd2': {
      tag: 'defense',
      why: 'White has to block with the queen. The king has no square to step to, and no other piece can get in the way.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+': {
      tag: 'material',
      hint: 'White had to block the check with the most valuable piece on the board. Collect it, and with check.',
      why: 'Take the queen with check. White must recapture with the king, and then you will calmly pick up the bishop on d8.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2': {
      tag: 'material',
      why: 'White recaptures with the king, since otherwise White is simply a queen down. The bishop on d8 is still stranded in your camp.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8': {
      tag: 'material',
      hint: 'One white piece is still stranded deep in your camp with nothing protecting it. Pick it up and you are a piece ahead.',
      why: 'Collect the bishop. You are a knight up for a pawn with the queens gone. Your king is safe in the centre now, so develop, trade pieces, and win the endgame.',
    },

    // Exchange Variation
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3': {
      tag: 'development',
      why: 'White avoids the trap and develops. The pawn move also gives the white king the e2 square, so the trick no longer works and d5 is truly attacked.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6': {
      tag: 'defense',
      hint: "White's quiet move gave the white king an escape square, so the trap is off and your centre pawn is really attacked. Defend it solidly with a pawn.",
      why: 'Now defend d5 for real. The pawn makes your centre solid and frees your queen and knights from guard duty.',
      deep: 'A trap depends on the exact position. One quiet white move changed the tactics, so check again every move whether your trick still works.',
      alt: { Be7: 'Unpinning also saves the pawn, and you play it next move in any case.' },
      wrong: {
        Bd6: 'This leaves d5 short of a defender, and now the knight really can take it. If you try the old trick, the white king answers the bishop check by stepping to e2, and you have lost your queen for two pieces.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3': {
      tag: 'development',
      why: 'White puts the bishop on its best diagonal, aiming at h7 and taking the f5 square away from your bishop.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7': {
      tag: 'defense',
      hint: 'Your knight on f6 is still pinned to your queen. Break the pin with a developing move, so that your king can get safe next.',
      why: 'Break the pin and get ready to castle. Your knight on f6 is free to move again.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2': {
      tag: 'attack',
      why: 'White lines up queen and bishop against h7 and stops your bishop from coming to f5.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O': {
      tag: 'king-safety',
      hint: "White's queen and bishop are aimed at the pawn in front of your king's future home, but your knight guards it. Your king is still safer there than in the centre.",
      why: 'Castle. The battery against h7 looks scary, but your knight on f6 guards that pawn and your king is safer here than in the centre.',
      wrong: {
        Ne4: 'Too soon. White trades bishops on e7, takes your knight with the bishop from d3, and then wins the pawn that recaptured on e4.',
      },
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O Nf3': {
      tag: 'development',
      why: 'White develops the knight and prepares to castle kingside.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O Nf3 Re8': {
      tag: 'plan',
      hint: 'The pawn trade left you a half-open file in the centre. Put a heavy piece on it, which also frees a square for a defensive regrouping.',
      why: 'Put the rook on the half-open e-file and clear the f8 square. Your knight on d7 is heading there next.',
      deep: 'In this structure you have the half-open e-file and White has the half-open c-file. Each side puts a rook on its own file and plays on that side of the board.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O Nf3 Re8 O-O': {
      tag: 'king-safety',
      why: 'White castles. The usual plan is to advance the queenside pawns and attack your pawn on c6.',
    },
    'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Nbd7 e3 c6 Bd3 Be7 Qc2 O-O Nf3 Re8 O-O Nf8': {
      tag: 'defense',
      hint: "White's battery still points at the pawn in front of your king, and one of your pieces is blocking your own bishop. Regroup it to a square next to your king.",
      why: 'The key regrouping. The knight guards h7, unblocks your bishop on c8, and can go on to g6 or e6. Next, trade pieces with a knight jump to e4 and aim your play at the kingside.',
      deep: 'A knight on f8 is one of the best defenders a castled king can have. It covers h7 and g6 and cannot easily be driven away.',
    },

    // The Bf4 System
    'd4 d5 c4 e6 Nf3': {
      tag: 'development',
      why: 'White develops the kingside knight first, a flexible move that keeps several setups available.',
    },
    'd4 d5 c4 e6 Nf3 Nf6': {
      tag: 'development',
      hint: 'White has developed flexibly and your centre pawn is still under attack from the side. Bring out the kingside piece that defends it and prepares king safety.',
      why: 'Develop your knight just as before. It defends d5 and prepares to castle.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3': {
      tag: 'development',
      why: 'White brings out the second knight and steps up the pressure on d5.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7': {
      tag: 'development',
      hint: 'White may pin your defender next move. Develop the piece that makes such a pin harmless in advance and lets your king get safe.',
      why: 'Develop the bishop to its safe square. If White pins your knight from g5, the pin is already broken, and you can castle next move.',
      alt: { Bb4: 'An active alternative that pins the white knight. It leads to sharper play, so we keep to the solid bishop move.' },
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4': {
      tag: 'development',
      why: 'White develops the bishop to f4 instead of g5. It does not pin your knight, but it eyes the c7 square.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O': {
      tag: 'king-safety',
      hint: "White's bishop chose a square that pins nothing, so there is no threat to answer. Your king is still in the middle: fix that before hitting back in the centre.",
      why: 'Castle. Your king is safe, and you are ready to hit back in the centre.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3': {
      tag: 'development',
      why: 'White supports d4 and opens the way for the bishop on f1.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5': {
      tag: 'center',
      hint: "Your defender is not pinned here, so your centre is well protected. You can afford to strike at White's centre pawn right away, with a pawn from the flank.",
      why: 'Strike at d4 right away. Your knight on f6 is not pinned here, so d5 is well defended and you can afford the active break.',
      deep: 'Adjust your plan to where the enemy pieces stand. Against the bishop on g5 you prepare slowly. Against the bishop on f4 there is less pressure on d5, so you counterattack at once.',
      alt: { Nbd7: 'A solid modern move that prepares the same break. Pushing at once is the most direct.' },
      wrong: {
        dxc4: 'Giving up the centre helps White. The bishop on f1 recaptures in a single move, and White has more space and no problems.',
      },
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5 dxc5': {
      tag: 'structure',
      why: 'White captures so that your bishop must move a second time to recapture.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5': {
      tag: 'development',
      hint: 'White captured to make you spend a second move with the same piece. Take the pawn back anyway: that piece will be far more active where it lands.',
      why: 'Take the pawn back. Your bishop is far more active on c5 than it was on e7, so the lost tempo hardly matters.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2': {
      tag: 'plan',
      why: 'White moves the queen off the d-file to make room for a rook on d1, which will press on your d5 pawn.',
    },
    'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2 Nc6': {
      tag: 'development',
      hint: 'Your c-pawn has already done its job and is gone, so nothing would be blocked now. Bring your last minor piece to its most natural, active square.',
      why: 'Develop the knight to its natural square, now that the c-pawn has done its job. You have free pieces and a fair share of the centre. Next bring the queen to a5 and watch the d5 pawn.',
      deep: 'Compare this with the Tartakower line. There the knight went to d7 to keep the c-pawn free. Here the c-pawn is already gone, so c6 is the better square.',
    },
  },
};
