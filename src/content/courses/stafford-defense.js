/** Schema: see the comment at the top of qga.js. */
const P = 'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6';
const MAIN = `${P} d3 Bc5 Be2`;

export default {
  id: 'stafford-defense',
  title: 'Refuting the Stafford Gambit',
  side: 'white',
  family: 'Stafford Gambit',
  icon: '♗',
  requires: ['stafford'],
  tagline: 'Take the pawn, dodge the traps, keep the pawn.',
  bigIdea:
    "You have seen the Stafford from Black's side, so you know every trap is aimed at f2 or h2 and every one needs your help. Refuting it takes three calm moves: defend e4 with the d-pawn, put the bishop on e2 to guard g4, and block the bishop on c5 with pawns on c3 and d4. Do not castle early and do not pin the knight. Then you are simply a pawn up.",
  lines: [
    {
      id: 'stafford-defense-c3-d4',
      name: 'The c3 and d4 Refutation',
      goal: 'Meet the ...h5 attack by shutting the c5 bishop out with your pawns.',
      moves: `${MAIN} h5 c3 Ng4 d4`,
    },
    {
      id: 'stafford-defense-direct-ng4',
      name: 'The Direct ...Ng4',
      goal: 'Take the knight, defend f2 with the queen, and force the queens off.',
      moves: `${MAIN} Ng4 Bxg4 Qh4 Qf3 Bxg4 Qg3`,
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'Put a pawn in the centre. It claims space and opens lines for your queen and light-squared bishop.',
      hint: 'Nobody has touched the centre yet. Claim it with a pawn, and open lines for two of your pieces at the same time.',
    },
    'e4 e5': {
      tag: 'center',
      why: 'Black takes an equal share of the centre and opens lines for the queen and bishop.',
    },
    'e4 e5 Nf3': {
      tag: 'development',
      why: 'Develop the knight and attack the pawn on e5. Black has to respond to the threat.',
      hint: "Black's centre pawn has no defender yet. Develop a kingside piece so that it attacks that pawn.",
    },
    'e4 e5 Nf3 Nf6': {
      tag: 'development',
      why: 'Black does not defend e5 and attacks your e4 pawn instead. This is the Petrov Defence.',
    },
    'e4 e5 Nf3 Nf6 Nxe5': {
      tag: 'material',
      why: 'Take the pawn. Your knight is safe on e5, and if Black takes on e4 at once, your queen comes to e2 and wins material.',
      hint: 'Black ignored your threat and counterattacked instead. The pawn you were attacking is still undefended. Take what is offered.',
      alt: {
        Nc3: 'A solid move that defends e4 and avoids the gambit. Taking the pawn is the critical test, so we take it.',
      },
    },
    'e4 e5 Nf3 Nf6 Nxe5 Nc6': {
      tag: 'development',
      why: 'The Stafford Gambit. Black offers a trade of knights and stays a pawn down, hoping you will fall into one of the traps.',
    },
    [P.replace(' dxc6', '')]: {
      tag: 'material',
      why: 'Trade knights. You keep the extra pawn, and Black has to recapture with a pawn and damage the queenside structure.',
      hint: 'Black offers a trade and stays a pawn down. When you are ahead in material, exchanges help you. Do not retreat.',
      deep: 'When you are ahead in material, trades help you. Each exchange leaves the opponent with fewer pieces to attack with, and the extra pawn grows in value.',
      wrong: {
        Nf3: 'Retreating hands the pawn back. Black takes on e4 and has a free, equal game.',
      },
    },
    [P]: {
      tag: 'development',
      why: 'Black recaptures away from the centre to open the d-file and the diagonal for the bishop. Your e4 pawn is now attacked.',
    },
    [`${P} d3`]: {
      tag: 'defense',
      why: 'Defend the e4 pawn with a pawn. It is modest, but it gives Black nothing to attack, and your dark-squared bishop can now develop.',
      hint: "Your centre pawn is attacked. Defend it in the most solid way, with a pawn, and do not be tempted to chase Black's knight.",
      deep: 'Against a gambit, do not try to punish it, just stay solid. The player who gave up material has to prove something. You only have to finish developing.',
      alt: {
        Nc3: 'Also a good way to defend e4. It needs an exact follow-up with the pawn to h3, so our repertoire uses the simpler pawn move.',
      },
      wrong: {
        e5: 'It is tempting to chase the knight, but it jumps to e4. Then the natural pawn to d3 loses your queen to the bishop coming to c5 and a check on f2.',
      },
    },
    [`${P} d3 Bc5`]: {
      tag: 'attack',
      why: 'Black aims the bishop at f2, the square only your king defends. The knight wants to join in from g4.',
    },
    [MAIN]: {
      tag: 'development',
      why: 'The key move of the whole course. The bishop guards the g4 square, so a knight landing there can be captured, and it shields your king on the e-file.',
      hint: "Black's knight wants to jump to g4 and join the attack on f2. Develop a piece to a quiet square that guards that jump and shields your king.",
      deep: 'Develop with a purpose. Here the bishop is worth more on a quiet square that stops the opponent than on an active square that only looks good.',
      wrong: {
        Bg5: 'The pin is a famous blunder. Black takes on e4 with the knight anyway, and if you capture the queen, the bishop checks on f2 and the other bishop gives checkmate on g4.',
        Nc3: 'Natural, but it leaves g4 unguarded. The knight jumps in and attacks f2 twice, and you must give the pawn back to survive.',
      },
    },

    // ---- c3 and d4 ----
    [`${MAIN} h5`]: {
      tag: 'attack',
      why: 'Black supports the g4 square with the h-pawn. If the knight comes to g4 and you take it, the pawn recaptures and the rook on h8 gets an open file.',
    },
    [`${MAIN} h5 c3`]: {
      tag: 'plan',
      why: 'Prepare to play the pawn to d4. That will block the bishop on c5, the piece behind every threat to f2.',
      hint: "Every threat to f2 runs along the diagonal of Black's bishop. Start building a pawn chain that will shut that diagonal, and keep your king in the middle for now.",
      deep: 'Find the piece that makes the attack work and shut it out. A pawn chain on c3 and d4 does that for good, and it gains time by attacking the bishop.',
      wrong: {
        'O-O': 'Castling walks into the attack. The knight comes to g4, and if you chase it with the h-pawn, the queen lines up on h2 and the h-file opens with checkmate.',
        Bg5: 'The pin does nothing here. The black queen comes to d4, attacking f2 and b2 together, and you lose your extra pawn at least.',
      },
    },
    [`${MAIN} h5 c3 Ng4`]: {
      tag: 'attack',
      why: 'Black attacks f2 with the knight and the bishop. It looks dangerous, but you are exactly in time.',
    },
    [`${MAIN} h5 c3 Ng4 d4`]: {
      tag: 'center',
      why: 'Shut the door. The bishop no longer reaches f2, so your king can simply take a knight that lands there. If the queen comes to h4, the pawn to g3 chases her away, and if she drops back to f6, the pawn to f3 closes the file and attacks the knight. You have a pawn centre and an extra pawn.',
      hint: "Two black pieces attack f2 and it looks dangerous, but you prepared the answer last move. Block the bishop's diagonal with a pawn that also attacks the bishop.",
      deep: 'The best defence often gains time as well. This pawn blocks the diagonal and attacks the bishop, so Black must stop attacking and start retreating.',
      wrong: {
        h3: 'The knight ignores it and takes on f2, protected by the bishop. It forks your queen and rook.',
        'O-O': 'Too early. The queen comes to h4 with a threat of mate on h2. If you take the knight the h-file opens, and if you push the h-pawn, f2 collapses.',
        Bxg4: 'It removes the knight, but the h-pawn recaptures and the black rook gets the open file it wanted, pointing at h2. Block the bishop first.',
      },
    },

    // ---- Direct ...Ng4 ----
    [`${MAIN} Ng4`]: {
      tag: 'attack',
      why: 'Black jumps in at once and attacks f2 twice. Without a pawn on h5 to support it, the knight can just be taken.',
    },
    [`${MAIN} Ng4 Bxg4`]: {
      tag: 'material',
      why: 'Take the knight. This is why the bishop went to e2. Black will win the piece back, but the attacker that mattered most is gone.',
      hint: "Black's knight has jumped in with no pawn to support it, and you developed a piece to guard that very square. Remove the attacker.",
      wrong: {
        h3: 'The knight does not retreat. It takes on f2, protected by the bishop, and forks your queen and rook.',
        f3: 'This blocks nothing. The knight hops to f2 and forks your queen and rook.',
      },
    },
    [`${MAIN} Ng4 Bxg4 Qh4`]: {
      tag: 'tactic',
      why: 'A double attack. The queen threatens checkmate on f2 and also attacks your bishop on g4.',
    },
    [`${MAIN} Ng4 Bxg4 Qh4 Qf3`]: {
      tag: 'defense',
      why: 'One move answers both threats. Your queen guards f2 and protects the bishop on g4.',
      hint: 'You face two threats at once: checkmate on f2 and the loss of your loose piece. Look for a single move that answers both.',
      deep: 'When you face two threats, look for a single move that meets both. It usually exists, and finding it is most of what defending well means.',
      wrong: {
        Bf3: 'It saves the bishop and forgets the king. The queen takes on f2, supported by the bishop on c5, and that is checkmate.',
        Qe2: 'This guards f2 but leaves the bishop to its fate. Black captures it with an attack on your queen, and she has to retreat to a passive square. From f3 she covers both.',
      },
    },
    [`${MAIN} Ng4 Bxg4 Qh4 Qf3 Bxg4`]: {
      tag: 'material',
      why: 'Black wins the piece back and attacks your queen. The bishop on g4 is defended only by the queen on h4.',
    },
    [`${MAIN} Ng4 Bxg4 Qh4 Qf3 Bxg4 Qg3`]: {
      tag: 'plan',
      why: 'Offer the queen trade. Your queen is safe and f2 stays covered. If Black trades, you are a clean pawn up with no danger. If the queen retreats, the attack is over all the same. Develop, castle, and convert.',
      hint: "Your strongest piece is attacked, and what attacks it is defended. Step aside, keep f2 covered, and offer a trade that ends Black's attack.",
      deep: 'Trading queens is the simplest way to end an attack. Black gave up a pawn for threats against your king, and without queens there are no threats.',
      wrong: {
        Qxg4: 'A blunder. The bishop is protected by the queen on h4, which simply recaptures, and you have lost your queen for a bishop.',
      },
    },
  },
};
