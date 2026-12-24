import type { BlogBlock, BlogPostFull } from './types';
import { getEffectiveReadTime } from './meta';
import { raid_GUIDE_DEPTH } from './arcRaidersGuideDepth';
import { resolveBlogGuideCover } from './covers';

type Guide = { title: string; desc: string; sections: [string, string, string] };

/** On-page H1 and lead copy for legacy slugs — ARC Raiders extraction raids, not sports titles. */
const guides: Record<string, Guide> = {
  'map-overlay': {
    title: 'ARC Raiders 2D Radar and Map Overlay',
    desc: 'Tune radar range, heading cues and threat icons so you can rotate for extractions without drowning in markers.',
    sections: [
      'Set a readable range|Start with a radar range that shows the next doorway fight, not the entire map. Raise distance only after you can still spot raiders and ARC drones without overlapping player ESP. Check loader status after patches because overlay scale can shift.',
      'Match radar to your route|If you always push the same bunker or rooftop chain, save one profile for that path and another for wide loot loops. Swap profiles between solo and trio runs when teammate markers matter more than raw threat count.',
      'Test under load|Run a firefight in a cluttered interior, then an outdoor extraction timer. If icons stack unreadably, lower opacity or disable duplicate labels before your next live raid.',
    ],
  },
  vehicles: {
    title: 'ARC Raiders Patrol Routes and Rotation Timing',
    desc: 'Read patrol paths, vehicle noise and open lanes so you can reposition between loot pulls and extract windows.',
    sections: [
      'Listen before you move|Engines and rotor blur often announce a patrol before you see markers. Pause looting when audio spikes, then decide whether to flank, hold, or disengage toward extract.',
      'Do not chase every ping|A distant vehicle icon is not always worth a detour. Compare timer pressure, squad position and whether your ESP already covers the objective lane.',
      'Reset when lanes close|If two teams collapse on the same road, rotate through a side tunnel or backtrack to a quieter spawn. A reset raid beats a forced fight with no extract window.',
    ],
  },
  cameras: {
    title: 'ARC Raiders FOV and Visibility Settings',
    desc: 'Balance field of view, motion clarity and FPS so ESP, aim modules and recoil cues stay readable in raids.',
    sections: [
      'Prioritize stable FPS|A higher FOV is useless if frame time spikes during ARC swarms. Lock a graphics preset that holds steady in your usual biome, then adjust FOV in small steps.',
      'Separate view from aim FOV|Game FOV changes how corners feel; aim-assist FOV defines target acquisition. Tune them independently and note which module list your tier includes.',
      'Keep a rollback profile|Save baseline sensitivity and FOV before testing overlays. After Denuvo or Elytra updates, return to the baseline and retest one slider at a time.',
    ],
  },
  recoil: {
    title: 'ARC Raiders Recoil and Weapon Handling',
    desc: 'Build consistent recoil control for PvP raids and compare legit sensitivity tuning with listed combat modules.',
    sections: [
      'Baseline with one weapon|Pick a primary gun and practice controlled bursts at a single range. Note vertical climb and recovery time before enabling any recoil-related module.',
      'Separate PvE and PvP profiles|ARC machines forgive longer sprays; raiders punish them. Use a tighter pattern for player fights and keep a looser profile for drone cleanup if you switch often.',
      'Recheck after balance patches|Weapon handling can change quietly in patch notes. Run the same drill after updates and pause combat modules until loader status shows Online.',
    ],
  },
  roles: {
    title: 'ARC Raiders Squad Roles and ESP Filters',
    desc: 'Assign scout, overwatch and entry roles so teammate ESP, loot intel and callouts stay organized in trios.',
    sections: [
      'Name the job before drop|Scouts call patrol direction, overwatch watches extract flare, entry clears chokepoints. Agree who filters drones versus players on ESP.',
      'Filter clutter by role|Entry can lower loot ESP density; scouts raise patrol range. Shared profiles cause duplicate callouts and missed flanks.',
      'Debrief one wipe|After a failed extract, ask whether the loss was timing, spacing or unreadable overlays—not every problem needs a new combat toggle.',
    ],
  },
  dupe: {
    title: 'ARC Raiders Dupe and Economy Scam Claims',
    desc: 'Evaluate loot duplication rumors and economy cheats before you risk malware or account action.',
    sections: [
      'Demand a full transaction log|Real tests show inventory before and after a reboot, on the same account. Clips that cut before the stash screen reopen prove nothing.',
      'Server-side loot is authoritative|Client overlays cannot mint items Embark stores on the server. Treat duplication sellers as account-risk scams unless they explain verifiable delivery.',
      'Protect credentials|Never share Steam or Embark logins for a promised dupe tool. Use official support for missing rewards from legitimate events.',
    ],
  },
  free: {
    title: 'Free ARC Raiders Cheat Downloads: Risk Checklist',
    desc: 'Inspect free loader claims for malware, stale builds and ban bait before you install anything on your gaming PC.',
    sections: [
      'Read the delivery path|Official portal delivery lists version, tier and status. Random Discord attachments rarely match the current Denuvo build.',
      'Scan and isolate|Test unknown archives on a spare user account or VM when possible. Free menus often bundle info stealers beside broken ESP.',
      'Compare paid support|A maintained Lite or Pro build with status pages beats a rebranded leak that fails after the next patch Tuesday.',
    ],
  },
  steam: {
    title: 'ARC Raiders on Steam: PC Setup for Loaders',
    desc: 'Prepare Windows, Steam launches and controllers before your first portal download and raid session.',
    sections: [
      'Verify files first|Let Steam validate ARC Raiders after disk or driver changes. Launcher errors are often corrupt files—not HWID bans.',
      'Stabilize input|Use one controller or mouse profile for several drills. Wireless dropouts feel like aim assist failure when the issue is input.',
      'Match practice to live raids|Range drills help recoil; only extractions test ESP under timer pressure. Note game build in support tickets.',
    ],
  },
  settings: {
    title: 'Best ARC Raiders PC Settings for ESP Clarity',
    desc: 'Graphics, audio and sensitivity baselines that keep raids readable before you enable ESP or aim modules.',
    sections: [
      'Audio for patrols|Footsteps, drone servos and distant gunfire matter as much as markers. Headphones with consistent volume beat extreme EQ presets.',
      'Reduce visual noise|Disable film grain or heavy motion blur if silhouettes blur with ESP boxes. Clarity helps legitimate play and overlays alike.',
      'Document changes|Screenshot graphics and sensitivity tabs. Patch-day debugging is faster when you can revert in one minute.',
    ],
  },
  'arc-raiders-combat-assist-silent-magic-bullet': {
    title: 'Silent Aim Claims in ARC Raiders',
    desc: 'Why highlight clips do not prove silent aim or magic bullet modules—and what behavioral detection can flag.',
    sections: [
      'Clips hide misses|Edited raids rarely show the full inventory of attempts. Ask whether a module is even listed on your Pro build before trusting a name.',
      'Behavioral models score patterns|Anybrain-style systems watch impossible flicks and sustained tracking. Subtle FOV limits beat rage settings that look good once.',
      'Test in private sessions|Controlled duels reveal whether a setting helps your aim or only adds report risk. Pause when status is Updating.',
    ],
  },
  'arc-raiders-resources-aim': {
    title: 'Loot ESP Paired with Aim Assist',
    desc: 'Balance container highlights and combat modules so looting does not blind you to raiders during extract.',
    sections: [
      'Loot filters first|Enable high-value container categories before maxing player distance. Extraction ESP means nothing if a squad pushes while you stare at crates.',
      'Toggle for fights|Hotkeys to drop loot ESP during shootouts reduce clutter. Practice the toggle until it is muscle memory.',
      'Status per module|Loot and aim features can update on different schedules. Read status per product line after patches.',
    ],
  },
  'arc-raiders-esp-ESP': {
    title: 'Buy ARC Raiders Lite ESP: What to Verify',
    desc: 'Compare Lite ESP modules, checkout steps and loader status before you pay for player or world markers.',
    sections: [
      'List must-have markers|Player boxes, distance, team color and drone filters should appear on the current Lite table—not in an old forum screenshot.',
      'Checkout on-domain|Use cheatsarcraiders.net product pages so delivery ties to your order. Avoid renamed checkout links.',
      'Same-day status|Open the status page on payment day. An Updating label means wait, not an automatic refund of risk.',
    ],
  },
  'arc-raiders-movement-macros': {
    title: 'Movement Macros vs Aim Assist in ARC Raiders',
    desc: 'Understand automation risk during Denuvo and Elytra updates and when to favor legit movement over macros.',
    sections: [
      'Macros draw scrutiny|Repeated perfect inputs can trigger behavioral flags faster than soft aim assist. Disable experimental automation during patch weeks.',
      'Use drills instead|Slide timing and vault routes are learnable without scripts. Macros rarely fix bad extract timing.',
      'Read the tier list|If a feature is not named on Pro or Lite, assume it is unavailable—marketing synonyms do not add modules.',
    ],
  },
  'arc-raiders-patch-day-checklist': {
    title: 'ARC Raiders Patch-Day Short Checklist',
    desc: 'Quick steps after Embark updates—game launch, status page and portal rebuild timing.',
    sections: [
      'Launch vanilla once|Confirm ARC Raiders opens without the loader. Fix install errors before blaming anti-cheat.',
      'Read status per product|Online, Updating and Offline can differ between Lite, Pro and utilities.',
      'Rebuild configs slowly|Re-enable one ESP or aim module at a time after a confirmed Online build.',
    ],
  },
  'arc-raiders-anti-cheat-undetected': {
    title: 'Undetected Labels vs Elytra and Denuvo',
    desc: 'How to read undetected badges alongside official anti-cheat announcements.',
    sections: [
      'Undetected is a snapshot|It describes the last internal test, not future immunity. Behavioral and report systems still apply.',
      'Elytra and Denuvo stack|Kernel and server models complement each other. Pause when Embark posts major anti-cheat blogs.',
      'Keep appeal paths|Account sanctions use platform appeals; HWID issues may need spoofer or fresh hardware workflows.',
    ],
  },
  'arc-raiders-combat-assist-esp-explained': {
    title: 'ARC Raiders ESP and Aim Assist Explained',
    desc: 'Plain-language overview of player ESP, world markers, aim assist and FOV for extraction raids.',
    sections: [
      'ESP answers who is where|Boxes, skeletons and distance help in bunkers. World ESP adds drones and machines when filters are sane.',
      'Aim assist answers crosshair work|Activation keys, smoothing and FOV change how snaps feel. Pair with triggerbot only if Pro lists it.',
      'Check before checkout|Match problems to modules, then confirm Online status and Windows requirements on the product page.',
    ],
  },
  'arc-raiders-accounts': {
    title: 'ARC Raiders Accounts After Bans',
    desc: 'Separate account sanctions from hardware bans and organize fresh starts safely.',
    sections: [
      'Read the notice type|Login errors differ from explicit ban emails and HWID lock screens. Screenshot the exact text.',
      'New account is not enough for HWID|Hardware flags need spoofer or new machine workflows; account-only bans need appeals.',
      'Do not recycle banned identity|Reuse of flagged emails or payment methods can chain sanctions. Follow UGC or spoofer guides in order.',
    ],
  },
  'what-are-arc-raiders-cheats': {
    title: 'What Are ARC Raiders Cheats and Hacks?',
    desc: 'Private Windows loaders, ESP, aim assist and utilities—and how they differ from myths and scams.',
    sections: [
      'Categories matter|ESP shows raid entities; aim assist adjusts combat; utilities cover DMA, spoofer or appeal tooling. Names on YouTube rarely match tier lists.',
      'External loaders|Most builds run outside the game process with portal updates. That is different from DMA rigs on a second PC.',
      'Risk is real|Denuvo, reports and behavior models can sanction accounts or hardware. Status pages inform compatibility—not guarantees.',
    ],
  },
  'undetected-arc-raiders-cheats': {
    title: 'Reading Undetected ARC Raiders Cheat Status',
    desc: 'Turn undetected marketing into a patch-day habit: status page first, then portal rebuild.',
    sections: [
      'Check weekly|Major Embark posts can flip compatibility overnight. Bookmark the status hub.',
      'Pause when Updating|Queueing live raids on an old build invites reports and failed launches.',
      'No permanent promise|Even Online builds carry account risk. Play accordingly.',
    ],
  },
  features: {
    title: 'ARC Raiders Cheat Features by Tier',
    desc: 'Map Lite and Pro modules—ESP, aim assist, stream proof and utilities—before checkout.',
    sections: [
      'Lite-first raids|ESP, loot intel and radar-style overlays suit intel-heavy players. Confirm drone filters on the current Lite card.',
      'Pro combat upgrades|Aim assist, optional triggerbot and combined ESP live on Pro when listed. Read smoothing and FOV docs before enabling everything.',
      'Utilities are separate|HWID spoofer, UGC and Cloud DMA checkout independently from Lite and Pro.',
    ],
  },
  'lite-vs-pro': {
    title: 'ARC Raiders Lite vs Pro: Which Tier Fits?',
    desc: 'Choose Lite ESP or Pro combat modules based on raid habits, not marketing names.',
    sections: [
      'Intel-only squads|If your team only needs callouts and loot routes, Lite may suffice. Verify teammate marker options.',
      'Entry and duelists|Pro aim modules matter when you take early fights—but tune FOV low to reduce report risk.',
      'Revisit after patches|Feature tables change. Compare again instead of auto-renewing.',
    ],
  },
  elite: {
    title: 'Legacy Elite Tier: Use Lite or Pro Instead',
    desc: 'Elite is retired—compare Lite ESP and Pro aim assist on the current product hub.',
    sections: [
      'No Elite checkout|Use Lite or Pro pages for fresh orders. Old bookmarks should land on lite-vs-pro education.',
      'Match modules to role|Scouts lean Lite; entry fraggers audit Pro lists before paying.',
      'Status before pay|Elite references in videos are outdated if the status page disagrees.',
    ],
  },
  aimbot: {
    title: 'ARC Raiders Aim Assist and Triggerbot Setup',
    desc: 'Configure activation keys, smoothing, FOV and optional triggerbot for PvP raids.',
    sections: [
      'Start with FOV caps|Small aim cones look more natural and survive behavioral checks longer than wide snaps.',
      'Add triggerbot last|If Pro lists triggerbot, test it after smooth aim works. Mis-clicks in loot menus mean tighten filters.',
      'Pair with recoil knowledge|Aim assist does not replace learning weapon pullback on your main rifle.',
    ],
  },
  esp: {
    title: 'ARC Raiders ESP: Players, Drones and World Markers',
    desc: 'Set up skeleton ESP, boxes, distance limits and extraction readability for live raids.',
    sections: [
      'One category at a time|Enable player ESP first, then drones, then loot if your tier allows. Stacked labels hide extract paths.',
      'Team colors in trios|Mark squad members distinctly so you do not hold angles on allies during flares.',
      'Stream-proof tests|If you record, verify OBS capture with the same toggles you use live.',
    ],
  },
  fov: {
    title: 'Aim Assist FOV and Camera Settings',
    desc: 'Separate in-game FOV from aim-assist radius so visibility and targeting both stay controlled.',
    sections: [
      'Camera for corners|Higher FOV spots flank routes; lower FOV clarifies recoil. Pick the compromise for your role.',
      'Assist FOV inside that view|Shrink assist radius until targets lock only inside your crosshair zone.',
      'Retest outdoors|Bright biomes wash out boxes—adjust after day and night routes.',
    ],
  },
  skins: {
    title: 'ARC Raiders Skin Changer: Local Preview',
    desc: 'Understand client-side previews versus inventory items other raiders see online.',
    sections: [
      'Preview is often local|Your HUD may show skins viewers cannot see in killcam or spectator modes.',
      'Record before publishing|Capture a clip and confirm appearance matches what you expect on stream.',
      'Not a loot unlock|Cosmetic tools do not replace grind or store purchases on the server.',
    ],
  },
  bones: {
    title: 'ARC Raiders Bone Target Selection',
    desc: 'Head versus chest targeting for aim assist and visibility checks in CQB bunkers.',
    sections: [
      'Headshots in open lanes|Head bones punish exposed helmets but miss when cover is partial.',
      'Chest in CQB|Torso selectors stabilize hits when animations block skull hitboxes.',
      'Match weapon range|SMG fights favor chest; DMR peeks may favor head—test per loadout.',
    ],
  },
};

export const isArcRaidersGuideSlug = (slug: string): boolean => Object.hasOwn(guides, slug);

export function arcRaidersGuideFor(post: BlogPostFull): BlogPostFull | null {
  const guide = guides[post.slug];
  if (!guide) return null;
  const intro: BlogBlock[] = [
    { type: 'p', text: guide.desc },
    ...guide.sections.flatMap((section) => {
      const [heading, text] = section.split('|');
      return [{ type: 'h2', text: heading }, { type: 'p', text }] as BlogBlock[];
    }),
    ...(raid_GUIDE_DEPTH[post.slug] ?? []).flatMap((section) => {
      const [heading, text] = section.split('|');
      return [{ type: 'h2', text: heading }, { type: 'p', text }] as BlogBlock[];
    }),
  ];
  const body: BlogBlock[] = [
    ...intro,
  ...(post.body ?? []),
    {
      type: 'cta',
      title: 'Compare ARC Raiders products',
      text: 'Check current features, loader status and compatibility before choosing Lite, Pro or utilities.',
      href: '/products/arc-raiders-cheats/',
    },
  ];
  return {
    ...post,
    image: resolveBlogGuideCover(post.slug, post.image),
    title: guide.title,
    seoTitle: guide.title,
    desc: guide.desc,
    imageAlt: `ARC Raiders raid gameplay for ${guide.title}`,
    body,
    faqs: [
      {
        q: `What should I verify before using this ${post.tag.toLowerCase()} guide?`,
        a: 'Confirm your game build, current loader status on cheatsarcraiders.net/status/, and that the modules you need appear on today’s Lite or Pro listing.',
      },
    ],
    readTime: getEffectiveReadTime({ ...post, title: guide.title, desc: guide.desc, body }),
  };
}