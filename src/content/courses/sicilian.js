/** Schema: see the comment at the top of qga.js. */
const OPEN = 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3';
const NAJ = `${OPEN} a6`;
const ALAPIN = 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4';
const MORRA = 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7 Rd1';

export default {
  id: 'sicilian',
  title: 'Sicilian Defence: the Basics',
  side: 'black',
  family: 'Sicilian Defence',
  icon: '♛',
  requires: ['italian-defense'],
  tagline: 'Fight for the centre from the side and play for a win.',
  bigIdea:
    "With the c-pawn you fight for the d4 square without copying White. When White plays d4 you trade your wing pawn for a centre pawn, which leaves you with two centre pawns against one and a half-open c-file for your rooks. White gets faster development and attacking chances in return. The position is unbalanced, and that is the point: both sides can win.",
  lines: [
    {
      id: 'sicilian-najdorf-be2',
      name: 'Najdorf vs Be2',
      goal: 'Reach the classic Najdorf setup with ...e5 and complete your development safely.',
      moves: `${NAJ} Be2 e5 Nb3 Be7 O-O O-O Be3 Be6`,
    },
    {
      id: 'sicilian-najdorf-english',
      name: 'Najdorf vs the English Attack',
      goal: 'Set up correctly when White castles queenside and plans a pawn storm.',
      moves: `${NAJ} Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7`,
    },
    {
      id: 'sicilian-alapin',
      name: 'Against the Alapin (c3)',
      goal: "Attack White's e-pawn at once and leave White with an isolated d-pawn.",
      moves: `${ALAPIN} Nb6 Bb5 dxe5 Nxe5 Bd7`,
    },
    {
      id: 'sicilian-smith-morra',
      name: 'Smith-Morra Gambit, accepted',
      goal: 'Take the pawn, avoid the early traps, and reach a solid position a pawn up.',
      moves: `${MORRA} e5`,
    },
    {
      id: 'sicilian-early-bc4',
      name: 'Punishing the early Bc4',
      goal: "Use ...e6 and ...d5 to gain time against White's bishop.",
      moves: 'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5 Bb5+ Nc6 O-O Bd6',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'White puts a pawn in the centre and opens lines for the queen and the light-squared bishop.',
    },
    'e4 c5': {
      tag: 'center',
      why: 'The Sicilian Defence. Your c-pawn controls d4 from the side, so if White ever plays d4 you can trade a wing pawn for a centre pawn.',
      hint: 'White has taken the centre. Do not copy. Fight for the square where White wants a second centre pawn, using a pawn from the wing.',
      deep: 'You refuse to mirror White. Symmetrical positions tend to be drawish, and unbalanced ones give the better player winning chances with either colour.',
      alt: { e5: 'A fine move, and the one you played in the earlier courses. This course teaches the Sicilian, which starts with the c-pawn.' },
    },

    // ---- Open Sicilian ----
    'e4 c5 Nf3': {
      tag: 'development',
      why: 'White develops the knight and prepares to open the centre with d4.',
    },
    'e4 c5 Nf3 d6': {
      tag: 'center',
      why: 'A small pawn move with two jobs. It controls e5, so your knight can come to f6 without being kicked by the e-pawn, and it opens the diagonal for your light-squared bishop.',
      hint: "You want a kingside piece out next, but White's centre pawn could advance and chase it. First make a small pawn move that stops that advance and opens a diagonal.",
      alt: {
        Nc6: 'A main line and a good move. Our repertoire is the Najdorf setup, which needs the pawn on d6 first.',
        e6: 'Also a main line, leading to different Sicilians. We choose d6 to head for the Najdorf.',
      },
    },
    'e4 c5 Nf3 d6 d4': {
      tag: 'center',
      why: 'White opens the centre to free the pieces. This is the Open Sicilian, the most ambitious way to play.',
    },
    'e4 c5 Nf3 d6 d4 cxd4': {
      tag: 'structure',
      why: 'Make the trade the opening was built for. Your c-pawn disappears in exchange for the white d-pawn, and the c-file opens for your rook.',
      hint: 'White has pushed a second pawn into the centre, right where your wing pawn is aimed. Make the trade: a wing pawn for a centre pawn.',
      deep: 'Count the centre pawns after this trade. You keep both the d-pawn and the e-pawn, and White has only the e-pawn. That central majority is your long-term asset in every Sicilian.',
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4': {
      tag: 'center',
      why: 'White recaptures with the knight, which now stands on a strong central square.',
    },
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6': {
      tag: 'development',
      why: 'Develop with a threat. The knight attacks the pawn on e4, and the natural way to defend it is with the knight on c3.',
      hint: "White's centre pawn has no defender right now. Develop a kingside piece with a threat against it.",
      deep: 'Move order matters. Once the white knight stands on c3, the c-pawn can no longer advance to c4, where it would clamp down on the d5 square.',
      wrong: {
        a6: 'A move too early. White is not forced to play the knight to c3 and pushes the c-pawn to c4 instead, taking a firm grip on d5.',
      },
    },
    [OPEN]: {
      tag: 'development',
      why: 'White defends the e4 pawn and develops. The knight now blocks the c-pawn, which is what you wanted.',
    },
    [NAJ]: {
      tag: 'plan',
      why: 'The Najdorf. This little pawn move keeps the white knights and bishop out of b5, and it prepares both the pawn push to e5 and queenside expansion with the b-pawn.',
      hint: "White's pieces would love to use the b5 square for a check or a jump. Take that square away with a quiet pawn move before you strike in the centre.",
      deep: 'This is prophylaxis. You take away the b5 square before White can use it, so that your next moves cannot be disturbed.',
      alt: {
        Nc6: 'The Classical Sicilian, a good developing move. Our repertoire prefers the more flexible pawn move.',
        g6: 'The Dragon, also fully playable, with the bishop going to g7. We stay with the Najdorf.',
        e6: 'The Scheveningen, a solid small centre. A good choice, just not ours.',
      },
      wrong: {
        e5: 'The right idea a move too soon. White gives a bishop check on b5, trades off your good bishop, and then the knight jumps into f5.',
      },
    },

    // ---- Najdorf vs Be2 ----
    [`${NAJ} Be2`]: {
      tag: 'development',
      why: 'White develops quietly and prepares to castle kingside. This is the calm, positional way to meet the Najdorf.',
    },
    [`${NAJ} Be2 e5`]: {
      tag: 'center',
      why: 'Strike in the centre. The pawn drives the strong knight away from d4 and takes space, and thanks to the pawn on a6 the knight cannot go to b5.',
      hint: "White's knight stands proudly in the centre on d4. Strike with a centre pawn to drive it away and gain space.",
      deep: 'There is a price. The d5 square can no longer be guarded by a pawn, and the d6 pawn is backward. You accept that because your pieces become active and you can cover d5 with a bishop and a knight.',
      alt: { e6: 'A solid alternative that keeps control of d5. It leads to a different kind of game, so we keep to the pawn on e5.' },
    },
    [`${NAJ} Be2 e5 Nb3`]: {
      tag: 'defense',
      why: 'The knight retreats to b3, where it stays out of the way and keeps an eye on the queenside.',
    },
    [`${NAJ} Be2 e5 Nb3 Be7`]: {
      tag: 'development',
      why: 'Develop the bishop to its modest but safe square. It protects the knight on f6 and the pawn on d6, and you are ready to castle.',
      hint: 'Your king cannot get safe yet. Develop the piece that stands in its way, to a modest square where it also guards your backward pawn.',
      alt: { Be6: 'Also good, and it usually reaches the same position. We develop the kingside first so the king gets safe sooner.' },
    },
    [`${NAJ} Be2 e5 Nb3 Be7 O-O`]: {
      tag: 'king-safety',
      why: 'White castles on the kingside. With both kings on the same side the game will be about squares, not about a race.',
    },
    [`${NAJ} Be2 e5 Nb3 Be7 O-O O-O`]: {
      tag: 'king-safety',
      why: 'Castle. Your king is safe, your rook is connected to the centre, and you have made no weaknesses on the kingside.',
      hint: "White's king is already safe and yours is still in the middle. Nothing stands between your king and safety now.",
    },
    [`${NAJ} Be2 e5 Nb3 Be7 O-O O-O Be3`]: {
      tag: 'development',
      why: 'White develops the last minor piece. The bishop looks at the dark squares on your queenside, especially b6.',
    },
    [`${NAJ} Be2 e5 Nb3 Be7 O-O O-O Be3 Be6`]: {
      tag: 'plan',
      why: 'Put the bishop on e6 to guard d5, your one sensitive square. Next comes the knight to d7 and a rook to c8, and one day the freeing pawn push to d5.',
      hint: 'The square in front of your backward pawn can no longer be guarded by a pawn. Develop a queenside piece so that it watches over that square.',
      deep: 'The whole Najdorf structure turns on the d5 square. If you ever get the pawn to d5 safely, your backward pawn is gone and your pieces come alive.',
      wrong: {
        d5: 'The break you dream of, but not yet. After the trades on d5 your queen would have to recapture on the open file, where the white queen simply takes it, so you lose a piece. Prepare it first.',
      },
    },

    // ---- Najdorf vs the English Attack ----
    [`${NAJ} Be3`]: {
      tag: 'development',
      why: 'White develops the bishop first. This is the English Attack. White plans the queen to d2, castling queenside and a pawn storm on the kingside.',
    },
    [`${NAJ} Be3 e5`]: {
      tag: 'center',
      why: 'The same central strike. The knight on d4 is attacked and has to leave its best square.',
      hint: "White is setting up for an attack, but the knight on d4 is still the pride of White's position. Push it off its best square with a centre pawn.",
      alt: { e6: 'A solid alternative with a smaller centre. Our repertoire plays the pawn to e5 against everything, so you only learn one structure.' },
    },
    [`${NAJ} Be3 e5 Nb3`]: {
      tag: 'defense',
      why: 'The knight drops back to b3, keeping the f-pawn free to move.',
    },
    [`${NAJ} Be3 e5 Nb3 Be6`]: {
      tag: 'development',
      why: 'Develop the bishop to e6 at once. It guards d5 and looks toward the white queenside, which is where the white king is heading.',
      hint: "The square in front of your backward pawn needs a guard, and White's king is heading for the queenside. Develop a piece that covers the square and looks that way.",
      alt: { Be7: 'Fine as well, and it often reaches the same position. Against this setup we bring the e6 bishop out first.' },
    },
    [`${NAJ} Be3 e5 Nb3 Be6 f3`]: {
      tag: 'structure',
      why: 'White supports the e4 pawn and prepares to push the g-pawn two squares, the start of the kingside storm.',
    },
    [`${NAJ} Be3 e5 Nb3 Be6 f3 Be7`]: {
      tag: 'development',
      why: 'Develop and get ready to castle. Leave your kingside pawns where they are, so the coming white pawn storm has nothing to make contact with.',
      hint: "White is preparing a pawn storm on the kingside. Leave your pawns there untouched, and bring out the piece that still blocks your king's way to safety.",
      alt: {
        h5: 'A modern move that stops the g-pawn advance. It is good, but it needs more knowledge. We keep it simple.',
        Nbd7: 'Also fine. The knight will go there in any case.',
      },
    },
    [`${NAJ} Be3 e5 Nb3 Be6 f3 Be7 Qd2`]: {
      tag: 'plan',
      why: 'White lines up the queen behind the bishop and clears the way to castle queenside.',
    },
    [`${NAJ} Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O`]: {
      tag: 'king-safety',
      why: 'Castle. Your king leaves the centre before the position opens, and your rook is ready to come to c8.',
      hint: 'White is about to start a pawn storm and the centre may open. Get your king out of the middle now, and free a rook for the open file.',
      deep: 'When the kings castle on opposite sides, each player attacks with pawns on the side where the enemy king lives. Speed matters more than material in these positions.',
    },
    [`${NAJ} Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O`]: {
      tag: 'king-safety',
      why: 'White castles queenside. The white rook now stands on the d-file opposite your queen, and the kingside pawns are free to advance.',
    },
    [`${NAJ} Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7`]: {
      tag: 'plan',
      why: 'Finish development. From d7 the knight supports its partner on f6 and can head for b6 and c4. Your plan is the b-pawn to b5, a rook to c8, and an attack on the white king.',
      hint: 'The kings are on opposite sides, so speed matters. Bring out your last undeveloped minor piece, on a square that keeps the half-open file clear for your rook.',
      deep: 'The knight goes to d7 and not c6 so that the c-file stays open for your rook. In a race, open lines toward the enemy king come first.',
      wrong: {
        d5: 'It loses material. After the captures on d5 the white queen and the rook on d1 both bear down on that square, and you run out of defenders.',
      },
    },

    // ---- Alapin ----
    'e4 c5 c3': {
      tag: 'center',
      why: 'The Alapin. White prepares d4 and wants to recapture with a pawn, to keep two pawns in the centre.',
    },
    'e4 c5 c3 Nf6': {
      tag: 'development',
      why: 'Attack the e4 pawn immediately. White has just put a pawn on c3, the square the knight would use to defend it.',
      hint: "White's last pawn move took away the natural square for defending the centre pawn. Aim a developing move at exactly that pawn.",
      deep: 'Every move gives something up. Look at what your opponent can no longer do, and aim your reply at exactly that.',
      alt: { d5: 'The other main move, and equally good. Your queen comes out early but cannot be chased by a knight from c3.' },
    },
    'e4 c5 c3 Nf6 e5': {
      tag: 'space',
      why: 'White pushes past and attacks your knight, gaining space.',
    },
    'e4 c5 c3 Nf6 e5 Nd5': {
      tag: 'center',
      why: 'Move the knight to the centre. On d5 it is well placed, and the advanced white pawn on e5 has become a target for you.',
      hint: 'Your developed piece is attacked by a pawn. Do not go backwards. There is a good central square for it, and the pawn that advanced will become a target.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4': {
      tag: 'center',
      why: 'White builds the pawn centre that the move to c3 prepared.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4': {
      tag: 'structure',
      why: 'Trade on d4. Whichever way White recaptures, the white centre loses some of its support.',
      hint: 'White has built a pawn centre and your wing pawn touches it. Trade now, so that the white centre loses some of its support.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3': {
      tag: 'development',
      why: 'White develops before recapturing. The pawn on d4 cannot be held, so there is no hurry to take it.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6': {
      tag: 'development',
      why: 'Develop and put pressure on the e5 pawn. Do not try to hang on to the extra pawn.',
      hint: "You are a pawn up for the moment, but it cannot be kept. Do not be greedy. Develop a queenside piece that puts pressure on White's advanced pawn.",
      alt: { e6: 'A solid alternative that opens the bishop first. Our line develops the knight and attacks e5.' },
      wrong: {
        dxc3: 'Greedy, and it loses a piece. Your pawn has left the d-file, so the white queen simply captures your knight on d5.',
      },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4': {
      tag: 'center',
      why: 'White recaptures and has the pawn centre. Now you have to challenge it before White finishes developing.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6': {
      tag: 'center',
      why: 'Attack the front pawn. If White trades on d6 the centre shrinks, and if not, you will capture on e5 yourself.',
      hint: "White's advanced pawn gains space but needs support. Challenge it with a pawn of your own before White finishes developing.",
      deep: 'An advanced pawn gains space but needs constant support. Hit it with a pawn of your own and it usually turns from a strength into a target.',
    },
    [ALAPIN]: {
      tag: 'development',
      why: 'White develops the bishop with an attack on your knight on d5.',
    },
    [`${ALAPIN} Nb6`]: {
      tag: 'tempo',
      why: 'Step away and attack the bishop in return. White must spend another move on the bishop, and your knight still watches d5.',
      hint: "White's bishop attacks your centralised piece. Step away to a square where it attacks that bishop in return, so White must lose time again.",
      alt: { e6: 'Also sound. It supports the knight where it stands. We prefer to win time against the bishop.' },
    },
    [`${ALAPIN} Nb6 Bb5`]: {
      tag: 'tactic',
      why: 'White pins your knight on c6 to the king, hoping to increase the pressure on it with the knight coming to e5.',
    },
    [`${ALAPIN} Nb6 Bb5 dxe5`]: {
      tag: 'center',
      why: 'Remove the advanced pawn. If the white pawn recaptures, you trade queens on d1 and the white king loses the right to castle, so White takes back with the knight.',
      hint: "Your knight is pinned, but White's advanced pawn is still attacked, and a pawn trade would open the file between the queens. Remove that pawn now.",
      alt: { Bd7: 'Breaking the pin first is playable too. Taking on e5 at once is more direct.' },
    },
    [`${ALAPIN} Nb6 Bb5 dxe5 Nxe5`]: {
      tag: 'attack',
      why: 'The white knight recaptures and attacks your pinned knight on c6 a second time.',
    },
    [`${ALAPIN} Nb6 Bb5 dxe5 Nxe5 Bd7`]: {
      tag: 'defense',
      why: 'Break the pin and defend the knight. White will probably trade on d7, and then you play the pawn to e6, castle, and aim your pieces at the isolated pawn on d4.',
      hint: 'Your knight is pinned to the king and attacked twice. Do not grab the loose pawn in the centre. Break the pin and add a defender with one developing move.',
      deep: 'An isolated pawn cannot be defended by other pawns. Trade minor pieces, blockade the square in front of it, and it becomes weaker with every exchange.',
      wrong: {
        Qxd4: 'It looks like a free pawn, but your knight on c6 is pinned and does not protect the queen. White trades queens on d4 and you cannot take back.',
      },
    },

    // ---- Smith-Morra ----
    'e4 c5 d4': {
      tag: 'center',
      why: 'White plays the centre pawn forward at once, without preparing it with the knight.',
    },
    'e4 c5 d4 cxd4': {
      tag: 'material',
      why: 'Take it. If the queen recaptures, your knight comes to c6 and gains time by attacking her.',
      hint: 'White has pushed a centre pawn forward before developing anything to support it. Your wing pawn is in contact with it. Take it.',
    },
    'e4 c5 d4 cxd4 c3': {
      tag: 'development',
      why: 'The Smith-Morra Gambit. White offers a pawn in return for quick development and two open files for the rooks.',
    },
    'e4 c5 d4 cxd4 c3 dxc3': {
      tag: 'material',
      why: 'Accept the pawn. White gets a lead in development, but if you set up carefully you stay a healthy pawn ahead.',
      hint: 'White offers a pawn in return for quick development. Here we accept the gambit: take what is offered, and plan to set up carefully afterwards.',
      alt: {
        Nf6: 'This declines the gambit and leads into the Alapin line you already know. A practical choice if you dislike defending.',
        d3: 'Giving the pawn back in a way that slows White down. Safe, but it asks nothing of White.',
      },
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3': {
      tag: 'development',
      why: 'White recaptures with the knight and already has a piece out and both bishops free.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6': {
      tag: 'development',
      why: 'Develop the knight to its natural square. It controls d4 and e5, the squares White wants to use.',
      hint: 'White is ahead in development, so start catching up. Bring out a queenside piece to its natural square, where it controls the central squares White wants to use.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3': {
      tag: 'development',
      why: 'White develops the second knight and prepares the bishop to c4.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6': {
      tag: 'defense',
      why: 'Guard the e5 square. White would love to push the e-pawn there to chase your pieces, and this pawn makes that harder.',
      hint: 'White would love to push the e-pawn forward and chase your pieces. Make a quiet pawn move that guards the square it wants to reach.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4': {
      tag: 'attack',
      why: 'White aims the bishop at f7. Several traps in this gambit are built on that diagonal.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6': {
      tag: 'defense',
      why: 'Shut the diagonal. With a pawn on e6 the bishop no longer sees f7, and only now is it safe to develop your kingside knight.',
      hint: "White's bishop is staring at f7, and several traps run along that diagonal. Shut the diagonal with a pawn before you develop your kingside.",
      deep: 'When you are ahead in material and behind in development, close lines first and develop second. The gambit player needs open lines, so deny them.',
      wrong: {
        Nf6: 'The famous trap. White pushes the pawn to e5, and if your knight takes it, White trades knights, sacrifices the bishop on f7 with check, and wins your queen.',
        Bg4: 'The pin backfires. White takes on f7 with check, and after your king captures, the knight checks on g5 and the white queen takes your bishop.',
      },
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O': {
      tag: 'king-safety',
      why: 'White castles and frees the rook to come to the d-file.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6': {
      tag: 'development',
      why: 'Now the knight can come out. The pawn on e6 has blocked the bishop, so the tricks on f7 no longer work.',
      hint: 'The diagonal toward f7 is closed, so the tricks there no longer work. Now it is safe to develop the kingside piece you were holding back.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2': {
      tag: 'plan',
      why: 'White makes room for the rook on d1 and supports the push of the e-pawn to e5.',
    },
    'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O Nf6 Qe2 Be7': {
      tag: 'development',
      why: 'Develop the bishop and prepare to castle. On e7 it also adds a defender to the d6 pawn.',
      hint: 'White is massing pieces on the central files and your king is still in the middle. Bring out the piece that blocks its way, and give your d-pawn a defender.',
    },
    [MORRA]: {
      tag: 'attack',
      why: 'White puts the rook opposite your queen. The threat is the pawn push to e5, because your d-pawn would be pinned and could not capture.',
    },
    [`${MORRA} e5`]: {
      tag: 'defense',
      why: 'Stop the pawn push for good by occupying e5 yourself. Your light-squared bishop is free again, and you are still a pawn up. Castle next, then bring the bishop to g4 or e6.',
      hint: "White's rook now faces your queen, so your d-pawn is pinned, and White threatens to push the e-pawn forward. Stop that push for good by taking the square yourself.",
      deep: 'Moving the same pawn twice is fine when it kills the opponent\'s only active plan. You give White the d5 square, but without the e5 break the white attack has no fuel.',
      wrong: {
        'O-O': 'Natural, but it allows the push to e5. Your d-pawn is pinned against your queen by the rook, so you cannot capture, and your knight is driven back.',
        Qc7: 'The queen leaves the d-file but runs into the knight jumping to b5 with an attack on her. Then the bishop comes to f4 and the d6 pawn is under heavy fire.',
      },
    },

    // ---- Early Bc4 ----
    'e4 c5 Bc4': {
      tag: 'development',
      why: 'White develops the bishop toward f7, as in the Italian Game. Against the Sicilian this is less effective, because you have not put a pawn on e5.',
    },
    'e4 c5 Bc4 e6': {
      tag: 'defense',
      why: 'Blunt the bishop. With a pawn on e6 it stares at a wall, and you are ready to push the d-pawn two squares and attack it.',
      hint: "White's bishop is aimed at f7. Build a pawn wall on its diagonal, and get ready to hit the bishop with a second pawn.",
      deep: 'A piece aimed at a well-protected pawn is said to bite on granite. Build the wall first, then use the misplaced piece to gain time.',
      alt: { Nc6: 'A good developing move as well. The pawn move is more pointed because it prepares to hit the bishop at once.' },
    },
    'e4 c5 Bc4 e6 Nf3': {
      tag: 'development',
      why: 'White develops the knight and ignores your plan.',
    },
    'e4 c5 Bc4 e6 Nf3 d5': {
      tag: 'tempo',
      why: 'Take the centre and attack the bishop in one move. White must lose time moving the bishop again or trading pawns.',
      hint: "White's bishop is biting on your pawn wall and stands exposed. Take the centre with a pawn move that also attacks it.",
      alt: { Nc6: 'Developing first is fine, the pawn push will still be there. We play it now while it gains time.' },
    },
    'e4 c5 Bc4 e6 Nf3 d5 exd5': {
      tag: 'center',
      why: 'White trades pawns so that the bishop is not simply driven back.',
    },
    'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5': {
      tag: 'tempo',
      why: 'Recapture with the pawn. It attacks the bishop again, and it opens the diagonal for your own light-squared bishop.',
      hint: "You can take back two ways, but White's bishop is aimed at that square. Choose the recapture that is safe, attacks the bishop again and frees your own bishop.",
      wrong: {
        Qxd5: 'A blunder. The white bishop on c4 is aimed at d5 and simply captures your queen.',
      },
    },
    'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5 Bb5+': {
      tag: 'tempo',
      why: 'White moves the bishop a third time, with check, hoping to trade it off.',
    },
    'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5 Bb5+ Nc6': {
      tag: 'development',
      why: 'Block the check by developing a piece. The knight belongs on c6 anyway, where it supports your centre.',
      hint: 'You are in check along a diagonal. Answer it by developing a fresh piece into the way, on a square where it also supports your centre.',
      alt: { Bd7: 'Blocking with the bishop is fine too and offers a trade. The knight move develops a fresh piece.' },
    },
    'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5 Bb5+ Nc6 O-O': {
      tag: 'king-safety',
      why: 'White castles and prepares to put the rook on the open e-file.',
    },
    'e4 c5 Bc4 e6 Nf3 d5 exd5 exd5 Bb5+ Nc6 O-O Bd6': {
      tag: 'development',
      why: 'Develop the bishop to its active square. Next the knight goes to e7, where it blocks the e-file and supports the knight on c6, and then you castle with more space.',
      hint: "White's rook is about to use the open file facing your king, so take care. Develop a kingside piece actively, leaving room for the next one to cover that file.",
      deep: 'White has moved the same bishop three times in six moves. You used those moves to build a pawn centre, and that is how small gains of time add up.',
      wrong: {
        Nf6: 'The usual square, but here the rook checks on the e-file and forces an awkward block. Then the white knight jumps to e5 and piles up on your pinned knight.',
      },
    },
  },
};
