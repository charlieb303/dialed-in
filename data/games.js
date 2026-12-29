/* Dialed In: settings data.
   To add or fix a setting, edit this file only. The page reads everything from here.
   Value fields: a plain string applies to every goal, or an object with fps / vis / comp / cine.
   plat: which platforms a row applies to (leave out = all platforms the game is on).
   pick: true marks our editorial call rather than a value taken straight from a source. */

window.SITE = {
  verified: "December 14, 2026",
  url: "https://charlieb303.github.io/dialed-in/",
  brand: "charlieb303",
  repo: "https://github.com/charlieb303/dialed-in",
  socials: [
    { id: "youtube", name: "YouTube", handle: "@charlieb3032", url: "https://www.youtube.com/@charlieb3032", blurb: "Settings breakdowns and gameplay" },
    { id: "twitch", name: "Twitch", handle: "charlieb303", url: "https://www.twitch.tv/charlieb303", blurb: "Live streams" },
    { id: "discord", name: "Discord", handle: "Gorillaz", url: "https://discord.gg/cvGdZrW", blurb: "Ask about settings and squad up" },
    { id: "instagram", name: "Instagram", handle: "@rebeltradingcards303", url: "https://www.instagram.com/rebeltradingcards303", blurb: "Rebel Trading Cards" },
    { id: "ebay", name: "eBay", handle: "rebeltradingcards303", url: "https://www.ebay.com/usr/rebeltradingcards303", blurb: "Shop Rebel Trading Cards" }
  ],
  platforms: [
    { id: "ps5", name: "PS5", slug: "ps5" },
    { id: "ps5pro", name: "PS5 Pro", slug: "ps5-pro" },
    { id: "xbox", name: "Xbox Series X|S", slug: "xbox" },
    { id: "switch2", name: "Switch 2", slug: "switch-2" }
  ],
  goals: [
    { id: "fps", name: "Max FPS", blurb: "Smoothest frame rate, lowest input lag" },
    { id: "vis", name: "Best visuals", blurb: "Sharpest image, most detail, 4K where it exists" },
    { id: "comp", name: "Competitive aim", blurb: "Fast, consistent aiming and clear visibility" },
    { id: "cine", name: "Cinematic", blurb: "Film-like look and full immersion" }
  ],
  cats: ["Graphics & display", "Aiming", "Vehicles", "Movement & controls", "Camera", "Audio", "HUD", "TV & console"]
};

/* Top 20 per platform. g = id of a finished guide, if any. */
window.TOP = {
  ps: {
    note: "From PlayStation Store's November 2026 download charts (US/Canada paid PS5 chart plus the free-to-play chart).",
    list: [
      ["Grand Theft Auto VI", "gta-6"], ["Fortnite", "fortnite"], ["Call of Duty: Modern Warfare 4", "modern-warfare-4"],
      ["Call of Duty: Warzone", "warzone"], ["Roblox"], ["EA Sports FC 27", "ea-sports-fc-27"], ["NBA 2K27", "nba-2k27"], ["Madden NFL 27", "madden-nfl-27"],
      ["Rocket League", "rocket-league"], ["Minecraft", "minecraft"], ["Rainbow Six Siege", "rainbow-six-siege"], ["Marvel Rivals", "marvel-rivals"], ["Apex Legends", "apex-legends"],
      ["BeamNG.drive"], ["007 First Light"], ["Grand Theft Auto V"], ["College Football 27"],
      ["Phantom Blade Zero"], ["Marvel's Wolverine"], ["PEAK"]
    ]
  },
  xbox: {
    note: "From the Microsoft Store's most-played Xbox games list, checked December 14, 2026.",
    list: [
      ["Grand Theft Auto VI", "gta-6"], ["Fortnite", "fortnite"], ["Roblox"], ["Minecraft", "minecraft"],
      ["Call of Duty: Modern Warfare 4", "modern-warfare-4"], ["Rocket League", "rocket-league"], ["Rainbow Six Siege", "rainbow-six-siege"], ["Grand Theft Auto V"],
      ["NBA 2K27", "nba-2k27"], ["Madden NFL 27", "madden-nfl-27"], ["College Football 27"], ["Marvel Rivals", "marvel-rivals"], ["Apex Legends", "apex-legends"],
      ["Overwatch"], ["Schedule I"], ["Red Dead Redemption 2"], ["EA Sports FC 27", "ea-sports-fc-27"], ["Forza Horizon 6", "forza-horizon-6"],
      ["Battlefield 6"], ["ARC Raiders"]
    ]
  },
  switch2: {
    note: "From the Switch 2 eShop chart for the week of December 6, 2026 and Nintendo's October 2026 Europe chart. eShop charts count paid games, so Fortnite is added as the biggest free game.",
    list: [
      ["The Legend of Zelda: Ocarina of Time"], ["Monster Hunter Wilds", "monster-hunter-wilds"], ["Rayman Legends Retold"],
      ["Nintendo Switch Sports Resort"], ["Xenoblade Chronicles 3"], ["Pokémon Pokopia"],
      ["Dragon Quest Monsters: The Withered World"], ["Mario Kart World"], ["Hela: Of Mice & Magic"],
      ["Professor Layton and the New World of Steam"], ["Call of Duty: Modern Warfare 4", "modern-warfare-4"],
      ["Zelda: Breath of the Wild"], ["Fire Emblem: Fortune's Weave"], ["Minecraft", "minecraft"],
      ["Kirby and the Forgotten Land"], ["The Ascent"], ["Hogwarts Legacy"], ["Fortnite", "fortnite"],
      ["Minecraft Dungeons 2"], ["Final Fantasy Resonance"]
    ]
  }
};

window.SOURCES = {
  keen: ["KeenGamer: Best GTA 6 settings to change first (Nov 18, 2026)", "https://www.keengamer.com/articles/guides/best-gta-6-settings-to-change-first-motion-blur-aim-and-ps5-pro"],
  beebomCtl: ["Beebom: Best GTA 6 controller settings (Nov 20, 2026)", "https://beebom.com/gta-6-best-controller-settings/"],
  beebomPs: ["Beebom: Best PS5 settings for GTA 6", "https://beebom.com/gta-6-best-ps5-settings/"],
  dfGta: ["Dexerto on Digital Foundry's GTA 6 PS5 vs PS5 Pro analysis", "https://www.dexerto.com/gta/gta-6-s-ps5-pro-upgrade-is-bigger-than-you-might-expect-3429387"],
  dexMw4: ["Dexerto: Best MW4 console settings", "https://www.dexerto.com/wikis/modern-warfare-4/best-console-settings/"],
  athMw4: ["AllThingsHow: MW4 controller defaults, deadzone and response curve (Oct 17, 2026)", "https://allthings.how/best-modern-warfare-4-controller-settings-for-deadzone-and-response-curve/"],
  doteMw4: ["Dot Esports: Best MW4 controller settings (Aug 31, 2026)", "https://dotesports.com/call-of-duty/guides/best-cod-mw4-controller-settings"],
  scufMw4: ["SCUF: Modern Warfare 4 best controller settings", "https://www.scufgaming.com/gaming/games/call-of-duty-modern-warfare-4/best-controller-settings/"],
  mw4Hz: ["Neoteo: MW4 Season 1 opens 120Hz without VRR (Nov 6 patch)", "https://www.neoteo.com/en/modern-warfare-4-season-1-sets-120hz-rule-without-vrr"],
  mw4Beta: ["Digital Citizen: MW4 beta targets 120 fps on Xbox Series X|S", "https://www.digitalcitizen.life/call-of-duty-modern-warfare-4-beta-targets-120-fps-on-xbox-series-x-and-series-s/"],
  mw4Pro: ["PSU: MW4 on PS5 Pro, upgraded PSSR and unlocked frame rate", "https://www.psu.com/news/call-of-duty-modern-warfare-4-will-take-full-advantage-of-ps5-pro-with-upgraded-pssr-unlocked-frame-rate-for-vrr-120hz/"],
  mw4Sw: ["Notebookcheck: MW4 on Switch 2 targets 60 fps docked and handheld", "https://notebookcheck.net/Call-of-Duty-Modern-Warfare-4-Switch-2-60-fps-performance-impresses-in-first-video.1375159.0.html"],
  mw4Sw2: ["Wccftech: MW4 Switch 2 prioritizes frame rate; no 120Hz mode", "https://wccftech.com/call-of-duty-switch-2-nintendo-deal-disappoints-testers/"],
  epic120: ["Epic Games help: Enable 120 FPS in Fortnite on PS5 or Xbox Series X|S", "https://www.epicgames.com/help/c-34254770/a12710223"],
  epicUE5: ["Epic Games help: Nanite, Lumen and TSR need 120 FPS Mode off", "https://www.epicgames.com/help/fortnite-battle-royale-c-202300000001636/technical-support-c-202300000001719/ps5-xbox-series-x-s-fortnite-hdr-a202300000085227"],
  setupFn: ["setup.gg: Best Fortnite controller settings (checked Sep 24, 2026)", "https://www.setup.gg/game/fortnite/best-controller-settings/"],
  fnSw: ["TweakTown: Fortnite on Switch 2 frame rate and resolution", "https://www.tweaktown.com/news/105598/fortnite-on-nintendo-switch-2-details-framerate-resolution-features-and-support/index.html"],
  stealthFn: ["StealthyGaming: Best Fortnite settings for beginners (May 5, 2026)", "https://stealthygaming.com/2026-best-fortnite-settings-for-beginners-pc-console/"],
  vgFn: ["VideoGamer: Best graphics settings for Fortnite on PS5", "https://www.videogamer.com/guides/fortnite-best-graphics-settings-ps5/"]
};

var PS = ["ps5", "ps5pro"];
var HOME = ["ps5", "ps5pro", "xbox"];

window.GAMES = [
  {
    id: "gta-6",
    name: "Grand Theft Auto VI",
    short: "GTA VI",
    color: "#ff3d7f",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["30 fps, locked", "About 1440p inside, upscaled. No graphics modes. Can dip into the mid-20s in big fights.", ["keen"]],
      ps5pro: ["30 fps, steadier", "Same 1440p inside, rebuilt by PSSR to near-4K, plus ray-traced shadows the base PS5 lacks. Nothing to switch on: it's automatic.", ["keen", "dfGta"]],
      xbox: ["30 fps target", "No graphics modes on Series X or Series S.", ["keen"]]
    },
    note: "GTA VI has no performance mode on any console, so \"Max FPS\" here means making 30 fps feel as clean and responsive as possible.",
    rows: [
      { c: 0, n: "Motion Blur Strength", p: "Settings → Display", v: { fps: "0", vis: "0–1", comp: "0", cine: "1–3" }, pickFor: ["cine"], w: "Blur smears detail whenever the camera moves. For the cinematic goal, a little blur hides 30 fps judder on slow pans.", s: ["keen", "beebomCtl"] },
      { c: 0, n: "HDR", p: "Settings → Display", v: "On, then run the in-game HDR calibration", s: ["keen"] },
      { c: 0, n: "High Contrast Shaders", p: "Settings → Display", v: { fps: "On", vis: "Off", comp: "On", cine: "Off" }, pickFor: ["vis", "cine"], w: "Recommended on for clarity; leave off if you want the image untouched.", s: ["keen"] },
      { c: 0, n: "Hit Effects Intensity", p: "Settings → Display", v: { fps: "Lower", vis: "Default", comp: "Lower", cine: "Default" }, pickFor: ["vis", "cine"], w: "Less screen clutter when you're hit.", s: ["keen"] },
      { c: 0, n: "Safe Zone", p: "Settings → Display", v: "Pull inward only if your TV crops the minimap or cash counter", s: ["keen"] },

      { c: 1, n: "Targeting", p: "Settings → Gameplay", d: "Partial", v: { fps: "Partial", vis: "Partial", comp: "Partial (Free Aim if you want pure skill)", cine: "Partial" }, w: "Partial gives help without full lock-on. Lock-On is the easiest option for casual play.", s: ["keen", "beebomCtl"] },
      { c: 1, n: "Aim Assist Strength", p: "Settings → Gameplay", d: "4", v: { fps: "4", vis: "4", comp: "4 with Partial · 0 with Free Aim", cine: "4" }, w: "Scale runs 0 to 4.", s: ["keen", "beebomCtl"] },
      { c: 1, n: "Horizontal / Vertical Look Sensitivity", p: "Settings → Controller", d: "7 / 7", v: "8–9 / 7–8", s: ["beebomCtl"] },
      { c: 1, n: "Horizontal / Vertical Aim Sensitivity", p: "Settings → Controller", d: "7 / 7", v: "7–8 / 6–7", s: ["beebomCtl"] },
      { c: 1, n: "Look / Aim Acceleration", p: "Settings → Controller", d: "7 / 7", v: "6–7 / 5–6", w: "Lower acceleration stops the camera speeding up while you track a moving target.", s: ["beebomCtl"] },
      { c: 1, n: "Aim Response Curve", p: "Settings → Controller", d: "Standard", v: { fps: "Linear or Precision", vis: "Standard", comp: "Linear or Precision", cine: "Standard" }, pickFor: ["vis", "cine"], s: ["beebomCtl"] },
      { c: 1, n: "Left / Right Stick Deadzone", p: "Settings → Controller → DualSense", d: "4", v: "2–3, raised one step at a time if the camera drifts", plat: PS, s: ["beebomCtl"] },
      { c: 1, n: "Shooting Assist", p: "Settings → Gameplay", d: "On", v: { fps: "On", vis: "On", comp: "On (Off with Free Aim)", cine: "On" }, s: ["keen", "beebomCtl"] },
      { c: 1, n: "Quick Draw", p: "Settings → Gameplay", d: "On", v: "On", s: ["keen", "beebomCtl"] },
      { c: 1, n: "Adaptive Triggers Resistance", p: "Settings → Controller → DualSense", d: "On", v: { fps: "Off", vis: "On", comp: "Off", cine: "On" }, plat: PS, w: "Resistance makes fast trigger pulls harder in fights, and adds feel in the story.", s: ["beebomCtl"] },

      { c: 2, n: "Drive-By Assist", p: "Settings → Gameplay", d: "On", v: "On", w: "Helps you hit targets while shooting from a vehicle.", s: ["keen", "beebomCtl"] },
      { c: 2, n: "Camera Height (All Vehicles)", p: "Settings → Camera", v: "3 (High)", w: "See over traffic.", s: ["beebomCtl"] },
      { c: 2, n: "Adaptive Speed Limiter", p: "Settings → Controller → DualSense", d: "On", v: { fps: "Off", vis: "On", comp: "Off", cine: "On" }, plat: PS, w: "Off for races, on for cruising.", s: ["beebomCtl"] },
      { c: 2, n: "Aircraft Movement (invert)", p: "Settings → Controller", d: "On", v: "Off if you nose-dive on your first flight", s: ["beebomCtl"] },
      { c: 2, n: "Nitrous", p: "Settings → Gameplay → Accessibility", d: "Hold", v: "Press", s: ["beebomCtl"] },
      { c: 2, n: "Holster in Vehicle", p: "Settings → Gameplay", d: "Automatic", v: "Automatic", s: ["beebomCtl"] },

      { c: 3, n: "Movement Speed", p: "Settings → Gameplay → Movement", d: "Walk", v: "Jog (or Run)", s: ["keen", "beebomCtl"] },
      { c: 3, n: "Run & Sprint", p: "Settings → Gameplay → Movement", d: "Hold", v: "Toggle on the Default scheme, Hold on Classic", s: ["beebomCtl"] },
      { c: 3, n: "Vibration & Haptics Strength", p: "Settings → Controller → DualSense", d: "10", v: { fps: "7–8", vis: "10", comp: "7–8", cine: "10" }, plat: PS, s: ["beebomCtl"] },

      { c: 4, n: "Camera Shake", p: "Settings → Camera", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["keen", "beebomCtl"] },
      { c: 4, n: "Crash Camera", p: "Settings → Camera", v: { fps: "Lowest", vis: "Lowest", comp: "Lowest", cine: "Default" }, pickFor: ["cine"], s: ["keen"] },
      { c: 4, n: "Kill Camera", p: "Settings → Camera", v: { fps: "Lower", vis: "Default", comp: "Lower", cine: "Default" }, w: "Turn it down if it interrupts long shootouts.", s: ["keen"] },
      { c: 4, n: "Camera Height (On Foot)", p: "Settings → Camera", v: "High", s: ["beebomCtl"] },
      { c: 4, n: "Camera Bob", p: "Settings → Camera", v: "5 or lower", s: ["beebomCtl"] },

      { c: 5, n: "Subtitles", p: "Settings → Audio", d: "Mission Only", v: "On", s: ["keen"] },
      { c: 5, n: "3D Audio (PS5) / Spatial Audio (Xbox)", p: "Console settings", v: "On with headphones", s: ["keen"] },
      { c: 5, n: "Tinnitus Reduction", p: "Settings → Audio", v: "On", s: ["keen"] },
      { c: 5, n: "Mute Licensed Music", p: "Settings → Audio", v: "On only when streaming or recording", s: ["keen"] },

      { c: 6, n: "Navigation", p: "Settings → UI → Navigation", v: "Minimap and Compass (Dynamic)", w: "Recommended for a first playthrough.", s: ["keen"] },

      { c: 7, n: "TV picture mode", p: "Your TV", v: "Game mode", s: ["keen"] },
      { c: 7, n: "Motion smoothing", p: "Your TV (TruMotion, Motion Plus…)", v: "Off", s: ["keen"] },
      { c: 7, n: "120Hz output, VRR, ALLM", p: "Console video settings", v: "Automatic. 120Hz does nothing for a 30 fps game, but it's harmless", s: ["keen", "beebomPs"] }
    ]
  },

  {
    id: "modern-warfare-4",
    name: "Call of Duty: Modern Warfare 4",
    short: "MW4",
    color: "#3dff8b",
    on: ["ps5", "ps5pro", "xbox", "switch2"],
    perf: {
      ps5: ["60 or 120Hz", "Performance Mode (120Hz) works on any 120Hz display. The Season 1 patch (Nov 6) dropped the VRR requirement.", ["mw4Hz"]],
      ps5pro: ["Unlocked at 120Hz + VRR", "Upgraded PSSR and higher graphics quality. With 120Hz and VRR both on, the frame rate is unlocked.", ["mw4Pro"]],
      xbox: ["60 or 120Hz", "In beta testing on Series X, 120Hz mode rendered around 1080p and ran about 110–120 fps in multiplayer, 80–90 in the campaign. VRR is no longer required since Season 1.", ["mw4Beta", "mw4Hz"]],
      switch2: ["60 fps target", "Docked and handheld both aim for 60 fps, with dynamic resolution. No 120Hz mode.", ["mw4Sw", "mw4Sw2"]]
    },
    rows: [
      { c: 0, n: "Performance Mode (120Hz)", p: "Settings → Graphics", v: { fps: "On (needs a 120Hz display)", vis: "Off, 60Hz", comp: "On (needs a 120Hz display)", cine: "Off, 60Hz" }, pickFor: ["vis", "cine"], plat: HOME, w: "120Hz lowers resolution to roughly double the frame rate.", s: ["mw4Hz", "mw4Beta"] },
      { c: 0, n: "VRR", p: "Console + TV", v: { fps: "On", vis: "On", comp: "On", cine: "On" }, plat: ["ps5pro"], w: "On PS5 Pro, 120Hz plus VRR unlocks the frame rate.", s: ["mw4Pro"] },
      { c: 0, n: "World / Weapon Motion Blur", p: "Settings → Graphics → Quality", v: { fps: "Off / Off", vis: "Off / Off", comp: "Off / Off", cine: "On / On" }, pickFor: ["cine"], s: ["dexMw4"] },
      { c: 0, n: "Film Grain", p: "Settings → Graphics → Quality", v: { fps: "0", vis: "0", comp: "0", cine: "Default" }, pickFor: ["cine"], s: ["dexMw4"] },
      { c: 0, n: "World / Weapon Depth of Field", p: "Settings → Graphics → Quality", v: { fps: "Off / Off", vis: "Off / Off", comp: "Off / Off", cine: "On / On" }, pickFor: ["cine"], w: "Depth of field blurs the background behind what you aim at.", s: ["dexMw4"] },
      { c: 0, n: "FidelityFX CAS", p: "Settings → Graphics → Quality", v: "On, strength 80", w: "Sharpens the upscaled image.", plat: HOME, s: ["dexMw4"] },
      { c: 0, n: "On-Demand Texture Streaming", p: "Settings → Graphics → Quality", v: "Optimized", plat: HOME, s: ["dexMw4"] },
      { c: 0, n: "Field of View", p: "Settings → Graphics → View", v: { fps: "105", vis: "105", comp: "105", cine: "Default" }, pickFor: ["cine"], w: "Wider view shows more of the map around you.", s: ["dexMw4"] },
      { c: 0, n: "ADS Field of View", p: "Settings → Graphics → View", v: "Affected", s: ["dexMw4"] },
      { c: 0, n: "Inverted Flashbang", p: "Settings → Graphics → View", v: "On", s: ["dexMw4"] },

      { c: 1, n: "Target Aim Assist / ADS Aim Assist", p: "Settings → Controller → Aiming", d: "On / On", v: "On / On", s: ["athMw4", "doteMw4"] },
      { c: 1, n: "Aim Response Curve Type", p: "Settings → Controller → Aiming (advanced)", d: "Standard", v: { fps: "Standard", vis: "Standard", comp: "Dynamic or Linear", cine: "Standard" }, w: "Stay on Standard while learning, then try Dynamic or Linear.", s: ["athMw4"] },
      { c: 1, n: "Horizontal / Vertical Stick Sensitivity", p: "Settings → Controller → Inputs", d: "1.20", v: "Raise in small steps from 1.20", s: ["athMw4"] },
      { c: 1, n: "ADS Sensitivity Transition Timing", p: "Settings → Controller → Aiming (advanced)", d: "Gradual", v: { fps: "Gradual", vis: "Gradual", comp: "Instant", cine: "Gradual" }, s: ["athMw4"] },
      { c: 1, n: "Right Stick Min / Max", p: "Settings → Controller → Deadzone Inputs", d: "15 / 99", v: { fps: "Lower until drift, then +1 / 99", vis: "Lower until drift, then +1 / 99", comp: "1–6 / 95–99", cine: "Lower until drift, then +1 / 99" }, w: "Turn on Test Stick Deadzone while you tune it.", s: ["athMw4", "doteMw4"] },
      { c: 1, n: "Left Stick Min / Max", p: "Settings → Controller → Deadzone Inputs", d: "15 / 99", v: "1–5 / 65–75", s: ["doteMw4"] },
      { c: 1, n: "Left / Right Trigger Deadzone", p: "Settings → Controller → Deadzone Inputs", d: "13", v: { fps: "13", vis: "13", comp: "0–5", cine: "13" }, w: "Lower means a shorter trigger pull before you fire.", s: ["athMw4", "scufMw4"] },
      { c: 1, n: "Controller Vibration", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["doteMw4", "scufMw4"] },
      { c: 1, n: "Trigger Effect", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], plat: PS, w: "Off keeps recoil control consistent.", s: ["doteMw4"] },

      { c: 2, n: "Ground Vehicles sensitivity multiplier", p: "Settings → Controller → Aiming", d: "1.00", v: "1.00, tune only after on-foot aim feels right", pickFor: ["fps", "vis", "comp", "cine"], s: ["athMw4"] },
      { c: 2, n: "Air Vehicles sensitivity multiplier", p: "Settings → Controller → Aiming", d: "1.00", v: "1.00, tune only after on-foot aim feels right", pickFor: ["fps", "vis", "comp", "cine"], s: ["athMw4"] },
      { c: 2, n: "Vehicle Field of View", p: "Settings → Graphics → View", v: "Default", s: ["dexMw4"] },

      { c: 3, n: "Slide Maintains Sprint", p: "Settings → Controller → Movement", d: "Off", v: "On", s: ["athMw4"] },
      { c: 3, n: "Tactical Sprint Activation", p: "Settings → Controller → Movement (advanced)", v: "Single Tap", s: ["athMw4", "scufMw4"] },
      { c: 3, n: "Sprint / Tactical Sprint Behavior", p: "Settings → Controller → Movement (advanced)", v: "Toggle", s: ["athMw4"] },

      { c: 4, n: "1st / 3rd Person Camera Movement", p: "Settings → Graphics → View", v: { fps: "Minimal", vis: "Minimal", comp: "Minimal", cine: "Default" }, pickFor: ["cine"], s: ["dexMw4"] },

      { c: 7, n: "Play mode", p: "Switch 2", v: { fps: "Either. Both target 60 fps", vis: "Handheld (looks cleaner on the small screen)", comp: "Docked with a wired controller", cine: "Docked on a big TV" }, pickFor: ["comp", "cine"], plat: ["switch2"], s: ["mw4Sw", "mw4Sw2"] }
    ]
  },

  {
    id: "fortnite",
    name: "Fortnite",
    short: "Fortnite",
    color: "#ffd23d",
    on: ["ps5", "ps5pro", "xbox", "switch2"],
    perf: {
      ps5: ["60 or 120 fps", "Default 60 fps mode turns on Nanite, Lumen, virtual shadow maps and TSR. 120 FPS Mode trades those for frame rate.", ["epicUE5", "epic120"]],
      ps5pro: ["60 or 120 fps", "Same two choices as PS5: full Unreal Engine 5 visuals at 60, or 120 FPS Mode.", ["epicUE5", "epic120"]],
      xbox: ["60 or 120 fps", "Same split: Nanite, Lumen and TSR only with 120 FPS Mode off.", ["epicUE5", "epic120"]],
      switch2: ["60 fps", "60 fps docked (2176×1224) and handheld (1600×900). It launched without a 120 fps mode.", ["fnSw"]]
    },
    rows: [
      { c: 0, n: "120 FPS Mode", p: "Settings → Video", v: { fps: "On", vis: "Off (keeps Nanite, Lumen and TSR)", comp: "On", cine: "Off (keeps Nanite, Lumen and TSR)" }, plat: HOME, s: ["epic120", "epicUE5"] },
      { c: 0, n: "Motion Blur", p: "Settings → Video", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["stealthFn"] },
      { c: 0, n: "Brightness", p: "Settings → Video", v: { fps: "100%", vis: "100%", comp: "100–120%", cine: "100%" }, pickFor: ["fps", "vis", "cine"], s: ["vgFn"] },
      { c: 0, n: "Show FPS", p: "Settings → Video", v: { fps: "On", vis: "Off", comp: "On", cine: "Off" }, w: "Optional: handy for checking you're really at 120.", s: ["stealthFn"] },

      { c: 1, n: "Look / Aim (ADS) Sensitivity", p: "Settings → Controller", v: "4 / 4 (try 5 look if it feels slow)", s: ["setupFn"] },
      { c: 1, n: "Build / Edit Mode multiplier", p: "Settings → Controller", v: "2.0–2.2x / 2.0–2.3x", s: ["setupFn"] },
      { c: 1, n: "Advanced options", p: "Settings → Controller", v: "On: Look speed 40–45%, ADS look speed 15%, all turning boosts 0%, boost ramp 0.00s", s: ["setupFn"] },
      { c: 1, n: "Look Dampening Time", p: "Settings → Controller", v: "0.20s", s: ["setupFn"] },
      { c: 1, n: "Left / Right Stick Deadzone", p: "Settings → Controller", v: "5% / 5%, raise 1% at a time only if a stick drifts", s: ["setupFn"] },
      { c: 1, n: "Look Input Curve", p: "Settings → Controller", v: { fps: "Exponential", vis: "Exponential", comp: "Exponential, or Linear for faster close-range response", cine: "Exponential" }, s: ["setupFn"] },
      { c: 1, n: "Aim Assist Strength", p: "Settings → Controller", v: "100%", w: "Using gyro aiming turns aim assist off.", s: ["setupFn"] },
      { c: 1, n: "Vibration", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["setupFn"] },
      { c: 1, n: "DualSense trigger resistance", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], plat: PS, s: ["stealthFn"] },

      { c: 3, n: "Controller configuration", p: "Settings → Controller", v: "Builder Pro", s: ["setupFn"] },
      { c: 3, n: "Build Immediately", p: "Settings → Controller", v: "On", s: ["setupFn"] },
      { c: 3, n: "Edit Hold Time", p: "Settings → Controller", v: "0.100s (or a dedicated edit button)", s: ["setupFn"] },

      { c: 5, n: "Visualize Sound Effects", p: "Settings → Audio", v: { fps: "On", vis: "Optional", comp: "On", cine: "Optional" }, w: "Shows on-screen icons for footsteps, gunshots and chests.", s: ["stealthFn"] },

      { c: 7, n: "PS5 Game Presets", p: "PS5 Settings → Save Data and Game/App Settings → Game Presets", v: { fps: "Performance Mode", vis: "Resolution Mode", comp: "Performance Mode", cine: "Resolution Mode" }, pickFor: ["vis", "cine"], plat: PS, w: "Performance Mode is required before Fortnite offers 120 FPS Mode.", s: ["epic120"] },
      { c: 7, n: "Xbox refresh rate", p: "Xbox Settings → General → TV & Display Options → Refresh Rate", v: { fps: "120 Hz", vis: "60 Hz", comp: "120 Hz", cine: "60 Hz" }, pickFor: ["vis", "cine"], plat: ["xbox"], w: "Close Fortnite first, then come back and switch 120 FPS Mode on.", s: ["epic120"] },
      { c: 7, n: "Play mode", p: "Switch 2", v: { fps: "Either. Both run at 60 fps", vis: "Docked (2176×1224)", comp: "Docked", cine: "Docked" }, plat: ["switch2"], s: ["fnSw"] }
    ]
  }
];

/* ---------- Batch 2 (December 14, 2026) ---------- */
Object.assign(window.SOURCES, {
  xbgS1: ["Xboxygen: MW4 and Warzone Season 1 opens 120Hz Performance Mode without VRR (Nov 6, 2026)", "https://www.xboxygen.com/?p=373252"],
  wcS1: ["Windows Central: Season 1 brings 120Hz back to all 120Hz displays", "https://www.windowscentral.com/gaming/call-of-duty/modern-warfare-4-bringing-back-120hz"],
  beebomWz: ["Beebom: Best Warzone controller settings (updated Dec 31, 2025)", "https://beebom.com/best-warzone-controller-settings/"],
  ggWz: ["Gamer Guides: Best Warzone settings 2026 (updated Nov 26, 2026)", "https://gamer-guides.com/warzone/best-warzone-settings/"],
  rlHelp: ["Rocket League support: Enhanced support for PS5 and Xbox Series X|S", "https://rocketleaguehelp.epicgames.com/help/en-US/c-Category_RocketLeague/c-RocketLeague_TechnicalSupport/is-there-enhanced-rocket-league-support-for-playstation-5-and-xbox-series-x-s-a000084218"],
  opsRL: ["Operation Sports: Best Rocket League camera, controller and game settings (Jun 23, 2025)", "https://www.operationsports.com/best-rocket-league-game-settings-controls"],
  esnRL: ["Esports.net: Rocket League pro settings", "https://www.esports.net/wiki/guides/rocket-league-pro-settings/"],
  trRiv: ["TechRadar: Marvel Rivals best graphics settings for PS5, PS5 Pro and Xbox (May 16, 2025)", "https://www.techradar.com/gaming/marvel-rivals-best-graphics-settings-ps5-ps5-pro-xbox"],
  tsRiv: ["Turbosmurfs: Marvel Rivals controller settings 2026 (Sep 2, 2026)", "https://turbosmurfs.gg/?p=7868"],
  eaFps: ["EA Help: How to change and cap your FPS in Apex Legends", "https://help.ea.com/no/articles/apex-legends/change-and-cap-fps"],
  eaBest: ["EA Help: Best settings for Apex Legends", "https://help.ea.com/en/articles/apex-legends/best-settings-pc"],
  gpApex: ["Gamepur: Best console settings in Apex Legends (Oct 18, 2022)", "https://www.gamepur.com/guides/the-best-console-settings-in-apex-legends"],
  doteFC: ["Dot Esports: Best EA FC 27 camera and controller settings (Sep 30, 2026)", "https://dotesports.com/ea-sports-fc/guides/best-ea-fc-27-camera-controller-settings"],
  destFC: ["Destructoid: Best camera and controller settings in FC 27", "https://www.destructoid.com/best-camera-and-controller-settings-in-fc-27/"],
  tsR6: ["Timesaver: Rainbow Six Siege best settings Y11S3 (Sep 19, 2026)", "https://timesaver.gg/blog/rainbow-six-siege-best-settings-y11s3"],
  alvR6: ["ALVIRAN: Best R6 settings 2026", "https://alviran.net/blog/r6-siege-settings-guide-2026/"],
  u7R6: ["U7BUY: Rainbow Six Siege settings (Ubisoft console targets)", "https://www.u7buy.com/blog/rainbow-six-siege-settings/"],
  honeR6: ["Hone: Best Rainbow Six Siege settings for PC, Xbox and PS5 (Dec 9, 2025)", "https://hone.gg/blog/rainbow-six-siege-settings/"],
  skR6: ["Sportskeeda: Best FOV settings for Rainbow Six Siege X", "https://www.sportskeeda.com/gaming-tech/best-fov-settings-rainbow-six-siege-x"],
  phFH: ["PlayHub: Forza Horizon 6 best settings (May 15, 2026)", "https://playhub.com/blog/forza-horizon-6/best-settings-673244"],
  dexFH: ["Dexerto: Best Forza Horizon 6 controller settings", "https://www.dexerto.com/wikis/forza-horizon-6/best-controller-settings/"],
  trxFH: ["Traxion: Forza Horizon 6 Xbox graphics and performance modes", "https://traxion.gg/forza-horizon-6-xbox-graphics-and-performance-modes-detailed/"],
  forzaNet: ["Forza.net: Forza Horizon 6 PS5 pre-order and release", "https://forza.net/news/forza-horizon-6-pre-order-ps5"],
  mcVV: ["Minecraft.net: Vibrant Visuals", "https://minecraft.net/en-us/vibrant-visuals-update"],
  skVV: ["Sportskeeda: Vibrant Visuals best settings and how to turn it on", "https://www.sportskeeda.com/minecraft/minecraft-bedrock-vibrant-visuals-how-turn-on-best-settings-requirements"],
  tvMC: ["Twisted Voxel: Minecraft Switch 2 Performance vs Quality mode (Oct 31, 2026)", "https://twistedvoxel.com/minecraft-switch-2-graphics-modes/"],
  wcMC: ["Windows Central: Minecraft Vibrant Visuals on Xbox Series X|S", "https://www.windowscentral.com/gaming/minecraft/minecraft-vibrant-visuals-what-it-gets-right-and-where-it-falls-short"]
});

window.GAMES.push(
  {
    id: "warzone", name: "Call of Duty: Warzone", short: "Warzone", color: "#9bff3d",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["60 or 120Hz", "Performance Mode (120Hz) needs a 120Hz display. Since Season 1 (Nov 6) VRR is recommended but no longer required.", ["xbgS1", "wcS1"]],
      ps5pro: ["60 or 120Hz", "Same rule as PS5: any 120Hz display unlocks Performance Mode, VRR recommended.", ["xbgS1", "wcS1"]],
      xbox: ["60 or 120Hz", "Performance Mode (120Hz) on any 120Hz display since Season 1; VRR recommended.", ["xbgS1", "wcS1"]]
    },
    rows: [
      { c: 0, n: "Performance Mode (120Hz)", p: "Settings → Graphics", v: { fps: "On", vis: "Off, 60Hz", comp: "On", cine: "Off, 60Hz" }, pickFor: ["vis", "cine"], s: ["xbgS1"] },
      { c: 0, n: "Field of View", p: "Settings → Graphics → View", v: { fps: "105", vis: "105", comp: "105", cine: "Default" }, pickFor: ["cine"], s: ["beebomWz"] },
      { c: 0, n: "ADS Field of View / Weapon Field of View", p: "Settings → Graphics → View", v: "Affected / Wide", s: ["beebomWz"] },
      { c: 1, n: "Horizontal / Vertical Stick Sensitivity", p: "Settings → Controller", v: "7 / 7", s: ["beebomWz"] },
      { c: 1, n: "Right Stick Min deadzone", p: "Settings → Controller → Deadzone Inputs", v: "0 (3 if the stick drifts)", s: ["ggWz"] },
      { c: 1, n: "Left Stick Min / Max", p: "Settings → Controller → Deadzone Inputs", v: "1–3 / 67–70", s: ["ggWz"] },
      { c: 1, n: "Aim Response Curve Type", p: "Settings → Controller → Aiming", v: "Dynamic", s: ["beebomWz"] },
      { c: 1, n: "ADS Sensitivity Transition Timing", p: "Settings → Controller → Aiming", v: "Instant", s: ["beebomWz"] },
      { c: 1, n: "Custom Sensitivity Per Zoom", p: "Settings → Controller → Aiming", v: "On: 0.85 up to 5x zoom, 1.00 above", s: ["beebomWz"] },
      { c: 1, n: "Target Aim Assist / ADS Aim Assist", p: "Settings → Controller → Aiming", v: "On / On", s: ["beebomWz"] },
      { c: 1, n: "Controller Vibration", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["beebomWz"] },
      { c: 1, n: "Trigger Effect", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], plat: PS, s: ["beebomWz"] },
      { c: 2, n: "Ground Vehicles / Air Killstreak multiplier", p: "Settings → Controller → Aiming", v: "1.00 / 1.00", s: ["beebomWz"] },
      { c: 2, n: "Vehicle Field of View", p: "Settings → Graphics → View", v: "Default", s: ["beebomWz"] },
      { c: 3, n: "Sprint Assist", p: "Settings → Controller → Movement", v: "Tactical Sprint Assist", s: ["beebomWz"] },
      { c: 3, n: "Slide Maintains Sprint", p: "Settings → Controller → Movement", v: "On", s: ["beebomWz"] },
      { c: 3, n: "Tactical Sprint Activation", p: "Settings → Controller → Movement", v: "Single Tap Sprint", s: ["beebomWz"] },
      { c: 3, n: "Auto Door Peek", p: "Settings → Controller → Movement", v: "Off", s: ["beebomWz"] },
      { c: 5, n: "Mute Licensed Music", p: "Settings → Audio", v: { fps: "On", vis: "Optional", comp: "On", cine: "Off" }, pickFor: ["vis", "cine"], s: ["ggWz"] }
    ]
  },
  {
    id: "rocket-league", name: "Rocket League", short: "Rocket League", color: "#3db8ff",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["60 or 120 fps", "4K at 60 fps with HDR, or 4K at 120 fps without HDR when 120 Hz output is on.", ["rlHelp"]],
      ps5pro: ["60 or 120 fps", "Same choice as PS5: 60 fps with HDR, or 120 fps with HDR off.", ["rlHelp"]],
      xbox: ["60 or 120 fps", "Series X: Performance 2688×1512 at 120 fps with HDR, Quality 4K/60. Series S: 1344×756 at 120, or 1080p/60.", ["rlHelp"]]
    },
    rows: [
      { c: 0, n: "Video Quality", p: "Settings → Video", v: { fps: "Performance (120 fps)", vis: "Quality (4K/60)", comp: "Performance (120 fps)", cine: "Quality (4K/60)" }, plat: ["xbox"], s: ["rlHelp"] },
      { c: 0, n: "Enable 120 Hz Output", p: "PS5 Settings → Screen and Video", v: { fps: "On (HDR turns off)", vis: "Off (keeps HDR)", comp: "On (HDR turns off)", cine: "Off (keeps HDR)" }, plat: PS, s: ["rlHelp"] },
      { c: 2, n: "Steering / Aerial Sensitivity", p: "Settings → Controls", v: "1.10 / 1.10", s: ["opsRL"] },
      { c: 2, n: "Controller Deadzone", p: "Settings → Controls", v: { fps: "0.15", vis: "0.15", comp: "0.05–0.10, lowest without drift", cine: "0.15" }, s: ["opsRL", "esnRL"] },
      { c: 2, n: "Dodge Deadzone", p: "Settings → Controls", v: { fps: "0.60", vis: "0.60", comp: "0.40–0.70", cine: "0.60" }, s: ["opsRL", "esnRL"] },
      { c: 2, n: "Controller Vibration", p: "Settings → Controls", v: { fps: "Disabled", vis: "Disabled", comp: "Disabled", cine: "On" }, pickFor: ["cine"], s: ["opsRL"] },
      { c: 4, n: "Camera Shake", p: "Settings → Camera", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["opsRL"] },
      { c: 4, n: "Field of View", p: "Settings → Camera", v: "110", s: ["opsRL"] },
      { c: 4, n: "Distance / Height / Angle", p: "Settings → Camera", v: "270 / 110 / -3.0", s: ["opsRL"] },
      { c: 4, n: "Stiffness / Swivel Speed / Transition Speed", p: "Settings → Camera", v: "0.50 / 4.00 / 1.0", s: ["opsRL"] },
      { c: 4, n: "Ball Camera Mode", p: "Settings → Controls", v: "Toggle", s: ["opsRL"] }
    ]
  },
  {
    id: "marvel-rivals", name: "Marvel Rivals", short: "Rivals", color: "#ff3d3d",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["60 or 120 fps", "Standard Mode runs 1440p at 60 fps; High Frame Rate Mode runs 120 fps at a lower resolution.", ["trRiv"]],
      ps5pro: ["4K60 Pro or 120 fps", "Pro Mode targets 4K at 60 fps with Lumen lighting and reflections; High Frame Rate Mode runs 120 fps at a higher resolution than base PS5.", ["trRiv"]],
      xbox: ["60 or 120 fps", "Series X has Standard and High Frame Rate (120 fps) modes. Series S has Standard Mode at 60 fps only.", ["trRiv", "tsRiv"]]
    },
    rows: [
      { c: 0, n: "Graphics Mode", p: "Settings → Graphics", v: { fps: "High Frame Rate (120 fps)", vis: "Standard (1440p/60)", comp: "High Frame Rate (120 fps)", cine: "Standard (1440p/60)" }, pickFor: ["vis", "cine"], plat: ["ps5", "xbox"], w: "120 fps needs a 120Hz display set up at console level. Series S only has Standard.", s: ["trRiv", "tsRiv"] },
      { c: 0, n: "Graphics Mode", p: "Settings → Graphics", v: { fps: "High Frame Rate (120 fps)", vis: "Pro Mode (4K/60)", comp: "High Frame Rate (120 fps)", cine: "Pro Mode (4K/60)" }, plat: ["ps5pro"], s: ["trRiv"] },
      { c: 0, n: "Enemy outline color", p: "Settings → Accessibility", v: { fps: "Yellow", vis: "Default", comp: "Yellow", cine: "Default" }, pickFor: ["vis", "cine"], w: "Stands out against the dark purple and blue maps.", s: ["trRiv"] },
      { c: 1, n: "Aim Sensitivity Curve Type", p: "Settings → Controller", v: "Linear Curve", s: ["tsRiv"] },
      { c: 1, n: "Vertical sensitivity", p: "Settings → Controller", v: "100–200 (guides vary)", s: ["tsRiv"] },
      { c: 1, n: "Min / Max Input Deadzone", p: "Settings → Controller", v: "1 / 1, raise the minimum until drift stops", s: ["tsRiv"] },
      { c: 1, n: "Aim Assist Strength", p: "Settings → Controller", v: "80–90", s: ["tsRiv"] },
      { c: 1, n: "Aim Assist Window Size", p: "Settings → Controller", v: "30–40", s: ["tsRiv"] },
      { c: 1, n: "Aim Assist Ease In", p: "Settings → Controller", v: "Projectile heroes 80 · hitscan 40 · melee 0", s: ["tsRiv"] },
      { c: 1, n: "Horizontal Max Deadzone Response Time", p: "Settings → Controller", v: "30", s: ["tsRiv"] },
      { c: 1, n: "Trigger Effect", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], plat: PS, s: ["tsRiv"] },
      { c: 1, n: "Vibration", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["tsRiv"] }
    ]
  },
  {
    id: "apex-legends", name: "Apex Legends", short: "Apex", color: "#ff5a3d",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["60 or 120 fps", "Set Graphics Mode to Performance for 120 fps. Needs a 120Hz display and an HDMI cable that supports it.", ["eaFps"]],
      ps5pro: ["60 or 120 fps", "Same as PS5: Graphics Mode → Performance for 120 fps on a 120Hz display.", ["eaFps"]],
      xbox: ["60 or 120 fps", "Graphics Mode → Performance gives 120 fps on a 120Hz display.", ["eaFps"]]
    },
    rows: [
      { c: 0, n: "Graphics Mode", p: "Settings → Video", v: { fps: "Performance", vis: "Off (default)", comp: "Performance", cine: "Off (default)" }, pickFor: ["vis", "cine"], s: ["eaFps"] },
      { c: 0, n: "Field of View", p: "Settings → Video", d: "70", v: { fps: "110", vis: "90–100", comp: "110", cine: "90" }, pickFor: ["cine"], w: "Higher shows more around you; far enemies look smaller.", s: ["eaBest", "gpApex"] },
      { c: 0, n: "FOV Ability Scaling", p: "Settings → Video", v: "Enabled", s: ["gpApex"] },
      { c: 0, n: "Sprint View Shake", p: "Settings → Video", v: { fps: "Minimal", vis: "Minimal", comp: "Minimal", cine: "Normal" }, pickFor: ["cine"], s: ["eaBest", "gpApex"] },
      { c: 0, n: "Brightness", p: "Settings → Video", v: { fps: "Slightly higher", vis: "Default", comp: "Slightly higher", cine: "Default" }, pickFor: ["vis", "cine"], s: ["eaBest"] },
      { c: 1, n: "Look Sensitivity / ADS", p: "Settings → Controller", d: "3 / 3", v: "4 / 3", s: ["eaBest"] },
      { c: 1, n: "Response Curve", p: "Settings → Controller", v: { fps: "Classic", vis: "Classic", comp: "Linear (shows stick drift more)", cine: "Classic" }, s: ["eaBest"] },
      { c: 5, n: "Master / Sound Effects Volume", p: "Settings → Audio", v: "100% / 100%", s: ["eaBest", "gpApex"] },
      { c: 5, n: "Dialogue / Music / Lobby Music", p: "Settings → Audio", v: { fps: "85% / under 50% / under 50%", vis: "85% / under 50% / under 50%", comp: "85% / under 50% / under 50%", cine: "Default" }, pickFor: ["cine"], s: ["gpApex"] },
      { c: 6, n: "Interact Prompt Style", p: "Settings → Gameplay", v: "Compact", s: ["gpApex"] },
      { c: 6, n: "Taking Damage Closes Deathbox or Crafting Menu", p: "Settings → Gameplay", v: "On", s: ["gpApex"] }
    ]
  },
  {
    id: "ea-sports-fc-27", name: "EA Sports FC 27", short: "FC 27", color: "#3dffd0",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["Camera + assists", "In FC the settings that change how you play are the camera and the controller assists. They're the same on every console.", []],
      ps5pro: ["Camera + assists", "Same settings as PS5.", []],
      xbox: ["Camera + assists", "Same settings as PlayStation.", []]
    },
    note: "For a football game the four goals mostly change the camera and assist choices.",
    rows: [
      { c: 4, n: "11v11 Camera (online, offline, career, clubs)", p: "Settings → Camera", v: { fps: "Co-op", vis: "Co-op", comp: "Co-op", cine: "Tele Broadcast" }, pickFor: ["cine"], w: "Co-op sits high and shows most of the pitch.", s: ["doteFC", "destFC"] },
      { c: 4, n: "Height / Zoom", p: "Settings → Camera → Custom", v: "20 / 0–4 by screen size (2–4 on big TVs)", s: ["doteFC"] },
      { c: 4, n: "Camera Shake Visuals", p: "Settings → Camera", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["doteFC", "destFC"] },
      { c: 4, n: "Power Shot Zoom", p: "Settings → Camera", v: "On", s: ["doteFC"] },
      { c: 1, n: "Shot Assistance", p: "Settings → Controller", v: { fps: "Assisted", vis: "Assisted", comp: "Precision", cine: "Assisted" }, w: "Precision rewards good aim; Assisted is more consistent.", s: ["doteFC"] },
      { c: 1, n: "Auto Shots / Assisted Headers", p: "Settings → Controller", v: "Off / Off", s: ["doteFC"] },
      { c: 3, n: "Through Pass / Lobbed Through Pass", p: "Settings → Controller", v: "Semi / Semi", s: ["doteFC"] },
      { c: 3, n: "Ground Pass / Cross / Lob Pass Assistance", p: "Settings → Controller", v: "Assisted", s: ["doteFC"] },
      { c: 3, n: "Pass Receiver Lock", p: "Settings → Controller", v: "Late", s: ["doteFC"] },
      { c: 3, n: "Defending", p: "Settings → Controller", v: "Advanced Defending, Pass Block Assistance On", s: ["doteFC"] },
      { c: 3, n: "Professional Fouls", p: "Settings → Controller", v: "On", s: ["doteFC"] },
      { c: 3, n: "Auto Switching", p: "Settings → Controller", v: "Air Balls and Loose Balls, Move Assistance None", s: ["doteFC"] },
      { c: 3, n: "Right Stick Switching", p: "Settings → Controller", v: "Player Relative, sensitivity 5–7", s: ["doteFC"] },
      { c: 3, n: "Save Assistance", p: "Settings → Controller", v: "Semi", s: ["doteFC"] },
      { c: 3, n: "Analog Sprint", p: "Settings → Controller", v: "Off", s: ["destFC"] },
      { c: 3, n: "Trigger Effect", p: "Settings → Controller", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], plat: PS, s: ["destFC"] }
    ]
  },
  {
    id: "rainbow-six-siege", name: "Rainbow Six Siege X", short: "Siege X", color: "#d8d8ff",
    on: ["ps5", "ps5pro", "xbox"],
    perf: {
      ps5: ["120 fps target", "Core Siege targets 120 fps in Performance mode with a 120Hz display and output; Quality mode targets 60. Dual Front runs at 60.", ["alvR6", "u7R6"]],
      ps5pro: ["120 fps target", "Same targets as PS5: 120 fps Performance, 60 fps Quality, Dual Front at 60.", ["u7R6"]],
      xbox: ["120 fps target", "Series X and Series S both list a 120 fps Performance target for Core Siege.", ["u7R6"]]
    },
    rows: [
      { c: 0, n: "Display mode", p: "Settings → Display", v: { fps: "Performance (120 fps)", vis: "Quality (60 fps)", comp: "Performance (120 fps)", cine: "Quality (60 fps)" }, pickFor: ["vis", "cine"], s: ["alvR6"] },
      { c: 0, n: "Enable 120 Hz Output", p: "PS5 Settings → Screen and Video → Video Output", v: { fps: "On", vis: "Optional", comp: "On", cine: "Optional" }, plat: PS, w: "Without it the game stays at 60 fps.", s: ["honeR6"] },
      { c: 0, n: "Field of View", p: "Settings → Display", v: { fps: "82–90", vis: "82–90", comp: "90", cine: "82" }, pickFor: ["cine"], w: "The slider runs 60 to 90.", s: ["tsR6", "skR6"] },
      { c: 0, n: "Motion Blur", p: "Settings → Display", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["tsR6"] },
      { c: 1, n: "Look Around Speed", p: "Settings → Controls", v: "50–60", s: ["tsR6"] },
      { c: 1, n: "Horizontal / Vertical multiplier", p: "Settings → Controls", v: "1.0 / 1.0 (add 5–10% vertical only if needed)", s: ["tsR6"] },
      { c: 1, n: "ADS sensitivity", p: "Settings → Controls", v: "45–55, lower than hipfire", s: ["tsR6"] },
      { c: 1, n: "Left / Right Stick Deadzone", p: "Settings → Controls", d: "12–15", v: "5 / 5 if your controller doesn't drift", s: ["tsR6"] },
      { c: 1, n: "Response curve", p: "Settings → Controls", v: "Linear", s: ["tsR6"] },
      { c: 1, n: "Aim assist", p: "Settings → Controls", v: "On (Standard)", s: ["tsR6"] },
      { c: 1, n: "Vibration", p: "Settings → Controls", v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["cine"], s: ["tsR6"] }
    ]
  },
  {
    id: "forza-horizon-6", name: "Forza Horizon 6", short: "FH6", color: "#ff8a3d",
    on: ["xbox"],
    perf: {
      xbox: ["30 or 60 fps", "Series X: Quality is native 4K at 30 fps, Performance is dynamic 4K at 60. Series S: 1440p/30 or 1080p/60.", ["trxFH"]]
    },
    note: "Forza Horizon 6 comes to PS5 on January 26, 2027 (Premium early access January 21), with a 4K/30 Quality mode and a 60 fps Performance mode. We'll add PS5 settings at launch.",
    noteSrc: ["forzaNet"],
    rows: [
      { c: 0, n: "Graphics Mode", p: "Settings → Video", v: { fps: "Performance (60 fps)", vis: "Quality (4K/30)", comp: "Performance (60 fps)", cine: "Quality (4K/30)" }, w: "Quality is best for photo mode and cruising; Performance for racing.", s: ["phFH", "trxFH"] },
      { c: 0, n: "HDR", p: "Settings → Video", v: "On, if your TV is calibrated", s: ["phFH"] },
      { c: 0, n: "Motion Blur", p: "Settings → Video", v: { fps: "Off", vis: "Low", comp: "Off", cine: "Low" }, s: ["phFH"] },
      { c: 4, n: "Camera Shake", p: "Settings → Video", v: { fps: "Low", vis: "Low", comp: "Low", cine: "Default" }, pickFor: ["cine"], s: ["phFH"] },
      { c: 6, n: "Proximity Radar", p: "Settings → HUD", v: "On", w: "Most useful in cockpit, hood or bumper cameras.", s: ["phFH"] },
      { c: 2, n: "Braking Assist / ABS", p: "Settings → Difficulty", v: "Off / On to start", s: ["phFH"] },
      { c: 2, n: "Steering", p: "Settings → Difficulty", v: { fps: "Standard", vis: "Standard", comp: "Simulation", cine: "Standard" }, w: "Standard is easier on a controller.", s: ["phFH"] },
      { c: 2, n: "Traction / Stability Control", p: "Settings → Difficulty", v: "Off / Off (traction on for high-power RWD cars if needed)", s: ["phFH"] },
      { c: 2, n: "Shifting", p: "Settings → Difficulty", v: { fps: "Manual", vis: "Manual", comp: "Manual with Clutch", cine: "Manual" }, s: ["phFH"] },
      { c: 2, n: "Driving Line / Damage / Rewind", p: "Settings → Difficulty", v: "Braking Only / Cosmetic / On", s: ["phFH"] },
      { c: 2, n: "Steering Axis Deadzone Inside / Outside", p: "Settings → Advanced Controls", v: "0 / 95", s: ["dexFH"] },
      { c: 2, n: "Vibration", p: "Settings → Advanced Controls", v: "On", s: ["dexFH"] }
    ]
  },
  {
    id: "minecraft", name: "Minecraft", short: "Minecraft", color: "#7bd34a",
    on: ["ps5", "ps5pro", "xbox", "switch2"],
    perf: {
      ps5: ["Vibrant Visuals", "Bedrock on PS5 supports the Vibrant Visuals graphics mode: directional lighting, volumetric fog and more.", ["mcVV"]],
      ps5pro: ["Vibrant Visuals", "Same Vibrant Visuals graphics mode as PS5.", ["mcVV"]],
      xbox: ["Vibrant Visuals", "Supported on Series X and Series S. On Xbox, smoother play may cost some render distance.", ["mcVV", "wcMC"]],
      switch2: ["Performance or Quality", "Native Switch 2 edition (Oct 27, 2026). Performance aims for 60 fps; Quality runs about 30–40 fps with Vibrant Visuals, better lighting and longer render distance.", ["tvMC"]]
    },
    rows: [
      { c: 0, n: "Graphics mode", p: "Settings → Video", v: { fps: "Fancy (Vibrant Visuals off)", vis: "Vibrant Visuals", comp: "Fancy (Vibrant Visuals off)", cine: "Vibrant Visuals" }, pickFor: ["fps", "comp"], plat: HOME, s: ["skVV"] },
      { c: 0, n: "Graphics mode", p: "Settings → Video", v: { fps: "Performance", vis: "Quality", comp: "Performance", cine: "Quality" }, plat: ["switch2"], s: ["tvMC"] },
      { c: 0, n: "Shadows, point lights, fog, reflections", p: "Settings → Video → Vibrant Visuals Options", v: { fps: "Low", vis: "Ultra", comp: "Low", cine: "Ultra" }, s: ["skVV"] },
      { c: 0, n: "Upscaling Mode", p: "Settings → Video → Vibrant Visuals Options", v: { fps: "Bilinear", vis: "TAAU", comp: "Bilinear", cine: "TAAU" }, s: ["skVV"] },
      { c: 0, n: "Bloom", p: "Settings → Video → Vibrant Visuals Options", v: "100%", s: ["skVV"] },
      { c: 0, n: "Render distance", p: "Settings → Video", v: { fps: "Lower until smooth", vis: "As high as stays smooth", comp: "Lower until smooth", cine: "As high as stays smooth" }, pickFor: ["fps", "vis", "comp", "cine"], s: ["wcMC"] }
    ]
  }
);

/* ---------- Batch 3 (December 29, 2026) ---------- */
Object.assign(window.SOURCES, {
  scuf2k: ["SCUF: NBA 2K27 best controller settings (updated Sep 16, 2026)", "https://www.scufgaming.com/gaming/games/nba-2k27/nba-2k27-best-controller-settings/"],
  noob2k: ["NoobFeed: NBA 2K27 best camera and gameplay settings (Sep 10, 2026)", "https://noobfeed.com/articles/nba-2k27-camera-gameplay-settings"],
  ts2k: ["Timesaver: NBA 2K27 best settings and sliders (Update 1.5 era)", "https://timesaver.gg/blog/nba-2k27-best-settings-sliders"],
  nl2k: ["Nintendo Life: NBA 2K27 confirms 60 fps Performance Mode for Switch 2", "https://www.nintendolife.com/news/2026/08/nba-2k27-confirms-60-fps-performance-mode-for-switch-2"],
  psn2k: ["PlayStation Store: NBA 2K27 (PS5 Pro Enhanced)", "https://store.playstation.com/en-us/concept/10018502"],
  eaMad: ["EA Gridiron Notes: Madden NFL 27, the fastest Madden ever (Aug 21, 2026)", "https://www.ea.com/games/madden-nfl/madden-nfl-27/news/madden-27-the-fastest-madden-ever"],
  civilMad: ["Civil.gg: 12 settings you need to change in Madden 27", "https://civil.gg/tips/madden-27-best-settings-to-change"],
  gbMad: ["GamingBolt: Madden NFL 27 best game settings (Sep 2, 2026)", "https://gamingbolt.com/madden-nfl-27-guide-best-game-settings"],
  eaAble: ["EA Accessibility: Madden NFL 27 resources", "https://www.ea.com/able/resources/madden-nfl/madden-nfl-27"],
  trMH: ["TechRadar: Monster Hunter Wilds best graphics settings for PS5, PS5 Pro and Xbox", "https://www.techradar.com/gaming/monster-hunter-wilds-best-graphics-settings-for-ps5-ps5-pro-xbox-series-x"],
  g8MH: ["Game8: Monster Hunter Wilds best settings for console", "https://game8.co/games/Monster-Hunter-Wilds/archives/500371"],
  neMH: ["Nintendo Everything: Capcom's Monster Hunter Wilds Switch 2 performance table", "https://nintendoeverything.com/capcom-details-performance-for-monster-hunter-wilds-on-nintendo-switch-2/"],
  neDF: ["Nintendo Everything on Digital Foundry: Monster Hunter Wilds Switch 2 frame rate and resolution", "https://nintendoeverything.com/monster-hunter-wilds-nintendo-switch-2-frame-rate-and-resolution/"],
  mp1MH: ["MP1st: Monster Hunter Wilds gameplay settings you need to change", "https://mp1st.com/news/monster-hunter-wilds-gameplay-settings-you-need-to-change"],
  icyMH: ["Icy Veins: Best settings to improve your Monster Hunter Wilds experience", "https://www.icy-veins.com/monster-hunter-wilds/news/best-settings-to-improve-your-monster-hunter-wilds-experience/"]
});

var ALL4 = ["ps5", "ps5pro", "xbox", "switch2"];
var CTL2K = "Features → Controller Settings";

window.GAMES.push(
  {
    id: "nba-2k27", name: "NBA 2K27", short: "NBA 2K27", color: "#ff7a1a", checked: "December 29, 2026",
    on: ALL4,
    perf: {
      ps5: ["60 fps", "Plays at 60 fps. 2K describes its Switch 2 Performance Mode as the same smooth feel you get on every other platform.", ["nl2k"]],
      ps5pro: ["PS5 Pro Enhanced", "Listed as PS5 Pro Enhanced on PlayStation Store. The settings below are the same as PS5.", ["psn2k"]],
      xbox: ["60 fps", "Same 60 fps feel as PS5, per 2K. The settings below work the same on PS5 and Xbox; only the button names differ.", ["nl2k", "scuf2k"]],
      switch2: ["60 fps Performance Mode", "Performance Mode runs 60 fps docked and handheld, up from 30 fps in NBA 2K26.", ["nl2k"]]
    },
    note: "In a basketball game the four goals mostly change the camera and the vibration. Shooting and defense settings are the same for everyone.",
    rows: [
      { c: 0, n: "Graphics mode", p: "Game settings", v: { fps: "Performance Mode (60 fps)", vis: "Performance Mode (60 fps)", comp: "Performance Mode (60 fps)", cine: "Performance Mode (60 fps)" }, plat: ["switch2"], w: "2K hasn't detailed the other mode, so Performance is the safe pick.", s: ["nl2k"] },
      { c: 4, n: "Camera", p: "Options → Camera", v: { fps: "2K", vis: "2K", comp: "2K", cine: "Broadcast" }, pickFor: ["cine"], w: "2K Low is a closer option if 2K feels too far away. Offline sim players often use Broadcast.", s: ["noob2k", "ts2k", "scuf2k"] },
      { c: 4, n: "Zoom / Height", p: "Options → Camera", v: "1 / 10", s: ["noob2k", "ts2k"] },
      { c: 4, n: "Key Zoom / Rev Angle", p: "Options → Camera", v: "Off / Off", s: ["noob2k"] },
      { c: 4, n: "Auto Flip / Fix Height / Flip Style", p: "Options → Camera", v: "On / On / Spin", s: ["noob2k"] },
      { c: 4, n: "Camera in Park, Rec and Pro-Am", p: "D-pad right", v: "Set zoom and height in a MyCAREER or Play Now game first; online you can only switch the camera type", s: ["ts2k"] },
      { c: 1, n: "Shot Timing", p: CTL2K, v: "On", s: ["scuf2k"] },
      { c: 1, n: "Shot Timing Visual Cue", p: CTL2K, v: "Push", w: "A slightly later, beginner-friendly release point.", s: ["scuf2k", "noob2k", "ts2k"] },
      { c: 1, n: "Shot Feedback", p: CTL2K, v: "All Shots", s: ["scuf2k", "noob2k", "ts2k"] },
      { c: 6, n: "Jump Shot Meter", p: "Pause → Options → Customize HUD → Shot Meter Shots", v: "On while learning, then Off", w: "Meters are set per action, so you can turn off the jump shot meter and keep the free throw meter.", s: ["scuf2k", "ts2k"] },
      { c: 6, n: "Free Throw / Dunk Meter", p: "Pause → Options → Customize HUD", v: "On / On", s: ["scuf2k"] },
      { c: 3, n: "Pro Stick Orientation", p: CTL2K, v: "Absolute", s: ["scuf2k", "ts2k"] },
      { c: 3, n: "Passive Dribble Hand Switches", p: CTL2K, v: "Disabled", s: ["scuf2k", "ts2k"] },
      { c: 3, n: "Auto Lob to Moving Receiver", p: CTL2K, v: "Disabled", s: ["scuf2k", "ts2k"] },
      { c: 3, n: "Defensive Assist Strength", p: CTL2K, v: "15 (lower it for more manual control)", s: ["scuf2k", "noob2k", "ts2k"] },
      { c: 3, n: "Boxout Assist Strength", p: CTL2K, v: "0", s: ["scuf2k", "noob2k", "ts2k"] },
      { c: 7, n: "Vibration / Trigger Effects", p: CTL2K, v: { fps: "Off", vis: "Off", comp: "Off", cine: "On" }, pickFor: ["fps", "vis", "cine"], w: "Personal preference.", s: ["scuf2k"] }
    ]
  },
  {
    id: "madden-nfl-27", name: "Madden NFL 27", short: "Madden 27", color: "#2f6bff", checked: "December 29, 2026",
    on: ALL4,
    perf: {
      ps5: ["Up to 90 fps", "Performance runs gameplay at up to 90 fps on a 120Hz VRR TV (locked at 60 on a 60Hz TV). Visual, the default, runs 60 fps gameplay with 30 fps presentation.", ["eaMad"]],
      ps5pro: ["100–120 fps", "Performance Pro targets 100–120 fps gameplay using PSSR and needs 120Hz and VRR on. Visual Pro, the default, runs 60 fps.", ["eaMad"]],
      xbox: ["Up to 90 fps", "Series X has the same Performance and Visual modes as PS5. Series S sets itself: 60 fps gameplay, 30 fps presentation.", ["eaMad"]],
      switch2: ["60 fps docked", "Performance, the default, runs 60 fps gameplay docked and 40 handheld. Visual runs 30.", ["eaMad"]]
    },
    note: "Frame rates are gameplay / on-field presentation. For a football game the goals mostly change the graphics mode; passing and catching settings are the same for everyone.",
    rows: [
      { c: 0, n: "Graphics mode", p: "Pause Menu → Graphics, or Settings", v: { fps: "Performance", vis: "Visual", comp: "Performance", cine: "Visual" }, plat: ["ps5", "xbox"], w: "Above 60 fps needs 120Hz and VRR on, on both the console and the TV. Series S has no choice.", s: ["eaMad"] },
      { c: 0, n: "Graphics mode", p: "Pause Menu → Graphics, or Settings", v: { fps: "Performance Pro", vis: "Visual Pro", comp: "Performance Pro", cine: "Visual Pro" }, plat: ["ps5pro"], w: "100–120 fps needs 120Hz and VRR on, on both the console and the TV.", s: ["eaMad"] },
      { c: 0, n: "Graphics mode", p: "Pause Menu → Graphics, or Settings", v: { fps: "Performance", vis: "Visual", comp: "Performance", cine: "Visual" }, plat: ["switch2"], s: ["eaMad"] },
      { c: 7, n: "120Hz output and VRR", p: "Console display settings, and your TV", v: { fps: "On", vis: "Optional", comp: "On", cine: "Optional" }, pickFor: ["vis", "cine"], plat: ["ps5", "ps5pro", "xbox"], s: ["eaMad"] },
      { c: 1, n: "Passing Type", p: "Settings → Edit Settings → Game Options → Passing Mechanics", v: "Placement and Accuracy", s: ["civilMad", "gbMad"] },
      { c: 1, n: "Passing Slowdown", p: "Game Options → Passing Mechanics", v: "Off", w: "Leave it on while you learn. It only works offline.", s: ["civilMad", "gbMad"] },
      { c: 1, n: "Reticle Speed", p: "Game Options → Passing Mechanics", v: "7", s: ["civilMad", "gbMad"] },
      { c: 1, n: "Pass Lead Increase", p: "Game Options → Passing Mechanics", v: "Small", s: ["civilMad", "gbMad"] },
      { c: 3, n: "Timing-Based Catching minimum throw distance", p: "Game Options → Catching", v: "Offense 5–10 yards, Defense 10 yards", s: ["civilMad", "gbMad"] },
      { c: 6, n: "Timing-Based Catching UI Feedback", p: "Game Options → Catching", v: "On", s: ["civilMad", "gbMad"] },
      { c: 3, n: "AI Wide Receiver for User Teams", p: "Game Options → Catching", v: "On", s: ["civilMad"] },
      { c: 3, n: "Ball Hawk / Heat Seeker", p: "Game Options", v: "On / On (200%)", s: ["civilMad", "gbMad"] },
      { c: 3, n: "Switch Stick Delay", p: "Game Options", v: "Slight", s: ["civilMad", "gbMad"] },
      { c: 3, n: "Auto Flip Defensive Play Call", p: "Coaching Adjustments (click the right stick in game)", v: "On", s: ["civilMad", "gbMad"] },
      { c: 3, n: "Auto Pass Protection", p: "Coaching Adjustments", v: "Base or Empty, never Off", s: ["civilMad", "gbMad"] },
      { c: 3, n: "Kick Meter Style / Control Scheme", p: "Game Options → Kicking Mechanics", v: "Multimeter / Tap and Hold", s: ["civilMad"] },
      { c: 6, n: "Controlled Player Art", p: "Game Options → Gameplay Helpers", v: "On", s: ["civilMad"] },
      { c: 6, n: "Enlarge On Field Graphics", p: "Settings → Accessibility", v: "On if the button icons look small", s: ["civilMad"] },
      { c: 7, n: "Controller Vibration", p: "Settings → Accessibility → Input Settings", v: { fps: "Off", vis: "Normal", comp: "Off", cine: "Normal" }, pick: true, w: "Options are Off, Normal or Assist Mode.", s: ["eaAble"] }
    ]
  },
  {
    id: "monster-hunter-wilds", name: "Monster Hunter Wilds", short: "MH Wilds", color: "#d9a441", checked: "December 29, 2026",
    on: ALL4,
    perf: {
      ps5: ["30, 40 or 60 fps", "Prioritize Resolution runs 30 fps (1728p rendered), Balanced 40 fps (1404p) and Prioritize Framerate 60 fps (1080p). All output at 4K.", ["trMH"]],
      ps5pro: ["Ray tracing or 60 fps", "Prioritize Resolution renders native 4K at 30 fps with ray tracing, Balanced runs 40 fps with ray tracing, and Prioritize Framerate runs 60 fps without it, capped or uncapped.", ["trMH"]],
      xbox: ["Series X: 30, 40 or 60 fps", "Series X has the same three modes as PS5. Series S is locked to 1080p at 30 fps.", ["trMH"]],
      switch2: ["30 fps", "Docked has Prioritize Graphics (1260p) and Prioritize Framerate (1080p), both targeting 30 fps. Handheld has one mode at 864p. Digital Foundry found a toggle to unlock the frame rate, about 40–55 fps in Framerate mode.", ["neMH", "neDF"]]
    },
    note: "Monster Hunter has no aiming-heavy competitive mode, so Competitive aim here means the clearest view of the monster and the fastest controls.",
    rows: [
      { c: 0, n: "Performance Settings", p: "Options → Graphics", v: { fps: "Prioritize Framerate (60 fps)", vis: "Prioritize Resolution (30 fps)", comp: "Prioritize Framerate (60 fps)", cine: "Balanced (40 fps)" }, pickFor: ["cine"], plat: ["ps5", "xbox"], w: "Balanced needs a 120Hz TV. Series S has no modes.", s: ["trMH", "g8MH"] },
      { c: 0, n: "Performance Settings", p: "Options → Graphics", v: { fps: "Prioritize Framerate, uncapped with a VRR TV", vis: "Prioritize Resolution (native 4K, ray tracing)", comp: "Prioritize Framerate (60 fps)", cine: "Balanced (40 fps, ray tracing)" }, plat: ["ps5pro"], w: "TechRadar suggests starting in Balanced if you have a 120Hz TV.", s: ["trMH"] },
      { c: 0, n: "Performance Settings (docked)", p: "Options → Graphics", v: { fps: "Prioritize Framerate, frame rate unlocked", vis: "Prioritize Graphics (1260p)", comp: "Prioritize Framerate", cine: "Prioritize Graphics (1260p)" }, plat: ["switch2"], w: "Handheld has one mode (864p, 30 fps). Unlocked runs smoother but less evenly.", s: ["neMH", "neDF"] },
      { c: 7, n: "120 Hz Output", p: "Options → Graphics", v: "On", w: "Needed for Balanced's 40 fps mode.", plat: ["ps5", "ps5pro", "xbox"], s: ["g8MH", "trMH"] },
      { c: 0, n: "Motion Blur", p: "Options → Graphics", v: "Off", w: "Cleans up the washed-out look, especially in storms.", s: ["trMH", "g8MH", "mp1MH"] },
      { c: 7, n: "HDR Highlights / Shadows", p: "Options → Display", v: "Lower highlights (6 on PS5 Pro), darken shadows", w: "Fixes the grey, washed-out image.", plat: ["ps5", "ps5pro", "xbox"], s: ["trMH"] },
      { c: 4, n: "Camera Distance", p: "Options → Camera", v: "10 (maximum)", s: ["g8MH", "mp1MH", "icyMH"] },
      { c: 4, n: "Camera Shake / Camera Ambient Sway", p: "Options → Camera", v: { fps: "1 / 1", vis: "1 / 1", comp: "1 / 1", cine: "Default" }, pickFor: ["cine"], s: ["g8MH", "icyMH"] },
      { c: 4, n: "Focus Camera", p: "Options → Camera", v: "Disable", s: ["g8MH", "icyMH"] },
      { c: 4, n: "Target Camera Control Type", p: "Options → Camera", v: "Type 1", w: "Press L1 / LB once to face the monster, twice to face where your hunter faces.", s: ["g8MH"] },
      { c: 4, n: "Target Filtering", p: "Options → Camera", v: "Large Monsters Only", s: ["g8MH"] },
      { c: 1, n: "Aim / Focus Mode Controls", p: "Options → Controls", v: "Advanced: Hold for ranged weapons, Toggle for melee", s: ["g8MH"] },
      { c: 3, n: "Item Use Controls", p: "Options → Controls", v: "Type 2 (R3 confirms)", s: ["g8MH"] },
      { c: 3, n: "Hold Confirmation Duration", p: "Options → Controls", v: "Short", s: ["g8MH"] },
      { c: 2, n: "Call Seikret Controls", p: "Options → Controls", v: "Type 3", s: ["g8MH"] },
      { c: 2, n: "Seikret Auto-Explore", p: "Options → Game", v: "Off", s: ["g8MH"] },
      { c: 6, n: "Minimap Rotation", p: "Options → Game", v: "Fixed", s: ["g8MH", "mp1MH"] },
      { c: 6, n: "Damage Numbers Display", p: "Options → Game", v: "With Decimals", s: ["g8MH", "icyMH"] }
    ]
  }
);
