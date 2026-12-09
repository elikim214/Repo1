/** Defending the Italian Game as Black. Schema: see the comment at the top of qga.js. */
export default {
  id: 'italian-defense',
  title: 'Defending the Italian',
  side: 'black',
  family: 'Italian Game',
  icon: '♝',
  requires: ['italian'],
  tagline: 'Mirror the bishop, then hit the centre with ...d5.',
  bigIdea:
    "Against the Italian you put your own bishop on c5 and develop quickly. If White plays slowly, you tuck the bishop away on a7 and reach a safe, equal game. If White builds a pawn centre or gambits a pawn, you strike back with your d-pawn before the centre can roll over you.",
  lines: [
    {
      id: 'italian-defense-quiet',
      name: 'The Quiet Italian',
      goal: 'Develop soundly and give your bishop a safe home on a7.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7',
    },
    {
      id: 'italian-defense-centre-push',
      name: 'Meeting the Centre Push',
      goal: 'Break up the pawn centre with a check and the ...d5 strike.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O',
    },
    {
      id: 'italian-defense-evans',
      name: 'Evans Gambit, accepted safely',
      goal: 'Take the gambit pawn, then return the right pawn to finish development.',
      moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4 d5 exd5 Nxd5',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'White puts a pawn in the centre and opens lines for the queen and the light-squared bishop.',
    },
    'e4 e5': {
      tag: 'center',
      hint: 'White has claimed the centre with a pawn. Take an equal share with a pawn of your own, and open lines for your pieces.',
      why: 'Take your share of the centre. The pawn controls d4 and f4 and frees your queen and dark-squared bishop.',
    },
    'e4 e5 Nf3': {
      tag: 'development',
      why: 'White develops a knight and attacks your e5 pawn.',
    },
    'e4 e5 Nf3 Nc6': {
      tag: 'defense',
      hint: 'Your centre pawn is attacked. Defend it by developing a queenside piece, not with another pawn move.',
      why: 'Defend the pawn by developing a piece. The knight also watches the d4 square.',
      wrong: {
        f6: 'It defends the pawn but opens the diagonal to your king. The knight takes e5 anyway, and if you recapture, the queen checks on h5 and wins the rook.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4': {
      tag: 'development',
      why: 'The Italian bishop. White aims at f7, the square next to your king that only the king defends.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5': {
      tag: 'development',
      hint: 'White is aiming at f7. Develop your own kingside piece to the matching diagonal, where it eyes f2 and discourages White\'s d-pawn.',
      why: 'Answer in kind. Your bishop takes the matching diagonal toward f2 and stops White from pushing d4 for free.',
      deep: 'Keeping the knight on g8 for one more move means your queen still guards g5, so White cannot start an early attack on f7 with the knight.',
      alt: { Nf6: 'The Two Knights Defence is sound, but it allows the knight jump to g5. Our repertoire avoids that with the bishop move.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3': {
      tag: 'center',
      why: 'White prepares to push the d-pawn and build a two-pawn centre, gaining time on your bishop.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6': {
      tag: 'development',
      hint: 'White spent a move on preparation and took away the natural defender of the e4 pawn. Develop with a threat against that pawn.',
      why: 'Develop and attack e4. White has taken the c3 square from the knight, so that pawn is awkward to defend.',
      deep: 'When your opponent spends a move on preparation, use it to create a threat. White now has to think about e4 before building the centre.',
      wrong: {
        d6: 'Too passive. White pushes the d-pawn, takes over the centre, and your bishop has to retreat with nothing to attack.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3': {
      tag: 'defense',
      why: 'White defends e4 and chooses the slow plan. The big central push is delayed until the pieces are out.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6': {
      tag: 'development',
      hint: 'Your e5 pawn could use solid support, and your queenside bishop is still shut in. One quiet pawn move fixes both.',
      why: 'Support the e5 pawn and open the diagonal for your light-squared bishop. Your position has no weaknesses.',
      alt: {
        'O-O': 'Castling first is just as good. The moves can be played in either order.',
        a6: 'Making room for the bishop straight away is also fine.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O': {
      tag: 'king-safety',
      why: 'White castles and brings the rook toward the centre.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O': {
      tag: 'king-safety',
      hint: 'White\'s bishop has been staring at f7 and your king is still in the middle. Make the king safe and give f7 a second guard.',
      why: 'Castle. Your king is safe, and your rook now protects f7, the square White\'s bishop has been staring at.',
      alt: { a6: 'Also good. Many players make room for the bishop before castling.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1': {
      tag: 'plan',
      why: 'White backs up the e4 pawn so the queenside knight can travel to d2, f1 and g3.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6': {
      tag: 'defense',
      hint: 'White\'s plans gain time by pushing pawns at your bishop on c5. Prepare a safe retreat for it before those pushes come.',
      why: 'Make a retreat square on a7 for your bishop. If White pushes the b-pawn or the d-pawn, the bishop steps back and stays on its diagonal.',
      deep: 'This is prophylaxis. White\'s main plans gain time by attacking the bishop on c5, so you answer them before they are played.',
      alt: {
        a5: 'The modern choice. It also makes room on a7 and stops White\'s b-pawn. Both moves are good.',
        h6: 'A useful move that stops a pin on your knight. We secure the bishop first.',
      },
      wrong: {
        Ng4: 'Attacking f2 looks tempting, but White blocks your bishop by pushing the d-pawn, then chases the knight home with the h-pawn. You lose time and the centre.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3': {
      tag: 'defense',
      why: 'White tucks the bishop away too, so that your knight can never trade it off from a5.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7': {
      tag: 'plan',
      hint: 'White can still push the d-pawn and gain time on your most active piece. Step it back now to the shelter you prepared, staying on the same diagonal.',
      why: 'Step back before you are pushed. On a7 the bishop is safe and still hits f2. You are fully equal. Next come the h-pawn one square, rook to e8 and bishop to e6.',
      deep: 'Retreating a piece before it is attacked costs nothing later. White can now push the d-pawn without gaining any time.',
      alt: {
        Be6: 'Offering to trade bishops is fine as well. We retreat first so the centre push never comes with tempo.',
        h6: 'Also good. It stops the bishop pin on g5.',
      },
    },

    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4': {
      tag: 'center',
      why: 'White ignores the threat to e4 and pushes in the centre, attacking your bishop and your e5 pawn.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4': {
      tag: 'center',
      hint: 'White\'s pawn push attacks two of your men at once. Remove the attacker, and notice the check you will have afterwards.',
      why: 'Capture. You remove the attacker of your bishop, and you will have a check on b4 that stops the centre from advancing.',
      wrong: {
        Bb6: 'White takes on e5 and your knight is hit. If it grabs e4, the queen comes to d5, threatening mate on f7 and the knight together.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4': {
      tag: 'center',
      why: 'White recaptures and has the ideal pawn centre. Your bishop is attacked again.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+': {
      tag: 'tempo',
      hint: 'Your piece is attacked again and White\'s centre pawns want to roll forward. Do not just retreat. Can you move it with check?',
      why: 'Move the bishop with check. White must answer the check and has no time to push the centre pawns at your knights.',
      deep: 'An in-between check turns a retreat into a gain of time. Always look for one before moving an attacked piece backward.',
      wrong: {
        Bb6: 'A quiet retreat gives White a free hand. The d-pawn and e-pawn advance with tempo against both of your knights.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2': {
      tag: 'development',
      why: 'White blocks the check with the bishop and offers a trade.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+': {
      tag: 'development',
      hint: 'White has blocked the check and offers a trade. Accept it. The recapture pulls White\'s knight to a square where it does not control d5.',
      why: 'Trade bishops. White\'s knight is pulled to d2, where it does not control d5, and you are ready for your central strike.',
      alt: { Nxe4: 'A known line that also equalises after some tactics. Trading bishops is simpler and easier to remember.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2': {
      tag: 'development',
      why: 'White recaptures with the knight, developing and protecting the e4 pawn.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5': {
      tag: 'center',
      hint: 'White\'s pawn centre is about to advance. Hit it now with a pawn that attacks White\'s bishop and the e4 pawn at the same time.',
      why: 'The key move of the whole line. You attack the bishop and the e4 pawn together and break up White\'s centre before it advances.',
      deep: 'A pawn centre is strong only while it can move forward. Hit it with a pawn of your own before it gets going.',
      wrong: {
        d6: 'Too slow. White castles and keeps the perfect centre for free, and you have no targets to attack.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5': {
      tag: 'structure',
      why: 'White captures. The proud centre is now a single isolated pawn on d4.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5': {
      tag: 'structure',
      hint: 'White has captured in the centre. Recapture with a piece that can settle in front of White\'s isolated pawn, where no pawn can chase it.',
      why: 'Recapture with the knight. It sits on d5, directly in front of the isolated pawn, and no white pawn can ever chase it away.',
      deep: 'The square in front of an isolated pawn is the best outpost on the board. A knight there blocks the pawn and attacks in every direction.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3': {
      tag: 'attack',
      why: 'White attacks your d5 knight with queen and bishop, and the queen also looks at your b7 pawn.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7': {
      tag: 'defense',
      hint: 'White\'s queen and bishop both attack your centralised piece. Defend it once more, but keep your light-squared bishop at home guarding b7.',
      why: 'Defend the knight with the other knight. Your bishop stays on c8 to guard b7, and everything is protected.',
      alt: { Na5: 'Also good. It attacks the queen and bishop, and after a queen check on a4 the knight returns to c6. We keep it simple.' },
      wrong: {
        Be6: 'It defends the knight, but the bishop no longer guards b7, and the white queen takes that pawn.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O': {
      tag: 'king-safety',
      why: 'White castles and prepares to bring a rook to the open e-file.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O': {
      tag: 'king-safety',
      hint: 'White\'s rook is heading for the open file where your king still stands. Get the king to safety and you are fully equal.',
      why: 'Castle. You have full equality and the better pawn structure. Support the d5 knight with the c-pawn, trade pieces when you can, and the isolated pawn becomes a target.',
      deep: 'Against an isolated pawn, block it, trade the minor pieces, and only then attack it with rooks and queen.',
    },

    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4': {
      tag: 'tempo',
      why: 'The Evans Gambit. White offers a wing pawn to drag your bishop away and win time for building a centre.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4': {
      tag: 'material',
      hint: 'White offers a wing pawn to win time. It is safe to accept, so make White prove the attack is worth the material.',
      why: 'Take the pawn. It is safe to accept, and White now has to prove the attack is worth it.',
      deep: 'The classical answer to a gambit is to accept it, then give material back at the right moment to finish your development.',
      alt: { Bb6: 'Declining is perfectly sound and avoids the complications. Our repertoire takes the pawn and makes White work.' },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3': {
      tag: 'tempo',
      why: 'White attacks the bishop and prepares the central push with gain of time.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5': {
      tag: 'defense',
      hint: 'A pawn attacks your piece. Retreat along a diagonal to a square White\'s d-pawn cannot reach, where it still looks toward White\'s king.',
      why: 'Retreat along the diagonal. The bishop stays out of reach of the d-pawn and pins the c3 pawn once White pushes in the centre.',
      alt: {
        Be7: 'The safest modern retreat. It is fully playable. On a5 the bishop is more active.',
        Bc5: 'Playable too, but the bishop gets hit again when the d-pawn advances.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4': {
      tag: 'center',
      why: 'White strikes in the centre and threatens to take on e5, opening lines toward your king.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4': {
      tag: 'center',
      hint: 'White threatens to capture your centre pawn and open lines at your king. Capture first. White\'s c-pawn is pinned and cannot take back.',
      why: 'Capture. White cannot take back with the c-pawn, because your bishop pins it against the king.',
      wrong: {
        Nf6: 'White takes on e5 and attacks the knight. If it captures e4, the queen comes to d5 with threats of mate on f7 and against the knight.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O': {
      tag: 'king-safety',
      why: 'White castles, breaking the pin, and offers yet another pawn on c3 to speed up the attack.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7': {
      tag: 'development',
      hint: 'White offers another pawn, but your king is still in the middle. Do not grab. Develop a kingside piece where White\'s e-pawn cannot kick it.',
      why: 'Develop, do not grab. On e7 the knight cannot be kicked by the e-pawn, and it supports the freeing push of your d-pawn.',
      deep: 'In open positions, count developed pieces before pawns. One extra pawn is plenty. A second one costs moves you do not have.',
      alt: { d6: 'The other solid main line. It is fine. We prefer the knight move because it prepares the quick strike with the d-pawn.' },
      wrong: {
        dxc3: 'Too greedy. The white queen comes to b3 and hits f7, the e-pawn advances, and your king gets stuck in the centre under a fierce attack.',
        Nf6: 'The white bishop comes to a3 and stops you castling, and the e-pawn is ready to advance against your knight.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4': {
      tag: 'center',
      why: 'White regains one pawn and has a broad centre. The threat is to push the d-pawn and drive your knight away.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4 d5': {
      tag: 'center',
      hint: 'White\'s broad centre threatens to advance and drive your pieces back. Strike at it first with a pawn, before making your king safe.',
      why: 'Strike before White does. You attack the bishop and the e4 pawn, and after the trade your knight gets the d5 square.',
      deep: 'Returning a pawn to break the attacker\'s centre is the classic cure for a gambit. Here you do not even lose the pawn.',
      wrong: {
        'O-O': 'Natural, but too slow. White pushes the d-pawn, chases your knight from c6, and your pieces get badly cramped.',
      },
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4 d5 exd5': {
      tag: 'structure',
      why: 'White captures. The centre is gone, and only an isolated pawn on d4 remains.',
    },
    'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4 d5 exd5 Nxd5': {
      tag: 'plan',
      hint: 'White has captured in the centre. Take back with a minor piece, so that it blocks White\'s isolated pawn and you stay a pawn ahead.',
      why: 'Recapture with the knight. You are still a pawn ahead and your knight blocks the isolated pawn. Next play bishop to e6, and if a white bishop on a3 stops you castling, block it with your bishop on b4.',
    },
  },
};
