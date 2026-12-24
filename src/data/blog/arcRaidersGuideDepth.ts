/** Extra on-page depth for short ARC Raiders guides (raid/extraction vocabulary). */
export const raid_GUIDE_DEPTH: Record<string, string[]> = {
  'map-overlay': [
    `Pair radar with extract timing|When the flare starts, you need heading and nearest contact, not every distant blip. Drop radar range for the final thirty seconds and rely on teammate callouts you already trust. After the raid, note whether you died to an angle the radar showed too late—if so, raise range slightly on that map only.`,
    `Avoid duplicate information|If player ESP already draws boxes, radar dots repeating the same targets add noise. Use radar for off-screen threat direction and ESP for precise peek timing. Change one layer per session so you know which tool fixed the miss.`,
  ],
  vehicles: [
    `Use audio as the first ESP|Patrol vehicles often register in sound before icons stabilize. Train your squad to call “rotor north” or “convoy road” even when markers lag one second behind.`,
    `Extract lanes beat vehicle chases|Chasing a vehicle icon across the map burns the timer. Unless the route guarantees loot tiers you planned for, hold a defensible extract and let patrols pass.`,
  ],
  cameras: [
    `FOV stress test in bunkers|Narrow corridors expose motion blur and low FPS faster than open fields. Run your usual bunker once after every graphics tweak before touching aim modules.`,
    `Document rollback values|Screenshot FOV and sensitivity when a raid feels crisp. Patch-day debugging should take minutes, not a full re-tune.`,
  ],
  recoil: [
    `Magazine discipline|In trios, the third burst often triggers return fire. Practice two-tap habits on raiders before enabling any recoil assistance so you know what the gun does naked.`,
    `Patch-day dry fire|Empty a mag at a wall after updates. If vertical climb changed, adjust sensitivity before re-enabling Pro combat options.`,
  ],
  roles: [
    `Callouts beat more markers|Agree on short words for “raider west” and “drone pit.” Extra ESP fields cannot replace comms when three teams stack an extract.`,
    `Rotate the overwatch job|Fatigue makes callers miss flanks. Swap scout duties between raids so one player is not staring at radar for an hour straight.`,
  ],
  dupe: [
    `Ask for stash timestamps|Legitimate economy questions include before/after stash video with the account screen visible. Anything shorter is marketing.`,
    `Report phishing|Dupe sites that harvest logins hurt more than a bad raid. Use platform password resets if you typed credentials into a unknown form.`,
  ],
  free: [
    `Compare total cost|A broken free loader plus a ban is more expensive than a short Lite key when status shows Online. Factor downtime into “free.”`,
    `Virus scan first|Quarantine unknown archives before your main Steam account touches them.`,
  ],
  steam: [
    `Launch without mods first|After GPU driver updates, open ARC Raiders vanilla, then attach the loader. Isolates install issues from compatibility issues.`,
    `Steam build notes|Copy build IDs into support tickets when launch fails—faster than guessing which anti-cheat message matters.`,
  ],
  settings: [
    `Brightness for dark bunkers|Crush blacks hide silhouettes even with ESP. Slight gamma lift often beats higher marker opacity.`,
    `Per-map profiles|Snow maps and industrial interiors need different post-processing. Save two graphics profiles if you alternate biomes daily.`,
  ],
  'arc-raiders-combat-assist-silent-magic-bullet': [
    `Behavior beats labels|Embark discusses behavioral and kernel layers together. A silent-aim title on a forum does not override that stack.`,
    `Clip ethics for your own tests|Record your misses when evaluating a module—honest samples beat hype uploads.`,
  ],
  'arc-raiders-resources-aim': [
    `Hotkey economy|Bind loot ESP toggle and aim activation on keys you can hit without looking. Muscle memory matters during extract alarms.`,
    `Ammo before crates|Clear nearby raiders before loot ESP tempts you into open ground. Containers are not worth a team wipe.`,
  ],
  'arc-raiders-esp-ESP': [
    `Checkout hygiene|Pay on cheatsarcraiders.net and save the confirmation email. Support routes faster with order IDs tied to portal access.`,
    `Lite limits|World ESP categories may differ between Lite seasons—read the live module table, not a creator’s month-old video.`,
  ],
  'arc-raiders-movement-macros': [
    `Patch-week discipline|Disable macros and experimental binds when status flips to Updating. Behavioral models tighten early in patch cycles.`,
    `Legit routes win extractions|Knowing vault timing beats a script when stamina and weight matter on the final climb.`,
  ],
  'arc-raiders-patch-day-checklist': [
    `Three-line log|Game launches yes/no, status Online yes/no, first raid without errors yes/no. If any line fails, stop before ranked-style trios.`,
    `Discord noise filter|Community panic is louder than status pages. Trust your own loader panel first.`,
  ],
  'arc-raiders-anti-cheat-undetected': [
    `Read Embark blogs|Official anti-cheat posts explain what changed even when sellers stay quiet. Combine with your status page.`,
    `Reports still count|Players can flag suspicious extractions regardless of kernel status. Play for sustainable raids, not theater.`,
  ],
  'arc-raiders-combat-assist-esp-explained': [
    `Write the problem first|“I lose duels in bunker X” beats “need best cheat.” Match modules to named problems before paying.`,
    `Smoothing over snap|Humanized curves reduce report volume compared with instant snaps on Pro profiles.`,
  ],
  'arc-raiders-accounts': [
    `Hardware vs account workflow|Screenshot the ban dialog. HWID workflows use spoofer guides; account workflows use appeals—mixing them wastes money.`,
    `Fresh Windows user|Some spoofer docs recommend a new OS user before a new Embark account. Follow product order literally.`,
  ],
  'what-are-arc-raiders-cheats': [
    `Synonyms|Cheats, hacks and loaders mean the same storefront intent here—ESP and combat tools on PC, not console scripts.`,
    `Utilities split|DMA and spoofer sit outside Lite/Pro. Read utilities compare before assuming one checkout covers all.`,
  ],
  'undetected-arc-raiders-cheats': [
    `December searches|Month-specific queries still need the live status page—labels rotate faster than blog publish dates.`,
    `Offline means offline|Do not inject because a creator claims “works offline.” Wait for Online or play vanilla.`,
  ],
  features: [
    `Table beats tier names|Lite and Pro rows on the products hub are authoritative. Tier marketing names from old videos mislead renewals.`,
    `Stream proof is not magic|Test capture software you actually use—Discord, OBS and GPU overlays behave differently.`,
  ],
  'lite-vs-pro': [
    `Week-one audit|Track which modules you enabled. If Pro combat stayed off, downgrade on renewal unless trios demand it.`,
    `Squad alignment|Mixed tiers work when roles differ—intel Lite plus entry Pro—communicate who pushes first.`,
  ],
  elite: [
    `Redirect bookmarks|Old Elite URLs should land on lite-vs-pro education. Update saved links before sharing with teammates.`,
    `No duplicate checkout|Buying Lite and Pro separately beats hunting a retired Elite bundle keyword.`,
  ],
  aimbot: [
    `Trigger discipline|Triggerbot belongs last in setup—after FOV and smoothing feel natural in the practice range.`,
    `Report hygiene|Avoid tracking through smoke you cannot see; spectators and replay systems still exist.`,
  ],
  esp: [
    `Distance caps|Max distance feels powerful in menus and useless in clutter. Cap around your weapon’s effective range first.`,
    `Drone filters|ARC machines and player raiders deserve separate colors—mixing them causes mis-peeked angles.`,
  ],
  fov: [
    `Night raids|Lower FOV sometimes helps recoil on DMR lines; raise FOV when shotgun bunkers demand peripheral reads.`,
    `Assist circle drill|Stand still at a practice target and shrink FOV until only deliberate flicks acquire—then test moving.`,
  ],
  skins: [
    `Killcam check|Ask a friend to spectate after applying a preview. Local-only skins vanish in their view.`,
    `Inventory truth|Official stash screens outrank menu glow. If it is not there after relaunch, it was preview-only.`,
  ],
  bones: [
    `Cover penetration|Head bones fail when shoulders block—chest selectors can land more damage through partial hard cover in CQB.`,
    `Weapon swap|Change bone priority when switching SMG to DMR mid-raid; keep two saved Pro sub-profiles if supported.`,
  ],
};