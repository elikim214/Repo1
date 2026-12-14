/**
 * Course schema (every course file follows this shape):
 *  - side: the colour the player controls ('white' | 'black').
 *  - lines[].moves: space-separated SAN, exactly as chess.js prints it.
 *  - notes: keyed by the full move prefix. Each note explains ONE move:
 *      why   – plain-English reason (always shown and spoken; 1-2 sentences)
 *      tag   – one key of TAGS in src/domain/course.js
 *      hint  – strategy clue for the player's move that does not name the piece or the move
 *      deep  – optional "master's insight" shown at Club level and above
 *      alt   – optional { san: text } good alternatives (player moves only);
 *              accepted without penalty, then the player is asked for our move
 *      wrong – optional { san: text } tempting mistakes and why they fail
 */
export default {
  id: 'qga',
  title: "Queen's Gambit Accepted",
  side: 'white',
  family: "Queen's Gambit",
  icon: '♕',
  requires: [],
  tagline: 'Offer a wing pawn, take over the centre.',
  bigIdea:
    "The Queen's Gambit is not a real sacrifice. You offer the c-pawn to pull Black's d-pawn away from the centre. If Black takes, you calmly build a big centre, win the pawn back with your bishop, and enjoy free, active pieces.",
  lines: [
    {
      id: 'qga-greedy',
      name: 'The Greedy Pawn Trap',
      goal: 'Punish Black for trying to keep the extra pawn with ...b5.',
      moves: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3 Nc6 Qxc6+',
    },
    {
      id: 'qga-classical',
      name: 'Classical Main Line',
      goal: 'Reach the famous isolated queen pawn position with active pieces.',
      moves: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7 exd4 O-O Nc3',
    },
    {
      id: 'qga-e5',
      name: 'The Central Counter-Strike',
      goal: 'Handle the immediate ...e5 break and keep the initiative.',
      moves: 'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O O-O h3 Nc6 Nc3',
    },
    {
      id: 'qga-queenside',
      name: 'Queenside Expansion',
      goal: 'Meet ...a6 and ...b5 by retreating well and chipping at the pawns.',
      moves: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5 Bd3 Bb7 a4 b4 Nbd2',
    },
    {
      id: 'qga-c5',
      name: 'The Early ...c5',
      goal: 'Accept an isolated pawn in return for open lines and easy development.',
      moves: 'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6 Nf3 e6 O-O Nc6 Nc3',
    },
  ],
  notes: {
    d4: {
      tag: 'center',
      hint: 'Nothing stands in the centre yet. Claim it with a pawn, choosing the one that is already protected from behind.',
      why: 'Put a pawn in the centre. It claims space, controls e5 and c5, and opens lines for your queen and dark-squared bishop.',
      deep: 'Unlike the e4 pawn, the d4 pawn is protected by the queen from move one, which is why d4 openings tend to be slower and more strategic.',
      alt: { e4: "Also an excellent first move, but this course is about the Queen's Gambit, which starts with d4." },
    },
    'd4 d5': {
      tag: 'center',
      why: 'Black copies you and takes a fair share of the centre, stopping you from playing e4 for free.',
    },
    'd4 d5 c4': {
      tag: 'center',
      hint: 'Black has a pawn in the centre. Challenge it from the side with a pawn of your own, so your centre can grow.',
      why: "This is the Queen's Gambit. You attack Black's centre pawn from the side. If Black captures, their pawn leaves the centre and you get to build a big one with e4 or e3.",
      deep: 'It is called a gambit, but Black cannot really keep the pawn. Think of it as a trade: your wing pawn for their centre pawn.',
      alt: { Nf3: 'A solid developing move, and you can still play c4 next. We play c4 at once to pressure d5 immediately.' },
      wrong: {
        Nc3: 'Developing is natural, but the knight blocks your c-pawn. In queen-pawn openings the c-pawn must move first so it can fight for the centre.',
        e3: 'Too modest too early: it locks in your dark-squared bishop and puts no pressure on d5.',
      },
    },
    'd4 d5 c4 dxc4': {
      tag: 'material',
      why: "Black accepts the gambit and wins a pawn for now. The cost: Black's pawn has left the centre, and the pawn on c4 is hard to protect.",
    },
    'd4 d5 c4 dxc4 e3': {
      tag: 'development',
      hint: "Black's extra pawn is loose. Open a line so one of your pieces attacks it, while keeping your centre protected.",
      why: 'Simple and strong. The pawn supports d4 and opens the diagonal so your bishop attacks the c4 pawn. You will win it back next move.',
      deep: 'The move e4 grabs more space but allows ...e5 or ...Nf6 with counterplay against your centre. With e3 everything stays protected and Black gets no targets.',
      alt: {
        Nf3: 'The other main move. It stops ...e5 first and wins the pawn back a move later. Our repertoire uses e3 because it is easiest to remember.',
        e4: 'The ambitious choice, taking the whole centre. It is good, but sharper. We keep it simple with e3.',
      },
      wrong: {
        'Qa4+': 'This does win the pawn back, but the queen comes out early and Black gains time by attacking it while developing.',
        Nc3: 'Natural looking, but after ...a6 and ...b5 Black keeps the pawn and your knight gets kicked by ...b4.',
      },
    },
    'd4 d5 c4 dxc4 e3 b5': {
      tag: 'material',
      why: 'Black gets greedy and props up the extra pawn. This is the classic beginner mistake, because the pawn chain is shaky and Black has not developed a single piece.',
    },
    'd4 d5 c4 dxc4 e3 b5 a4': {
      tag: 'tactic',
      hint: "Black's extra pawn has exactly one protector. Do not attack the pawn, attack what holds it up.",
      why: 'Attack the protector. The b5 pawn is the only thing holding c4. If Black takes on a4 or lets you take on b5, the chain collapses.',
      deep: 'When a pawn chain is weak, attack its base. Here the base is b5, and a4 hits it before Black can support it comfortably.',
      wrong: {
        Bxc4: 'The pawn on c4 is protected by b5, so you would lose your bishop for a pawn. Undermine the protector first.',
        b3: 'This also attacks the chain, but a4 is stronger because it sets up a tactic on the long diagonal.',
      },
    },
    'd4 d5 c4 dxc4 e3 b5 a4 c6': {
      tag: 'defense',
      why: 'Black protects b5 with another pawn. It looks solid, but it opens the long diagonal toward the rook on a8.',
    },
    'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5': {
      tag: 'tactic',
      hint: 'Black has propped up the chain with one more pawn. Exchange pawns to drag that new supporter off the long diagonal.',
      why: 'Trade pawns to drag the c6 pawn away. Once it recaptures on b5, nothing will block the diagonal from f3 to a8.',
    },
    'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5': {
      tag: 'material',
      why: 'Black recaptures to keep the pawns together, and walks straight into the trap.',
    },
    'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3': {
      tag: 'trap',
      hint: "The long diagonal toward Black's corner has just opened and nothing on it is defended. Which of your pieces can get onto it at once?",
      why: 'The punchline. Your queen attacks the rook on a8 along the long diagonal, and Black cannot save it without giving up a piece.',
      deep: 'Pattern to remember: an undeveloped queenside plus an open long diagonal means the corner rook is a target. Always check Qf3 in these positions.',
      wrong: {
        Bxc4: 'Not yet. The pawn is still protected by b5. The queen move wins far more than a pawn.',
      },
    },
    'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3 Nc6': {
      tag: 'defense',
      why: 'Black blocks the diagonal with the knight, the only way to save the rook. But the knight has no real protection.',
    },
    'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3 Nc6 Qxc6+': {
      tag: 'material',
      hint: 'The piece Black used to block the diagonal has no protection at all. Collect it, and with check.',
      why: 'Take the knight with check. You are a full piece ahead after five minutes of play, all because Black tried to hold on to one pawn.',
    },

    'd4 d5 c4 dxc4 e3 Nf6': {
      tag: 'development',
      why: 'The sensible reply. Black gives the pawn back and develops a knight toward the centre instead.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4': {
      tag: 'development',
      hint: 'Black has stopped defending the extra pawn. Win it back with a piece that has not moved yet, so you develop at the same time.',
      why: 'Win the pawn back and develop at the same time. The bishop lands on an active diagonal aiming at f7, the weakest square in Black\'s camp.',
      alt: { Nf3: 'Fine too, the pawn is not running away. But taking now is simplest.' },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6': {
      tag: 'defense',
      why: 'Black blunts your bishop\'s diagonal toward f7 and opens the way for their own dark-squared bishop.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3': {
      tag: 'development',
      hint: 'Your kingside is still at home and your centre pawn needs support. Bring out a piece that guards it and clears the way for your king.',
      why: 'Develop the knight to its best square. It guards d4, eyes e5, and clears the way to castle.',
      wrong: {
        Nc3: 'Not bad, but get the kingside out first so you can castle. King safety comes before the queenside.',
      },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5': {
      tag: 'center',
      why: 'Black strikes at your d4 pawn. This is Black\'s main freeing move in the Queen\'s Gambit Accepted.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O': {
      tag: 'king-safety',
      hint: 'Your king is still in the middle and the pawn tension can wait. Make the king safe first.',
      why: 'Castle. Your king is safe and your rook joins the game. There is no need to resolve the pawn tension yet.',
      deep: 'Keeping the tension is a master habit: let the opponent be the one to release it. If Black takes on d4, you recapture with the e-pawn and free your bishop.',
      wrong: {
        dxc5: 'This lets Black trade queens and recapture with the bishop, developing for free. You give up your centre for nothing.',
      },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6': {
      tag: 'space',
      why: 'Black prepares ...b5 to chase your bishop and develop their own bishop to b7.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4': {
      tag: 'space',
      hint: 'Black wants to push a pawn to b5 and chase your bishop off its best diagonal. Make that advance cost a pawn.',
      why: 'Stop Black\'s plan cold. With your pawn on a4, the move ...b5 simply loses a pawn.',
      deep: 'The price is a small hole on b4 that a black knight may use. Chess is about trade-offs: you accept one weak square to keep your best bishop on its best diagonal.',
      alt: {
        Bb3: 'A good, calm alternative: step out of the way of ...b5 in advance.',
        Qe2: 'Also played, preparing Rd1. Our line plays a4 first.',
      },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6': {
      tag: 'development',
      why: 'Black develops and adds pressure on d4. The knight is also eyeing the b4 square you just weakened.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2': {
      tag: 'plan',
      hint: 'The d-file is about to open and your rook wants to be on it. Clear the square the rook needs, with a move that also backs a later central push.',
      why: 'Clear the d1 square for your rook. The queen is safe on e2 and supports a future e4 push.',
      deep: 'Rooks belong on files that are open or about to open. The d-file is about to open, so you make room for the rook before it happens.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4': {
      tag: 'structure',
      why: 'Black releases the tension, hoping to leave you with an isolated pawn on d4.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1': {
      tag: 'tempo',
      hint: 'Do not rush to recapture. Is there a useful move you can slip in first that pins the pawn you want to win back?',
      why: 'Do not recapture yet. The rook pins the d4 pawn against Black\'s queen, so you will win it back anyway, with your rook already on its best file.',
      deep: 'This is an in-between move. Before making the obvious recapture, ask whether a useful move can be slipped in first.',
      alt: { exd4: 'Recapturing straight away is fine. Rd1 first is a touch more precise.' },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7': {
      tag: 'development',
      why: 'Black cannot hold the d4 pawn, so they develop and get ready to castle.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7 exd4': {
      tag: 'structure',
      hint: 'Now take the pawn back. Choose the recapture that opens a diagonal for your shut-in bishop, even though it leaves a pawn on its own.',
      why: 'Recapture with the pawn. You now have an isolated queen pawn, but it frees your dark-squared bishop and gives your knights the e5 outpost.',
      deep: 'The isolated pawn is a weakness in the endgame and a strength in the middlegame. With it you must play actively: attack the king, and look for the d5 push.',
      alt: { Nxd4: 'Playable, but it trades pieces and gives up the active play the pawn recapture offers.' },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7 exd4 O-O': {
      tag: 'king-safety',
      why: 'Black castles. Their plan is to blockade your pawn by putting a knight on d5.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7 exd4 O-O Nc3': {
      tag: 'development',
      hint: 'One minor piece is still on its starting square. Bring it out where it fights for d5, the square in front of your isolated pawn.',
      why: 'Bring out the last knight. It fights for d5 and supports a future d5 break. Every one of your pieces is now aimed at the centre.',
      deep: 'Next come Bg5 and Ne5. You have reached one of the most studied positions in chess, and it is your side that has the easier, more active game.',
    },

    'd4 d5 c4 dxc4 e3 e5': {
      tag: 'center',
      why: 'Black hits back in the centre at once, hoping to trade pawns and free both bishops.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4': {
      tag: 'development',
      hint: "Black's central pawn is bait: taking it lets the queens come off and strands your king. Win back your gambit pawn instead, developing as you do.",
      why: 'Ignore the bait and take your pawn back with development. Your bishop now stares at f7.',
      wrong: {
        dxe5: 'This lets Black trade queens on d1. You lose the right to castle and Black keeps the c4 pawn for a while.',
      },
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4': {
      tag: 'structure',
      why: 'Black trades in the centre to give you an isolated pawn.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4': {
      tag: 'structure',
      hint: 'You must take back in the centre. Keep the queens on the board and choose the recapture that opens lines for your undeveloped pieces.',
      why: 'Recapture with the pawn. It opens the e-file and the diagonal for your dark-squared bishop, so all your pieces come out fast.',
      wrong: {
        Qxd4: 'Black trades queens and the game goes flat. Keep the queens on: your active pieces want a middlegame.',
      },
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6': {
      tag: 'development',
      why: 'Black develops and takes control of d5, the square in front of your isolated pawn.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3': {
      tag: 'development',
      hint: 'Your centre pawn stands alone and your kingside is undeveloped. One natural developing move protects the pawn and brings your king closer to safety.',
      why: 'Develop, protect d4, and get ready to castle. Simple moves are best when you lead in development.',
      alt: { Nc3: 'Also good. We play the kingside knight first so that castling comes sooner.' },
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6': {
      tag: 'development',
      why: 'Black puts the bishop on an active square and prepares to castle.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O': {
      tag: 'king-safety',
      hint: 'The e-file is wide open and your king is standing on it. Get the king off that file before doing anything else.',
      why: 'Castle before doing anything else. The e-file is open, and a king left on it would be a target.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O O-O': {
      tag: 'king-safety',
      why: 'Black castles too. Now watch for ...Bg4, which would pin your knight, the defender of d4.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O O-O h3': {
      tag: 'defense',
      hint: 'Black would love to pin the piece that defends your centre pawn. Take away the square Black needs for that, with a quiet pawn move.',
      why: 'A small move with a big purpose. It stops ...Bg4, so your knight stays free to defend d4 and jump to e5.',
      deep: 'This is prophylaxis: ask what your opponent wants to do, and stop it before it happens. Strong players do this constantly.',
      alt: { Nc3: 'Developing is fine too, and after ...Bg4 you can still play h3. Stopping the pin first is cleaner.' },
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O O-O h3 Nc6': {
      tag: 'development',
      why: 'Black develops the last minor piece toward the centre and pressures d4.',
    },
    'd4 d5 c4 dxc4 e3 e5 Bxc4 exd4 exd4 Nf6 Nf3 Bd6 O-O O-O h3 Nc6 Nc3': {
      tag: 'development',
      hint: 'Black is adding pressure to your isolated pawn and one of your minor pieces is still at home. Finish developing, toward the centre.',
      why: 'Finish developing. Next comes Bg5 to pin the knight, and Re1 to take the open file. You have the more active position.',
    },

    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6': {
      tag: 'space',
      why: 'Black prepares ...b5 straight away, to gain queenside space and develop the bishop to b7.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O': {
      tag: 'king-safety',
      hint: 'Black is getting ready to chase your bishop with a pawn, but the bishop can simply step back later. Use this move to make your king safe.',
      why: 'Castle first. Your bishop can step back when it is attacked, and your king is already safe.',
      alt: { a4: 'Stopping ...b5 at once is also good. Here we let Black play it and attack the pawns afterwards.' },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5': {
      tag: 'space',
      why: 'Black gains space with tempo by attacking your bishop.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5 Bd3': {
      tag: 'plan',
      hint: "A protected pawn is attacking one of your pieces, so it must move. Pick the retreat that points at Black's kingside and backs up a central pawn push.",
      why: 'Retreat to the diagonal that points at Black\'s kingside. From d3 the bishop also supports the e4 push.',
      alt: { Bb3: 'Also a fine square, keeping an eye on e6 and d5.' },
      wrong: {
        'Bxb5+': 'The pawn is protected. You would give up a bishop for two pawns and lose your attacking chances.',
      },
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5 Bd3 Bb7': {
      tag: 'development',
      why: 'Black puts the bishop on the long diagonal, where it watches e4.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5 Bd3 Bb7 a4': {
      tag: 'structure',
      hint: "Black's queenside pawns have run forward. Poke at the front one with a pawn of your own: if it moves on, it leaves a fine square behind.",
      why: 'Challenge the advanced pawns. Black must either push, leaving the c4 square for your knight, or let you open the a-file.',
      deep: 'Pawns that advance leave weak squares behind them. Black gained space with ...b5; now you make them pay for it.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5 Bd3 Bb7 a4 b4': {
      tag: 'space',
      why: 'Black pushes past, keeping the pawns together but giving up control of c4.',
    },
    'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 a6 O-O b5 Bd3 Bb7 a4 b4 Nbd2': {
      tag: 'plan',
      hint: "Black's pawn push just gave up control of c4, a lovely square. Start a piece on its way there, by a route the advanced pawn does not cover.",
      why: 'The knight heads for c4, the lovely square Black just gave away, and it supports the e4 push as well.',
      deep: 'Notice the knight goes to d2, not c3, because c3 is controlled by the b4 pawn. Always develop toward squares your pieces can actually use.',
    },

    'd4 d5 c4 dxc4 e3 c5': {
      tag: 'center',
      why: 'Black attacks d4 immediately, before developing.',
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4': {
      tag: 'development',
      hint: 'Black attacks your centre before developing anything. Do not be distracted: win your pawn back with a piece that has not moved yet.',
      why: 'Take the pawn back and develop. If Black captures on d4 you recapture with the e-pawn and open lines for your pieces.',
      wrong: {
        dxc5: 'Black trades queens on d1 and you lose castling rights. Keep developing instead.',
      },
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4': {
      tag: 'structure',
      why: 'Black trades to give you an isolated pawn on d4.',
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4': {
      tag: 'structure',
      hint: 'Take back in the centre, but keep the queens on. One recapture frees your shut-in bishop and gives you a half-open file.',
      why: 'Recapture with the pawn. Your dark-squared bishop is freed and you get the half-open e-file.',
      wrong: {
        Qxd4: 'Black trades queens and your lead in development disappears. Active pieces need queens on the board.',
      },
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6': {
      tag: 'development',
      why: 'Black develops and aims to plant a piece on d5, in front of your pawn.',
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6 Nf3': {
      tag: 'development',
      hint: 'Black is aiming at your isolated pawn and your kingside is still at home. Develop the piece that defends the pawn and can later use the outpost it supports.',
      why: 'Develop and defend d4. The knight will later jump to e5, the outpost your isolated pawn supports.',
      alt: { Nc3: 'Also good. Kingside first means castling sooner.' },
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6 Nf3 e6': {
      tag: 'defense',
      why: 'Black shuts your bishop\'s diagonal to f7 and lets their own bishop out.',
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6 Nf3 e6 O-O': {
      tag: 'king-safety',
      hint: "Black has shut your bishop's diagonal, so there is nothing to attack yet. Your king is still in the middle: tuck it away and bring a rook into play.",
      why: 'Castle. Your king is safe and the rook is ready to come to e1.',
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6 Nf3 e6 O-O Nc6': {
      tag: 'development',
      why: 'Black develops with pressure on your d4 pawn.',
    },
    'd4 d5 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Nf6 Nf3 e6 O-O Nc6 Nc3': {
      tag: 'development',
      hint: 'Black is pressing on your centre pawn and you have one minor piece left at home. Bring it to its natural square, facing the centre.',
      why: 'Develop your last knight toward the centre. With Bg5, Re1 and Qd2 to come, your pieces are ready to attack.',
      deep: 'Rule for isolated-pawn positions: the side with the pawn keeps pieces on and attacks; the side against it trades pieces and aims for an endgame.',
    },
  },
};
