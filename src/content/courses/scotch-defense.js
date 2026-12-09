/** Course schema: see the comment at the top of qga.js. */
export default {
  id: 'scotch-defense',
  title: 'Defending the Scotch (and the Scotch Gambit)',
  side: 'black',
  family: 'Scotch Game',
  icon: '♞',
  requires: ['scotch'],
  tagline: 'Meet the open centre with active pieces, and the gambit with a counter-strike.',
  bigIdea:
    "You have played the Scotch as White, so you know what White wants: open lines and quick development. As Black you answer in kind. Against the Scotch Game you develop the bishop to c5 and keep hitting the knight on d4. Against the Scotch Gambit you develop the knight to f6 and strike back in the centre with the d-pawn.",
  lines: [
    {
      id: 'scotch-defense-zwischenzug',
      name: 'The Queen Zwischenzug',
      goal: 'Answer the knight trade on c6 with a mate threat before you recapture.',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2 dxc6 Nc3 Be6',
    },
    {
      id: 'scotch-defense-classical',
      name: 'Classical Main Line',
      goal: 'Keep up the pressure on d4 and e4 and reach a solid, active setup.',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6',
    },
    {
      id: 'scotch-defense-nb3',
      name: 'The Knight Retreat (Nb3)',
      goal: 'Keep your bishop on its best diagonal and develop without weaknesses.',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 d6 Qe2 Nge7 Be3 O-O',
    },
    {
      id: 'scotch-defense-gambit',
      name: 'Scotch Gambit',
      goal: 'Hit back in the centre with the d-pawn and come out with the bishop pair.',
      moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O Bc5',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'White puts a pawn in the centre and opens lines for the queen and the light-squared bishop.',
    },
    'e4 e5': {
      tag: 'center',
      hint: "White has taken space in the centre. Take an equal share with a pawn of your own and stop White's pawn from marching on.",
      why: "Take your share of the centre. The pawn controls d4 and f4 and stops White's pawn from advancing.",
    },
    'e4 e5 Nf3': {
      tag: 'development',
      why: 'White develops the knight and attacks your e5 pawn.',
    },
    'e4 e5 Nf3 Nc6': {
      tag: 'defense',
      hint: 'White is attacking your centre pawn. Defend it with a developing move, not with a pawn move that would loosen your king.',
      why: 'Defend the pawn with a developing move. The knight also watches d4, the square White wants to use.',
      wrong: {
        f6: 'It guards the pawn but opens the diagonal to your king. White can sacrifice the knight on e5 and follow with a queen check on h5.',
      },
    },
    'e4 e5 Nf3 Nc6 d4': {
      tag: 'center',
      why: 'The Scotch. White attacks your e5 pawn a second time and wants to open the centre at once.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4': {
      tag: 'material',
      hint: 'Your centre pawn is attacked twice and is awkward to defend. Do not prop it up. Remove the attacker and make White spend time winning the pawn back.',
      why: "Take the pawn. You remove White's attacker and make White spend a move winning the pawn back.",
      deep: 'When a centre pawn is attacked and cannot be held comfortably, capturing is usually better than defending. You give up the centre, but you gain time.',
      wrong: {
        d6: 'Too passive. White trades pawns on e5 and then queens on d8, and you lose either the right to castle or the e5 pawn.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4': {
      tag: 'center',
      why: 'White recaptures and puts the knight in the middle of the board. This is the main line of the Scotch Game.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5': {
      tag: 'development',
      hint: "White's knight sits in the centre, defended only by the queen. Develop a kingside piece so that it is attacked a second time.",
      why: 'Develop the bishop with a threat. The knight on d4 is now attacked twice, so White must deal with it immediately.',
      deep: 'The best developing moves carry a threat. The opponent has to react, and you get your next move for free.',
      alt: {
        Nf6: 'The other main defence, which you met from the White side. It is just as good. Our repertoire uses the bishop move because the plans are easier to follow.',
      },
      wrong: {
        Nxd4: "You saw this as White. The queen recaptures in the centre and no knight is left to chase her away.",
      },
    },

    // The Queen Zwischenzug
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6': {
      tag: 'structure',
      why: 'White trades knights and expects you to recapture. Either pawn capture would leave you with a small problem.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6': {
      tag: 'tactic',
      hint: "Do not recapture automatically. White's f2 pawn is guarded only by the king. Can you make a mating threat that also attacks the piece you want to win back?",
      why: 'Do not recapture yet. The queen threatens checkmate on f2, and she also attacks the knight on c6, so you will win it back next move.',
      deep: 'This is an in-between move. Before making an automatic recapture, look for a check or a threat that the opponent must answer first.',
      wrong: {
        dxc6: 'White trades queens on d8 and your king has to recapture. You lose the right to castle for nothing.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2': {
      tag: 'defense',
      why: 'White guards f2 with the queen. It stops the mate, but the queen now blocks the bishop on c1.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2 dxc6': {
      tag: 'development',
      hint: 'The mate threat has been parried, so now collect the piece White left in your camp. Recapture in the way that opens lines for your undeveloped pieces.',
      why: 'Now take the knight. Capturing with the d-pawn opens the diagonal for your light-squared bishop and the d-file for a rook, aimed at the white queen.',
      deep: 'The usual rule is to capture toward the centre. Break it when the other capture gives your pieces open lines and a lead in development.',
      alt: {
        bxc6: 'Playable, and it keeps your pawns closer to the centre. We take with the d-pawn because your pieces come out faster.',
      },
      wrong: {
        'Qxf2+': 'The f2 pawn is defended. After the queens come off and you take again with the bishop, the king captures it and you are a bishop down for a pawn.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2 dxc6 Nc3': {
      tag: 'development',
      why: 'White develops the knight and guards the e4 pawn, hoping to untangle with the bishop and queen later.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6 Qd2 dxc6 Nc3 Be6': {
      tag: 'development',
      hint: "Your queenside pieces are still at home and the d-file points at White's queen. Develop so your king can go to the queenside and a rook lands on that file.",
      why: 'Develop the bishop and clear the way to castle queenside. Your rook will land on the d-file facing the white queen, and the knight comes to e7. You are ahead in development with the bishop pair.',
    },

    // Classical Main Line
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3': {
      tag: 'development',
      why: 'White defends the knight with the bishop and sets a trap: trading knights on c6 would uncover an attack on your bishop on c5.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6': {
      tag: 'attack',
      hint: "White threatens to trade on c6 and uncover an attack on your bishop. Add a third attacker to White's central knight so that the trade no longer works.",
      why: 'Add a third attacker to the d4 knight. The queen also answers the threat: if White trades knights on c6, you take the bishop on e3 first.',
      wrong: {
        Nf6: 'It walks into the trap. White trades knights on c6 and then takes your undefended bishop on c5, winning a piece.',
        Nxd4: 'After the bishops come off as well, the white queen sits on d4, attacks your g7 pawn, and no knight is left to chase her.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3': {
      tag: 'defense',
      why: 'White supports the knight with a pawn, so d4 is now defended three times against your three attackers.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7': {
      tag: 'development',
      hint: 'Your kingside is not finished, so your king cannot get safe yet. Bring out the last minor piece without blocking your queen, and keep the d-pawn push in mind.',
      why: 'Develop the last knight. On e7 it does not block your queen, it backs up the knight on c6, and it supports a later push of the d-pawn.',
      wrong: {
        Nxd4: "It gives White a perfect centre. The c-pawn recaptures and attacks your bishop, and White has pawns on d4 and e4 with gain of time.",
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4': {
      tag: 'development',
      why: 'White puts the bishop on its most active diagonal, aiming at f7 and making your d-pawn break harder.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5': {
      tag: 'tempo',
      hint: "White's bishop on c4 is active, but nothing stops you from attacking it. Hit it with a piece to gain time, and keep an eye on the g4 square.",
      why: 'Attack the bishop with your knight. It must move again, and your knight now looks at g4, where it could trade off the bishop on e3.',
      alt: {
        'O-O': 'Castling is fine too and often leads to similar positions. We play the knight move because it gains time on the bishop.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2': {
      tag: 'defense',
      why: 'White retreats to keep the bishop and to guard the g4 square. White hopes to chase your knight later with the f-pawn.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6': {
      tag: 'attack',
      hint: "White's pawns on e4 and g2 are both tender. Find a move that attacks the two of them at once and gets off the f-file before White's f-pawn advances.",
      why: 'Move the queen to attack two pawns, e4 and g2. White cannot hold both in comfort, and your queen gets off the f-file before the f-pawn advances.',
      deep: 'A double attack does not have to win material to be useful. Forcing the opponent to choose often gets you a concession.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O': {
      tag: 'king-safety',
      why: 'White castles to protect g2 and leaves the e4 pawn as bait.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6': {
      tag: 'plan',
      hint: "White's e4 pawn is bait while your king is still in the middle. Ignore it. A quiet pawn move can protect two of your pieces and free your last bishop.",
      why: 'Leave the bait alone. The pawn move protects your bishop on c5 and your knight on e5 and frees the light-squared bishop. Castle next. You have a solid position with active pieces and lasting pressure on e4.',
      deep: 'Finish your development before you cash in. A pawn that is weak now will usually still be weak after you have castled.',
      wrong: {
        Qxe4: "Too greedy with your king still in the centre. White's knights come to d2 and b5 with gain of time, hitting your queen, your bishop on c5 and the c7 pawn.",
      },
    },

    // The Knight Retreat
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3': {
      tag: 'tempo',
      why: 'White moves the knight out of the attack and hits your bishop. The knight is safer on b3 but less active than in the centre.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6': {
      tag: 'development',
      hint: 'One of your pieces is attacked and has to move. Retreat it, but keep it on the same diagonal, still aiming at f2.',
      why: 'Step back one square and stay on the same diagonal. The bishop still aims at f2, and a later trade on b6 would open the a-file for your rook.',
      alt: {
        'Bb4+': 'A known alternative that provokes the c-pawn forward before retreating. Our repertoire keeps the bishop on the long diagonal.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3': {
      tag: 'development',
      why: 'White develops the knight, protects e4, and eyes the d5 square.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 d6': {
      tag: 'center',
      hint: "Your light-squared bishop is shut in, and White's e-pawn could advance and disturb your pieces. One modest pawn move solves both problems.",
      why: "Open the diagonal for your light-squared bishop and take control of e5, so White's e-pawn cannot advance and disturb your pieces.",
      alt: {
        Nf6: 'Also a main move. We set up with the pawn on d6 and the knight on e7, which avoids a pin from the bishop on g5.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 d6 Qe2': {
      tag: 'plan',
      why: 'White clears the back rank. The plan is to bring the bishop to e3 and castle queenside.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 d6 Qe2 Nge7': {
      tag: 'development',
      hint: "Your last kingside piece must come out, but the natural square invites a pin from White's bishop. Choose the square where it cannot be pinned.",
      why: 'Develop the knight to e7. It cannot be pinned there, it covers d5, and it leaves your f-pawn free to advance later.',
      deep: 'Choose a square for a piece by asking what the opponent can do to it there. A slightly modest square with no drawbacks often beats the natural one.',
      wrong: {
        Nf6: "Here it invites the bishop to g5. The pin is unpleasant, White's knight is ready to jump to d5, and White castles queenside with an attack.",
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 d6 Qe2 Nge7 Be3': {
      tag: 'development',
      why: 'White offers to trade the dark-squared bishops and gets ready to castle queenside.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nb3 Bb6 Nc3 d6 Qe2 Nge7 Be3 O-O': {
      tag: 'king-safety',
      hint: 'White is about to send the king to the queenside. Your king is still in the middle with nothing in its way. Get it safe first.',
      why: 'Castle. Your king is safe and your rook supports a push of the f-pawn against e4. If White takes on b6, recapture with the a-pawn and use the open a-file against a king castled queenside.',
      wrong: {
        Bxe3: "It brings White's queen to a better square for free. Let White make the trade, so that your a-pawn recaptures and opens a file for your rook.",
      },
    },

    // Scotch Gambit
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4': {
      tag: 'development',
      why: 'The Scotch Gambit. White leaves the pawn on d4 for now and develops the bishop toward f7 instead, playing for speed.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6': {
      tag: 'development',
      hint: "White has left the d4 pawn alone and is playing for speed. Develop with a counter-attack on White's e4 pawn, so White has no time for quiet moves.",
      why: 'Develop and counter-attack. The knight hits the e4 pawn, so White has no time to calmly win back d4 and castle.',
      alt: {
        Bc5: 'Sound, but it lets White choose between several sharp gambit lines. The knight move puts the question to White first.',
      },
      wrong: {
        'Bb4+': "The check only helps White. The c-pawn blocks with gain of time, and taking it opens more lines for White's pieces.",
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5': {
      tag: 'tempo',
      why: 'White pushes past and attacks your knight, hoping to drive it to a bad square.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5': {
      tag: 'center',
      hint: "Your knight is attacked, but White's bishop on c4 is not protected either. Do not retreat. Answer with a counter-threat in the centre.",
      why: "Do not move the knight. Strike back with the d-pawn and attack White's bishop. Now both sides have a piece hanging, and you have claimed the centre.",
      deep: 'The best answer to a threat is often a counter-threat of equal size. It keeps your pieces where they are and gains you a move.',
      alt: {
        Ne4: 'Playable, but the knight is less secure without the pawn on d5 behind it. The pawn move comes first in our repertoire.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5': {
      tag: 'tactic',
      why: 'White saves the bishop by pinning your knight on c6 to the king. Your knight on f6 is still attacked.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4': {
      tag: 'center',
      hint: 'The piece White attacked a move ago is still hanging. Move it now, to a central outpost that your d-pawn protects.',
      why: 'Now move the knight, and to the best square on the board. On e4 it is protected by the d5 pawn and looks into the white position.',
      wrong: {
        Bd7: 'It breaks the pin but forgets the other knight. White simply takes it on f6 with the pawn.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4': {
      tag: 'material',
      why: 'White wins the pawn back and attacks your pinned knight on c6 a second time.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7': {
      tag: 'defense',
      hint: 'Your pinned knight on c6 is now attacked twice. Find a developing move that defends it and breaks the pin at the same time.',
      why: 'Defend the knight and break the pin in one move. Your knight on c6 cannot take on d4 while it is pinned, so it needs support.',
      alt: {
        Bc5: 'A sharp alternative that counter-attacks d4 at once. It is good but needs exact knowledge. The bishop to d7 is the safe choice.',
      },
      wrong: {
        a6: 'There is no time for this. White takes on c6 with check, then the knight takes the pawn on c6 and attacks your queen. You are a pawn down.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6': {
      tag: 'structure',
      why: 'White gives up the bishop for your knight to double your pawns and to keep the knight on d4.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6': {
      tag: 'structure',
      hint: 'You must recapture. One way keeps both of your bishops and supports your centre pawn. The other lets White trade one off. Doubled pawns are a fair price.',
      why: 'Recapture with the pawn and keep both bishops. The c6 pawn supports d5, and the c-pawns can later advance to chase the knight.',
      deep: 'Doubled pawns are a fair price for the bishop pair in an open position, especially when the pawns guard central squares.',
      wrong: {
        Bxc6: 'White takes the bishop with the knight. You get the same doubled pawns, but without the bishop pair that makes up for them.',
      },
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O': {
      tag: 'king-safety',
      why: 'White castles and plans to push the f-pawn to drive your knight away from e4.',
    },
    'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O Bc5': {
      tag: 'development',
      hint: "Your kingside is the last part of your army still at home. Develop to the most active diagonal, pressing on White's knight in the centre.",
      why: 'Develop the bishop to its most active square, pressing on the d4 knight. Castle next. If the f-pawn attacks your knight, retreat it to g5. You have the bishop pair and a strong centre.',
      alt: {
        Be7: 'A solid alternative that keeps the g5 square covered. We prefer the active square because it puts pressure on d4.',
      },
    },
  },
};
