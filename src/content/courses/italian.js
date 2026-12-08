/** Italian Game for White. Schema: see the comment at the top of qga.js. */
export default {
  id: 'italian',
  title: 'Italian Game',
  side: 'white',
  family: 'Italian Game',
  icon: '♗',
  requires: ['qga'],
  tagline: 'Aim at f7, then build a pawn centre.',
  bigIdea:
    "The Italian Game is the oldest plan in chess. You develop the knight and bishop toward the centre, point the bishop at f7, the one square only Black's king protects, and then use the c-pawn to build a pawn centre with d4. If Black is careless, the f7 square collapses.",
  lines: [
    {
      id: 'italian-classical-centre',
      name: 'Giuoco Piano, the Classical Centre',
      goal: 'Build a pawn centre with c3 and d4 and reach an active isolated pawn position.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O',
    },
    {
      id: 'italian-fried-liver',
      name: 'Fried Liver Attack',
      goal: 'Punish the natural recapture on d5 by sacrificing a knight on f7.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4',
    },
    {
      id: 'italian-two-knights-na5',
      name: 'Two Knights Main Line (...Na5)',
      goal: 'Keep the extra pawn and retreat accurately when Black defends correctly.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5',
    },
    {
      id: 'italian-shilling-refused',
      name: 'Blackburne Shilling Trap, refused',
      goal: 'Sidestep a famous beginner trap and win a pawn with a trap of your own.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5 Bxf7+ Kxf7 Qh5+ g6 Qxc5',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'Put a pawn in the centre. It controls d5 and f5 and opens lines for your queen and your light-squared bishop, the star piece of this opening.',
    },
    'e4 e5': {
      tag: 'center',
      why: 'Black takes an equal share of the centre and stops you from playing d4 for free.',
    },
    'e4 e5 Nf3': {
      tag: 'development',
      why: 'Develop with a threat. The knight attacks the e5 pawn, so Black has to react instead of doing whatever they like.',
      deep: 'The best developing moves also make a threat. Your opponent spends a move answering it, and you have gained time.',
    },
    'e4 e5 Nf3 Nc6': {
      tag: 'defense',
      why: 'Black defends the e5 pawn by developing a knight. It is the most natural reply.',
    },
    'e4 e5 Nf3 Nc6 Bc4': {
      tag: 'development',
      why: 'The Italian bishop. It takes the diagonal toward f7, the square next to the black king that only the king defends, and it clears the way for castling.',
      deep: 'Before either side castles, f7 is the weakest point in Black\'s camp. Many opening attacks are simply about bringing a second attacker to that square.',
      alt: { Bb5: 'This is the Ruy Lopez, an excellent opening. This course teaches the Italian, where the bishop aims straight at f7.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5': {
      tag: 'development',
      why: 'Black copies you. Their bishop takes the matching diagonal and aims at your f2 square.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': {
      tag: 'center',
      why: 'Prepare d4. When Black captures there, you take back with the c-pawn and keep two pawns side by side in the centre.',
      deep: 'The cost is that your knight loses the c3 square. You accept that because a pawn centre that gains time on the bishop is worth more.',
      alt: {
        d3: 'The quiet Italian. It is just as good, but slower. Our repertoire fights for the centre at once.',
        'O-O': 'Castling first is fine, and c3 can follow. We play c3 now so that d4 comes with full force.',
      },
      wrong: {
        Ng5: 'Too early. Black has not played the knight to f6 yet, so the queen on d8 simply captures your knight on g5.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': {
      tag: 'development',
      why: 'Black develops and attacks your e4 pawn, which the knight can no longer defend from c3.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4': {
      tag: 'center',
      why: 'Carry out your plan and ignore the threat to e4. The pawn attacks the bishop on c5, so Black has no time to take on e4.',
      deep: 'Meeting a threat with a bigger threat is often better than defending. Black must deal with the bishop first.',
      alt: { d3: 'Defending e4 quietly is fine and very popular. We choose the direct central push.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4': {
      tag: 'center',
      why: 'Black captures, because retreating the bishop would let your centre pawns roll forward.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4': {
      tag: 'center',
      why: 'Recapture with the pawn. You have the ideal centre, two pawns on e4 and d4, and the bishop on c5 is attacked again.',
      alt: { e5: 'A respected modern line that chases the knight first. We take back simply and keep the classical centre.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+': {
      tag: 'tempo',
      why: 'Black moves the bishop away with check, so you have no time to push your centre pawns.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2': {
      tag: 'development',
      why: 'Block the check by developing a piece. The bishop also challenges the black bishop, and after a trade your knight will defend e4.',
      alt: { Nc3: 'The old gambit line. It gives up the e4 pawn for an attack and needs a lot of memory. Bishop to d2 is safer.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+': {
      tag: 'development',
      why: 'Black trades bishops. Otherwise you would take on b4 and Black\'s knight would be dragged offside.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2': {
      tag: 'development',
      why: 'Take back with the queenside knight. It develops a piece and protects the e4 pawn, which was under attack.',
      wrong: {
        Qxd2: 'This leaves the e4 pawn without a defender. Black\'s knight takes it and attacks your queen at the same time.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5': {
      tag: 'center',
      why: 'The key defensive move. Black strikes at your centre and your bishop before you can push e5.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5': {
      tag: 'structure',
      why: 'Capture. Your centre becomes a single isolated pawn on d4, but the e-file opens and your bishop stays on its strong diagonal.',
      deep: 'You have traded a pawn centre for piece activity. With an isolated pawn you must keep pieces on and play actively.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5': {
      tag: 'structure',
      why: 'Black recaptures and parks a knight on d5, right in front of your isolated pawn, where no pawn can chase it away.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3': {
      tag: 'attack',
      why: 'Attack the knight on d5 a second time and eye the b7 pawn. Black\'s bishop on c8 is now tied to guarding that pawn.',
      deep: 'A queen and bishop lined up on the same target is called a battery. It forces Black to defend before finishing development.',
      alt: { 'O-O': 'Castling first is also good, and the queen can come to b3 next move. We ask Black the question at once.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7': {
      tag: 'defense',
      why: 'Black supports the d5 knight with the other knight. It holds, but this knight has moved to a passive square.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O': {
      tag: 'king-safety',
      why: 'Castle. Your king is safe and a rook is ready for the open e-file. Next come rook to e1 and knight to e4 or e5, with active pieces making up for the isolated pawn.',
      wrong: {
        Bxd5: 'The knight is defended twice, so you win nothing. Black recaptures with the other knight and you have traded away your best attacking piece.',
      },
    },

    'e4 e5 Nf3 Nc6 Bc4 Nf6': {
      tag: 'development',
      why: 'The Two Knights Defence. Black attacks e4 at once, but the knight on f6 blocks the queen\'s view of the g5 square.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5': {
      tag: 'attack',
      why: 'Attack f7 with a second piece. The bishop and knight both hit it and only the king defends, so Black must find an exact answer.',
      deep: 'Moving a piece twice in the opening is normally wrong. It is justified here because the threat is concrete and Black cannot ignore it.',
      alt: {
        d3: 'A calm move that protects e4 and keeps a normal Italian. It is good, but it does not test Black.',
        d4: 'Opening the centre is another respected line. We choose the direct attack on f7.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5': {
      tag: 'defense',
      why: 'The only good defence. Black gives a pawn to block the bishop\'s diagonal toward f7.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5': {
      tag: 'material',
      why: 'Take the pawn. You win material, attack the knight on c6, and your bishop still looks down the diagonal behind the pawn.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5': {
      tag: 'trap',
      why: 'Black takes the pawn back. It looks completely natural, but it is a mistake, because the diagonal to f7 is open again.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7': {
      tag: 'tactic',
      why: 'The Fried Liver sacrifice. The knight forks the queen and rook, so Black must take it, and the king is dragged into the open.',
      deep: 'A sacrifice is sound when the enemy king is pulled out before the defenders are developed. Count the pieces near the king, not the pieces on the board.',
      alt: { d4: 'Also very strong. It opens more lines first and keeps the sacrifice in reserve. We play the famous knight sacrifice directly.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7': {
      tag: 'material',
      why: 'Black has to capture, or lose the queen or a rook to the fork. Black is a knight ahead, but the king stands on f7.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+': {
      tag: 'attack',
      why: 'Check the king and attack the knight on d5 a second time. That knight is pinned by your bishop, so it cannot move away.',
      wrong: {
        'Qh5+': 'The wrong check. The king steps to e6 all the same, and from h5 your queen does not attack the pinned knight on d5, because the e5 pawn is in the way.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6': {
      tag: 'defense',
      why: 'The only way to keep the extra piece. The king steps into the centre to defend the knight. Any retreat loses the knight on d5 at once.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3': {
      tag: 'development',
      why: 'Bring a third attacker against the pinned knight on d5. You develop a piece and increase the pressure with the same move.',
      deep: 'When a piece is pinned, do not rush to capture it. Pile up on it. A pinned piece cannot run away.',
      wrong: {
        'Bxd5+': 'The queen recaptures, the queens come off, and the attack is over. You would simply be a knight down for a pawn.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4': {
      tag: 'defense',
      why: 'Black defends d5 once more and threatens to take on c2 with check, forking your king and rook.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O': {
      tag: 'king-safety',
      why: 'Castle. The capture on c2 is no longer check, and if that knight leaves b4 the knight on d5 falls. Your rook is ready for the e-file.',
      alt: { a3: 'A sharp line that lets Black take the rook on a1 for a huge attack. It is strong but needs exact memory. Castling is simpler.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6': {
      tag: 'defense',
      why: 'Black props up the d5 knight with a pawn. The knight is safe for now, but the king is still stuck in the middle.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4': {
      tag: 'attack',
      why: 'Blow open the centre. If Black takes, the e-file opens for your rook. Your whole army attacks a king on e6 while Black\'s kingside pieces are still at home.',
      deep: 'When you are ahead in development, open lines, even at the cost of a pawn. Open files and diagonals favour the side with more pieces in play.',
    },

    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5': {
      tag: 'tempo',
      why: 'The correct defence. Black leaves the pawn alone and attacks your bishop instead, so the diagonal to f7 stays closed.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+': {
      tag: 'tempo',
      why: 'Save the bishop with check. Black must answer the check, so you keep both your bishop and your extra pawn.',
      deep: 'A check is the cheapest way to move an attacked piece, because the opponent gets no free move in return.',
      wrong: {
        Bb3: 'The knight takes the bishop. You lose your best attacking piece, and Black then wins back the d5 pawn, which nothing protects.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6': {
      tag: 'tempo',
      why: 'Black blocks with a pawn and offers it. Black wants fast development and open lines in return for the material.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6': {
      tag: 'material',
      why: 'Take it. You stay a pawn ahead, and any recapture leaves Black with a damaged queenside.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6': {
      tag: 'tempo',
      why: 'Black recaptures and attacks your bishop again. Black is a pawn down but is gaining time with every move.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2': {
      tag: 'defense',
      why: 'Retreat to the safest square. From e2 the bishop cannot be hit again, and it guards the g4 square and your king.',
      deep: 'When you are ahead in material and behind in development, play modest moves. Each quiet move brings you closer to cashing in the extra pawn.',
      alt: { Bd3: 'A modern alternative that keeps the bishop more active. It is fine. The retreat to e2 is the classical, easier choice.' },
      wrong: {
        Ba4: 'The bishop is loose here. Black kicks your knight to e5 with the h-pawn and e-pawn, then the queen comes to d4 and attacks the knight and the bishop together.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6': {
      tag: 'tempo',
      why: 'Black chases the knight from g5, gaining more time for development.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3': {
      tag: 'development',
      why: 'Go back to the natural square. The knight attacks the e5 pawn and heads for the centre.',
      alt: { Nh3: 'An idea used by Steinitz and Fischer. The knight stays out of the way of the e-pawn. It is playable, but the centre is the simpler home.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4': {
      tag: 'space',
      why: 'Black gains space and attacks the knight again. This pawn is the heart of Black\'s compensation.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5': {
      tag: 'plan',
      why: 'Jump into the centre. The knight is safe on e5 and you are a clear pawn ahead. Support it with the d-pawn or f-pawn, castle, and Black still has to prove the pawn was worth it.',
      wrong: {
        Nd4: 'The knight is unprotected on d4, and the black queen takes it for nothing.',
      },
    },

    'e4 e5 Nf3 Nc6 Bc4 Nd4': {
      tag: 'trap',
      why: 'Black moves the knight twice and leaves e5 unprotected. It is a trap. Black hopes you grab the pawn.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4': {
      tag: 'development',
      why: 'Simply trade off the knight that moved twice. You keep your lead in development and avoid every trick.',
      deep: 'When an opponent breaks the opening rules and offers a free pawn, ask what they want you to do. Then do something else.',
      alt: {
        c3: 'Also good. It kicks the knight and builds a centre. Trading knights is the simplest answer.',
        'O-O': 'Castling is fine too and the e5 pawn stays weak. We trade first.',
      },
      wrong: {
        Nxe5: 'This is the trap. The queen comes to g5 and hits the knight and the g2 pawn. If the knight takes f7, the queen takes g2, the rook goes to f1, the queen takes e4 with check, the bishop blocks, and the knight on f3 is mate.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4': {
      tag: 'structure',
      why: 'Black recaptures. The pawn on d4 cramps you a little, but Black has spent three moves and has no pieces developed.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3': {
      tag: 'center',
      why: 'Challenge the advanced pawn at once. If Black takes, your knight recaptures and you are far ahead in development.',
      alt: { 'O-O': 'Castling first is equally good. We hit the pawn straight away, which also sets a trap.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5': {
      tag: 'trap',
      why: 'A mistake. Developing the bishop to defend the pawn looks sensible, but the bishop is unprotected on c5.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5 Bxf7+': {
      tag: 'tactic',
      why: 'Give up the bishop to drag the king to f7. Your queen will then check on h5 and pick up the loose bishop on c5.',
      deep: 'Loose pieces drop off. Whenever an enemy piece has no protector, look for a check that also attacks it.',
      wrong: {
        cxd4: 'This is not bad, but the bishop just takes back. You miss the chance to win a clean pawn and expose the king.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5 Bxf7+ Kxf7': {
      tag: 'material',
      why: 'Black takes the bishop. Declining would leave Black a pawn down with a king that can no longer castle.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5 Bxf7+ Kxf7 Qh5+': {
      tag: 'tactic',
      why: 'A double attack. The queen checks the king and attacks the bishop on c5 along the fifth rank.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5 Bxf7+ Kxf7 Qh5+ g6': {
      tag: 'defense',
      why: 'Black blocks the check, but nothing can save the bishop.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3 Bc5 Bxf7+ Kxf7 Qh5+ g6 Qxc5': {
      tag: 'material',
      why: 'Take the bishop. You have won a pawn, the d4 pawn is attacked as well, and Black\'s king can never castle. Develop, castle, and attack the exposed king.',
    },
  },
};
