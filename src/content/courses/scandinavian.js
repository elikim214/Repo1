// Scandinavian Defence, played as Black. Note keys are the full move prefix (see qga.js for the schema).
const MAIN = 'e4 d5 exd5 Qxd5 Nc3 Qa5';
const SETUP = `${MAIN} d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6`;
const FORK = `${SETUP} Nd5 Qd8 Nxf6+ gxf6 Qe2 Nd7 O-O-O`;
const ADV = 'e4 d5 e5 Bf5 d4 e6 Nf3 c5 c3 Nc6 Be2';
const CLOSED = 'e4 d5 Nc3 d4 Nce2 e5 Ng3 Be6 Nf3';
const NF3 = 'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5 Be3 Bxf3 Bxf3 Nxd4 Bxd4';

export default {
  id: 'scandinavian',
  title: 'Scandinavian Defence',
  side: 'black',
  family: 'Scandinavian Defence',
  icon: '♛',
  requires: ['sicilian'],
  tagline: 'Hit the e4 pawn on move one and choose the battlefield yourself.',
  bigIdea:
    "The Scandinavian challenges White's centre pawn immediately. You get your queen out early, which costs a little time, but in return you reach the same sturdy setup almost every game: queen on a5, pawns on c6 and e6, and both bishops developed outside the pawn chain. There is very little theory to remember and no weak pawns.",
  lines: [
    {
      id: 'scandinavian-main',
      name: 'Main Line Setup',
      goal: 'Build the classic Scandinavian shell: queen on a5, pawns on c6 and e6, bishops outside the chain.',
      moves: `${SETUP} Qe2 Bb4 O-O-O Nbd7`,
    },
    {
      id: 'scandinavian-knight-jump',
      name: 'The Knight Jump to d5',
      goal: "Survive White's discovered attack on your queen and keep a solid position.",
      moves: `${FORK} Qc7`,
    },
    {
      id: 'scandinavian-advance',
      name: 'White Pushes Past',
      goal: 'When White refuses the pawn trade, get your bishop out and attack the pawn chain.',
      moves: `${ADV} Qb6`,
    },
    {
      id: 'scandinavian-closed',
      name: 'White Defends with the Knight',
      goal: 'Gain space with your d-pawn and build a wall of pawns in the centre.',
      moves: `${CLOSED} f6`,
    },
    {
      id: 'scandinavian-nf3',
      name: 'The Quiet Knight Move and a Tactic',
      goal: 'Castle queenside fast and win a pawn with a tactic on the d-file.',
      moves: `${NF3} Qe6+ Be2 Qe4`,
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'White opens with the king pawn, claiming the centre and freeing the queen and bishop.',
    },
    'e4 d5': {
      tag: 'center',
      why: 'This is the Scandinavian. You attack the e4 pawn at once and force White to decide what to do with it on move two.',
      hint: "White's centre pawn has no defender yet. Challenge it straight away with a pawn of your own.",
      deep: 'Most defences prepare this pawn break for several moves. The Scandinavian plays it immediately and accepts that the queen will have to come out early.',
    },
    'e4 d5 exd5': {
      tag: 'material',
      why: 'White takes the pawn, the most common reply. You will take it back at once.',
    },
    'e4 d5 exd5 Qxd5': {
      tag: 'material',
      why: 'Take the pawn back. The queen is in the centre early and White will attack it, but you already know where it is going.',
      hint: 'You are a pawn down for the moment. Only one of your pieces can win it back right now.',
      alt: {
        Nf6: 'The Modern Scandinavian, winning the pawn back with the knight instead. It is a good opening, but this course teaches the queen recapture.',
      },
    },
    'e4 d5 exd5 Qxd5 Nc3': {
      tag: 'tempo',
      why: 'White develops a knight and attacks your queen, gaining time. This is the price of the Scandinavian.',
    },
    [MAIN]: {
      tag: 'plan',
      why: 'Step to the side. From here the queen is safe from the minor pieces, pins the knight once the d-pawn moves, and still watches the centre along the fifth rank.',
      hint: "Your strongest piece is attacked. Move it once, to a safe square on the edge where it still looks along the rank and at White's king.",
      deep: 'A piece chased away with tempo should land on a square where it cannot be chased again. That is why this retreat is the main line.',
      alt: {
        Qd6: 'A modern alternative, keeping the queen central. It is sound, but our repertoire uses the classical square.',
        Qd8: 'The safest retreat of all, straight home. It is solid but passive.',
      },
      wrong: {
        'Qe5+': 'The check only helps White. A bishop blocks on e2, and then the knight comes to f3 and attacks your queen again, so you lose more time.',
      },
    },
    [`${MAIN} d4`]: {
      tag: 'center',
      why: 'White takes the centre with a second pawn. White has more space, and you have a position with no weaknesses.',
    },
    [`${MAIN} d4 Nf6`]: {
      tag: 'development',
      why: 'Develop the knight to its natural square. It controls the central light squares and prepares to get your king safe later.',
      hint: 'You have moved the same piece three times. Now bring a new one out on the kingside, toward the centre.',
    },
    [`${MAIN} d4 Nf6 Nf3`]: {
      tag: 'development',
      why: 'White develops the other knight and prepares to castle.',
    },
    [`${MAIN} d4 Nf6 Nf3 c6`]: {
      tag: 'defense',
      why: 'The key move of the whole system. It gives your queen a path home along the diagonal and takes away the squares White wants for the knights.',
      hint: 'Your strongest piece is far from home with no way back. Open a retreat path for it with a small pawn move, before White starts chasing it.',
      deep: 'This is prophylaxis. White has ideas of a knight jump or a bishop move that would trap or harass your queen. One quiet pawn move defuses them all.',
      alt: {
        Bf5: 'Also played, but it lets White jump a knight to e5 and push the g-pawn at your bishop with tempo. Making the escape path first is safer.',
      },
    },
    [`${MAIN} d4 Nf6 Nf3 c6 Bc4`]: {
      tag: 'development',
      why: 'White puts the bishop on its most active diagonal, aiming at your kingside.',
    },
    [`${MAIN} d4 Nf6 Nf3 c6 Bc4 Bf5`]: {
      tag: 'development',
      why: 'Get the bishop out before you play the e-pawn. Once the pawn goes to e6 this bishop would be locked in for good.',
      hint: 'Before you close the centre with your e-pawn, one of your pieces must get outside the pawn chain or it will be shut in.',
      deep: 'In pawn structures with pawns on c6 and e6, the light-squared bishop is the problem piece. The Scandinavian solves that problem on move six.',
      alt: {
        Bg4: 'Pinning the knight is also played. On f5 the bishop is harder to chase, so that is our choice.',
      },
    },
    [`${MAIN} d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2`]: {
      tag: 'tactic',
      why: 'A quiet move with a threat. The bishop now faces your queen, so any move by the knight on c3 will uncover an attack on it.',
    },
    [SETUP]: {
      tag: 'structure',
      why: 'Complete the shell. The pawn blunts the bishop on c4, opens a line for your other bishop, and your queen can now retreat all the way home.',
      hint: 'White has lined a piece up against your strongest piece. Shore up the centre with a pawn, so that it has a way home and your last minor piece can come out.',
    },
    [`${SETUP} Qe2`]: {
      tag: 'development',
      why: 'White clears the back rank to castle queenside and eyes the e-file.',
    },
    [`${SETUP} Qe2 Bb4`]: {
      tag: 'development',
      why: 'Develop with a purpose. The bishop pins the knight, so it can no longer jump away and uncover an attack on your queen.',
      hint: "White's knight in front of the king would love to jump and uncover an attack. Develop your last minor piece so that it pins it down.",
      wrong: {
        Bxc2: 'The pawn is protected by the queen. You would lose a bishop for a pawn.',
      },
    },
    [`${SETUP} Qe2 Bb4 O-O-O`]: {
      tag: 'king-safety',
      why: 'White castles queenside. The kings will live on opposite sides, which usually means a sharper game.',
    },
    [`${SETUP} Qe2 Bb4 O-O-O Nbd7`]: {
      tag: 'development',
      why: 'Finish developing. Every piece is out and you have no weak pawns. Next you get your king safe on the kingside and look for pawn breaks against the white centre.',
      hint: 'One minor piece is still at home on the queenside. Bring it out to the square where it supports its partner and does not block your pawns.',
      deep: 'This is the position Scandinavian players aim for. White has more space, but there is nothing to attack. Solid first, active later.',
    },

    // ---- The Knight Jump to d5 ----
    [`${SETUP} Nd5`]: {
      tag: 'tactic',
      why: "White springs the trick. The knight jumps into the centre and uncovers the bishop's attack on your queen.",
    },
    [`${SETUP} Nd5 Qd8`]: {
      tag: 'defense',
      why: 'Calmly go home along the path you prepared. Your queen is safe and now the knight in the centre is the piece under attack.',
      hint: 'Your strongest piece is attacked by a discovered attack. You built an escape route several moves ago. Use it.',
      deep: 'This is why the small pawn move to c6 came before anything else. Good defence is prepared in advance, not found in a panic.',
      wrong: {
        'Qxd2+': 'You would get a bishop and a knight for your queen. That is not enough material.',
      },
    },
    [`${SETUP} Nd5 Qd8 Nxf6+`]: {
      tag: 'structure',
      why: 'White trades knights with check, hoping to damage your kingside pawns.',
    },
    [`${SETUP} Nd5 Qd8 Nxf6+ gxf6`]: {
      tag: 'structure',
      why: 'Take back with the pawn. Your pawns are doubled, but they control the centre squares in front of them and you get the half-open g-file for a rook.',
      hint: 'You must recapture. Choose the way that keeps your strongest piece at home and adds a pawn to the fight for the centre.',
      deep: 'Doubled pawns are not always weak. Here they cover the squares a white knight would love, and the open file next to them becomes an attacking road.',
      alt: {
        Qxf6: 'Recapturing with the queen keeps the pawns healthy and is also fine. It gives White a tempo against the queen, so we take with the pawn.',
      },
    },
    [`${SETUP} Nd5 Qd8 Nxf6+ gxf6 Qe2`]: {
      tag: 'development',
      why: 'White protects the pawn on c2 and gets ready to castle queenside.',
    },
    [`${SETUP} Nd5 Qd8 Nxf6+ gxf6 Qe2 Nd7`]: {
      tag: 'development',
      why: 'Develop the last knight. It protects the doubled pawn, covers the centre, and clears the way for your queen to step out.',
      hint: 'Your queenside is still asleep. Bring out the piece that also guards your doubled pawn.',
    },
    [FORK]: {
      tag: 'king-safety',
      why: 'White castles long and brings a rook to the centre.',
    },
    [`${FORK} Qc7`]: {
      tag: 'plan',
      why: 'The queen takes a safe, useful post and clears the back rank, so you can castle queenside yourself. You have the open g-file and a rock-solid centre.',
      hint: 'Your back rank is clogged and your king has not chosen a side. Move the piece that is in the way to a diagonal where it also watches the kingside.',
    },

    // ---- White Pushes Past ----
    'e4 d5 e5': {
      tag: 'space',
      why: 'White declines the trade and pushes on, gaining space. But the pawn no longer attacks anything, and your bishop is free.',
    },
    'e4 d5 e5 Bf5': {
      tag: 'development',
      why: 'Get the bishop out while the door is open. You reach a French Defence structure without the usual bad bishop.',
      hint: 'The centre is about to be locked. One of your pieces can step outside the pawn chain right now, before you close it.',
      alt: {
        c5: 'Attacking the centre at once is just as good. We develop the bishop first so it is never shut in.',
      },
    },
    'e4 d5 e5 Bf5 d4': {
      tag: 'center',
      why: 'White supports the advanced pawn and builds a pawn chain.',
    },
    'e4 d5 e5 Bf5 d4 e6': {
      tag: 'structure',
      why: 'Now close the chain. Your light-squared bishop is already outside it, and the other one has an open diagonal.',
      hint: 'Your problem piece is already outside. Now make your centre solid and let your other bishop out.',
    },
    'e4 d5 e5 Bf5 d4 e6 Nf3': {
      tag: 'development',
      why: 'White develops and supports the centre pawns.',
    },
    'e4 d5 e5 Bf5 d4 e6 Nf3 c5': {
      tag: 'center',
      why: "Attack the base of White's pawn chain. This is how you fight a pawn wedge: you do not hit the front, you undermine what holds it up.",
      hint: "White's advanced pawn is held up by the pawn behind it. Strike at that supporting pawn from the side.",
      deep: 'Attack a pawn chain at its base. The pawn at the front is protected; the pawn at the back has nothing behind it.',
    },
    'e4 d5 e5 Bf5 d4 e6 Nf3 c5 c3': {
      tag: 'defense',
      why: 'White props up the base of the chain with another pawn.',
    },
    'e4 d5 e5 Bf5 d4 e6 Nf3 c5 c3 Nc6': {
      tag: 'development',
      why: 'Add a second attacker to the d4 pawn. Every piece you develop should point at the base of the chain.',
      hint: 'The pawn that holds the white centre together is attacked once. Develop a piece that attacks it again.',
    },
    [ADV]: {
      tag: 'development',
      why: 'White develops modestly and prepares to castle.',
    },
    [`${ADV} Qb6`]: {
      tag: 'attack',
      why: "A third attacker on d4, and the queen also hits the pawn on b2. White's pieces are tied to defence and you have a comfortable game.",
      hint: 'Pile on. One more of your pieces can attack the base of the chain and, from the same square, a second pawn that lost its defender.',
      deep: 'Pressure wins games even when nothing falls at once. A piece that must guard a pawn is a piece that cannot attack you.',
    },

    // ---- White Defends with the Knight ----
    'e4 d5 Nc3': {
      tag: 'development',
      why: 'White defends the e4 pawn with a knight instead of trading. The knight is now a target.',
    },
    'e4 d5 Nc3 d4': {
      tag: 'space',
      why: 'Push past and kick the knight. You gain space and time, and the knight has to shuffle to a worse square.',
      hint: 'A white piece has just stepped in front of your pawn. Advance and make it move again.',
      alt: {
        dxe4: 'Taking is fine too and leads to a quiet game. Pushing gains space and is more ambitious.',
      },
    },
    'e4 d5 Nc3 d4 Nce2': {
      tag: 'defense',
      why: 'The knight retreats and will try to come round to the kingside.',
    },
    'e4 d5 Nc3 d4 Nce2 e5': {
      tag: 'center',
      why: 'Support your advanced pawn and take a big share of the centre. Your pawns now cramp both of the white knights.',
      hint: 'Your advanced pawn stands alone. Put a second pawn beside it so that you own the centre.',
    },
    'e4 d5 Nc3 d4 Nce2 e5 Ng3': {
      tag: 'development',
      why: 'The knight finds a square on the kingside and frees the bishop behind it.',
    },
    'e4 d5 Nc3 d4 Nce2 e5 Ng3 Be6': {
      tag: 'development',
      why: "Develop the bishop to the diagonal White's bishop wants. If White puts a bishop on c4, you are happy to trade it off.",
      hint: "White's most active minor piece is about to take a diagonal toward your king. Occupy that diagonal first.",
    },
    [CLOSED]: {
      tag: 'attack',
      why: 'White develops and attacks your e5 pawn.',
    },
    [`${CLOSED} f6`]: {
      tag: 'structure',
      why: 'Defend the pawn with a pawn. It looks odd, but your centre is now a wall, and your pieces will develop behind it with the queen and long castling to follow.',
      hint: 'One of your centre pawns is attacked. The cheapest defender is another pawn, and it keeps all your pieces free.',
      deep: 'Defend with the least valuable piece you can. A pawn that guards a pawn frees your pieces for better work.',
      alt: {
        Nc6: 'Defending with the knight is natural and playable. The pawn move makes the centre unbreakable, so that is our choice.',
      },
    },

    // ---- The Quiet Knight Move ----
    'e4 d5 exd5 Qxd5 Nf3': {
      tag: 'development',
      why: 'White develops the other knight first and does not attack your queen yet. You get a free move.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4': {
      tag: 'development',
      why: 'Use the free move to pin the knight. Your queen stays in the centre, and you are ready to castle queenside very quickly.',
      hint: 'Your strongest piece has not been attacked, so you have time. Develop a piece that pins the knight White just brought out.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2': {
      tag: 'defense',
      why: 'White breaks the pin and prepares to castle.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6': {
      tag: 'development',
      why: 'Develop toward the centre. The knight eyes the d4 square and clears the way for long castling.',
      hint: 'Clear your queenside quickly so the king can leave the centre that way. Start with the piece that also watches the centre.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4': {
      tag: 'center',
      why: 'White takes the centre. The d4 pawn now stands on the same file as your queen.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O': {
      tag: 'king-safety',
      why: 'Castle long. Your king is safe, and your rook arrives on the d-file, lined up against the d4 pawn and the white queen behind it.',
      hint: 'In one move you can tuck your king away and bring a heavy piece onto the file where White has a pawn and a queen.',
      deep: 'When a rook faces the enemy queen on a file, even with pieces in between, tactics are in the air. Remember that for the next few moves.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4': {
      tag: 'tempo',
      why: 'White attacks your queen with a pawn to gain time and space.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5': {
      tag: 'plan',
      why: 'Slide along the rank to an active square. The queen keeps watching the centre and supports your bishop.',
      hint: 'Your strongest piece is attacked by a pawn. Keep it active on the same rank, next to the bishop it can support.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5 Be3': {
      tag: 'defense',
      why: 'White defends the d4 pawn again. It looks safe, but it is not.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5 Be3 Bxf3': {
      tag: 'tactic',
      why: 'Remove a defender. The knight was guarding d4, and trading it off pulls a white bishop away from the e-file as well.',
      hint: 'The pawn in front of your rook has several defenders. Trade one of them off.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5 Be3 Bxf3 Bxf3': {
      tag: 'material',
      why: 'White recaptures with the bishop, which leaves the e-file open in front of the white king.',
    },
    'e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5 Be3 Bxf3 Bxf3 Nxd4': {
      tag: 'tactic',
      why: 'Take the pawn anyway. It looks as if you lose a piece, but you have seen one move further.',
      hint: 'The pawn in front of your rook still looks defended. Count again, and look at where the white king is standing.',
      deep: 'Before you decide a pawn is protected, check whether a check or a pin changes the count. Here both do.',
    },
    [NF3]: {
      tag: 'material',
      why: 'White takes the knight. For the moment White is a piece ahead.',
    },
    [`${NF3} Qe6+`]: {
      tag: 'tactic',
      why: 'Check on the open file. White must block, and the bishop on d4 is pinned against the queen by your rook the whole time.',
      hint: "The white king sits on an open file with nothing in front of it. Give a check before you take anything back.",
      wrong: {
        Rxd4: 'Too hasty. The white queen simply takes your rook, and you are a full piece down. Give the check first.',
      },
    },
    [`${NF3} Qe6+ Be2`]: {
      tag: 'defense',
      why: 'White blocks the check with the bishop.',
    },
    [`${NF3} Qe6+ Be2 Qe4`]: {
      tag: 'material',
      why: 'The point. Your queen and rook both attack the bishop on d4, and the queen hits the g2 pawn too. The bishop cannot move because the white queen is behind it, so you win the piece back and stay a pawn ahead.',
      hint: 'A white piece is stuck on the file in front of its own strongest piece. Attack it a second time, from a square that also hits a kingside pawn.',
      deep: 'A pinned piece is not a real defender and cannot run. Do not rush to capture it. Add attackers until it falls.',
    },
  },
};
