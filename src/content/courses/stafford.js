/** Schema: see the comment at the top of qga.js. */
const P = 'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6';

export default {
  id: 'stafford',
  title: 'Stafford Gambit',
  side: 'black',
  family: 'Stafford Gambit',
  icon: '♞',
  requires: ['italian'],
  tagline: 'Give up a pawn, set a trap on every move.',
  bigIdea:
    'Be honest with yourself: the Stafford Gambit is unsound. A well-prepared opponent keeps the extra pawn and stands better. But it is packed with traps that win in a dozen moves against anyone who plays natural-looking moves, and it drills the attacking patterns every player needs: the bishop and knight against f2, and the queen and rook against h2.',
  lines: [
    {
      id: 'stafford-oh-no-my-knight',
      name: 'Oh No, My Knight',
      goal: 'Let White take your queen, then give checkmate with two bishops.',
      moves: `${P} d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#`,
    },
    {
      id: 'stafford-e5-push',
      name: 'The e5 Push Punished',
      goal: 'Ignore the attack on your knight and win the white queen.',
      moves: `${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+ Kxf2 Qxd1`,
    },
    {
      id: 'stafford-e5-king-takes',
      name: 'The e5 Push: the King Takes',
      goal: 'When the king grabs your bishop on f2, take the queen it just abandoned.',
      moves: `${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Kxf2 Qxd1`,
    },
    {
      id: 'stafford-kingside-raid',
      name: 'The Kingside Raid',
      goal: 'Punish early castling with a knight, a queen and two double checks.',
      moves: `${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3 Nxh3+ Kh1 Nf2+ Kg1 Qh1#`,
    },
    {
      id: 'stafford-h-pawn-ram',
      name: 'The h-pawn Battering Ram',
      goal: 'Use the h-pawn to open the rook file against a castled king.',
      moves: `${P} d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 g3 Qxg3#`,
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'White puts a pawn in the centre and opens lines for the queen and the light-squared bishop.',
    },
    'e4 e5': {
      tag: 'center',
      why: 'Take your own share of the centre. Your pawn stops White from playing d4 for free and opens your bishop and queen.',
      hint: 'White has claimed the centre with a pawn. Take an equal share with a pawn of your own, and open lines for two of your pieces.',
    },
    'e4 e5 Nf3': {
      tag: 'development',
      why: 'White develops the knight and attacks your pawn on e5.',
    },
    'e4 e5 Nf3 Nf6': {
      tag: 'development',
      why: 'Do not defend, counterattack. Your knight develops and hits the white pawn on e4. This is the Petrov Defence, the doorway to the Stafford.',
      hint: "Your centre pawn is attacked. Instead of defending it, look for a developing move that attacks White's centre pawn in return.",
      alt: {
        Nc6: 'The most common move, and a good one. It defends e5. The Stafford Gambit needs the knight on f6 first, so we play that.',
      },
    },
    'e4 e5 Nf3 Nf6 Nxe5': {
      tag: 'material',
      why: 'White takes your pawn. The knight on e5 is strong, and White expects you to chase it or to take on e4.',
    },
    'e4 e5 Nf3 Nf6 Nxe5 Nc6': {
      tag: 'development',
      why: 'This is the Stafford Gambit. You offer a trade of knights and stay a pawn down, betting on fast development and open lines.',
      hint: 'A white piece has landed in the middle of your position, a pawn up. This is a gambit: forget the pawn, develop, and offer a trade for that intruder.',
      deep: 'A gambit trades material for time. That trade only pays if you use the time at once, so from here every one of your moves must make a threat.',
      alt: {
        d6: 'The sound move. It kicks the knight first, and only then takes on e4. It is objectively better, but this course is about the gambit.',
      },
      wrong: {
        Nxe4: 'The oldest trap in the Petrov. White plays the queen to e2, and if your knight runs away, the white knight jumps to c6 with a discovered check and wins your queen.',
      },
    },
    [P.replace(' dxc6', '')]: {
      tag: 'material',
      why: 'White trades knights. It is the best reply, and it keeps the extra pawn. Now you must choose how to recapture.',
    },
    [P]: {
      tag: 'development',
      why: 'Recapture with the d-pawn. It opens the d-file for your queen and the diagonal for your light-squared bishop, and both will matter in every trap.',
      hint: 'Two pawns can take back. Pick the one that opens a file and a diagonal for your pieces, not the one that keeps your pawns tidy.',
      deep: 'The usual rule is to capture toward the centre. Here you break it on purpose, because open lines for your pieces are worth more than a tidy pawn structure when you are a pawn down.',
      wrong: {
        bxc6: 'It follows the rule of capturing toward the centre, but your queen and bishop stay shut in. Without the open d-file none of the Stafford traps work.',
      },
    },

    // ---- Oh No, My Knight ----
    [`${P} d3`]: {
      tag: 'defense',
      why: 'White defends the pawn on e4. It is a good, solid move, but it blocks the light-squared bishop, and White still has to be careful.',
    },
    [`${P} d3 Bc5`]: {
      tag: 'attack',
      why: 'Aim the bishop at f2, the square only the white king defends. Next you want the knight on g4, to attack f2 a second time.',
      hint: 'One square next to the white king is defended by the king alone. Point a piece at it along the open diagonal.',
      deep: 'Before castling, f2 is the weakest point in the white position. A bishop on c5 plus a knight on g4 or e4 is the standard way to hit it.',
    },
    [`${P} d3 Bc5 Bg5`]: {
      tag: 'development',
      why: 'White pins your knight to your queen. It looks like a normal developing move, which is why so many players choose it, but it is a losing mistake. The bishop belonged on e2.',
    },
    [`${P} d3 Bc5 Bg5 Nxe4`]: {
      tag: 'trap',
      why: 'Take the pawn and leave your queen hanging. If the bishop takes your queen, you give checkmate. If the pawn takes your knight, the bishop check on f2 wins the white queen.',
      hint: "White's bishop pins a piece of yours to your queen, but that kind of pin is not absolute. Is there a capture whose threats are bigger than a queen?",
      deep: 'A pin against the queen is not absolute. The pinned piece may still move if what it threatens is bigger than a queen, and checkmate is bigger.',
      wrong: {
        h6: 'This asks the bishop a question, but White simply takes the knight on f6 and then covers f2 with the queen. You stay a pawn down with no trap left.',
        'O-O': 'Safe, but it misses a forced win. White gets time to play the bishop to e2 and keeps the extra pawn.',
      },
    },
    [`${P} d3 Bc5 Bg5 Nxe4 Bxd8`]: {
      tag: 'material',
      why: 'White takes the queen. It is hard to resist, and it loses on the spot. Dropping the bishop back to e3 to block the diagonal was the best try.',
    },
    [`${P} d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+`]: {
      tag: 'tactic',
      why: 'Check with the bishop. The knight on e4 protects it and also guards d2, so the white king has exactly one square, e2.',
      hint: 'White has grabbed your queen. Do not take back. The white king has almost no air, so start with a check.',
      wrong: {
        Kxd8: 'Taking the bishop back feels natural, but then the pawn takes your knight and uncovers a check from the white queen. You are a knight down for nothing.',
      },
    },
    [`${P} d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+ Ke2`]: {
      tag: 'defense',
      why: 'White has no choice. The king is forced forward to e2, in front of its own pieces.',
    },
    [`${P} d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#`]: {
      tag: 'attack',
      why: 'Checkmate. The second bishop checks from g4, the first one covers e1 and e3, and the knight covers d2 and protects the bishop on f2. White has an extra queen and no moves.',
      hint: 'The white king has been dragged in front of its own pieces, and its flight squares are covered. One more check ends the game.',
      deep: 'Remember the picture: two bishops and a knight around a king stuck on e2. The same mate appears whenever White answers ...Bc5 carelessly.',
    },

    // ---- The e5 Push Punished ----
    [`${P} e5`]: {
      tag: 'space',
      why: 'White pushes the pawn to attack your knight. It is tempting because it gains time, but White has no pieces out, and the pawn is now far from home.',
    },
    [`${P} e5 Ne4`]: {
      tag: 'attack',
      why: 'Put the knight in the centre. From e4 it eyes f2, and it clears the way for your bishop to come to c5 with a double attack on that square.',
      hint: "A pawn attacks your piece, but White has nothing developed. Do not retreat to safety. Go forward to a central square that eyes the weak point beside White's king.",
      wrong: {
        Nd5: 'A safe square, but a tame one. White plays the pawn to d4, holds a big centre with an extra pawn, and you have no threats.',
      },
    },
    [`${P} e5 Ne4 d3`]: {
      tag: 'tempo',
      why: 'White attacks the knight to drive it away. This is the mistake. The pawn had to go two squares, to d4, so that your bishop could not use c5.',
    },
    [`${P} e5 Ne4 d3 Bc5`]: {
      tag: 'trap',
      why: 'Leave the knight where it is. You threaten to take on f2 with check, and if the pawn captures your knight, the d-file opens against the white queen.',
      hint: 'Your knight is attacked again. Before you move it, look for a bigger threat: the square beside the white king has only one defender.',
      deep: 'When a piece is attacked, first look for a bigger threat of your own. Retreating is only one of the options, and often the weakest.',
      wrong: {
        Nc5: 'The knight is saved, but the attack is over. White develops in peace and you are just a pawn down.',
      },
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4`]: {
      tag: 'material',
      why: 'White takes the knight. Every move loses something here, but this one loses the queen, because the d-file is now open.',
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+`]: {
      tag: 'tactic',
      why: 'Check on f2. If the king takes your bishop, it leaves the white queen undefended and your queen captures it.',
      hint: 'The white queen is defended only by the king, and the file in front of your own queen is now open. Drag that defender away with a check.',
      deep: 'This is a deflection. The king is the only defender of the queen on d1, so you drag it away with a check it would love to capture.',
      wrong: {
        'Qxd1+': 'Trading queens throws the win away. The king recaptures, and you are a knight down in an endgame.',
      },
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2`]: {
      tag: 'defense',
      why: 'White does not take the bishop, because the king is the only defender of the queen on d1 and taking would leave it hanging. Stepping up to e2 keeps the king beside the queen. It does not help.',
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+`]: {
      tag: 'tactic',
      why: 'Check from the other bishop. The king and queen stand on the same diagonal, and the only legal reply is for the king to take on f2 and abandon the queen.',
      hint: 'The white king and queen stand on the same diagonal. A check along it leaves the king one legal reply, and that reply abandons the queen.',
      wrong: {
        'Qxd1+': 'Too early. The king takes back, and after your bishop check White blocks with the bishop on e2. You are left a piece down.',
      },
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Kxf2`]: {
      tag: 'material',
      why: 'White takes the bishop, the most natural reply. But the king was the only defender of the queen on d1, and the d-file is open. This loses the queen at once.',
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Kxf2 Qxd1`]: {
      tag: 'material',
      why: 'Take the queen. The king walked away from the only piece it was guarding. You gave up a knight and a bishop and won a queen, and the white king is stuck in the open.',
      hint: 'The king has just stepped away from the one piece it was guarding, and the file in front of your strongest piece is open. Collect what was left behind.',
      deep: 'Before capturing a checking piece with your king, always ask what the king was defending. Here the answer was the queen.',
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+ Kxf2`]: {
      tag: 'material',
      why: 'White takes the bishop because nothing else is legal. The queen on d1 is left without a defender.',
    },
    [`${P} e5 Ne4 d3 Bc5 dxe4 Bxf2+ Ke2 Bg4+ Kxf2 Qxd1`]: {
      tag: 'material',
      why: 'Take the queen. You have a queen for a bishop and a knight, and the white king is in the open. Pick off what is loose with your queen, then castle and bring a rook to the open d-file.',
      hint: "The king was forced away and left White's most valuable piece without a defender. Collect it.",
    },

    // ---- The Kingside Raid ----
    [`${P} Nc3`]: {
      tag: 'development',
      why: 'White develops the knight and defends the pawn on e4. It is a sound move.',
    },
    [`${P} Nc3 Bc5`]: {
      tag: 'attack',
      why: 'The same idea as always. The bishop takes aim at f2, and you are ready to bring the knight to g4.',
      hint: 'White has defended the pawn, so look elsewhere. Your target is the square next to the white king that only the king protects. Aim a piece at it.',
    },
    [`${P} Nc3 Bc5 Bc4`]: {
      tag: 'development',
      why: 'White develops the bishop toward your f7 pawn. It is natural, but it ignores your threat. White should spend a move on h3 to keep your knight out of g4.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4`]: {
      tag: 'attack',
      why: 'Jump in. The knight and bishop both attack f2, and your queen is ready to follow to h4.',
      hint: "One of your pieces already attacks the weak square beside White's king, and White did nothing to keep a second attacker out. Bring it in.",
      wrong: {
        'O-O': 'Too slow for a gambit. White plays h3, your knight never reaches g4, and the extra pawn starts to count.',
      },
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O`]: {
      tag: 'king-safety',
      why: 'White castles to defend f2 with the rook. It looks like the safe choice, but it is a mistake, because the king walks toward your queen and knight.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4`]: {
      tag: 'attack',
      why: 'Bring the queen. You threaten checkmate on h2 at once, and you add a third attacker against f2.',
      hint: "White's king has just moved to the kingside, right where your pieces are pointing. Add a third attacker, with a threat of checkmate next to the king.",
      deep: 'Count attackers and defenders before you capture. Two attackers on f2 against two defenders wins nothing. Add the queen, and add a mate threat elsewhere, and the defence breaks.',
      wrong: {
        Nxf2: 'Too soon. The rook takes the knight, your bishop takes the rook, and the king takes back. Two pieces for a rook and a pawn is a bad deal when you are already a pawn down.',
        Nxh2: 'The king simply takes the knight. Your queen gives one check on h4 and then there is nothing left to attack with.',
      },
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3`]: {
      tag: 'defense',
      why: 'White stops the mate on h2 and attacks your knight. But the pawn has left h2, and f2 is still under fire.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2`]: {
      tag: 'tactic',
      why: 'Take on f2. The knight attacks the white queen and threatens to capture on h3 with a double check. If the rook takes the knight, your queen takes the rook with check.',
      hint: "White stopped the mate by moving a pawn away from the king, but the weak square is still attacked three times. A capture there now hits White's queen too.",
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3`]: {
      tag: 'attack',
      why: 'White saves the queen and threatens your f7 pawn. It is not enough. White had to give up the rook for the knight and play on with less material.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3 Nxh3+`]: {
      tag: 'tactic',
      why: 'Double check. The knight checks from h3 and the bishop on c5 checks along the diagonal it just opened. White cannot capture or block two checks, so the king must move.',
      hint: 'One of your pieces stands on a diagonal that leads straight to the white king. Move it away with a check, and White faces two checks at once.',
      deep: 'A double check is the most forcing move in chess. Only a king move answers it, so you can ignore whatever your opponent was threatening.',
      wrong: {
        'O-O': 'Defending f7 gives White the one move needed. The rook takes your knight, and after the trades White has two pieces for a rook.',
      },
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3 Nxh3+ Kh1`]: {
      tag: 'defense',
      why: 'The king goes to the corner. Stepping to h2 instead would change nothing, the same finish follows.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3 Nxh3+ Kh1 Nf2+`]: {
      tag: 'tactic',
      why: 'Double check again. The knight checks from f2 and your queen now checks down the open h-file. The king has to go back to g1.',
      hint: 'Your queen is lined up behind one of your own pieces, on the file where the white king stands. Uncover her with another check.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3 Nxh3+ Kh1 Nf2+ Kg1`]: {
      tag: 'defense',
      why: 'The only legal move. The king returns to g1, and the knight on f2 takes away its escape squares.',
    },
    [`${P} Nc3 Bc5 Bc4 Ng4 O-O Qh4 h3 Nxf2 Qf3 Nxh3+ Kh1 Nf2+ Kg1 Qh1#`]: {
      tag: 'attack',
      why: 'Checkmate. The knight guards your queen on h1, and the bishop guards the knight. You removed the h-pawn with one double check and used the open file with the next.',
      hint: 'The pawn that sheltered the king is gone and the file to the corner is open. Use it for a checkmate that your other pieces protect.',
    },

    // ---- The h-pawn Battering Ram ----
    [`${P} d3 Bc5 Be2`]: {
      tag: 'development',
      why: 'White plays the best move. The bishop guards the g4 square, so your knight cannot simply jump there, and White is ready to castle.',
    },
    [`${P} d3 Bc5 Be2 h5`]: {
      tag: 'attack',
      why: 'Support the g4 square with the h-pawn. Now if your knight lands on g4 and White captures it, your pawn recaptures and the h-file opens for your rook.',
      hint: 'White guards the square your knight wants, so jumping in now loses it. Support that square with a pawn first, so a capture there opens a file for your rook.',
      deep: 'Against best play this is not enough, and White stays better. But it sets one more trap, and it only works because your king has not castled, so the rook on h8 is already in place.',
      wrong: {
        Ng4: 'Without the pawn on h5 this fails. The bishop takes the knight, and after your queen comes to h4 White defends everything with the queen on f3 and keeps the extra pawn.',
      },
    },
    [`${P} d3 Bc5 Be2 h5 O-O`]: {
      tag: 'king-safety',
      why: 'White castles, which is usually wise, but here the king moves right in front of your h-pawn. The correct plan was the pawn to c3 and then d4, to block your bishop.',
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4`]: {
      tag: 'attack',
      why: 'Now the knight goes in. It attacks f2 and h2, and your queen is about to join with a threat of checkmate on h2.',
      hint: "White's king has just settled on the kingside, right in front of your advanced pawn. The outpost you prepared is ready. Occupy it and attack the points beside the king.",
      wrong: {
        h4: 'Pushing further only helps White. The reply is h3, your knight is kept out of g4 for good, and the h-file stays closed.',
      },
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4 h3`]: {
      tag: 'defense',
      why: 'White attacks the knight, expecting it to retreat. It is a natural reflex and a mistake, because taking the knight would open the h-file for your rook.',
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6`]: {
      tag: 'attack',
      why: 'Ignore the pawn. Your queen lines up on the diagonal to h2 and threatens checkmate there, supported by the knight.',
      hint: "A pawn attacks your knight, but capturing it would open a file for your rook. Leave it there and line up a mate threat against the pawn beside White's king.",
      deep: 'A piece that cannot safely be captured is not really attacked. Before you retreat, ask what happens if your opponent takes.',
      wrong: {
        Nf6: 'Retreating gives up the whole idea. White is a pawn up with a safe king, and your h-pawn has been pushed for nothing.',
        Nxf2: 'The rook takes the knight, your bishop takes the rook, and the king takes back. White has two pieces for a rook and your attack is gone.',
      },
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4`]: {
      tag: 'material',
      why: 'White removes the knight that supports the mate. It wins a piece and loses the game, because your h-pawn takes back and the rook on h8 wakes up.',
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4`]: {
      tag: 'attack',
      why: 'Recapture with the pawn. The h-file is open, so your rook now supports the queen, and checkmate on h2 is threatened again.',
      hint: 'White took your knight. You can take back two ways, but only one opens the file for your rook and renews the mate threat.',
      wrong: {
        Bxg4: 'The wrong recapture. Your own pawn on h5 still blocks the rook, White trades bishops, and the white queen takes the pawn on g4. You are a piece down.',
      },
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 g3`]: {
      tag: 'defense',
      why: 'White blocks the diagonal with a pawn. It looks protected by the pawn on f2, but that pawn is pinned to the king by your bishop on c5.',
    },
    [`${P} d3 Bc5 Be2 h5 O-O Ng4 h3 Qd6 hxg4 hxg4 g3 Qxg3#`]: {
      tag: 'attack',
      why: 'Checkmate. The pinned f-pawn cannot capture your queen, and your rook controls the whole h-file, so the king has no square. The bishop, the queen and the rook each did one job.',
      hint: 'White blocked the diagonal with a pawn that looks protected. But its protector is pinned to the king by your bishop, so it protects nothing.',
      deep: 'A pinned piece does not defend. Whenever your bishop on c5 looks through f2 at the king on g1, check whether the g3 square is really protected.',
    },
  },
};
