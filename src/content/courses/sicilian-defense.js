/** Alapin (2.c3) against the Sicilian, for White. Schema: see the comment at the top of qga.js. */
export default {
  id: 'sicilian-defense',
  title: 'Beating the Sicilian: the Alapin',
  side: 'white',
  family: 'Sicilian Defence',
  icon: '♙',
  requires: ['sicilian'],
  tagline: 'Play c3, then d4, and keep a pawn in the centre.',
  bigIdea:
    "The Sicilian works because Black trades the c-pawn for your d-pawn and ends up with more centre pawns. The Alapin spoils that. You play c3 first, so when you push d4 and Black captures, a pawn takes back. You get a healthy centre and simple development, with far less theory to remember.",
  lines: [
    {
      id: 'sicilian-defense-nf6',
      name: 'Alapin with ...Nf6',
      goal: 'Gain space with e5 and come out of the opening with the two bishops.',
      moves: 'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3',
    },
    {
      id: 'sicilian-defense-d5',
      name: 'Alapin with ...d5',
      goal: 'Develop quickly around an isolated queen pawn and gain time on the black queen.',
      moves: 'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4 cxd4 Be7 Nc3 Qd6 Bg5',
    },
    {
      id: 'sicilian-defense-e6',
      name: 'Alapin with ...e6 (French style)',
      goal: 'Give Black the isolated pawn and take control of the square in front of it.',
      moves: 'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7 Nbd2',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      hint: 'Start by claiming the centre with a pawn. Choose the one that frees your kingside pieces.',
      why: 'Put a pawn in the centre. It controls d5 and opens lines for your queen and light-squared bishop.',
    },
    'e4 c5': {
      tag: 'center',
      why: 'The Sicilian. Black fights for the d4 square from the side, planning to trade the c-pawn for your d-pawn.',
    },
    'e4 c5 c3': {
      tag: 'center',
      hint: 'Black wants to trade a wing pawn for your centre pawn. Prepare your central advance so that a pawn, not a piece, can take back.',
      why: 'The Alapin. You prepare to push the d-pawn, and if Black captures it, the c-pawn takes back and you keep two pawns in the centre.',
      deep: 'The cost is that your knight loses its natural square on c3. Black\'s best replies all try to use that, by attacking e4 or bringing the queen to d5.',
      alt: { Nf3: 'This leads to the Open Sicilian, the main road with a mountain of theory. This course teaches the Alapin instead.' },
    },
    'e4 c5 c3 Nf6': {
      tag: 'development',
      why: 'Black attacks the e4 pawn at once, knowing your knight cannot defend it from c3.',
    },
    'e4 c5 c3 Nf6 e5': {
      tag: 'space',
      hint: 'Your centre pawn is attacked and awkward to defend. Instead of defending it, can it move forward and gain time on the attacker?',
      why: 'Push past and attack the knight. You gain space with tempo, and the knight has to move a second time.',
      wrong: {
        d4: 'This leaves the e4 pawn hanging, and the knight simply takes it.',
        d3: 'It defends the pawn but gives up the whole idea. Your c3 and d3 pawns are passive and Black equalises easily.',
      },
    },
    'e4 c5 c3 Nf6 e5 Nd5': {
      tag: 'development',
      why: 'The knight goes to the centre, where no white pawn can attack it yet.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4': {
      tag: 'center',
      hint: 'Your advanced pawn needs support and your dark-squared bishop is shut in. Build the centre you prepared on move two.',
      why: 'Build the centre you prepared. The d-pawn supports the pawn on e5 and frees your dark-squared bishop.',
      alt: { Nf3: 'Developing first is just as good and usually reaches the same position a move later.' },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4': {
      tag: 'center',
      why: 'Black trades in the centre, hoping to leave your pawns as targets.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3': {
      tag: 'development',
      hint: 'Black\'s capturing pawn is not going anywhere. Before taking back, develop a kingside piece that protects your advanced pawn.',
      why: 'Develop before recapturing. The pawn on d4 is not going anywhere, and the knight protects e5 and prepares castling.',
      deep: 'A capture that cannot run away can wait. Use the move for development and take back when it suits you.',
      alt: { cxd4: 'Recapturing at once is fine and normally transposes. The knight move keeps a few more options open.' },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6': {
      tag: 'development',
      why: 'Black develops, defends the d4 pawn and puts pressure on your e5 pawn.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4': {
      tag: 'center',
      hint: 'Black has now defended the extra pawn, so waiting gains nothing more. Take it back and restore your pawn centre.',
      why: 'Now take back. Your pawns on d4 and e5 give you more space and keep the black knights away from good squares.',
      alt: { Bc4: 'A sharp gambit line that develops first and leaves the pawn for later. We take the pawn back and keep things simple.' },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6': {
      tag: 'center',
      why: 'Black attacks the e5 pawn, the head of your pawn chain, to break your space advantage.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4': {
      tag: 'development',
      hint: 'Black is nibbling at your pawn chain. Keep the tension and develop a piece with a threat against the knight in the centre.',
      why: 'Develop with a threat. The bishop attacks the knight on d5, so Black has to spend another move on it.',
      deep: 'Keep the tension between e5 and d6. Whoever captures first helps the other side develop, so improve your pieces and let Black decide.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6': {
      tag: 'tempo',
      why: 'The knight retreats and attacks your bishop. It has now moved four times and stands on a modest square.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5': {
      tag: 'tactic',
      hint: 'Your piece is attacked and must move. Find a square where it also pins the knight that is attacking your centre pawns.',
      why: 'Move the bishop to a square where it pins the knight on c6 to the king. That knight is the main attacker of e5 and d4.',
      deep: 'When a piece must move anyway, look for a square where it also does a job. Here the retreat becomes a pin.',
      wrong: {
        exd6: 'This forgets that the bishop is attacked. The knight on b6 takes it and you have lost a piece.',
      },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5': {
      tag: 'center',
      why: 'Black captures on e5, expecting you to take back with the pawn and allow a queen trade.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5': {
      tag: 'tactic',
      hint: 'Taking back with the pawn allows a queen trade that costs you your king\'s safety. Use the pin instead and recapture with a piece that cannot be taken.',
      why: 'Recapture with the knight. Because of the pin, the knight on c6 cannot take it, and you now attack c6 twice.',
      wrong: {
        dxe5: 'Black trades queens on d1. You lose the right to castle and the e5 pawn becomes a weakness in the endgame.',
      },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7': {
      tag: 'defense',
      why: 'Black breaks the pin and defends the knight on c6 a second time.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7': {
      tag: 'material',
      hint: 'Black has broken the pin with a bishop. You can trade a piece for it and keep both of your own bishops.',
      why: 'Take the bishop. You gain the bishop pair, a lasting advantage in an open position like this one.',
      deep: 'Two bishops against bishop and knight is a small edge that grows as the position opens. Strong players collect it whenever it is free.',
      alt: { Bxc6: 'The other main move. After the trades on c6 Black has weak queenside pawns. Both are good. We prefer the two bishops.' },
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7': {
      tag: 'development',
      why: 'Black recaptures with the queen, which now eyes your d4 pawn.',
    },
    'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3': {
      tag: 'development',
      hint: 'The pawn that blocked your queenside piece\'s natural square is gone. Develop that piece now. Your centre pawn is safer than it looks.',
      why: 'Develop the knight, which finally gets the c3 square. You have the two bishops and easy play. Castle, put the bishop on e3, and look for the d5 push to open the board.',
      deep: 'The d4 pawn is safe. If the queen takes it, you trade queens and the knight on c6 cannot recapture, because it is pinned to the king.',
    },

    'e4 c5 c3 d5': {
      tag: 'center',
      why: 'Black strikes in the centre at once. The queen can recapture on d5 safely, because your knight cannot attack it from c3.',
    },
    'e4 c5 c3 d5 exd5': {
      tag: 'center',
      hint: 'Black has challenged your centre pawn. Capture, so that Black\'s queen is drawn out early where you can gain time on it later.',
      why: 'Capture. Black\'s queen is drawn into the centre early, and you will gain time against it later.',
      wrong: {
        e5: 'This closes the centre before Black has shut in the light-squared bishop. It comes out to f5 and Black has a very comfortable game.',
      },
    },
    'e4 c5 c3 d5 exd5 Qxd5': {
      tag: 'center',
      why: 'Black recaptures with the queen. It is well placed for now, since no knight can come to c3.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4': {
      tag: 'center',
      hint: 'Black\'s queen sits in the middle and you cannot attack it yet. Take your share of the centre with a pawn that already has support.',
      why: 'Take your share of the centre. The pawn is protected by the c3 pawn and opens the diagonal for your dark-squared bishop.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6': {
      tag: 'development',
      why: 'Black develops the knight to its natural square.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3': {
      tag: 'development',
      hint: 'Your centre pawn will come under pressure and your kingside is still at home. Develop the piece that protects it.',
      why: 'Develop the knight, protect d4 again, and get ready to castle.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6': {
      tag: 'development',
      why: 'Black opens the diagonal for the dark-squared bishop and prepares to castle.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3': {
      tag: 'development',
      hint: 'One kingside piece still blocks your king\'s path to safety. Put it on the diagonal that points at where Black\'s king will live.',
      why: 'Put the bishop on its most active diagonal, pointing at the kingside where Black will castle.',
      alt: {
        Be3: 'A good alternative that defends d4 and puts a question to the c5 pawn. We develop the kingside first.',
        Na3: 'A tricky modern move, heading for b5 to bother the queen. It is fine. Our line is more classical.',
      },
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6': {
      tag: 'development',
      why: 'Black develops and adds a third attacker to your d4 pawn.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O': {
      tag: 'king-safety',
      hint: 'Three black pieces attack your centre pawn, but a tactic on the queen\'s file protects it. Trust that and get your king to safety.',
      why: 'Castle. The d4 pawn looks under pressure, but it is safe because of a tactic on the d-file.',
      deep: 'With your queen on d1 behind the bishop on d3, any black queen that lands on d4 can be hit by a bishop check that uncovers your queen.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4': {
      tag: 'structure',
      why: 'Black trades pawns to leave you with an isolated pawn on d4.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4 cxd4': {
      tag: 'structure',
      hint: 'Black has captured in the centre. Take back with a pawn, which keeps all the pieces on and frees a square for your queenside development.',
      why: 'Recapture with the pawn. It is isolated, but the c3 square is free for your knight, which will come out attacking the queen.',
      deep: 'The pawn cannot be won. If the knight takes d4, you trade knights, and when the queen recaptures, the bishop checks on b5 and your queen takes hers.',
      alt: { Nxd4: 'Playable and safe, but it trades pieces and gives up the active play. With an isolated pawn you want the pieces on.' },
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4 cxd4 Be7': {
      tag: 'development',
      why: 'Black develops the bishop and is ready to castle.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4 cxd4 Be7 Nc3': {
      tag: 'tempo',
      hint: 'Black\'s queen has been sitting in the centre for a while. You finally have a developing move that attacks it.',
      why: 'Develop with an attack on the queen. This is the free move you earned when Black brought the queen out early.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4 cxd4 Be7 Nc3 Qd6': {
      tag: 'defense',
      why: 'The queen steps back but keeps watching your d4 pawn.',
    },
    'e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Bd3 Nc6 O-O cxd4 cxd4 Be7 Nc3 Qd6 Bg5': {
      tag: 'development',
      hint: 'One minor piece is still at home. Bring it out to where it pressures the knight that guards Black\'s kingside.',
      why: 'Bring out the last minor piece and pressure the knight that guards the kingside. You are ahead in development. Next come a rook to c1 and the queen to e2, then play for an attack.',
      deep: 'With an isolated queen pawn, keep the pieces on and aim at the king. The pawn gives you space and the e5 outpost for a knight.',
      alt: {
        Nb5: 'The main theoretical move. It chases the queen again and brings the bishop to f4. It is good. Our move is the simplest to play.',
        Be3: 'A solid choice that protects d4. It is fine, but the bishop is more active on g5.',
      },
    },

    'e4 c5 c3 e6': {
      tag: 'center',
      why: 'Black prepares to push the d-pawn with pawn support, in the style of the French Defence.',
    },
    'e4 c5 c3 e6 d4': {
      tag: 'center',
      hint: 'Black has made a quiet preparatory move. Nothing stops you from setting up the two-pawn centre you prepared.',
      why: 'Take the centre. With pawns on e4 and d4, backed by c3, you have exactly the setup the Alapin aims for.',
      alt: { Nf3: 'Developing first is fine and the d-pawn can advance next move.' },
    },
    'e4 c5 c3 e6 d4 d5': {
      tag: 'center',
      why: 'Black challenges your e4 pawn and stakes a claim in the centre.',
    },
    'e4 c5 c3 e6 d4 d5 exd5': {
      tag: 'structure',
      hint: 'Black has challenged your centre. Trade pawns to open the game. Later Black is likely to be left with an isolated pawn.',
      why: 'Trade pawns. The position opens, and once the c5 pawn is exchanged Black will be left with an isolated pawn on d5.',
      alt: { e5: 'This reaches the Advance French, a perfectly good opening with a closed centre. We choose the open game against an isolated pawn.' },
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5': {
      tag: 'structure',
      why: 'Black takes back with the pawn, freeing the light-squared bishop.',
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3': {
      tag: 'development',
      hint: 'Black\'s c-pawn can be captured, but wait until that costs Black a move. For now, develop a kingside piece and protect your centre pawn.',
      why: 'Develop the knight and protect d4. Do not hurry to take on c5.',
      deep: 'Wait until Black\'s bishop has moved before capturing on c5. Then the bishop must move twice to recapture, and you have gained a move.',
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6': {
      tag: 'development',
      why: 'Black develops and puts pressure on d4.',
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5': {
      tag: 'development',
      hint: 'The knight on c6 is pressing on your centre pawn. Develop a piece that pins it, and clear the path for your king.',
      why: 'Pin the knight that attacks d4, and clear the way for castling.',
      alt: {
        Be2: 'A quieter square. It is fine, but it puts no pressure on Black.',
        Be3: 'Also playable. It defends d4 and watches the c5 pawn.',
      },
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6': {
      tag: 'development',
      why: 'Black develops the bishop to an active square and prepares to castle.',
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5': {
      tag: 'tempo',
      hint: 'Black\'s dark-squared bishop has just moved. If you capture the wing pawn now, it must move a second time to take back.',
      why: 'Now capture. The bishop has just moved, so it loses a move by recapturing, and Black is left with an isolated pawn on d5.',
      alt: { 'O-O': 'Castling first is fine and usually reaches the same position. Taking now makes sure the bishop loses a move.' },
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5': {
      tag: 'structure',
      why: 'Black recaptures. The bishop is active on c5, but the d5 pawn has no pawn neighbours to protect it.',
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O': {
      tag: 'king-safety',
      hint: 'Black has an isolated pawn and an active bishop pointing at your kingside. Make your king safe and free a rook for the open file.',
      why: 'Castle. Your king is safe and the rook can come to the open e-file.',
      wrong: {
        'Bxc6+': 'The pawn recaptures and now protects d5. You have repaired Black\'s structure and handed over the two bishops.',
      },
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7': {
      tag: 'development',
      why: 'Black develops the knight to e7, so that it supports the pinned knight on c6 and avoids a pin on the g5 square.',
    },
    'e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7 Nbd2': {
      tag: 'plan',
      hint: 'The square in front of Black\'s isolated pawn is the one to control. Start your last undeveloped minor piece on a route toward it.',
      why: 'The knight heads for b3, where it attacks the bishop and controls d4. Plant a knight on d4 in front of the isolated pawn, trade pieces, and the pawn becomes a lasting target.',
      deep: 'Play against an isolated pawn in three steps. Block it, trade the minor pieces, then attack it with the heavy pieces.',
    },
  },
};
