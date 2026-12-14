// Beating the Scandinavian, played as White. Note keys are the full move prefix (see qga.js for the schema).
const TAKE = 'e4 d5 exd5 Qxd5 Nc3';
const A5 = `${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7`;
const D6 = `${TAKE} Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7 Nc4 Qc7 Qf3 Nb6`;
const D8 = `${TAKE} Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6 Be3 e6`;
const MODERN = 'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O c4 Nb6';

export default {
  id: 'scandinavian-defense',
  title: 'Beating the Scandinavian',
  side: 'white',
  family: 'Scandinavian Defence',
  icon: '♘',
  requires: ['scandinavian'],
  tagline: 'Take the pawn, chase the queen, and develop with every move.',
  bigIdea:
    "Against the Scandinavian you do not need a refutation. You take the pawn, attack Black's queen with a developing move, and build a broad centre while Black spends time moving the queen around. Your reward is a lasting lead in space and development. This course covers all three queen retreats and the knight recapture.",
  lines: [
    {
      id: 'scandinavian-defense-qa5',
      name: 'Against the Queen on a5',
      goal: "Castle queenside, win the bishop pair, and plant a knight in the centre.",
      moves: `${A5} a3 Bxc3 Bxc3 Qc7 Ne5`,
    },
    {
      id: 'scandinavian-defense-qd6',
      name: 'Against the Queen on d6',
      goal: 'Use your knight to chase the queen again and take over the centre.',
      moves: `${D6} Bf4`,
    },
    {
      id: 'scandinavian-defense-qd8',
      name: 'Against the Queen Going Home',
      goal: 'Collect the bishop pair and finish development with a free hand.',
      moves: `${D8} Bd3`,
    },
    {
      id: 'scandinavian-defense-modern',
      name: 'Against the Knight Recapture',
      goal: 'Let Black win the pawn back, then chase the knight and build a big centre.',
      moves: `${MODERN} Nc3`,
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'Open with the king pawn. It claims the centre and frees your queen and bishop.',
      hint: 'Start by putting a pawn in the centre that opens lines for two of your pieces at once.',
    },
    'e4 d5': {
      tag: 'center',
      why: 'The Scandinavian. Black attacks your e4 pawn immediately.',
    },
    'e4 d5 exd5': {
      tag: 'material',
      why: 'Take it. Black has to spend time winning the pawn back, and whichever piece recaptures will become a target.',
      hint: 'Black has offered a pawn that is defended only by the queen. Accept, and make Black spend time getting it back.',
      wrong: {
        e5: 'Pushing past lets Black develop the light-squared bishop outside the pawn chain and then attack your centre. Taking is stronger.',
        Nc3: 'Defending lets Black push the d-pawn and chase your knight around. Take the pawn instead.',
      },
    },
    'e4 d5 exd5 Qxd5': {
      tag: 'material',
      why: 'Black recaptures with the queen, which now stands in the middle of the board on move two.',
    },
    [TAKE]: {
      tag: 'tempo',
      why: 'Develop a knight and attack the queen at the same time. Black must move the queen again while you bring out pieces.',
      hint: "Black's strongest piece is sitting in the centre. Develop a piece that attacks it, so you gain a move for free.",
      deep: 'A move that develops and makes a threat at once is worth two moves. This is the main reason early queen outings are risky.',
    },

    // ---- Queen to a5 ----
    [`${TAKE} Qa5`]: {
      tag: 'plan',
      why: "Black's main retreat. The queen is safe on the edge and eyes your knight.",
    },
    [`${TAKE} Qa5 d4`]: {
      tag: 'center',
      why: 'Take the centre with a second pawn. It also opens the diagonal for your dark-squared bishop.',
      hint: 'You have a lead in development. Use the free move to put a second pawn in the centre.',
    },
    [`${TAKE} Qa5 d4 Nf6`]: {
      tag: 'development',
      why: 'Black develops the kingside knight toward the centre.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3`]: {
      tag: 'development',
      why: 'Develop the other knight. It protects d4 and can jump to e5 later.',
      hint: 'Keep it simple. Bring out the kingside piece that guards your new centre pawn.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6`]: {
      tag: 'defense',
      why: 'Black gives the queen a way home along the diagonal.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4`]: {
      tag: 'development',
      why: 'The bishop goes to its most active diagonal, aiming at f7 and controlling the d5 square.',
      hint: 'Your kingside still needs one piece out before the king can move. Give it the diagonal that points at the weak square next to the black king.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5`]: {
      tag: 'development',
      why: 'Black develops the bishop outside the pawn chain before closing it.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2`]: {
      tag: 'tactic',
      why: "A quiet move with a threat. Your bishop now faces Black's queen, so any jump by the knight in between will uncover an attack on it.",
      hint: "Black's queen and your knight stand on the same diagonal. Put a piece behind the knight, so that when it moves, something is attacked.",
      deep: 'This is how you set up a discovered attack: line a piece up behind one of your own, and then the front piece moves with a free threat.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6`]: {
      tag: 'structure',
      why: 'Black completes the solid pawn shell and opens a line for the other bishop.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2`]: {
      tag: 'plan',
      why: 'Clear the back rank so you can castle queenside. The queen also protects the c2 pawn and looks down the e-file.',
      hint: 'You want to tuck your king away on the long side, but one piece is still in the way on the back rank. Move it to a square where it also guards a pawn the black bishop is eyeing.',
      alt: {
        Nd5: 'The immediate knight jump is the other main line, uncovering the attack on the queen. Our repertoire prefers to castle first.',
      },
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4`]: {
      tag: 'development',
      why: 'Black pins your knight so that it can no longer jump away.',
    },
    [`${TAKE} Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O`]: {
      tag: 'king-safety',
      why: 'Castle long. Your king is safe, your rook lands on the d-file behind your centre pawn, and your kingside pawns are free to advance.',
      hint: 'Everything on your queenside back rank is out of the way. Get your king safe on that side and a rook to the centre in one move.',
    },
    [A5]: {
      tag: 'development',
      why: 'Black finishes developing and stays compact.',
    },
    [`${A5} a3`]: {
      tag: 'tempo',
      why: 'Ask the bishop a question. It must either take your knight, giving you the bishop pair, or retreat and lose time.',
      hint: "Black's pinning piece has no pawn to support it. Make it declare its intentions with a small pawn move.",
      deep: 'When a piece pins yours, make it choose between trading itself off and retreating. Either answer usually helps you.',
    },
    [`${A5} a3 Bxc3`]: {
      tag: 'material',
      why: 'Black trades the bishop for the knight, to avoid losing time.',
    },
    [`${A5} a3 Bxc3 Bxc3`]: {
      tag: 'material',
      why: "Recapture with the bishop. It attacks Black's queen, and you now own both bishops in an open position.",
      hint: 'You can take back in two ways. One of them attacks the black queen and keeps your pawns intact.',
      wrong: {
        bxc3: 'This wrecks the pawns in front of your own king and lets the black queen take on a3 with check.',
      },
    },
    [`${A5} a3 Bxc3 Bxc3 Qc7`]: {
      tag: 'defense',
      why: 'The queen steps back out of the attack.',
    },
    [`${A5} a3 Bxc3 Bxc3 Qc7 Ne5`]: {
      tag: 'attack',
      why: 'Plant the knight on its best square. It cannot be chased by a pawn, it eyes f7, and with two bishops behind it you can start pushing your kingside pawns at the black bishop.',
      hint: 'Your centre pawn supports a square in the black half of the board that no black pawn can attack. Occupy it.',
      deep: 'An outpost is a square in enemy territory that no enemy pawn can attack. A knight on an outpost is often worth more than a rook.',
    },

    // ---- Queen to d6 ----
    [`${TAKE} Qd6`]: {
      tag: 'plan',
      why: 'A modern retreat. The queen stays in the centre, but it can be hit by a knight.',
    },
    [`${TAKE} Qd6 d4`]: {
      tag: 'center',
      why: 'Take the centre. The plan is the same whichever square the queen chooses.',
      hint: 'You have gained time. Spend it on a second pawn in the centre.',
    },
    [`${TAKE} Qd6 d4 Nf6`]: {
      tag: 'development',
      why: 'Black develops the kingside knight.',
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3`]: {
      tag: 'development',
      why: 'Develop and support the centre. From here the knight is ready to hop forward.',
      hint: 'Bring out the kingside piece that guards your centre pawn and can later jump toward the black queen.',
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3 c6`]: {
      tag: 'defense',
      why: 'Black covers the central light squares and gives the queen a retreat.',
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3 c6 Ne5`]: {
      tag: 'attack',
      why: 'Jump into the centre. The knight heads for c4, where it will attack the queen again and win more time.',
      hint: 'One of your developed pieces can step forward into the centre, on its way to harass the black queen a second time.',
      deep: 'Moving a piece twice in the opening is fine when each move comes with a threat. You are not losing time if your opponent has to answer.',
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7`]: {
      tag: 'development',
      why: 'Black challenges your knight and hopes to trade it off.',
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7 Nc4`]: {
      tag: 'tempo',
      why: 'Decline the trade and attack the queen. Black has to move it for the third time.',
      hint: "Do not trade your active piece. It can step sideways to a square that attacks Black's queen.",
      wrong: {
        Nxd7: 'Trading helps Black, who develops a bishop with the recapture. Keep your active knight and use it to gain time.',
      },
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7 Nc4 Qc7`]: {
      tag: 'defense',
      why: 'The queen retreats to a safe square behind the pawn.',
    },
    [`${TAKE} Qd6 d4 Nf6 Nf3 c6 Ne5 Nbd7 Nc4 Qc7 Qf3`]: {
      tag: 'plan',
      why: 'An active post for the queen. It makes room for the bishop to come out with a threat, and prepares queenside castling.',
      hint: 'You want your dark-squared bishop on the diagonal that runs to the strongest black piece. First support that square from behind, and clear the way for your king to go long.',
    },
    [D6]: {
      tag: 'defense',
      why: 'Black attacks your knight, trying to trade pieces and ease the pressure.',
    },
    [`${D6} Bf4`]: {
      tag: 'tempo',
      why: "Develop with another attack on the queen. Black's queen has now been hit by four different pieces, and you are far ahead in development with a safe king to come.",
      hint: "The diagonal that leads to Black's queen is open. Develop the piece that can use it.",
      deep: 'Count the moves: Black has spent five on the queen, and you have every minor piece out. That is what punishing an early queen looks like.',
    },

    // ---- Queen home to d8 ----
    [`${TAKE} Qd8`]: {
      tag: 'defense',
      why: 'The safest retreat. The queen cannot be attacked again, but Black has spent two moves to end up where it started.',
    },
    [`${TAKE} Qd8 d4`]: {
      tag: 'center',
      why: 'Take the centre. You are two developing moves ahead, so play naturally.',
      hint: 'Black has gone backwards. Use the time to claim the centre with a second pawn.',
    },
    [`${TAKE} Qd8 d4 Nf6`]: {
      tag: 'development',
      why: 'Black starts developing the kingside.',
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3`]: {
      tag: 'development',
      why: 'Develop the kingside knight to its natural square, protecting d4.',
      hint: 'Bring out the kingside piece that guards your centre pawn.',
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3 Bg4`]: {
      tag: 'development',
      why: 'Black pins your knight against the queen.',
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3 Bg4 h3`]: {
      tag: 'tempo',
      why: 'Challenge the pin at once. The bishop must take your knight or retreat, and either way you gain something.',
      hint: 'A black piece is pinning one of yours. Ask it what it wants with a little pawn move on the edge.',
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3`]: {
      tag: 'material',
      why: 'Black gives up the bishop for the knight.',
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3`]: {
      tag: 'development',
      why: 'Recapture with the queen. Your pawns stay healthy, the queen is active, and it looks down the long diagonal at the pawn on b7.',
      hint: 'Take back in the way that keeps your kingside pawns in one piece and puts a strong piece on the long diagonal.',
      deep: 'Your d4 pawn looks loose, but if the black queen takes it, your queen takes on b7 and hits the rook in the corner. Tactics protect pawns too.',
      wrong: {
        gxf3: 'This breaks up the pawns in front of where your king wants to live. Take with the queen.',
      },
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6`]: {
      tag: 'defense',
      why: 'Black shuts the long diagonal and protects b7.',
    },
    [`${TAKE} Qd8 d4 Nf6 Nf3 Bg4 h3 Bxf3 Qxf3 c6 Be3`]: {
      tag: 'development',
      why: 'Develop the bishop and protect the d4 pawn properly. Queenside castling is now possible.',
      hint: 'Your centre pawn was protected only by a trick. Give it a real defender, and develop a piece while you do it.',
    },
    [D8]: {
      tag: 'structure',
      why: 'Black sets up a solid but passive pawn shell.',
    },
    [`${D8} Bd3`]: {
      tag: 'development',
      why: 'The last minor piece comes out, pointing at the black kingside. You have two bishops, more space, and can castle on either side.',
      hint: 'One minor piece is still at home. Put it on the diagonal that aims at the side where the black king will live.',
    },

    // ---- Knight recapture ----
    'e4 d5 exd5 Nf6': {
      tag: 'development',
      why: 'The Modern Scandinavian. Black plans to win the pawn back with the knight and keep the queen at home.',
    },
    'e4 d5 exd5 Nf6 d4': {
      tag: 'center',
      why: 'Do not try to hold the extra pawn. Give it back and take the centre instead.',
      hint: 'You cannot keep the extra pawn comfortably. Use the move to take the centre instead.',
      deep: 'Returning material to gain time or space is one of the most useful ideas in chess. Holding a pawn at any price usually costs more than it is worth.',
      alt: {
        c4: 'Holding the pawn for a moment is playable and leads to sharp gambit lines. Giving it back is simpler.',
        Nf3: 'Also good, and it usually reaches the same position.',
      },
    },
    'e4 d5 exd5 Nf6 d4 Nxd5': {
      tag: 'material',
      why: 'Black wins the pawn back. The knight in the centre can be chased by your c-pawn.',
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3': {
      tag: 'development',
      why: 'Develop first. The pawn push that chases the knight is stronger once your pieces are out.',
      hint: 'There is no hurry to chase the black piece in the centre. Bring out a kingside piece that guards your pawn first.',
      alt: {
        c4: 'Chasing the knight at once is fine too. Developing first gives Black fewer targets.',
      },
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6': {
      tag: 'development',
      why: 'Black prepares to put the bishop on the long diagonal, aiming at your d4 pawn.',
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2': {
      tag: 'development',
      why: 'A modest, solid square. The bishop gets out of the way so you can castle, and it cannot be hit by the black knight.',
      hint: 'Your king wants to get safe on the kingside, and one piece is in its way. Develop it quietly.',
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7': {
      tag: 'development',
      why: 'The bishop takes the long diagonal.',
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O': {
      tag: 'king-safety',
      why: 'Castle. With the king safe you can push pawns in the centre without worrying about checks.',
      hint: 'Before you start pushing pawns in the centre, put your king somewhere safe.',
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O': {
      tag: 'king-safety',
      why: 'Black castles as well, tucking the king in behind the bishop.',
    },
    'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O c4': {
      tag: 'space',
      why: 'Now chase the knight. You gain space with tempo and build a broad pawn centre.',
      hint: "Black's centralised piece can be driven away by a pawn. The push also gives you more room.",
    },
    [MODERN]: {
      tag: 'defense',
      why: 'The knight retreats to the queenside, where it attacks your c-pawn but is far from the action.',
    },
    [`${MODERN} Nc3`]: {
      tag: 'development',
      why: 'Develop the last knight behind your pawns. You have a big centre and more space, and Black has no pawn in the middle of the board. Next come a bishop to e3 and a rook to the centre.',
      hint: 'Your queenside is still at home. Bring out the piece that supports your centre pawns from behind.',
    },
  },
};
