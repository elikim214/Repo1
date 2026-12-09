/** Course schema: see the comment at the top of qga.js. */
export default {
  id: 'scotch',
  title: 'Scotch Game',
  side: 'white',
  family: 'Scotch Game',
  icon: '♘',
  requires: ['italian'],
  tagline: 'Blow the centre open on move three and enjoy free, fast development.',
  bigIdea:
    "In the Italian you built up slowly. In the Scotch you strike at once with the d-pawn, trade it for Black's e-pawn, and recapture with the knight. You get open lines, more space and easy development, and Black has to know exactly what to do. Playing the bishop to c4 instead of recapturing is the Scotch Gambit, which you will face from the Black side in the next course.",
  lines: [
    {
      id: 'scotch-mieses',
      name: 'Mieses Variation',
      goal: "Chase Black's knight with your e-pawn and reach the famous tangled main line.",
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3',
    },
    {
      id: 'scotch-classical',
      name: 'Classical Variation (...Bc5)',
      goal: 'Hold the knight on d4 against three attackers and finish development safely.',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O',
    },
    {
      id: 'scotch-steinitz',
      name: 'Steinitz Variation (...Qh4)',
      goal: "Give up the e-pawn and punish Black's early queen raid with fast development.",
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O',
    },
    {
      id: 'scotch-early-trade',
      name: 'Black Trades Too Early',
      goal: 'Recapture with the queen and show why trading on d4 only helps you.',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Ne7 Nc3 Nc6 Qe3',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      hint: 'The centre is empty and your pieces are all shut in. Claim central space with a pawn and open lines for two of your pieces.',
      why: 'Put a pawn in the centre. It controls d5 and f5 and opens lines for your queen and light-squared bishop.',
    },
    'e4 e5': {
      tag: 'center',
      why: 'Black takes an equal share of the centre and stops your pawn from advancing further.',
    },
    'e4 e5 Nf3': {
      tag: 'development',
      hint: "Black's centre pawn has no defender yet. Bring out a kingside piece that attacks it at once.",
      why: 'Develop the knight with a threat. It attacks the e5 pawn and gets ready to support a pawn push to d4.',
    },
    'e4 e5 Nf3 Nc6': {
      tag: 'defense',
      why: 'Black defends the e5 pawn with a developing move. The knight also watches the d4 square.',
    },
    'e4 e5 Nf3 Nc6 d4': {
      tag: 'center',
      hint: "Black's centre pawn is holding firm. Hit it a second time with a pawn of your own and force the centre open while you are ahead in development.",
      why: 'This is the Scotch Game. You attack the e5 pawn a second time and force the centre open before Black is ready.',
      deep: 'Opening the position favours the side that develops faster. You move first, so an early clash in the centre usually helps you.',
      alt: {
        Bc4: 'The Italian Game, which you already know and which is just as good. This course is the Scotch, so strike in the centre at once.',
        Bb5: 'The Ruy Lopez, an excellent opening with far more theory. Here we practise the direct pawn break.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4': {
      tag: 'material',
      why: 'Black takes the pawn. Anything else lets you capture on e5 or push on to d5 and chase the knight.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4': {
      tag: 'center',
      hint: "Black's pawn has taken yours. Win it back, but first check which recapture the black piece on c6 would punish.",
      why: 'Take the pawn back with the knight. It sits in the middle of the board, and your e4 pawn is now the only pawn in the centre.',
      alt: {
        Bc4: 'This is the Scotch Gambit, a respected way to play for quick development. You will meet it from the Black side in the next course. Here we simply take the pawn back.',
      },
      wrong: {
        Qxd4: "The black knight on c6 guards d4, so it takes your queen for nothing.",
      },
    },

    // Mieses Variation
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6': {
      tag: 'development',
      why: 'Black develops the knight and attacks your e4 pawn. This is the most popular reply.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6': {
      tag: 'structure',
      hint: 'You would like to push your e-pawn at the piece on f6, but one black piece guards the square in front of it. Remove that guard first.',
      why: 'Trade knights first. With the c6 knight gone, nothing guards the e5 square, so your e-pawn can advance and chase the other knight.',
      deep: 'A trade is often a preparation. You are not swapping for the sake of it, you are removing the piece that stops your next move.',
      alt: {
        Nc3: 'The Scotch Four Knights, a solid and sound choice. Our repertoire prefers the more ambitious plan of pushing the e-pawn.',
      },
      wrong: {
        e5: 'Too soon. The knight on c6 still controls e5 and simply captures the pawn.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6': {
      tag: 'structure',
      why: 'Black recaptures toward the centre. Taking with the d-pawn would allow a queen trade on d8 that costs Black the right to castle.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5': {
      tag: 'tempo',
      hint: "The guard of the square ahead of your centre pawn is gone. Gain space and time by attacking Black's knight on f6 with a pawn.",
      why: 'Push the pawn and attack the knight. It gains space and time, and the knight has no comfortable square to go to.',
      alt: {
        Nc3: 'A quieter way to defend e4 that leads to the Scotch Four Knights. We push because it gains time on the knight.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7': {
      tag: 'tactic',
      why: 'Black pins your e-pawn to your king instead of moving the knight. The pawn cannot capture on f6, and it is now under attack.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2': {
      tag: 'defense',
      hint: 'Your advanced pawn is attacked and pinned against your king. Find one move that defends it and blocks the pin at the same time.',
      why: 'Defend the pawn and break the pin with your queen. Now the threat to capture the knight on f6 is real again.',
      deep: "Both queens now block their own bishops. The trade-off favours you slightly, because your bishops can still come out on the long diagonals.",
      wrong: {
        f4: 'It guards the pawn but does nothing about the pin. Black attacks the pinned pawn again with the d-pawn, and your king is more exposed.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5': {
      tag: 'development',
      why: 'Black finally moves the knight, and puts it on a strong central square where no white piece can attack it yet.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4': {
      tag: 'tempo',
      hint: "Black's knight has settled on a fine central square. None of your pieces can bother it, but a pawn can. Chase it and take more space.",
      why: 'Attack the knight with a pawn. You gain more space, and the knight has to decide where to go.',
      deep: 'Pieces should be chased by pawns, not by other pieces. A pawn loses nothing by attacking, while the piece it attacks must spend a move.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6': {
      tag: 'tactic',
      why: 'Black refuses to retreat. The bishop pins your c-pawn to your queen, so the pawn cannot take the knight.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3': {
      tag: 'plan',
      hint: 'Your c-pawn is pinned to your queen and no pawn protects it. Give it solid support before you untangle anything else.',
      why: 'Protect the c4 pawn so it is no longer loose. Next comes the bishop to b2 to support e5, then the other bishop to g2 and you castle. Black has an awkward knight and a bishop stuck on a6.',
      deep: 'When your position is tied up by a pin, do not rush. Protect the pinned unit first, then untangle one piece at a time.',
      alt: {
        Nd2: 'The other main move. It also supports c4 and develops a piece. We choose the pawn move because the plan with the bishop on b2 is easy to remember.',
      },
      wrong: {
        cxd5: 'The pawn is pinned. Black takes your queen on e2 with the bishop.',
      },
    },

    // Classical Variation
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5': {
      tag: 'development',
      why: 'Black develops the bishop with a threat. The knight on d4 is now attacked twice and defended only by your queen.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3': {
      tag: 'development',
      hint: 'Your central knight is attacked twice and defended only once. Add a defender, and do it by bringing a new piece into the game.',
      why: 'Defend the knight by developing a piece. You also set up a threat: trade knights on c6 and then take the bishop on c5.',
      alt: {
        Nxc6: 'The other main line, and fully sound. You will learn the Black antidote to it in the next course. Our repertoire keeps the knight in the centre.',
        Nb3: 'A reasonable retreat that attacks the bishop. We prefer to hold the centre and develop.',
      },
      wrong: {
        Nc3: 'Natural development, but the knight on d4 is attacked twice and defended once. Black takes it and you are a piece down.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6': {
      tag: 'attack',
      why: 'Black piles a third attacker onto the d4 knight. The queen move also means a knight trade on c6 can be answered by taking your bishop on e3.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3': {
      tag: 'defense',
      hint: 'Black now has three attackers on your central knight and you have only two defenders. Add one more, and spend as little as possible on it.',
      why: 'Support the knight with a pawn. Now d4 is defended three times, and a pawn recapture there would give you a big centre.',
      deep: 'Count attackers and defenders before anything else. When the numbers are equal, add the cheapest defender you have, and a pawn is the cheapest.',
      wrong: {
        Nxc6: 'Black does not recapture. The bishop takes on e3 first, your pawns are wrecked, and your knight on c6 is still hanging.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7': {
      tag: 'development',
      why: 'Black develops the other knight without blocking the queen, and prepares to castle and to break with the d-pawn.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4': {
      tag: 'development',
      hint: "Your kingside is still at home and Black wants to free the game with the d-pawn. Develop toward Black's weak point on f7 and make that break harder.",
      why: 'Put the bishop on its most active diagonal. It aims at f7 and makes it hard for Black to free the position with the d-pawn.',
      alt: {
        g3: 'A popular modern setup, putting the bishop on g2. It is just as good. We use the classical bishop move.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5': {
      tag: 'tempo',
      why: 'Black attacks your bishop with the knight and eyes the g4 square, hoping to trade off your good bishop on e3.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2': {
      tag: 'defense',
      hint: "Black's knight attacks one of your pieces and also eyes the g4 square. Step back to a spot that covers g4 and stays close to your king.",
      why: 'Step back and keep the bishop. From e2 it covers g4 and stays close to your king. Later your f-pawn can advance and chase the knight away.',
      deep: 'A retreat is not a loss of time if the piece that chased you ends up on a square where it can be chased back.',
      wrong: {
        Bb3: 'It stays on the diagonal, but the black queen then comes to g6 and attacks both e4 and g2. From b3 the bishop helps to defend neither.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6': {
      tag: 'attack',
      why: 'Black attacks two pawns at once, the one on e4 and the one on g2 in front of your king.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O': {
      tag: 'king-safety',
      hint: "Black's queen attacks two pawns, one in the centre and one next to your king. Look after the king first. The centre pawn is bait.",
      why: 'Castle. That protects g2, and the e4 pawn is risky to take because your knights would gain time on the queen from d2 and b5. Next, push the f-pawn to chase the knight on e5.',
      deep: 'You do not have to defend every pawn. If taking it costs the opponent several moves with the queen, the pawn is bait.',
      wrong: {
        Nd2: 'It guards e4 but forgets g2. The black queen takes that pawn and attacks your rook in the corner.',
      },
    },

    // Steinitz Variation
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4': {
      tag: 'attack',
      why: 'Black brings the queen out early to attack your e4 pawn. It wins a pawn by force, but the queen will be a target.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3': {
      tag: 'development',
      hint: "Black's queen has come out early to attack your e4 pawn. Defend it by bringing out a new piece, not by moving one twice.",
      why: 'Defend the e4 pawn by developing a piece. Every move you make from here should bring out a piece or gain time on the queen.',
      alt: {
        Nb5: 'The sharpest reply, going straight for the c7 square. It is strong, but the lines are harder to remember than simple development.',
      },
      wrong: {
        Nxc6: 'It leaves e4 unguarded. The black queen takes it with check and Black is a pawn up for nothing.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4': {
      tag: 'tactic',
      why: 'Black pins your knight to the king. A pinned knight does not really defend e4, so the pawn is under attack again.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2': {
      tag: 'development',
      hint: 'Your e4 pawn cannot really be held, because its defender is pinned. Let it go. Develop your kingside and get your king ready to leave the centre.',
      why: 'Develop and get ready to castle. You let the e4 pawn go on purpose, because taking it costs Black time and opens the e-file toward the black king.',
      deep: 'A pawn is a fair price for a lead in development when the enemy queen is exposed and the enemy king is still in the centre.',
      alt: {
        Nb5: 'Also strong, and it usually reaches the same position one move later. We develop the bishop first.',
      },
      wrong: {
        Bd3: "It defends e4 but blocks your queen's protection of the d4 knight. Black takes the knight and wins a piece.",
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4': {
      tag: 'material',
      why: 'Black takes the pawn. Your pinned knight on c3 cannot capture the queen, but the queen now stands on an open file in front of your pieces.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5': {
      tag: 'attack',
      hint: "Black's queen has grabbed a pawn and left the queenside thin. A check on c7 would fork king and rook. Which of your pieces can threaten to land there?",
      why: 'Jump in with the knight. You threaten to capture on c7 with check, forking the king and the rook in the corner.',
      wrong: {
        Nxc6: 'It releases the tension. Black gives the check on c3, takes back on c6, and keeps the extra pawn with nothing to fear.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+': {
      tag: 'defense',
      why: 'Black trades the bishop for your knight with check, gaining a moment to deal with the threat to c7.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3': {
      tag: 'attack',
      hint: 'You must take back, but one recapture drags your attacker away from its threat against c7. Recapture so that the threat stays alive.',
      why: 'Recapture with the pawn so your knight stays on b5. The threat to c7 is still there, and you now own the bishop pair.',
      wrong: {
        Nxc3: 'This pulls the knight away from c7. Black moves the queen to safety and is a pawn up with no problems.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8': {
      tag: 'defense',
      why: 'Black has to guard c7 with the king. Black keeps the pawn but can never castle.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O': {
      tag: 'king-safety',
      hint: "Black's king has lost its shelter and is stuck in the middle. Do not grab material. Make your own king safe and get a rook ready for the open file.",
      why: 'Castle. Your king is safe and the black king is stuck in the middle. Next, put a rook on e1 and use your two bishops to open lines. That is worth more than the pawn.',
      deep: 'When the enemy king has lost the right to castle, do not hurry to win material back. Bring every piece into play first.',
      wrong: {
        'Nxc7': 'The king is guarding that pawn. It takes your knight and you have given a piece for one pawn.',
      },
    },

    // Black Trades Too Early
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4': {
      tag: 'structure',
      why: 'Black trades knights straight away. It looks simple and safe, but it brings your queen to a strong central square.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4': {
      tag: 'center',
      hint: 'Black has traded off the only piece that could harass a strong piece of yours in the centre. Take back in the way that seizes the middle of the board.',
      why: 'Take back with the queen. In the middle of the board she controls squares in every direction and makes it hard for Black to develop the bishop on f8.',
      deep: 'An early queen in the centre is normally a target. Here the knight that would have attacked her from c6 has just been traded off.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Ne7': {
      tag: 'plan',
      why: 'Black sends the other knight toward c6 to attack your queen. It takes two moves to do what the first knight did in one.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Ne7 Nc3': {
      tag: 'development',
      hint: 'Black is spending two moves to reroute a piece. Use the free move to bring out a queenside piece that guards your e4 pawn and watches d5.',
      why: 'Use the free move to develop. The knight guards e4 and controls d5, and you are closer to castling queenside.',
      alt: {
        Bc4: 'Also a good developing move, aiming at f7. We bring the knight out first because it is useful in every plan.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Ne7 Nc3 Nc6': {
      tag: 'tempo',
      why: 'Black attacks your queen with the knight, which is the whole point of the slow manoeuvre.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 Ne7 Nc3 Nc6 Qe3': {
      tag: 'plan',
      hint: 'Your most valuable piece is attacked and must move. Choose a safe retreat that still watches the centre and leaves the d-file free for a rook.',
      why: 'Retreat to a safe, useful square. The queen leaves the d-file for your rook and still watches the centre. Next, play the bishop to d2 and castle queenside. You are well ahead in development.',
      wrong: {
        Qd5: 'The queen stays in the firing line. The knight jumps to b4, attacking her and threatening a fork on c2, and you lose more time.',
      },
    },
  },
};
