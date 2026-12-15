/* Dialed In: settings data.
   To add or fix a setting, edit this file only. The page reads everything from here.
   Value fields: a plain string applies to every goal, or an object with fps / vis / comp / cine.
   plat: which platforms a row applies to (leave out = all platforms the game is on).
   pick: true marks our editorial call rather than a value taken straight from a source. */

window.SITE = {
  verified: "December 14, 2026",
  url: "https://charlieb303.github.io/dialed-in/",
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
      ["Call of Duty: Warzone"], ["Roblox"], ["EA Sports FC 27"], ["NBA 2K27"], ["Madden NFL 27"],
      ["Rocket League"], ["Minecraft"], ["Rainbow Six Siege"], ["Marvel Rivals"], ["Apex Legends"],
      ["BeamNG.drive"], ["007 First Light"], ["Grand Theft Auto V"], ["College Football 27"],
      ["Phantom Blade Zero"], ["Marvel's Wolverine"], ["PEAK"]
    ]
  },
  xbox: {
    note: "From the Microsoft Store's most-played Xbox games list, checked December 14, 2026.",
    list: [
      ["Grand Theft Auto VI", "gta-6"], ["Fortnite", "fortnite"], ["Roblox"], ["Minecraft"],
      ["Call of Duty: Modern Warfare 4", "modern-warfare-4"], ["Rocket League"], ["Rainbow Six Siege"], ["Grand Theft Auto V"],
      ["NBA 2K27"], ["Madden NFL 27"], ["College Football 27"], ["Marvel Rivals"], ["Apex Legends"],
      ["Overwatch"], ["Schedule I"], ["Red Dead Redemption 2"], ["EA Sports FC 27"], ["Forza Horizon 6"],
      ["Battlefield 6"], ["ARC Raiders"]
    ]
  },
  switch2: {
    note: "From the Switch 2 eShop chart for the week of December 6, 2026 and Nintendo's October 2026 Europe chart. eShop charts count paid games, so Fortnite is added as the biggest free game.",
    list: [
      ["The Legend of Zelda: Ocarina of Time"], ["Monster Hunter Wilds"], ["Rayman Legends Retold"],
      ["Nintendo Switch Sports Resort"], ["Xenoblade Chronicles 3"], ["Pokémon Pokopia"],
      ["Dragon Quest Monsters: The Withered World"], ["Mario Kart World"], ["Hela: Of Mice & Magic"],
      ["Professor Layton and the New World of Steam"], ["Call of Duty: Modern Warfare 4", "modern-warfare-4"],
      ["Zelda: Breath of the Wild"], ["Fire Emblem: Fortune's Weave"], ["Minecraft"],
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
