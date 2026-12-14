export default {
  id: 'kings-gambit-defense',
  title: "Defending the King's Gambit",
  side: 'black',
  family: "King's Gambit",
  icon: '♚',
  requires: ['kings-gambit'],
  tagline: 'Take the pawn, then give it back for free development.',
  bigIdea:
    "White's gambit only works if you cling to the extra pawn and fall behind in development. So you take on f4, then hit back in the centre with ...d5. You are happy to return the pawn, because in exchange your pieces come out fast and White's king stays a little airy.",
  lines: [
    {
      id: 'kings-gambit-defense-modern',
      name: 'Modern Defence, main line',
      goal: 'Return the pawn, castle, and reach an open position with the two bishops.',
      moves: 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4 c5',
    },
    {
      id: 'kings-gambit-defense-check',
      name: 'Modern Defence vs the bishop check',
      goal: 'Meet the check with ...c6 and keep the f4 pawn with active pieces.',
      moves: 'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6 d4 Bd6 O-O O-O',
    },
    {
      id: 'kings-gambit-defense-bishop',
      name: "Bishop's Gambit",
      goal: 'Blunt the bishop on c4 with ...c6 and ...d5 and hold the f4 pawn.',
      moves: 'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3 d5 exd5 cxd5 d4 Bd6',
    },
  ],
  notes: {
    e4: {
      tag: 'center',
      why: 'White puts a pawn in the centre and opens lines for the queen and the light-squared bishop.',
    },
    'e4 e5': {
      tag: 'center',
      why: 'Take your share of the centre. The pawn controls d4 and f4 and opens lines for your queen and dark-squared bishop.',
      hint: 'White has claimed part of the centre. Take an equal share with a pawn of your own, opening lines for two of your pieces.',
    },
    'e4 e5 f4': {
      tag: 'center',
      why: "The King's Gambit. White offers the f-pawn to pull your e-pawn out of the centre and to open the f-file for an attack on f7.",
    },
    'e4 e5 f4 exf4': {
      tag: 'material',
      why: "Take it. You win a pawn, and White's king has lost the pawn that shields it, so a queen check on h4 is now a real threat.",
      hint: 'White has offered a pawn and loosened the shelter of their own king. The offer is only dangerous if you fall behind later. Accept it.',
      deep: 'The classic advice is that the way to refute a gambit is to accept it. Take the material, then be ready to give it back at the right moment.',
      alt: {
        d5: 'The Falkbeer Countergambit, a respectable way to decline. Our repertoire takes the pawn first and plays this central break a move later.',
        Bc5: 'A sound way to decline, stopping White from castling. We prefer to accept, because it asks White harder questions.',
      },
      wrong: {
        f6: 'This loses at once. White takes on e5, and if you recapture, the queen checks on h5 and then takes on e5 with check, winning the rook on h8.',
        d6: 'Solid but passive. White keeps the centre and the open f-file for nothing, and your dark-squared bishop is shut in.',
      },
    },

    'e4 e5 f4 exf4 Nf3': {
      tag: 'development',
      why: 'White develops and stops your queen check on h4. The knight also prepares to push the d-pawn and win back f4.',
    },
    'e4 e5 f4 exf4 Nf3 d5': {
      tag: 'center',
      why: 'Strike in the centre at once. You open lines for your queen and bishop, and you are ready to return the pawn for quick development.',
      hint: 'White wants time to build a big centre. Do not sit on your extra pawn. Hit back in the middle with a pawn and open lines for your pieces.',
      deep: 'Meet a wing gambit with a blow in the centre. White wanted time to build a big centre, and this move takes that time away.',
      alt: {
        g5: 'The classical move, holding on to the pawn. It is good but leads to sharp positions with a lot to memorise. Our repertoire keeps it simple.',
      },
      wrong: {
        Bd6: 'This guards f4 but blocks your own d-pawn, so the bishop on c8 stays shut in. White builds a full centre and will gain time by pushing the e-pawn at your bishop.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5': {
      tag: 'material',
      why: 'White takes the pawn, hoping you recapture with the queen so a knight can attack her and gain time.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6': {
      tag: 'development',
      why: 'Develop and attack the d5 pawn. You will take it back with the knight, which then stands in the centre and guards f4.',
      hint: "Do not bring your queen out early to recapture. Develop a kingside piece that attacks White's advanced pawn, so you can win it back next move.",
      wrong: {
        Qxd5: 'The queen comes out too early. White develops the knight to c3 with an attack on her, and you lose time moving her again.',
      },
    },

    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4': {
      tag: 'development',
      why: 'White develops and protects the d5 pawn for the moment, while getting ready to castle.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5': {
      tag: 'material',
      why: 'Take the pawn back. Your knight is strong in the centre and it protects the pawn on f4, so you are still a pawn ahead.',
      hint: "White's advanced pawn can be won back now. Capture it with the piece that will stand well in the centre and still protect your extra pawn.",
      alt: {
        Bd6: 'Also playable, developing and guarding f4 before taking on d5. We take at once so the knight reaches the centre without delay.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O': {
      tag: 'king-safety',
      why: 'White castles. The rook now stands on the f-file behind the knight, aiming at your pawn on f4.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7': {
      tag: 'development',
      why: 'Develop and get ready to castle. On e7 the bishop blocks the open e-file, so a rook check there will not bother you.',
      hint: "The e-file is open and White's rook is already active, while your king is still in the middle. Develop modestly, so the file is blocked and the king can get safe next.",
      deep: 'When the centre is open and the enemy rook is already in play, a modest square that lets you castle next move beats an active square that does not.',
      wrong: {
        g5: 'Trying to keep the pawn. White trades on d5, gains time on your queen with the knight, and attacks an uncastled king with every piece developed.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4': {
      tag: 'center',
      why: 'White takes the centre and opens the diagonal for the bishop on c1, which now attacks the f4 pawn.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O': {
      tag: 'king-safety',
      why: 'Castle. Your king is safe and your development is nearly complete. The f4 pawn will probably fall, but you have had full value for it.',
      hint: 'Your extra pawn is under attack, but do not weaken your kingside to keep it. Your king is still in the middle. Make it safe first.',
      deep: 'Know when to stop defending a gambit pawn. It has already bought you easy development, so do not weaken your king to keep it.',
      alt: {
        Be6: 'Also good, supporting the knight so that a trade on d5 can be met with the bishop. Castling first is the simpler path.',
      },
      wrong: {
        g5: 'This holds f4 but wrecks your own kingside. White trades on d5 and brings the knight to c3 with tempo, and your king has nowhere safe to go.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5': {
      tag: 'tactic',
      why: 'White gives up the bishop for your knight, because that knight was the only defender of the f4 pawn.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5': {
      tag: 'material',
      why: 'Recapture with the queen. She is well placed in the centre, and you now own the two bishops in an open position.',
      hint: 'White has traded off your centralised piece. Recapture, and you keep a strong central presence and the two bishops in an open position.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4': {
      tag: 'material',
      why: 'White wins the pawn back, and the bishop on f4 now attacks your pawn on c7.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4 c5': {
      tag: 'center',
      why: "Move the pawn out of danger and attack White's last centre pawn. Material is level and you have the bishop pair. Next develop the knight to c6 and the bishop to g4, adding pressure on d4.",
      hint: "White's new arrival attacks a pawn on your queenside. Do not defend passively. Move that pawn out of danger so that it attacks White's last centre pawn.",
      deep: 'The best way to defend a pawn is often to move it with a threat. Bishops need open lines, and this move starts to clear them.',
      wrong: {
        c6: 'It saves the pawn but is passive. White brings the knight to c3 with tempo on your queen and keeps a comfortable centre. Defend by attacking instead.',
      },
    },

    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+': {
      tag: 'tempo',
      why: 'White checks first. The idea is to keep the d5 pawn a bit longer by making you block before you can take it.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6': {
      tag: 'tempo',
      why: 'Block with the pawn. It attacks the bishop and the d5 pawn together, and if White takes on c6 your knight recaptures and develops for free.',
      hint: 'You are in check. Block with a pawn that attacks two White units at once, even though it offers your extra pawn back in return for fast development.',
      deep: 'You are offering a pawn back for time. In open positions with kings still in the middle, one extra developed piece is often worth more than a pawn.',
      alt: {
        Bd7: 'A quieter way to block, offering a trade of bishops. It is fine. We prefer the pawn move because it speeds up your development.',
      },
      wrong: {
        Nbd7: 'The knight blocks your own bishop and queen. White supports the d5 pawn with the c-pawn and you never get it back comfortably.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6': {
      tag: 'material',
      why: 'White takes, so material is level again, but the capture helps your knight come out.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6': {
      tag: 'development',
      why: 'Recapture with the knight. You develop a piece, block the bishop, and keep your queenside pawns in good shape.',
      hint: "You have a choice of recaptures. Pick the one that develops a new piece, shuts off White's bishop, and keeps your queenside pawns healthy.",
      alt: {
        bxc6: 'Also played. It gains time on the bishop but leaves the c-pawn isolated. We choose the knight because development matters most here.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6 d4': {
      tag: 'center',
      why: 'White takes the centre and opens the diagonal of the bishop on c1 to attack your f4 pawn.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6 d4 Bd6': {
      tag: 'defense',
      why: 'Develop the bishop to its most active square and protect the f4 pawn. That pawn keeps the white bishop on c1 shut in.',
      hint: 'White has just opened a line to attack your extra pawn on f4. Develop a kingside piece to an active square where it also guards that pawn.',
      wrong: {
        Be7: 'This develops but leaves the f4 pawn hanging. White takes it with the bishop and has a free game with the better centre.',
      },
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6 d4 Bd6 O-O': {
      tag: 'king-safety',
      why: 'White castles and puts the rook on the f-file. A rook check on the open e-file is now possible.',
    },
    'e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bb5+ c6 dxc6 Nxc6 d4 Bd6 O-O O-O': {
      tag: 'king-safety',
      why: 'Castle before anything else. Your king is safe, every minor piece but one is out, and the f4 pawn still cramps White. Next play the bishop to g4 and pile up on d4.',
      hint: "White's rook could soon give check on the open e-file, and your king is still standing on it. Get the king to safety before you start any active play.",
      deep: "White's only real trump is the d4 pawn, and it is also a target. Pin the knight that defends it and bring a rook or the queen to bear on it.",
      wrong: {
        Bg4: 'A good move one turn too early. White checks with the rook on e1. Your best choices are to move the king and lose castling, or to block with the bishop from d6 and drop the f4 pawn.',
      },
    },

    'e4 e5 f4 exf4 Bc4': {
      tag: 'development',
      why: "The Bishop's Gambit. White aims at f7 straight away and accepts that the king may have to move after a queen check.",
    },
    'e4 e5 f4 exf4 Bc4 Nf6': {
      tag: 'development',
      why: 'Develop and attack the e4 pawn. The knight also supports the push of your d-pawn, which will shut out the bishop on c4.',
      hint: "A queen check is tempting but would only get your queen chased. Develop calmly instead, with a piece that attacks White's unguarded centre pawn.",
      deep: 'A check is only worth giving if it improves your position. Here calm development makes White solve problems, while the queen check would only expose your queen.',
      wrong: {
        'Qh4+': 'Tempting, since the king must go to f1. But your queen is then chased by the knight coming to f3, and White gets that development for free.',
      },
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3': {
      tag: 'development',
      why: 'White protects the e4 pawn and adds a second piece watching the d5 square.',
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6': {
      tag: 'center',
      why: 'Prepare the d-pawn push. With the c-pawn behind it you can recapture on d5 with a pawn, and White\'s bishop will be hitting a wall.',
      hint: "You want a pawn in the centre to blunt White's bishop, but that square is guarded twice. Prepare the push with a quiet pawn move, so you can recapture with a pawn.",
      deep: 'An active enemy bishop is best answered with a protected pawn on its diagonal. One quiet preparatory move makes the central break much stronger.',
      wrong: {
        d5: 'Too soon. White captures and you cannot safely take back, because d5 is guarded by both bishop and knight. You have returned your extra pawn for nothing. Prepare the break with the c-pawn.',
      },
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3': {
      tag: 'defense',
      why: 'White steps the bishop back in advance, so that your d-pawn will not gain a tempo by attacking it.',
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3 d5': {
      tag: 'center',
      why: 'Now the break. You take over the centre, open the diagonal for the bishop on c8, and block the white bishop on b3.',
      hint: "The preparation is done. Now carry out the central pawn break, which takes over the centre, frees your queenside pieces and blocks White's bishop.",
      wrong: {
        Bb4: 'This leaves the centre to White. The e-pawn pushes forward and attacks your knight, and you are the one being driven back.',
      },
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3 d5 exd5': {
      tag: 'material',
      why: 'White trades pawns in the centre, hoping to turn your d-pawn into a target for the bishop and the knight.',
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3 d5 exd5 cxd5': {
      tag: 'structure',
      why: 'Recapture with the pawn. It keeps a strong pawn on d5 that blocks the bishop, and it clears c6 for your knight.',
      hint: "You have a choice of recaptures. Choose the one that keeps a solid pawn in the centre, blocking White's bishop on b3, and frees a square for your queenside development.",
      wrong: {
        Nxd5: 'This reopens the diagonal for the bishop on b3. White can also check with the queen on e2, which is awkward to meet.',
      },
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3 d5 exd5 cxd5 d4': {
      tag: 'center',
      why: 'White fixes your d-pawn in place and opens the diagonal so the bishop on c1 can attack f4.',
    },
    'e4 e5 f4 exf4 Bc4 Nf6 Nc3 c6 Bb3 d5 exd5 cxd5 d4 Bd6': {
      tag: 'defense',
      why: 'Protect the f4 pawn and develop. You are a pawn up, the white bishop on b3 is blunted, and you castle next. Then bring the knight to c6 and the bishop to e6.',
      hint: "White's last move opened a line toward your extra pawn on f4. Develop a kingside piece where it protects that pawn, so your king can get safe next.",
      deep: 'Your d-pawn is isolated, but it is well defended and it shuts out White\'s best piece. A weakness that cannot be attacked is not really a weakness.',
      wrong: {
        Bb4: 'Pinning the knight looks active, but it abandons f4. White takes the pawn with the bishop and the material is level again.',
      },
    },
  },
};
