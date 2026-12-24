import type { ForumPost } from './forum';

type ForumCopy = Partial<Pick<ForumPost, 'title' | 'excerpt' | 'body' | 'sourceTitle'>> & { replies: string[] };

/** Simple raid Q&A. Thread slugs, authors, votes, and dates stay intact. */
export const forumCopy: Record<string, ForumCopy> = {
  'admin-official': {
    title: 'Do practice settings work in live raids?',
    excerpt: 'See which ARC Raiders settings carry over from menus into online matches.',
    body: [
      'Some display and control settings follow you into live raids. Practice-only options might not. Open the mode menu before you assume a drill setting still applies.',
      'Test your HUD and bindings in a low-stakes match before trios or ranked extraction. Latency and other players change how things feel.',
    ],
    replies: [
      'I use the same camera in practice and live raids so the map looks familiar.',
      'Checking the mode menu first stopped me from editing the wrong profile.',
    ],
  },
  'practice-console': {
    title: 'Where do I start with controls?',
    excerpt: 'Pick a steady camera and bindings before you tune soft aim.',
    body: [
      'Start in the practice range and make sure every button works. A camera you know helps you judge distance and corners.',
      'Change one binding at a time and save the profile. Repeat a short drill so you know if the layout actually helps.',
    ],
    replies: [
      'A saved profile made it easy to compare the same drill later.',
      'One button at a time—I lost track when I remapped everything.',
    ],
  },
  'aim-drill-safe': {
    title: 'How do I practice aim without risking a live match?',
    excerpt: 'Use the range with one weapon before you add movement or pressure.',
    body: [
      'Pick one gun and take repeated shots from the same spot. Note if you release too early or too late.',
      'Add strafing or a moving target only after open shots feel familiar.',
    ],
    replies: [
      'One corner of the range until timing felt natural, then I moved around.',
      'Open shots first made contested feedback easier to read.',
    ],
  },
  'after-patch': {
    title: 'ARC Raiders updated—what should I check?',
    excerpt: 'Verify the game, your settings, and product status after a patch.',
    body: [
      'Let the update finish and launch the game normally. Check graphics and controls before anything else.',
      'Read current compatibility notes and run a short raid. If the game errors, copy the exact message for support.',
    ],
    replies: [
      'Recoil felt different after an update—a few minutes in the range helped.',
      'I check status and bindings before my first live raid.',
    ],
  },
  'aim-modules': {
    title: 'Which plan includes soft aim?',
    excerpt: 'Compare Lite and Pro on the product page before you buy.',
    body: [
      'The comparison table lists ESP, aim, and utility options per tier. Use the current site version, not an old forum post.',
      'If timing is your main issue, practice with one weapon first. Then decide if the listed tools match what you need.',
    ],
    sourceTitle: 'ARC Raiders Features: ESP, Aim, and Settings',
    replies: ['The feature table showed what I would actually use.'],
  },
  'aim-drill-host': {
    title: 'How do we practice squad pushes?',
    excerpt: 'Repeat one route and callouts before you change the whole plan.',
    body: [
      'Pick one push or extract route and run it with your group. Call who watches flank, who loots, and who covers the timer.',
      'After each run, note which angle broke first. Short repeats beat rewriting strats after one wipe.',
    ],
    replies: [
      'Calling the first flank made our comms faster.',
      'Same route both sides of the map before we added a new idea.',
    ],
  },
  'esp-include': {
    title: 'What helps with raid awareness?',
    excerpt: 'Camera, spacing, and a clean HUD make reads easier.',
    body: [
      'You should see your aim point, the nearest threat, and the open route out. Compare zoom in the range before you commit.',
      'Watch teammate movement before you swing. A lurker and an open extract need different timing.',
    ],
    sourceTitle: 'ARC Raiders player tracking and map awareness',
    replies: [
      'A slightly wider view helped me spot the third-party angle.',
      'Less HUD clutter and I saw the flank sooner.',
    ],
  },
  'esp-setup': {
    title: 'A simple first ESP setup',
    excerpt: 'Readable overlays first, then one habit to practice.',
    body: [
      'Show players and loot at a distance you can actually use. Turn off extras until the screen feels calm.',
      'Run a few raids watching only the minimap and one ESP layer. Replays help before you keep changing settings.',
    ],
    sourceTitle: 'ARC Raiders player tracking and map awareness',
    replies: [
      'One profile for a week made angles easier to learn.',
      'Replay showed I had enough info—I was staring at the wrong layer.',
    ],
  },
  'fov-settings': {
    title: 'Which FOV feels right in ARC Raiders?',
    excerpt: 'Balance how much map you see with target detail.',
    body: [
      'There is no single best FOV. Start from what you know and change in small steps.',
      'Test the same corner peek from both sides. If depth feels wrong, go back to the last value.',
    ],
    sourceTitle: 'ARC Raiders FOV: detail vs awareness',
    replies: [
      'Slightly wider FOV helped me see the door without new binds.',
      'I kept the old preset to compare after a few raids.',
    ],
  },
  'aim-smooth': {
    title: 'How do I make soft aim feel steady?',
    excerpt: 'One weapon, one smoothing value, then small tweaks.',
    body: [
      'Stick to one gun in the range. Watch the same point in the recoil pattern each burst.',
      'If timing drifts, check FPS and your controller or mouse before you change three sliders at once.',
    ],
    sourceTitle: 'ARC Raiders soft aim: practice and settings',
    replies: [
      'One visual cue helped more than swapping weapons every session.',
      'My USB port was loose—fixing that came before more tuning.',
    ],
  },
  'shot-timing-drill': {
    title: 'A basic aim drill in the range',
    excerpt: 'One weapon, fixed spots, repeat until it feels boring.',
    body: [
      'Take a small set of shots from one angle, then another. Write down early vs late misses.',
      'Add movement or pressure only when stationary shots feel predictable.',
    ],
    replies: [
      'Same two spots each session so I can compare.',
      'Contested duels too early hid the timing issue.',
    ],
  },
  'skin-info': {
    title: 'What does skin preview actually do?',
    excerpt: 'Local preview is not the same as owning the item.',
    body: [
      'Preview changes how gear looks on your screen. It does not add items to your Embark inventory.',
      'Read the product page for supported gear. For real ownership, use the official store or your account inventory.',
    ],
    replies: [
      'Checking inventory cleared up what preview means.',
      'I tested skins in a live raid, not just the menu.',
    ],
  },
  'eac-init': {
    title: 'Game will not launch—first steps?',
    excerpt: 'Copy the exact error and test a clean launch.',
    body: [
      'Close the game and launcher. Note the full error text. Check for updates and verify game files in Steam.',
      'Restart and launch without extra software. If it still fails, send the error and your PC details to support.',
    ],
    replies: [
      'Verify files fixed launch—I did not touch security tools.',
      'The exact error text told support which step to try.',
    ],
  },
  'ext-loader': {
    title: 'What to check before installing a loader?',
    excerpt: 'Read compatibility, Windows version, and delivery steps.',
    body: [
      'Open the product page for features, supported Windows builds, and the current game version. Third-party tools still carry ban risk.',
      'Use official delivery only, save your order ID, and ignore random DMs with download links.',
    ],
    replies: [
      'The compatibility note beat an old setup video.',
      'I kept the order ID for support just in case.',
    ],
  },
  'stream-check': {
    title: 'How do I test my stream layout?',
    excerpt: 'Record a private clip and watch the file before you go live.',
    body: [
      'Use the same OBS scene, resolution, and overlays you stream with. Play a short raid and review the recording.',
      'Check that the HUD and gameplay stay readable. Retest if you change monitors or capture mode.',
    ],
    replies: [
      'The recording showed a cropped HUD the live preview hid.',
      'Testing my real OBS scene was the important part.',
    ],
  },
  'hwid-check': {
    title: 'Account or HWID restriction—what now?',
    excerpt: 'Read the notice type before you buy recovery tools.',
    body: [
      'Account bans and device flags are different problems. Read the platform message carefully.',
      'Use official appeals if you disagree. Keep screenshots and never share your password with strangers.',
    ],
    replies: [
      'The wording in the email mattered more than my first guess.',
      'Sorting proof before the appeal saved a second ticket.',
    ],
  },
  'pre-install': {
    title: 'Pre-install checklist for ARC Raiders tools',
    excerpt: 'Confirm scope, PC specs, status, and delivery.',
    body: [
      'Match the feature list to what you will use. Check Windows version, game patch level, and product status.',
      'Follow setup steps in order and keep the order reference. If launch fails, capture the error before changing settings.',
    ],
    replies: [
      'I exported my old binds before trying a new profile.',
      'Status page and requirements answered most setup questions.',
    ],
  },
};