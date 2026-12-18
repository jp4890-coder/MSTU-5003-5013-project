const isShowcase = new URLSearchParams(globalThis.location?.search ?? "").get("showcase") === "1";
const storagePrefix = isShowcase ? "moodlings-seed-and-story.showcase" : "moodlings-seed-and-story";

const emotions = {
  proud: {
    label: "Proud", bloomDescription: "Soft green petals open in layers.", color: "#82975a", tint: "#edf3d9", ink: "#465b2d",
    face: '<path d="M31 44q6-8 12 0m18 0q6-8 12 0M40 59q12 17 24 0"/>',
    activities: {
      words: { label: "Show what you did", picture: "talk", practice: "proudPractice", phrase: "I worked hard on this.", response: "You noticed something you worked hard on." },
    },
  },
  lonely: {
    label: "Lonely", bloomDescription: "Sky-blue petals curl softly.", color: "#78a5bf", tint: "#e5f1f6", ink: "#335970",
    face: '<path d="M29 37q7 2 14-4m18 0q7 6 14 4M35 48v3m34-3v3M45 63q7-6 14 0"/>',
    activities: {
      words: { label: "Ask to play", picture: "talk", practice: "lonelyPractice", phrase: "Can I play with you?", response: "You practiced inviting someone to play." },
    },
  },
  joy: {
    label: "Happy", bloomDescription: "Golden petals spread like sunshine.", color: "#e8a526", tint: "#fff0c7", ink: "#744413",
    face: '<path d="M27 43q8-12 16 0m18 0q8-12 16 0"/><path d="M38 57h28q-3 18-14 18T38 57Z" fill="currentColor"/>',
    activities: {
      words: { label: "Enjoy this moment", picture: "talk", practice: "savorWords", phrase: "Let's enjoy this moment.", response: "You gave yourself time to enjoy your joy." },
      share: { label: "Share a smile", picture: "smile", prompt: "Think of someone you could share this happy moment with.", response: "You found a way to share your joy." },
      clap: { label: "Clap together", prompt: "Watch our hands. Clap with us.", picture: "clap", response: "You made a little rhythm with your joy." },
      listen: { label: "Remember", prompt: "Think of one thing that made you happy.", picture: "spark", response: "You remembered a happy moment." },
      sit: { label: "Enjoy it", prompt: "Pause and feel where joy shows up in you.", picture: "sun", response: "You made time for your joy." },
    },
  },
  sadness: {
    label: "Sad", bloomDescription: "Deep blue petals open softly.", color: "#45688f", tint: "#e0ebf5", ink: "#294761",
    face: '<path d="M28 38q7 1 14-5m20 0q7 6 14 5M29 49q6 5 12 0m22 0q6 5 12 0M43 67q9-9 18 0"/><path d="M73 56q-10 12 0 14 10-2 0-14Z" fill="#87a9f1" stroke="none"/>',
    activities: {
      words: { label: "Kind words for me", picture: "talk", practice: "comfortWords", phrase: "It's okay to feel sad. I can take my time.", response: "You spoke kindly to yourself while feeling sad." },
      company: { label: "Ask for company", picture: "talk", phrase: "I'm sad. Can you sit with me?", response: "You practiced asking someone to be with you." },
      soft: { label: "Find something soft", picture: "soft", prompt: "Find something soft nearby, like your sleeve or a blanket.", response: "You found something comforting to touch." },
      sit: { label: "Sit close", prompt: "Put your hands in your lap. Sit with your sadness for a moment.", picture: "seat", response: "You stayed beside your sadness." },
      hug: { label: "Hug yourself", prompt: "Wrap your arms around yourself. Give a gentle squeeze.", picture: "hug", response: "You gave yourself a gentle hug." },
    },
  },
  anger: {
    label: "Mad", bloomDescription: "Warm clay-brown petals fan out.", color: "#ae754a", tint: "#f6e9d9", ink: "#704525",
    face: '<path d="m27 36 17 7m16 0 17-7M35 49v2m34-2v2M42 67q10-8 20 0"/>',
    activities: {
      words: { label: "Use a stop voice", picture: "talk", practice: "boundaryWords", phrase: "Please stop. I need some space.", response: "You practiced what to say when anger feels big." },
      palms: { label: "Press palms", picture: "palms", prompt: "Put your palms together in front of you.", response: "You gave your strong feeling a safe movement." },
      breathe: { label: "Blow slowly", prompt: "Breathe in. Blow out slowly like a breeze.", picture: "breathe", response: "You took a slow breath with your anger." },
      sit: { label: "Open hands", prompt: "Make soft fists. Now slowly open your hands.", picture: "hands", response: "You noticed how anger felt in your hands." },
    },
  },
  worry: {
    label: "Worried", bloomDescription: "Green petals unfold in gentle layers.", color: "#459681", tint: "#dcf4e8", ink: "#235e54",
    face: '<path d="m27 40 15-7m20 0 15 7M35 48v3m34-3v3M40 66q4-6 8 0t8 0 8 0"/>',
    activities: {
      words: { label: "One small step", picture: "talk", practice: "nextStepWords", phrase: "I can take one small step.", response: "You practiced asking for help with your worry." },
      feet: { label: "Feel your feet", picture: "feet", prompt: "Notice what your feet are touching.", response: "You noticed what was supporting you." },
      sit: { label: "Look around", prompt: "Look around. Find one thing you can see.", picture: "look", response: "You looked around while feeling worried." },
      listen: { label: "Name it", prompt: "Say softly, or think: ‘I feel worried.’", picture: "say", response: "You listened to your worry." },
    },
  },
};

const everydayCare = {
  joy: {
    savor: ["Enjoy it", "Hold a happy moment in your mind for a little longer.", "sun", [{ text: "Think of one thing that made you smile.", seconds: 4, motion: "smiling" }]],
    celebrate: ["A little cheer", "Do one little cheer for something that made you happy.", "clap", [{ text: "Try a clap, a wave, or a little cheer.", seconds: 3, motion: "clapping" }]],
    tell: ["Tell someone", "If someone is nearby, tell them one thing that made you happy. You can also say it quietly to yourself.", "talk", [{ text: "What made you happy? Say it in your own words.", seconds: 5, motion: "smile-speaking" }]],
  },
  sadness: {
    quiet: ["A quiet moment", "Get comfortable and take a little time.", "seat", [{ text: "Rest your hands. You can sit for a little while.", seconds: 4, motion: "resting" }]],
    soft: ["Hold something soft", "Find something soft you can reach, like a sleeve or a cushion.", "soft", [{ text: "Hold it or touch it. Feel how soft it is.", seconds: 4, motion: "pointing" }]],
    comfort: ["Get cozy", "Pull a blanket close, or wrap your arms around yourself if that feels nice.", "hug", [{ text: "Try a gentle hug, then let go when you want.", seconds: 4, motion: "hugging" }]],
  },
  anger: {
    hands: ["Unclench your hands", "If your hands feel tight, try opening them slowly.", "hands", [{ text: "Let your fingers open. Rest your hands.", seconds: 4, motion: "opening" }]],
    breath: ["One slow breath", "Take one easy breath, then let it out slowly.", "breathe", [{ text: "Breathe in gently.", seconds: 3, motion: "inhale" }, { text: "Let your breath out slowly.", seconds: 4, motion: "exhale" }]],
    space: ["Take a little space", "If you have room, move back a step. You can also just sit quietly.", "feet", [{ text: "Take one small step back, or pause where you are.", seconds: 4, motion: "step-back" }]],
  },
  worry: {
    look: ["Look around", "Pause and look at what’s around you.", "look", [{ text: "Find one thing you can see. Point to it if you like.", seconds: 4, motion: "pointing" }]],
    ground: ["Feet on the floor", "Put your feet on the floor if you can, or feel the seat holding you.", "feet", [{ text: "Notice what’s underneath you. Let your shoulders rest.", seconds: 4, motion: "grounded" }]],
    small: ["One tiny step", "Think of one small thing you could try, or someone who could help.", "talk", [{ text: "Pick one small thing to try when you’re ready.", seconds: 4, motion: "step-forward" }]],
  },
  proud: {
    effort: ["Notice what you did", "Think of something you’re proud of, even if it was small.", "spark", [{ text: "What part took effort? Give yourself a moment to notice it.", seconds: 5, motion: "thinking" }]],
    smile: ["Enjoy the feeling", "Take a moment to enjoy feeling proud.", "sun", [{ text: "You can smile, sit quietly, or give yourself a little cheer.", seconds: 4, motion: "smiling" }]],
    show: ["Show or tell", "Think of one thing you’d like to show or tell someone about.", "talk", [{ text: "If someone is nearby, share it. You can also keep it to yourself.", seconds: 5, motion: "smile-speaking" }]],
  },
  lonely: {
    hello: ["Say hello", "If someone is nearby and you want to, start with a little wave.", "smile", [{ text: "Try a wave or a quiet hello.", seconds: 4, motion: "pointing" }]],
    join: ["Try asking to join", "If there’s something you’d like to join, try asking in your own words.", "talk", [{ text: "You can try, “Can I join?” Say it quietly or in your head.", seconds: 5, motion: "soft-speaking" }]],
    near: ["Sit somewhere near", "If there’s someone you like nearby, you can sit a little closer.", "seat", [{ text: "Choose a place where you’d feel comfortable sitting.", seconds: 4, motion: "resting" }]],
  },
};

const grownUpCues = {
  joy: {
    savor: "Take turns naming one little thing you enjoyed. If your child wants to go first, listen.",
    celebrate: "Let your child choose a clap, wave, or cheer. Copy it once, then let them copy yours if they want.",
    tell: "Ask, “What was one good part?” Listen to what they want to share.",
  },
  sadness: {
    quiet: "Sit beside them if they want company. You can say, “I’m here,” and stay quiet together.",
    soft: "Offer a nearby soft object, like a cushion or blanket. Let them decide whether to touch it.",
    comfort: "Offer a blanket or ask, “Would you like a hug?” Let your child choose.",
  },
  anger: {
    hands: "Open and rest your own hands slowly. Invite your child to copy you if they want.",
    breath: "Take one comfortable breath together. Let your child breathe at their own pace.",
    space: "Make room if they want a little space. Say, “I’ll be right here.”",
  },
  worry: {
    look: "Each point to one thing you can see. Take turns noticing what the other person found.",
    ground: "Sit next to them and notice what is holding you up. You can say, “I feel the chair under me.”",
    small: "Listen to the small step they pick. Ask, “Would you like me to do it with you?”",
  },
  proud: {
    effort: "Ask, “Which part did you keep trying?” Give them time to tell or show you.",
    smile: "Pause together. Let your child enjoy the moment in their own way.",
    show: "Give them your attention. Ask whether they’d like to show you or tell you about it.",
  },
  lonely: {
    hello: "Wave or say hello back. If your child would rather practice first, take turns waving at each other.",
    join: "Pretend you’re playing a simple game. If your child asks to join, make room and invite them in.",
    near: "Offer a seat next to you. Ask whether they’d like you to sit with them or give them a little space.",
  },
};

const everydayPractices = {};
for (const [feeling, options] of Object.entries(everydayCare)) {
  for (const [id, [label, prompt, picture, steps]] of Object.entries(options)) {
    const practice = `everyday-${feeling}-${id}`;
    everydayPractices[practice] = { steps, follow: id === "breath" };
    emotions[feeling].activities[`daily-${id}`] = {
      label, prompt, picture, practice, together: grownUpCues[feeling][id], response: "You took a moment for your feeling."
    };
  }
}

const practicalCare = {
  joy: {
    enjoy: ["Enjoy the Feeling", "Take a little moment to enjoy that happy feeling.", "sun", "resting", "Give them a quiet moment to enjoy the feeling in their own way.", "paused to enjoy feeling happy"],
    move: ["Make a Happy Move", "Show your happy feeling with a clap or a little wiggle.", "clap", "clapping", "Copy their move once if they’d like to show you.", "tried a move to express happiness"],
    notice: ["Notice Your Joy", "If you feel happy somewhere in your body, point to it.", "look", "heart-hand", "Let them notice where they feel it. They can keep their answer to themselves.", "noticed where happiness felt present"],
    say: ["Say It Your Way", "Say or think, ‘That was fun!’ or ‘I’m glad that happened.’", "say", "smile-speaking", "Give them a moment for the words. Listen if they choose to say them aloud.", "expressed their happiness in words"],
  },
  sadness: {
    cozy: ["Get Cozy", "Find a comfy way to sit and rest for a moment.", "seat", "cozy-sit", "Give them room to get comfortable. You can sit quietly nearby.", "chose a comfortable way to sit"],
    soft: ["Hold Something Soft", "Hold something soft, like your sleeve, and notice how it feels.", "soft", "holding-soft", "Offer a soft object they can reach, and let them decide whether to hold it.", "tried holding something soft"],
    heart: ["Hand on Heart", "Rest a hand on your heart, if that feels nice.", "hands", "heart-hand", "Give them a quiet moment to try the gesture if it feels comfortable.", "tried resting a hand on their heart"],
    kind: ["Kind Words", "Say or think, ‘It’s okay to feel sad. I can take my time.’", "say", "soft-speaking", "Give them time to try the words quietly or listen to them.", "made time for kind words about sadness"],
  },
  anger: {
    rest: ["Rest Your Hands", "Set down anything you’re holding, then rest your hands.", "hands", "setting-down", "Leave a clear spot where they can put something down.", "gave their hands a moment to rest"],
    stepBack: ["Take a Step Back", "Make a little space by taking a step back or leaning back in your seat.", "feet", "step-back", "Give them enough room to step or lean back comfortably.", "tried taking a little space"],
    release: ["Press and Let Go", "Gently press your palms together, then let your hands relax.", "palms", "palms-release", "Give their hands a moment to relax at their own pace.", "practiced pressing and relaxing their hands"],
    need: ["Say What You Need", "Practice saying, ‘I need a little space.’", "say", "speaking", "Practice listening and giving them space when they ask for it.", "practiced saying they needed space"],
  },
  worry: {
    feet: ["Feel Your Feet", "Feel your feet on the floor or your hands on your lap.", "feet", "grounded", "Give them a moment to notice what is supporting them.", "noticed what was underneath them"],
    color: ["Find a Color", "Pick a color you can see and point to one thing that’s that color.", "look", "pointing", "Follow their point and give them a moment to look.", "looked for a color nearby"],
    slow: ["Slow Breath", "Take one easy breath in, then let it out slowly.", "breathe", "slow-breath", "Let them take one comfortable breath at their own pace.", "tried one slow breath"],
    count: ["Count to Three", "Tap one finger at a time as you count to three.", "hands", "counting", "Pause between numbers if they’d like more time.", "counted to three with their fingers"],
  },
  proud: {
    pose: ["Proud Pose", "Make a little pose that shows how proud you feel.", "spark", "proud-pose", "Give them a moment to show their own pose.", "made a pose to express feeling proud"],
    words: ["Proud Words", "Say or think, ‘I feel proud.’", "say", "smile-speaking", "Give them time to say or think the words.", "put their proud feeling into words"],
    helped: ["Think of What Helped", "Pick one thing that helped, like practicing, trying again, or getting help.", "look", "thinking", "Give them time to remember. If they want a hint, name something you saw them try.", "noticed something that helped them"],
    thumbs: ["Thumbs-Up", "Give yourself a thumbs-up for something you did.", "hands", "thumbs-up", "They can choose what the thumbs-up is for.", "recognized something they did with a thumbs-up"],
  },
  lonely: {
    hello: ["Little Wave", "Give a little wave, like you’re saying hello.", "hands", "waving", "Give them a friendly wave back if they want to show you.", "tried a wave or a hello"],
    draw: ["Draw a Hello", "Draw a little picture in the air for someone you’d like to say hi to.", "draw", "drawing", "Watch the shape they make if they want to show you.", "made or imagined a picture for someone"],
    kind: ["Kind Words", "Say or think, ‘It’s okay to want someone with me.’", "say", "soft-speaking", "Let them know they can want company, and give them time to say or think the words.", "used kind words about wanting company"],
    game: ["Pick a Game", "Point to a game or a story you’d like to share with someone another time.", "look", "choosing-game", "If they want to tell you their choice, listen and remember it for later.", "picked a game or a story to share another time"],
  },
};

// These older IDs can still appear in saved flowers.
const retiredPracticalCare = {
  joy: {
    look: ["Look a little longer", "look", "paused to enjoy something good"],
    show: ["Show someone", "hands", "practiced showing someone what made them happy"],
    tell: ["Tell one good thing", "talk", "remembered one fun thing"],
  },
  sadness: {
    sit: ["Ask someone to sit", "seat", "practiced asking someone to sit nearby"],
    hug: ["Ask for a hug", "hug", "tried asking for a hug or hugging themselves"],
    quiet: ["Take a quiet moment", "seat", "took a quiet moment with their sadness"],
  },
  anger: {
    setDown: ["Set it down", "hands", "practiced putting something down gently"],
    help: ["Ask for help", "talk", "practiced asking a grown-up for help"],
  },
  worry: {
    part: ["Try one little part", "feet", "thought of one small step"],
    next: ["Ask what comes next", "talk", "practiced asking what would happen next"],
  },
  proud: {
    name: ["Name what you did", "spark", "named something they felt proud of"],
    show: ["Show one part", "hands", "showed one part they felt proud of"],
    thank: ["Thank a helper", "talk", "practiced thanking someone who helped"],
  },
  lonely: {
    play: ["Invite someone to play", "talk", "practiced inviting someone to play"],
    plan: ["Plan a hello", "say", "planned a way to say hello later"],
  },
};

for (const [feeling, options] of Object.entries(retiredPracticalCare)) {
  for (const [id, [label, picture, notebookPhrase]] of Object.entries(options)) {
    emotions[feeling].activities[`try-${id}`] = { label, picture, notebookPhrase };
  }
}

for (const [feeling, options] of Object.entries(practicalCare)) {
  for (const [id, [label, prompt, picture, motion, together, notebookPhrase]] of Object.entries(options)) {
    const practice = `practical-${feeling}-${id}`;
    everydayPractices[practice] = { steps: [{ text: prompt, seconds: 3, motion }], follow: true, keepPrompt: true };
    emotions[feeling].activities[`try-${id}`] = {
      label, prompt, picture, practice, together, notebookPhrase, response: "You took a moment for your feeling."
    };
  }
}

const careActions = {
  sit: "Sit beside it",
  breathe: "Breathe together",
  listen: "Listen",
  hug: "Hug",
  clap: "Clap together",
};

const skinTones = {
  porcelain: "#f9dbc4",
  peach: "#efbd9b",
  tan: "#d79b74",
  brown: "#b67952",
  chestnut: "#885235",
  deepBrown: "#583525",
};

const favoriteColors = {
  brown: "#78573c",
  clay: "#8b5935",
  gold: "#815f18",
  green: "#42734e",
  blue: "#426da8",
  teal: "#366e69",
};

const hairStyles = {
  long: { label: "Long", path: "M11 42V25a21 21 0 0 1 42 0v17q-8 9-16 2H27q-8 7-16-2Z" },
  puffs: { label: "Puffs", path: "M15 30a17 17 0 1 1 34 0v9H15Z", extra: '<circle cx="14" cy="18" r="10"/><circle cx="50" cy="18" r="10"/>' },
  short: { label: "Short", path: "M13 30q-2-17 16-19 19-3 23 14l-2 9H14Z" },
};
const defaultProfile = { name: "Me", skin: "tan", favoriteColor: "green", hair: "long" };
const storedProfile = readStorage("profile", null);
let hasSavedProfile = Boolean(storedProfile);
const savedProfile = storedProfile ?? defaultProfile;
const oldShirtColors = { berry: "brown", orange: "clay", purple: "teal" };
const savedColor = oldShirtColors[savedProfile.favoriteColor] ?? savedProfile.favoriteColor;
const profile = {
  name: cleanName(savedProfile.name),
  hair: Object.hasOwn(hairStyles, savedProfile.hair) ? savedProfile.hair : defaultProfile.hair,
  skin: Object.hasOwn(skinTones, savedProfile.skin) ? savedProfile.skin : defaultProfile.skin,
  favoriteColor: Object.hasOwn(favoriteColors, savedColor) ? savedColor : defaultProfile.favoriteColor,
};
const stages = ["Seed", "Sprout", "Growing", "Bud", "Bloom"];
const budStage = stages.indexOf("Bud");
const bloomStage = stages.length - 1;
const gardenGrowthVersion = 2;
const introFlowerSeed = 2718;

const savedGarden = readStorage("garden", []);
const gardenRecords = Array.isArray(savedGarden) ? savedGarden
  : savedGarden && typeof savedGarden === "object"
    ? Object.values(savedGarden).flatMap(group => Array.isArray(group) ? group : []) : [];
const garden = gardenRecords.flatMap(record => Array.isArray(record?.flowers) ? record.flowers : [record]).filter(flower =>
  flower && Array.isArray(flower.emotions) && flower.emotions.length &&
  flower.emotions.every(id => Object.hasOwn(emotions, id)) &&
  Number.isInteger(flower.stage) && flower.stage >= 0 && flower.stage <= bloomStage &&
  Array.isArray(flower.cares) && Number.isFinite(Date.parse(flower.date))
);
const savedCombinations = readStorage("discoveries", []);
const discoveries = Array.isArray(savedCombinations) ? savedCombinations.filter(key => typeof key === "string") : [];
const usedBloomSeeds = new Set();
let migrated = false;
for (const flower of garden) {
  if (flower.stage === budStage && flower.growthVersion !== gardenGrowthVersion) {
    // Older records used this stage number for a completed bloom.
    flower.stage = bloomStage;
    flower.growthVersion = gardenGrowthVersion;
    migrated = true;
  }
  if (flower.stage !== bloomStage) continue;
  if (!Number.isInteger(flower.seed) || flower.seed < 0 || flower.seed > 0xffffffff || usedBloomSeeds.has(flower.seed)) {
    flower.seed = newBloomSeed();
    migrated = true;
  } else {
    usedBloomSeeds.add(flower.seed);
  }
  if (rememberDiscovery(flower)) migrated = true;
}
if (migrated) saveGarden();

function newBloomSeed(feelings = []) {
  if (feelings.length === 1 && feelings[0] === "joy" && !usedBloomSeeds.has(introFlowerSeed)) {
    usedBloomSeeds.add(introFlowerSeed);
    return introFlowerSeed;
  }
  let seed = Math.floor(Math.random() * 0x100000000);
  while (usedBloomSeeds.has(seed) || seed === introFlowerSeed) seed = (seed + 1) >>> 0;
  usedBloomSeeds.add(seed);
  return seed;
}

function rememberDiscovery(flower) {
  const key = [...new Set(flower.emotions)].sort().join("+");
  if (discoveries.includes(key)) return false;
  discoveries.push(key);
  flower.discovered = true;
  return true;
}

function saveGarden() {
  saveStorage("garden", garden);
  saveStorage("discoveries", discoveries);
}

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(`${storagePrefix}.${key}`)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(`${storagePrefix}.${key}`, JSON.stringify(value));
  } catch {
    // The current session can still use the in-memory data.
  }
}

function cleanName(value) {
  return (typeof value === "string" ? value.trim().slice(0, 12) : "") || "Me";
}

function createFlower(selectedEmotions) {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    emotions: [...selectedEmotions],
    stage: 0,
    growthVersion: gardenGrowthVersion,
    cares: [],
    careDates: [],
    seed: null,
    date: new Date().toISOString(),
    startedAt: new Date().toISOString(),
  };
}

const welcome = document.querySelector("#welcome");
const profileForm = document.querySelector("#profile-form");
const nameInput = document.querySelector("#name");
const avatarName = document.querySelector("#avatar-name");
const checkIn = document.querySelector("#check-in");
const question = document.querySelector("#question");

nameInput.value = profile.name === "Me" ? "" : profile.name;
nameInput.addEventListener("input", updateAvatar);
document.querySelector("#skip").addEventListener("click", () => {
  nameInput.value = "";
  updateAvatar();
});

function renderOptions(selector, options, field) {
  const group = document.querySelector(selector);
  for (const [id, color] of Object.entries(options)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "swatch";
    button.dataset.field = field;
    button.dataset.value = id;
    button.style.setProperty("--swatch", color);
    button.setAttribute("aria-label", id.replace(/([A-Z])/g, " $1").toLowerCase());
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    button.addEventListener("click", () => {
      profile[field] = id;
      updateAvatar();
    });
    group.append(button);
  }
}

function updateAvatar() {
  profile.name = cleanName(nameInput.value);
  avatarName.textContent = profile.name;
  document.documentElement.dataset.hair = profile.hair;
  document.documentElement.style.setProperty("--skin", skinTones[profile.skin]);
  document.documentElement.style.setProperty("--garden-accent", favoriteColors[profile.favoriteColor]);
  for (const button of profileForm.querySelectorAll("[data-field]")) {
    button.setAttribute("aria-pressed", String(profile[button.dataset.field] === button.dataset.value));
  }
}

profileForm.addEventListener("submit", event => {
  event.preventDefault();
  updateAvatar();
  saveStorage("profile", profile);
  hasSavedProfile = true;
  if (editingProfile && screenHistory.at(-1)?.id === "intro") {
    profileDraft = null;
  } else if (editingProfile) {
    const startFromWelcome = screenHistory.at(-1)?.id === "welcome";
    profileDraft = null;
    goBack();
    if (!startFromWelcome) return;
  }
  showScreen("check-in");
});

renderOptions("#skin-options", skinTones, "skin");
renderOptions("#color-options", favoriteColors, "favoriteColor");
const hairOptions = document.querySelector("#hair-options");
for (const [id, hair] of Object.entries(hairStyles)) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.field = "hair";
  button.dataset.value = id;
  button.innerHTML = `<svg viewBox="0 0 64 54" aria-hidden="true"><g fill="#3b292c">${hair.extra ?? ""}<path d="${hair.path}"/></g><path d="M19 28q14-1 20-9l7 8v9a14 14 0 0 1-27 0Z" fill="var(--skin)"/></svg><span>${hair.label}</span>`;
  button.addEventListener("click", () => {
    profile.hair = id;
    updateAvatar();
  });
  hairOptions.append(button);
}
updateAvatar();
let currentFlower = null;

const feelings = document.querySelector("#feelings");
const seed = document.querySelector("#seed");
const plantButton = document.querySelector("#plant");
const seedLabel = document.querySelector("#seed-label");

const emotionPreviewArt = {
  joy: '<path d="M25 43q9-14 18 0m18 0q9-14 18 0"/><path class="preview-smile" d="M32 56q20 8 40 0-4 22-20 22T32 56Z" fill="currentColor"/><path d="m14 53 4 2m68 0 4-2" opacity=".55"/>',
  sadness: '<path d="M29 38q7 0 14-5m18 0q7 5 14 5M29 49q6 5 12 0m22 0q6 5 12 0M43 68q9-10 18 0"/><g fill="#83b9d1" stroke="none"><path class="preview-tear" d="M35 51q-8 11 0 14 8-3 0-14Z"/><path class="preview-tear preview-tear-later" d="M69 51q-8 11 0 14 8-3 0-14Z"/></g>',
  anger: '<path class="preview-brows" d="m25 33 19 10m16 0 19-10"/><path d="M35 49v3m34-3v3M41 69q11-10 22 0"/><path class="preview-huff" d="M75 66h12m-9 7h12" opacity=".6"/>',
  worry: '<path d="m27 40 15-7m20 0 15 7M40 68q4-6 8 0t8 0 8 0"/><path class="preview-glance" d="M35 47v5m33-5v5"/><path d="M79 49q-6 7 0 10 6-3 0-10Z" fill="#83b9d1" stroke="none"/>',
  proud: '<path d="M30 44q6-9 12 0m20 0q6-9 12 0M37 59q15 18 30 0"/><path class="preview-spark" d="M79 29q0 6 5 6-5 0-5 6 0-6-5-6 5 0 5-6Z" fill="#d7b866" stroke="none"/>',
  lonely: '<path d="M29 38q7 1 14-4m18 0q7 5 14 4M42 66q7-5 13 0"/><path class="preview-glance" d="M33 49v4m33-4v4"/>',
};

for (const id of ["joy", "sadness", "anger", "worry", "proud", "lonely"]) {
  const emotion = emotions[id];
  const button = document.createElement("button");
  button.type = "button";
  button.className = "feeling";
  button.dataset.emotion = id;
  button.setAttribute("aria-pressed", "false");
  button.style.setProperty("--tint", emotion.tint);
  button.style.setProperty("--ink", emotion.ink);
  button.style.setProperty("--accent", emotion.color);
  button.innerHTML = `
    <svg class="face" viewBox="0 0 104 104" aria-hidden="true">
      <path d="M52 7C79 6 98 24 98 51S80 96 52 97 6 78 6 51 25 8 52 7Z" fill="var(--accent)" opacity=".32"/>
      <g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <g class="face-resting">${emotion.face}</g>
        <g class="face-preview">${emotionPreviewArt[id]}</g>
      </g>
    </svg>
    <span>${emotion.label}</span>
    <svg class="check" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12 4 4 8-8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  `;
  button.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse" || event.pointerType === "pen") button.classList.add("previewing-feeling");
  });
  const clearPreview = () => button.classList.remove("previewing-feeling");
  button.addEventListener("pointerleave", clearPreview);
  button.addEventListener("pointercancel", clearPreview);
  button.addEventListener("click", () => toggleEmotion(id));
  feelings.append(button);
}

function toggleEmotion(id) {
  currentFlower = currentFlower?.emotions[0] === id ? null : createFlower([id]);
  renderCheckIn();
}

function renderCheckIn() {
  const selected = currentFlower?.emotions ?? [];
  for (const button of feelings.children) {
    button.setAttribute("aria-pressed", String(selected.includes(button.dataset.emotion)));
  }

  plantButton.disabled = selected.length === 0;
  seed.classList.toggle("arrived", selected.length > 0);
  const colors = selected.map(id => emotions[id].color);
  const stops = (colors.length ? colors : ["#b6c6aa"]).map((color, index) => {
    const offset = colors.length > 1 ? index / (colors.length - 1) : 0;
    return `<stop offset="${offset}" stop-color="${color}"/>`;
  });
  seed.innerHTML = `<svg viewBox="0 0 44 44">
    <defs><linearGradient id="seed-colors" x2="100%" y2="100%">${stops.join("")}</linearGradient></defs>
    <path d="M30 7C34 17 34 23 30 30c-5 9-16 10-21 3S7 17 16 13c5-2 10-3 14-6Z" fill="url(#seed-colors)" stroke="#465c48" stroke-width="1.5"/>
    <path d="M13 27c2-5 5-8 10-10" fill="none" stroke="white" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

  seedLabel.textContent = selected.length
    ? "Your seed is here."
    : "Your seed will arrive here.";
}

const icons = {
  sit: '<circle cx="13" cy="5" r="2.5"/><path d="m12 9-3 5 5 2 3 4h5M10 14l-4 4H2m13-7 4 2h3"/>',
  breathe: '<path d="M3 8h12a3 3 0 1 0-3-3M3 12h17a2 2 0 1 1-2 2M3 16h8a3 3 0 1 1-3 3"/>',
  listen: '<path d="M6 10a6 6 0 1 1 10 4c-2 2-1 6-5 6-2 0-3-1-3-3m1-7a3 3 0 1 1 5 2"/>',
  hug: '<path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6Z"/>',
  clap: '<path d="m6 20 5-6m2 6 5-6M3 9l3 2m0-7 2 3m5-5v4m6-2-2 4m4 2-3 2"/>',
  "check-in": '<circle cx="12" cy="12" r="9"/><path d="M8 14q4 5 8 0M9 9h.01M15 9h.01"/>',
  care: '<path d="M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6Z"/>',
  garden: '<path d="M12 22V12m0 6q-7 0-7-6 7 0 7 6Zm0-3q0-6 7-6 0 6-7 6Z"/><path d="M9 5a3 3 0 1 1 6 0c0 2-3 4-3 4S9 7 9 5Z"/>',
};

const returning = document.querySelector("#returning");
const intro = document.querySelector("#intro");
const sections = { intro, welcome, returning, "check-in": checkIn, seed: document.querySelector("#planting"), care: document.querySelector("#care"), garden: document.querySelector("#garden") };
const navigation = document.querySelector("#navigation");
const backButton = document.querySelector("#screen-back");
const editAvatar = document.querySelector("#edit-avatar");
const introVideo = document.querySelector("#intro-video");
const introWatch = document.querySelector("#intro-watch");
const introStart = document.querySelector("#intro-start");
const introSkip = document.querySelector("#intro-skip");
const introStatus = document.querySelector("#intro-status");
const privacyAbout = document.querySelector("#privacy-about");

document.querySelector("#open-privacy-about").addEventListener("click", () => {
  if (!introVideo.paused) introVideo.pause();
  privacyAbout.showModal();
});

function offerIntroStart() {
  introStart.hidden = false;
  introStart.focus({ preventScroll: true });
}

function showIntroError() {
  if (currentScreen !== "intro") return;
  introVideo.controls = false;
  introWatch.hidden = false;
  introStatus.hidden = false;
  offerIntroStart();
}

introVideo.addEventListener("error", showIntroError);
introWatch.addEventListener("click", async () => {
  introStatus.hidden = true;
  introVideo.controls = true;
  try {
    await introVideo.play();
    if (currentScreen === "intro") introWatch.hidden = true;
    else introVideo.pause();
  } catch {
    showIntroError();
  }
});
introStart.addEventListener("click", () => {
  if (hasSavedProfile) openProfile();
  else showScreen("welcome");
});
introSkip.addEventListener("click", () => showScreen("check-in"));
introVideo.addEventListener("ended", () => {
  if (currentScreen !== "intro") return;
  introWatch.textContent = "Watch again";
  introWatch.className = "reset";
  introWatch.hidden = false;
  offerIntroStart();
});
let currentScreen = null;
let screenHistory = [];
let screenFlower = null;
let profileDraft = null;
let editingProfile = false;
backButton.addEventListener("click", goBack);
editAvatar.addEventListener("click", openProfile);
document.querySelector("#welcome-edit").addEventListener("click", openProfile);
const returningContinue = document.querySelector("#continue");
let returningWaveTimer;
returningContinue.addEventListener("click", () => {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    showScreen("check-in");
    return;
  }
  returningContinue.disabled = true;
  returning.classList.add("returning-waves");
  returningWaveTimer = setTimeout(() => showScreen("check-in"), 820);
});
document.querySelector("#returning-garden").addEventListener("click", () => showScreen("garden"));
document.querySelector("#plant-garden").addEventListener("click", () => showScreen("garden"));

function openProfile() {
  profileDraft = { ...profile };
  showScreen("welcome", true, true);
}
const detail = document.querySelector("#flower-detail");
const careStage = document.querySelector("#care-stage");
const carePreview = document.querySelector("#care-preview");
const careActionsGroup = document.querySelector("#care-actions");
const finishCare = document.querySelector("#finish-care");
let activeFlower = garden.findLast(flower => flower.stage < bloomStage) ?? null;
let careMessage = "";
let chosenFeeling = null;
let chosenCare = null;
let practiceStep = -1;
let practiceTimer;
let practiceReady = false;

const careFeelings = document.querySelector("#care-feelings");
const careActivity = document.querySelector("#care-activity");
const careGrowth = document.querySelector("#care-growth");
const careTitle = document.querySelector("#care-title");
const activityTitle = document.querySelector("#activity-title");
const activityPrompt = document.querySelector("#activity-prompt");
const careTogether = document.querySelector("#care-together");
const careTogetherNote = document.querySelector("#care-together-note");
const careTogetherDialog = document.querySelector("#care-together-dialog");
careTogether.addEventListener("click", () => careTogetherDialog.showModal());
const activityArt = document.querySelector("#activity-art");
const activityClock = document.querySelector("#activity-clock");
const activityAnswer = document.querySelector("#activity-answer");
const activityDone = document.querySelector("#activity-done");
const practiceWords = document.querySelector("#practice-words");
const practicePhrase = document.querySelector("#practice-phrase");
const hearPhrase = document.querySelector("#hear-phrase");
const narrationClips = globalThis.moodlingsNarration ?? {};
const narrationPlayer = typeof Audio === "function" ? new Audio() : null;
let narrationButton = null;
let narrationLabel = "";

function stopNarration() {
  narrationPlayer?.pause();
  if (narrationButton) narrationButton.textContent = narrationLabel;
  narrationButton = null;
}

function toggleNarration(text, button, label) {
  const clip = narrationClips[text];
  if (!clip || !narrationPlayer) return;
  if (narrationButton === button) {
    if (narrationPlayer.paused) {
      narrationPlayer.play().catch(stopNarration);
      button.textContent = "Pause audio";
    } else {
      narrationPlayer.pause();
      button.textContent = "Resume audio";
    }
    return;
  }
  stopNarration();
  narrationButton = button;
  narrationLabel = label;
  narrationPlayer.src = clip;
  button.textContent = "Pause audio";
  narrationPlayer.play().catch(stopNarration);
}

narrationPlayer?.addEventListener("ended", stopNarration);
narrationPlayer?.addEventListener("error", stopNarration);
hearPhrase.hidden = !narrationPlayer;
hearPhrase.addEventListener("click", () => {
  if (chosenCare) toggleNarration(practiceWords.hidden ? activityPrompt.textContent : practicePhrase.textContent, hearPhrase, "Hear it");
});

// A phase can open the next action, but only a child's final tap records care.
const practices = {
  ...everydayPractices,
  proudPractice: { steps: [
    { text: "Think of one thing you kept trying.", seconds: 3, motion: "thinking" },
    { text: "Show it or tell someone about it.", seconds: 4, motion: "smile-speaking" },
  ] },
  lonelyPractice: { steps: [
    { text: "Think of someone you’d like to play with.", seconds: 3, motion: "thinking" },
    { text: "Try asking out loud or in your head.", seconds: 4, motion: "soft-speaking" },
  ] },
  savorWords: {
    steps: [
      { text: "Look at one thing making you happy right now.", seconds: 3, motion: "looking" },
      { text: "Smile if you want. Say these words.", seconds: 4, motion: "smile-speaking" },
    ],
  },
  comfortWords: {
    steps: [
      { text: "Put one hand over your heart, if you like.", seconds: 3, motion: "heart-hand" },
      { text: "Try these kind words softly.", seconds: 5, motion: "soft-speaking" },
    ],
    answers: { prompt: "What would feel kind right now?", labels: ["A quiet minute", "Someone nearby"], pictures: ["seat", "hug"] },
  },
  boundaryWords: {
    steps: [
      { text: "Put your hands down. Take one step back if you can.", seconds: 3, motion: "step-back" },
      { text: "Practice saying this in a clear voice.", seconds: 4, motion: "firm-speaking" },
    ],
  },
  nextStepWords: {
    steps: [
      { text: "Think of one small thing you can do next.", seconds: 4, motion: "step-forward" },
      { text: "Say this out loud or in your head.", seconds: 4, motion: "speaking" },
    ],
    answers: { prompt: "What could you try next?", labels: ["Try one part", "Ask for help"], pictures: ["feet", "hug"] },
  },
  talk: {
    steps: [
      { text: "Think of someone you trust.", seconds: 3, motion: "thinking" },
      { text: "Practice asking them to sit with you.", seconds: 5, motion: "speaking" },
    ],
  },
  smile: {
    steps: [{ text: "Think of someone you want to tell.", seconds: 3, motion: "thinking" }, { text: "Try saying: Something made me happy today!", seconds: 4, motion: "smile-speaking" }],
  },
  soft: {
    steps: [{ text: "Find a soft thing you can reach.", seconds: 4, motion: "looking" }, { text: "Touch it. Notice how it feels.", seconds: 3, motion: "pointing" }],
    answers: { prompt: "What did you feel?", labels: ["Smooth", "Fuzzy", "Something else"] },
  },
  palms: {
    steps: [{ text: "Press your palms gently together.", seconds: 3, motion: "pressing" }, { text: "Let your hands rest.", seconds: 3, motion: "resting" }],
  },
  feet: {
    steps: [{ text: "Wiggle your toes.", seconds: 2, motion: "toe-wiggle" }, { text: "Feel what is under your feet.", seconds: 3, motion: "grounded" }],
    answers: { prompt: "What did you notice?", labels: ["Something soft", "Something firm", "Not sure"] },
  },
  clap: {
    rhythm: true,
    steps: Array.from({ length: 3 }, () => ({ text: "Clap, then tap!", seconds: .8, motion: "clapping" })),
  },
  spark: {
    steps: [{ text: "Think of a time you smiled.", seconds: 3, motion: "smiling" }, { text: "Picture where you were.", seconds: 2, motion: "thinking" }],
    answers: { prompt: "Were you with someone?", labels: ["With someone", "On my own", "Not sure"] },
  },
  sun: {
    steps: [{ text: "Sit still. Notice your smile.", seconds: 2, motion: "smiling" }, { text: "Where else can you feel joy?", seconds: 3, motion: "heart-hand" }],
    answers: { prompt: "Where did you notice it?", labels: ["Face", "Body", "Not sure"] },
  },
  seat: {
    steps: [{ text: "Rest your hands in your lap.", seconds: 2, motion: "resting" }, { text: "Be quiet with your sadness.", seconds: 4, motion: "resting" }],
  },
  hug: {
    steps: [{ text: "Wrap your arms around yourself.", seconds: 2, motion: "hugging" }, { text: "Give a gentle squeeze. Let go.", seconds: 3, motion: "hug-release" }],
    answers: { prompt: "What would you like now?", labels: ["Quiet time", "Someone close"], pictures: ["seat", "hug"] },
  },
  breathe: {
    follow: true,
    steps: [
      { text: "Breathe in", seconds: 3, motion: "inhale" },
      { text: "Breathe out", seconds: 4, motion: "exhale" },
      { text: "Breathe in", seconds: 3, motion: "inhale" },
      { text: "Breathe out", seconds: 4, motion: "exhale" },
    ],
  },
  hands: {
    steps: [{ text: "Make soft fists.", seconds: 2, motion: "pressing" }, { text: "Slowly spread your fingers.", seconds: 3, motion: "opening" }],
  },
  look: {
    steps: [{ text: "Look around for a shape.", seconds: 2, motion: "looking" }, { text: "Can you point to it?", seconds: 3, motion: "pointing" }],
    answers: { prompt: "Which shape did you find?", labels: ["Round", "Corners", "Something else"], pictures: ["round", "corners", "spark"] },
  },
  say: {
    steps: [{ text: "Think or say: I feel worried.", seconds: 3, motion: "soft-speaking" }, { text: "Notice how your body feels.", seconds: 3, motion: "heart-hand" }],
    answers: { prompt: "What did you notice?", labels: ["Tight", "Loose", "Not sure"] },
  },
};
const activityPictures = {
  draw: '<path d="M35 12H11v42h42V29M24 42l4-12L49 9l7 7-21 21-11 5Zm22-30 7 7"/>',
  talk: '<path d="M10 14h44v31H31L19 55V45h-9Z"/><path d="M21 29h.1m11 0h.1m11 0h.1"/>',
  smile: '<circle cx="32" cy="32" r="23"/><path d="M21 34q11 16 22 0M23 25h.1m18 0h.1"/>',
  soft: '<path d="M17 49c-12 0-13-16-5-21-1-11 12-17 19-10 7-8 19-3 20 6 12 2 12 24 0 25Z"/><path d="M22 35q10 8 20 0"/>',
  palms: '<path d="M10 54q10-5 10-16V18q0-4 4-4v23m8 16V15q0-5-4-4l-4 4m30 39q-10-5-10-16V18q0-4-4-4v23m-8 16V15q0-5 4-4l4 4"/>',
  feet: '<path d="M15 16q8-3 12 5 5 10-3 19-3 10-11 7-8-4-4-13 1-14 6-18Zm34 0q-8-3-12 5-5 10 3 19 3 10 11 7 8-4 4-13-1-14-6-18Z"/>',
  round: '<circle cx="32" cy="32" r="21"/>',
  corners: '<rect x="12" y="12" width="40" height="40" rx="2"/>',
  clap: '<path d="m24 53-14-9q-4-3-1-7l3-3-5-11q-2-5 3-6l9 13 2-4q2-4 6-2l-1 9 6 6m8 10 13-13q4-4 1-7l-4-3 4-11q1-4-3-5L40 26l-1-5q-2-4-6-2l1 11-5 10M27 7l2 7m12-9-3 7M18 7l3 5"/>',
  spark: '<path d="M32 6q0 25 25 26-25 0-25 26Q32 32 7 32 32 31 32 6Z" fill="currentColor" stroke="none"/><path d="M49 8v12m-6-6h12"/>',
  sun: '<circle cx="32" cy="32" r="13"/><path d="M32 5v8m0 38v8M5 32h8m38 0h8M13 13l6 6m26 26 6 6m0-38-6 6M19 45l-6 6"/>',
  seat: '<circle cx="34" cy="14" r="7"/><path d="M16 54h35M28 26l-5 16 17 2 6 10M29 29l8 7h11"/>',
  hug: '<path d="M32 55 11 34C-3 19 17 6 32 22c15-16 35-3 21 12Z"/><path d="M15 35q16 14 34 0M20 31l-5 4 2 6m27-10 5 4-2 6"/>',
  breathe: '<path d="M8 22h35c10 0 10-13 0-13m-35 23h44c10 0 10 13 0 13M8 43h24c9 0 9 12 0 12"/>',
  hands: '<path d="m16 32-3-12q-1-5 4-3l6 12V12q0-5 5-3l2 19 2-20q2-5 6-1l-1 21 5-14q3-5 7-1l-4 21 7-5q5-2 6 3L46 51q-5 7-15 5-10-1-14-10L9 34q-2-6 4-5l8 8"/>',
  look: '<path d="M5 32q27-31 54 0-27 31-54 0Z"/><circle cx="32" cy="32" r="8"/>',
  say: '<path d="M11 14h42q5 0 5 5v23q0 5-5 5H30l-12 9v-9h-7q-5 0-5-5V19q0-5 5-5Z"/><path d="M20 30h.1m12 0h.1m12 0h.1"/>',
};

function picture(name) {
  return `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${activityPictures[name]}</svg>`;
}
let artId = 0;

function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

function feelingNames(flower) {
  return flower.emotions.map(id => emotions[id].label.toLowerCase());
}

function feelingPhrase(flower) {
  return new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(feelingNames(flower));
}

function showScreen(id, focus = true, edit = false) {
  if (currentScreen && (currentScreen !== id || editingProfile !== edit)) {
    const previous = { id: currentScreen, flower: screenFlower };
    if (currentScreen === "care") {
      previous.care = { chosenCare, chosenFeeling, careMessage, stage: screenFlower?.stage };
    }
    if (currentScreen === "garden") previous.bed = bedIndex;
    screenHistory.push(previous);
  }
  editingProfile = edit;
  renderScreen(id, focus);
}

function goBack() {
  if (currentScreen === "care" && chosenCare) {
    document.querySelector("#activity-back").click();
    return;
  }
  const previous = screenHistory.pop();
  if (!previous) return;
  if (profileDraft) {
    Object.assign(profile, profileDraft);
    nameInput.value = profile.name === "Me" ? "" : profile.name;
    updateAvatar();
    profileDraft = null;
  }
  editingProfile = false;
  if (previous.id === "seed" || previous.id === "care") {
    activeFlower = previous.flower;
    chosenCare = null;
    chosenFeeling = null;
    careMessage = "";
    if (previous.care && previous.care.stage === activeFlower?.stage) {
      ({ chosenCare, chosenFeeling, careMessage } = previous.care);
    }
  }
  if (previous.id === "garden") bedIndex = previous.bed;
  renderScreen(previous.id, true);
}

function renderScreen(id, focus) {
  if (id !== "garden" && currentScreen === "garden") dismissStoryCelebration();
  if (currentScreen === "intro" && id !== "intro" && !introVideo.paused) introVideo.pause();
  if (id !== "returning") {
    clearTimeout(returningWaveTimer);
    returning.classList.remove("returning-waves");
    returningContinue.disabled = false;
  }
  if (id !== "check-in") {
    for (const button of feelings.children) button.classList.remove("previewing-feeling");
  }
  if (id !== "care") {
    chosenCare = null;
    resetPractice();
  }
  for (const [name, section] of Object.entries(sections)) section.hidden = name !== id;
  currentScreen = id;
  screenFlower = id === "seed" || id === "care" ? activeFlower : null;
  backButton.hidden = screenHistory.length === 0;
  navigation.hidden = id === "intro" || id === "welcome" || id === "returning";
  editAvatar.hidden = id !== "garden" && !(id === "welcome" && !editingProfile);
  if (id === "intro") introSkip.hidden = !hasSavedProfile;
  if (id === "welcome") {
    document.querySelector("#welcome-title").textContent = editingProfile ? "Edit profile" : "Welcome to your Feeling Garden!";
    document.querySelector("#welcome-subtitle").hidden = editingProfile;
    document.querySelector("#gardener-caption").hidden = editingProfile;
    document.querySelector("#save-profile").textContent = editingProfile ? "Save profile" : "Start";
    document.querySelector("#profile-parent").hidden = !editingProfile;
  }
  if (id === "returning") {
    document.querySelector("#returning-title").textContent = `Welcome back, ${profile.name}!`;
    document.querySelector("#returning-avatar").innerHTML = `<svg viewBox="0 0 240 280" aria-hidden="true">
      ${avatarDrawing}
      <g class="returning-wave-arm" stroke="var(--skin)" fill="none" stroke-linecap="round">
        <path d="M169 180q10 8 18-1" stroke-width="17"/>
        <g class="returning-wave-forearm">
          <path d="M187 179q9-8 10-25" stroke-width="14"/>
          <ellipse cx="198" cy="150" rx="7" ry="9" fill="var(--skin)" stroke="none"/>
        </g>
      </g>
    </svg>`;
  }
  for (const button of navigation.children) {
    if (button.dataset.screen === id) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
  if (id === "check-in") {
    question.textContent = `How are you feeling today, ${profile.name}?`;
    renderCheckIn();
  }
  if (id === "seed") renderSeedHub();
  if (id === "care") renderCare();
  if (id === "garden") renderGarden();
  if (focus) {
    sections[id].querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function plantArt(flower, x = 0, y = 0, scale = 1, reveal = false) {
  const gradient = `petals-${++artId}`;
  const ids = flower.emotions;
  const colors = ids.map(id => emotions[id].color);
  const stops = colors.map((color, i) => `<stop offset="${i / Math.max(1, colors.length - 1)}" stop-color="${color}"/>`).join("");
  const fill = colors.length === 1 ? colors[0] : `url(#${gradient})`;
  const stem = '<path d="M100 174Q89 143 100 91" fill="none" stroke="#37634a" stroke-width="6" stroke-linecap="round"/>';
  const leaves = '<path d="M95 150Q65 152 59 128q25-2 36 22M96 137q9-22 35-23-3 25-35 23" fill="#6c9a65" stroke="#477854" stroke-width="2"/>';
  const tip = '<path d="M99 102Q78 93 82 72q18 10 17 30m1-8q4-25 25-30-2 22-25 30" fill="#8ab57b" stroke="#477854" stroke-width="2"/>';
  const bud = `<path d="M100 107C78 100 75 80 86 64Q92 56 100 44q6 12 15 22c12 16 5 33-15 41Z" fill="${fill}" stroke="#405747" stroke-width="2.3"/>
    <path d="M101 101Q92 83 101 59" fill="none" stroke="#fffdf0" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M100 110Q83 104 81 92q13 4 19 13 8-10 19-13-3 12-19 18Z" fill="#6c9a65" stroke="#477854" stroke-width="1.6"/>`;
  let growth;
  if (flower.stage === 0) {
    growth = `<g class="seed-drop"><path d="M113 142q6 18-3 27c-8 8-25 5-27-5-2-12 14-13 30-22Z" fill="${fill}" stroke="#465c48" stroke-width="2"/><path d="M91 162q3-7 13-10" fill="none" stroke="white" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g>`;
  } else if (flower.stage === 1) {
    growth = '<path d="M100 174q-3-20 2-36" fill="none" stroke="#37634a" stroke-width="5" stroke-linecap="round"/><path d="M100 157q-20 0-23-18 20 0 23 18m1-9q1-17 20-21-1 18-20 21" fill="#7eb16e" stroke="#477854" stroke-width="2"/>';
  } else if (flower.stage === 2) {
    growth = stem + leaves + tip;
  } else if (flower.stage === budStage) {
    growth = stem + leaves + bud;
  } else {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cx="99" cy="175" rx="27" ry="5" fill="#788763" opacity=".26"/><g class="plant-growth">${bloomArt(flower, reveal)}</g></g>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${scale})"><defs><linearGradient id="${gradient}" gradientUnits="userSpaceOnUse" x1="48" y1="45" x2="150" y2="155">${stops}</linearGradient></defs><ellipse cx="100" cy="175" rx="34" ry="8" fill="#998168" opacity=".5"/><g class="plant-growth">${growth}</g></g>`;
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

const flowerStyles = {
  joy: { palette: ["#f4b93d", "#ffd05d", "#ebaa36", "#f6c454"], center: "#a86b3a", pollen: "#ffebb3",
    angle: -11, lengths: [1.02, 0.99, 1.03, 0.94, 1.02, 1],
    path: "M-3 5C-15 3-21-9-18-21-15-31-7-36 2-35 13-34 19-26 17-16 15-5 8 3-3 5Z" },
  sadness: { palette: ["#527fbe", "#6d9ad2", "#3c6ca8", "#6190c9"], center: "#395c86", pollen: "#d6e9f7",
    angle: 15, lengths: [1.05, 1.01, 0.98, 0.96, 1.01, 1.04],
    path: "M-2 5C-12 2-20-7-18-17-15-28-11-34-4-35 1-36 4-32 6-30 10-33 15-31 17-25 22-14 11 2-2 5Z" },
  anger: { palette: ["#d97950", "#ed9060", "#cb6948", "#e68757"], center: "#a6533e", pollen: "#ffe3ae",
    angle: 5, lengths: [1.12, 1.02, 1.06, 1, 0.98, 1.02],
    path: "M-3 4C-13 5-19-5-15-16-13-22-8-28-4-35 2-31 8-29 12-27 23-20 15-2-3 4Z" },
  worry: { palette: ["#4baa8f", "#7cc8ae", "#419e86", "#64b69b"], center: "#377a64", pollen: "#dfefc1",
    angle: 11, lengths: [1.0, 1.05, 0.99, 1.05, 1.01],
    path: "M-3 4C-16 2-19-9-14-21-10-29-5-36 2-38 13-38 19-30 12-23 7-18 13-10 7-3 5 0 2 3-3 4Z" },
  proud: { palette: ["#8cb449", "#b4cd62", "#73a443", "#a0bd55"], center: "#648239", pollen: "#f2edb2",
    angle: -4, lengths: [0.98, 1.04, 1, 0.98, 1, 1.05, 1.01],
    path: "M-4 5C-17-1-21-14-15-25-10-34-1-37 7-33 15-29 16-21 13-12 11-3 5 3-4 5Z" },
  lonely: { palette: ["#70b3d4", "#95cce3", "#5d9ec7", "#86bedb"], center: "#487f9f", pollen: "#e2f3f5",
    angle: 12, lengths: [1.02, 1, 0.99, 1.04, 1],
    path: "M-2 4C-15 2-23-11-20-22-17-33-6-37 3-34 11-37 20-29 20-19 20-8 8 2-2 4Z" },
};

function bloomHeadArt(emotions, taper) {
  const first = flowerStyles[emotions[0]];
  const rings = emotions.map((id, ring) => {
    const style = flowerStyles[id];
    const shrink = 1 - ring * .2;
    return style.lengths.map((length, index) => {
      const turn = style.angle + 360 * index / style.lengths.length + ring * 16;
      const color = style.palette[index % style.palette.length];
      return `<path transform="rotate(${turn.toFixed(2)}) scale(${shrink} ${(length * shrink * taper(index)).toFixed(3)})" d="${style.path}" fill="${color}"/>`;
    }).join("");
  }).join("");
  const innerProud = emotions.length === 1 && emotions[0] === "proud"
    ? Array.from({ length: 5 }, (_, index) => `<path transform="rotate(${39 + index * 72}) scale(.48 .52)" d="${first.path}" fill="${first.palette[(index + 1) % first.palette.length]}"/>`).join("")
    : "";
  return rings + innerProud + bloomCenter(first);
}

function bloomCenter(style) {
  return `<circle r="10.7" fill="${style.center}"/>
    <g fill="${style.pollen}">
      <circle cx="-4" cy="-2.4" r="1.15"/><circle cy="-4.6" r="1.35"/>
      <circle cx="4.1" cy="-.1" r="1.25"/><circle cx=".7" cy="4.3" r="1.5"/><circle cx="-3.3" cy="3.7" r=".9"/>
    </g>`;
}

function bloomArt(flower, reveal = false) {
  const random = seededRandom(flower.seed);
  const introFlower = flower.seed === introFlowerSeed;
  const lean = introFlower ? 0 : Math.round((random() - .5) * 12);
  const size = introFlower ? ".98" : (.89 + random() * .19).toFixed(2);
  const showSmallLeaf = introFlower || random() > .33;
  const stems = `<path d="M98 173Q98 156 104 144C${113 + lean} 121 ${111 + lean} 104 100 83" fill="none" stroke="#5b8055" stroke-width="5.2" stroke-linecap="round"/>`;
  const leaves = `<path d="M99 153C85 153 70 145 66 130c14-2 29 6 33 23Z" fill="#83a56e"/>
    <path d="M103 140c5-14 16-22 33-23-4 14-16 23-33 23Z" fill="#72985f"/>
    ${showSmallLeaf ? '<path d="M105 123c-11-2-18-7-19-16 10 0 18 7 19 16Z" fill="#90ab77"/>' : ""}
    <path d="M100 153q-8-9-21-14m24 1q11-11 22-16" fill="none" stroke="#5d8056" stroke-width="1.1" opacity=".57" stroke-linecap="round"/>`;
  const petals = bloomHeadArt(flower.emotions, () => introFlower ? 1 : .91 + random() * .18);
  return `${stems}${leaves}<g transform="translate(100 83) scale(${size})">${petals}</g>${storyBloomArt(flower, reveal)}`;
}

const flowerViewBox = "30 15 140 173";

function flowerImage(flower, reveal = false) {
  return `<svg viewBox="${flowerViewBox}" aria-hidden="true">${plantArt(flower, 0, 0, 1, reveal)}</svg>`;
}

const avatarTemplate = document.querySelector("#avatar-drawing");
const avatarDrawing = avatarTemplate.innerHTML;
const seatedAvatar = avatarTemplate.cloneNode(true);
const seatedLegs = seatedAvatar.querySelector(".avatar-legs");
seatedLegs.setAttribute("d", "M91 198h58l15 20c7 11 2 17-9 17H84c-12 0-15-7-9-16Z");
seatedLegs.insertAdjacentHTML("afterend", '<path d="M82 229q15-13 32-12m44 12q-15-13-32-12" fill="none" stroke="#343747" stroke-width="3" stroke-linecap="round"/>');
seatedAvatar.querySelectorAll(".gardener-left-foot, .demo-step-foot").forEach(foot => foot.remove());
seatedAvatar.querySelector("ellipse").setAttribute("cy", "238");
const seatedAvatarDrawing = seatedAvatar.innerHTML;

function renderScene(target, flower, isPlanting = false) {
  target.innerHTML = `<svg viewBox="0 0 480 240" aria-hidden="true" class="${isPlanting ? "planting-motion" : ""}">
    <rect width="480" height="240" fill="#e3edda"/>
    <circle cx="324" cy="93" r="75" fill="#f6f2d8"/>
    <path d="M0 170Q122 134 235 180T480 167V240H0Z" fill="#c7dab9"/>
    <path d="M0 202Q124 168 240 206T480 191V240H0Z" fill="#adc9a0"/>
    <g transform="translate(64 35) scale(.65)"><g class="scene-avatar">${avatarDrawing}</g></g>
    ${plantArt(flower, 204, -5, 1.22)}
    <path d="M384 76q0 11 11 11-11 0-11 11 0-11-11-11 11 0 11-11Z" fill="#fffdf0"/>
  </svg>`;
}

for (const button of navigation.children) {
  const id = button.dataset.screen;
  const label = { "check-in": "Check-In", care: "Care", garden: "Garden" }[id];
  button.innerHTML = icon(id) + `<span>${label}</span>`;
  button.addEventListener("click", () => showScreen(id));
}

plantButton.addEventListener("click", () => {
  if (!currentFlower) return;
  activeFlower = currentFlower;
  activeFlower.startedAt = new Date().toISOString();
  garden.push(activeFlower);
  saveGarden();
  currentFlower = null;
  careMessage = "";
  chosenFeeling = null;
  chosenCare = null;
  freshlyPlanted = true;
  showScreen("seed");
});

let freshlyPlanted = false;

function renderFeelingBadges(target, flower) {
  target.innerHTML = (flower?.emotions ?? []).map(id => {
    const feeling = emotions[id];
    return `<span style="background:${feeling.tint};color:${feeling.ink}"><svg viewBox="0 0 104 104" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">${feeling.face}</svg>${feeling.label}</span>`;
  }).join("");
}

function renderSeedHub() {
  const { story, feeling } = storyForSeed(activeFlower);
  document.querySelector("#planted-message").textContent = activeFlower.stage > 0
    ? "Your plant is growing."
    : "Here’s your seed!";
  renderFeelingBadges(document.querySelector("#seed-feeling-badges"), activeFlower);
  const notice = document.querySelector("#seed-notice");
  notice.hidden = activeFlower.stage !== 0;
  document.querySelector("#seed-notice-feeling").textContent = feeling
    ? `Feeling ${emotions[feeling].label.toLowerCase()}?`
    : "Think about your feelings.";
  document.querySelector("#seed-story-library").hidden = !storyHistory.length;
  renderScene(document.querySelector("#plant-scene"), activeFlower, freshlyPlanted);
  freshlyPlanted = false;
  const preview = document.querySelector("#seed-story");
  preview.querySelector(".story-preview-title").textContent = story.title;
  const caption = preview.querySelector(".story-preview-caption");
  const emotion = feeling && emotions[feeling];
  caption.style.setProperty("--story-tint", emotion?.tint ?? "#e8eedf");
  caption.style.setProperty("--story-ink", emotion?.ink ?? "#3c573e");
  if (emotion) {
    const label = emotion.label.toLowerCase();
    caption.innerHTML = `<svg viewBox="0 0 104 104" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${emotion.face}</svg><span>Amy felt ${label}, too!</span>`;
  } else {
    caption.textContent = "Amy felt both, too!";
  }
  preview.querySelector(".story-preview-art").innerHTML = storyThumbnail(story, feeling);
}

document.querySelector("#go-care").addEventListener("click", () => showScreen("care"));
document.querySelector("#care-seed").addEventListener("click", () => {
  const previous = screenHistory.at(-1);
  if (previous?.id === "seed" && previous.flower === activeFlower) goBack();
  else showScreen("seed");
});
document.querySelector("#care-check-in").addEventListener("click", () => showScreen("check-in"));
finishCare.addEventListener("click", () => {
  flowerToPlace = activeFlower?.awaitingPlot ? activeFlower : null;
  flowerToMove = null;
  placingDecoration = null;
  showScreen("garden");
});

const restingArmPose = ["M70 181Q63 193 56 200", "M170 181Q177 193 184 200"];
const careArmPoses = {
  "heart-hand": [["M70 181Q84 189 110 161"], [restingArmPose[1]]],
  pointing: [[restingArmPose[0]], ["M170 181Q190 180 206 164"]],
  pressing: [["M70 181Q90 193 113 171"], ["M170 181Q150 193 127 171"]],
  opening: [
    ["M70 181Q79 192 92 179", "M70 181Q68 195 51 194"],
    ["M170 181Q161 192 148 179", "M170 181Q172 195 189 194"],
  ],
  hugging: [["M70 181Q88 205 141 179"], ["M170 181Q151 204 99 181"]],
  "hug-release": [
    ["M70 181Q88 205 141 179", restingArmPose[0]],
    ["M170 181Q151 204 99 181", restingArmPose[1]],
  ],
  clapping: [
    ["M70 181Q89 189 107 164", "M70 181Q89 186 116 163", "M70 181Q89 189 107 164"],
    ["M170 181Q151 189 133 164", "M170 181Q151 186 124 163", "M170 181Q151 189 133 164"],
  ],
  waving: [
    [restingArmPose[0]],
    ["M170 181Q196 178 192 148", "M170 181Q201 178 204 151", "M170 181Q196 178 192 148"],
  ],
  drawing: [
    [restingArmPose[0]],
    ["M170 181Q160 190 145 181", "M170 181Q166 188 151 169", "M170 181Q160 190 145 181"],
  ],
  "holding-soft": [["M70 181Q92 197 108 179"], ["M170 181Q147 197 132 179"]],
  "cozy-sit": [["M70 181Q84 199 102 209"], ["M170 181Q156 199 138 209"]],
  "palms-release": [
    [restingArmPose[0], "M70 181Q90 193 117 171", "M70 181Q90 193 117 171", restingArmPose[0]],
    [restingArmPose[1], "M170 181Q150 193 123 171", "M170 181Q150 193 123 171", restingArmPose[1]],
  ],
  counting: [
    ["M70 181Q84 199 111 184"],
    ["M170 181Q151 184 133 170", "M170 181Q151 188 126 181", "M170 181Q151 184 133 170"],
  ],
  "proud-pose": [["M70 181Q62 199 89 202"], ["M170 181Q178 199 151 202"]],
  "thumbs-up": [[restingArmPose[0]], ["M170 181Q191 182 192 157"]],
  "setting-down": [
    ["M70 181Q88 184 106 173", "M70 181Q83 194 99 199"],
    ["M170 181Q152 184 134 173", "M170 181Q157 194 141 199"],
  ],
};
const loopingArmPoses = new Set(["clapping", "waving", "drawing", "counting"]);

function renderCareArms(motion) {
  const pose = careArmPoses[motion];
  if (!pose) return "";
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const loops = loopingArmPoses.has(motion);
  const arms = pose.map(frames => {
    const finalPose = motion === "palms-release" ? frames[1] : loops ? frames[0] : frames.at(-1);
    const animation = frames.length > 1 && !reducedMotion
      ? `<animate attributeName="d" values="${frames.join(";")}" dur="${loops ? ".66s" : "1.2s"}" repeatCount="${loops ? 3 : 1}" fill="freeze"/>`
      : "";
    return `<path d="${finalPose}">${animation}</path>`;
  }).join("");
  return `<g class="care-avatar-arms" fill="none" stroke="var(--skin)" stroke-width="17" stroke-linecap="round">${arms}</g>`;
}

const avatarFaces = {
  joy: { eyes: "M93 95q7-10 14 0m26 0q7-10 14 0", mouth: "M108 108q12 3 24 0-12 23-24 0Z", open: true },
  sadness: { brows: "M93 87q8 0 14-5m26 0q6 5 14 5", eyes: "M94 97q6 4 12 0m28 0q6 4 12 0", mouth: "M111 116q9-8 18 0" },
  anger: { brows: "M93 84l15 6m24 0 15-6", mouth: "M110 115q10-6 20 0" },
  worry: { brows: "M93 88q6-7 14-6m26 0q8-1 14 6", mouth: "M110 114q5-5 10-1t10 0" },
  proud: { eyes: "M93 95q7-7 14 0m26 0q7-7 14 0", mouth: "M109 109q11 14 22 0" },
  lonely: { brows: "M93 87q7 1 14-4m26 0q7 5 14 4", eyes: "M104 96h.1m40 0h.1", mouth: "M113 115q7-5 14 0" },
  neutral: { mouth: "M113 113q7 2 14 0" },
};

function drawAvatarExpression(feeling, motion = "") {
  const soft = ["soft-speaking", "heart-hand", "resting", "hugging", "hug-release"].includes(motion);
  const smile = ["smiling", "smile-speaking", "clapping"].includes(motion);
  const expression = avatarFaces[feeling] ?? (smile ? avatarFaces.joy : avatarFaces.neutral);
  const eyes = expression.eyes ?? (!feeling && soft ? avatarFaces.proud.eyes : "");
  const speaking = motion.includes("speaking") || motion === "inhale" || motion === "exhale";
  return `<g class="demo-expression" data-expression="${feeling ?? (smile ? "joy" : "neutral")}" fill="#382b2d">
    ${expression.brows ? `<path d="${expression.brows}" fill="none" stroke="#503538" stroke-width="2.6" stroke-linecap="round"/>` : ""}
    ${eyes ? `<path d="${eyes}" stroke="#382b2d" stroke-width="3" fill="none" stroke-linecap="round"/>` : '<ellipse cx="100" cy="95" rx="4" ry="5"/><ellipse cx="140" cy="95" rx="4" ry="5"/>'}
    ${speaking ? '<ellipse class="demo-speaking-mouth" cx="120" cy="112" rx="6" ry="4"/>' : `<path d="${expression.mouth}" stroke="#503538" stroke-width="3" fill="${expression.open ? "#503538" : "none"}" stroke-linecap="round"/>`}
  </g>`;
}

const careIllustrationCues = {
  counting: `<g class="care-count-cue" fill="#fff4d4" stroke="#7a694d" stroke-width="1.4">
    <circle cx="156" cy="25" r="11"/><circle cx="180" cy="25" r="11"/><circle cx="204" cy="25" r="11"/>
    <text x="156" y="30">1</text><text x="180" y="30">2</text><text x="204" y="30">3</text>
  </g>`,
  drawing: '<path d="M232 93q-17-11-10-17 5-4 10 2 5-7 10-2 7 7-10 17Z" fill="none" stroke="#a1835d" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
  "thumbs-up": '<path d="M220 113q-2-6 1-9 4-3 5 3l1 8q7-2 7 2-1 6-5 7l-8-2Z" fill="var(--skin)" stroke="#6e5045" stroke-width="1.3" stroke-linejoin="round"/>',
  "choosing-game": `<g transform="translate(238 36)" stroke="#53766b" stroke-width="1.8" stroke-linejoin="round">
    <circle cx="13" cy="17" r="11" fill="#f6dc9c"/><path d="m3 13 19 8m-8-14-4 21" fill="none"/>
    <path d="M34 6q10-5 18 1 8-6 18-1v22q-11-3-18 1-8-4-18-1Zm18 1v22" fill="#d8e8df"/>
  </g>`,
};

function practiceIllustration(kind, step) {
  const story = kind === "story";
  const withKitten = !story || step?.withKitten;
  const motion = step?.motion ?? "";
  const arms = renderCareArms(motion === "choosing-game" ? "pointing" : motion);
  const seated = motion === "cozy-sit";
  const talking = motion.includes("speaking");
  const soft = ["soft-speaking", "heart-hand", "resting", "hugging", "hug-release"].includes(motion);
  const smile = motion === "smiling" || motion === "smile-speaking" || motion === "clapping";
  const breathing = ["inhale", "exhale", "slow-breath"].includes(motion);
  const paws = `<g fill="var(--fur)" stroke="var(--outline)" stroke-width="2">
    <ellipse class="practice-left-hand" cx="39" cy="83" rx="9" ry="7"/>
    <ellipse class="practice-right-hand" cx="65" cy="83" rx="9" ry="7"/>
  </g>`;
  const petFace = `<g fill="#3c303a">
    ${soft || smile ? '<path d="M36 51q5-5 10 0m12 0q5-5 10 0" fill="none" stroke="#3c303a" stroke-width="2" stroke-linecap="round"/>' : '<circle cx="41" cy="51" r="2.6"/><circle cx="63" cy="51" r="2.6"/>'}
    ${talking || motion === "exhale" ? '<ellipse class="demo-speaking-mouth" cx="52" cy="62" rx="4" ry="3"/>' : `<path d="${smile ? "M44 58q8 13 16 0Z" : "M47 60q5 5 10 0"}" fill="${smile ? "#3c303a" : "none"}" stroke="#3c303a" stroke-width="2" stroke-linecap="round"/>`}
  </g>`;
  const petFeet = '<g fill="var(--fur)" stroke="var(--outline)" stroke-width="1.4"><ellipse cx="38" cy="94" rx="11" ry="6"/><ellipse class="demo-step-foot" cx="66" cy="94" rx="11" ry="6"/></g>';
  const avatarFace = drawAvatarExpression(step?.feeling, motion);
  const puppy = `<g transform="${story ? (withKitten ? "translate(65 43) scale(1.4)" : "translate(100 35) scale(1.5)") : "translate(18 86)"}" style="--fur:#d99a66;--outline:#a36a4d">
    <ellipse cx="52" cy="96" rx="33" ry="6" fill="#57446e" opacity=".13"/>
    <g class="practice-character">
      <path d="M75 86q17 0 18-16" fill="none" stroke="#a36a4d" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="52" cy="76" rx="24" ry="22" fill="#d99a66"/>
      <path d="M29 29Q9 25 12 53q3 14 19 6m44-30q20-4 17 24-3 14-19 6" fill="#a36a4d"/>
      <ellipse cx="52" cy="49" rx="30" ry="26" fill="#e9b784"/>
      <ellipse cx="52" cy="60" rx="17" ry="11" fill="#f7d8aa"/>
      ${petFace}<path d="M48 56q4-4 8 0l-4 3Z" fill="#3c303a"/>${petFeet}${paws}
    </g>
  </g>`;
  const kitten = `<g transform="${story ? "translate(206 68) scale(1.15)" : "translate(238 86)"}" style="--fur:#cbb18a;--outline:#877054">
    <ellipse cx="52" cy="96" rx="33" ry="6" fill="#57446e" opacity=".13"/>
    <g class="practice-character">
      <path d="M71 84q20 2 21-20 0-8-6-8" fill="none" stroke="#b69c72" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="52" cy="77" rx="23" ry="21" fill="#cbb18a"/>
      <path d="M23 47 24 18q1-5 22 12m14 0q16-13 21-14l1 31" fill="#c5aa83"/>
      <path d="m28 36 1-12 12 10m25 0 11-10 1 14" fill="#f1dac0"/>
      <ellipse cx="52" cy="51" rx="31" ry="24" fill="#dcc19b"/>
      ${petFace}<path d="m23 56-8-2m8 6-8 2m66-6 8-2m-8 6 8 2" fill="none" stroke="#877054" stroke-width="2" stroke-linecap="round"/>${petFeet}${paws}
    </g>
  </g>`;
  const cue = breathing
    ? `<g transform="translate(180 30)"><circle class="breath-track" r="22"/><circle class="breath-circle ${motion}" r="19"/></g>
      <path class="breath-wind" d="M202 83q18-7 25 0m-26 7q23-5 31 3m-26 5q15-2 20 5" fill="none" stroke="var(--activity-ink)" stroke-width="2.4" stroke-linecap="round"/>`
    : motion === "clapping"
      ? '<path class="clap-spark" d="M180 54v10m-12-7 5 8m19-8-5 8m-15 7-8-2m24 2 8-2" fill="none" stroke="#a76b14" stroke-width="3" stroke-linecap="round"/>'
      : kind === "talk" || talking
        ? '<g class="speech-cue" transform="translate(156 8)"><path d="M8 0h33a8 8 0 0 1 8 8v13a8 8 0 0 1-8 8H26l-8 7v-7H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z" fill="#fffdf6" stroke="var(--activity-ink)" stroke-width="2"/><g fill="var(--activity-ink)"><circle cx="14" cy="15" r="2"/><circle cx="24" cy="15" r="2"/><circle cx="34" cy="15" r="2"/></g></g>'
        : "";
  return `<svg class="practice-scene practice-${kind} ${motion} ${arms ? "demo-gesturing" : ""}" viewBox="0 0 360 190" aria-hidden="true" style="--practice-time:${step?.seconds ?? 1}s">
    <rect width="360" height="190" rx="20" fill="#fff8eb"/>
    <circle cx="180" cy="100" r="73" fill="${story ? emotions[step?.feeling]?.tint ?? "#e6eef2" : "var(--activity-tint, #e9eedf)"}"/>
    <path d="M0 156q85-28 180 3t180-5v36H0Z" fill="#e9eadb"/>
    <g fill="#d8b66d"><circle cx="74" cy="70" r="3"/><circle cx="286" cy="67" r="4"/><circle cx="55" cy="94" r="2"/><circle cx="315" cy="98" r="3"/></g>
    ${story ? "" : puppy}${withKitten ? kitten : ""}
    <g class="${story ? "story-amy" : ""}" transform="${story ? "translate(95 4) scale(.68)" : `translate(109 ${seated ? 35 : 21}) scale(.59)`}"><g class="practice-character">${seated ? seatedAvatarDrawing : avatarDrawing}${avatarFace}${arms}</g></g>
    ${cue}
    ${story ? "" : careIllustrationCues[motion] ?? ""}
  </svg>`;
}

function resetPractice() {
  clearTimeout(practiceTimer);
  stopNarration();
  practiceStep = -1;
  practiceReady = false;
}

function currentPractice() {
  const activity = emotions[chosenFeeling].activities[chosenCare];
  return practices[activity.practice ?? activity.picture];
}

function renderPractice() {
  clearTimeout(practiceTimer);
  const activity = emotions[chosenFeeling].activities[chosenCare];
  const practice = currentPractice();
  const step = practice.steps[practiceStep];
  const finished = practiceStep === practice.steps.length;
  if (!finished || !practice.keepPrompt) stopNarration();

  careTogether.hidden = finished || !activity.together;
  careTogetherNote.textContent = activity.together ?? "";
  activityClock.hidden = !step;
  activityAnswer.hidden = !finished || !practice.answers;
  activityAnswer.replaceChildren();
  activityDone.hidden = !activityAnswer.hidden;
  activityDone.disabled = Boolean(step);
  if (!finished || !practice.keepPrompt) {
    const pose = step ?? (practice.keepPrompt ? practice.steps[0] : undefined);
    activityArt.innerHTML = practiceIllustration(activity.picture, { ...pose, feeling: chosenFeeling });
  }
  practiceWords.hidden = !activity.phrase;
  practicePhrase.textContent = activity.phrase ?? "";

  if (practiceStep === -1) {
    activityPrompt.textContent = activity.phrase ? "Try these words." : activity.prompt;
    activityDone.textContent = "Start";
    return;
  }

  if (finished) {
    activityPrompt.textContent = practice.answers?.prompt ?? (practice.keepPrompt ? activity.prompt : "Ready to help your seed grow?");
    activityDone.textContent = activity.phrase ? "I tried the words" : "I tried it";
    if (practice.answers) {
      for (const [index, label] of practice.answers.labels.entries()) {
        const button = document.createElement("button");
        button.type = "button";
        const image = practice.answers.pictures?.[index];
        button.innerHTML = (image ? picture(image) : "") + `<span>${label}</span>`;
        button.addEventListener("click", () => {
          const responses = activity.practice === "nextStepWords"
            ? ["You chose one part to try.", "You can ask someone you trust for help."]
            : ["You can take a quiet moment.", "You can ask someone to sit with you."];
          const response = activity.picture === "hug" || activity.practice === "comfortWords" || activity.practice === "nextStepWords"
            ? responses[index] : activity.response;
          applyCare(chosenCare, response);
        });
        activityAnswer.append(button);
      }
      activityAnswer.firstElementChild?.focus({ preventScroll: true });
    } else {
      activityDone.focus({ preventScroll: true });
    }
    return;
  }

  practiceReady = false;
  activityPrompt.textContent = practice.rhythm ? `Clap with us! ${practiceStep + 1} of 3` : step.text;
  activityDone.textContent = practice.rhythm ? "I clapped" : practice.follow ? "Follow along" : "Next";
  activityClock.style.setProperty("--practice-time", `${step.seconds}s`);
  activityClock.replaceChildren(document.createElement("span"));
  practiceTimer = setTimeout(() => {
    if (practice.follow) {
      practiceStep += 1;
      practiceReady = practiceStep === practice.steps.length;
      renderPractice();
    } else {
      practiceReady = true;
      activityDone.disabled = false;
    }
  }, step.seconds * 1000);
}

document.querySelector("#activity-back").addEventListener("click", () => {
  const previousCare = chosenCare;
  chosenCare = null;
  resetPractice();
  renderCareChoices();
  [...careActionsGroup.children].find(button => button.dataset.care === previousCare)?.focus({ preventScroll: true });
});

activityDone.addEventListener("click", () => {
  if (!chosenCare || (practiceStep >= 0 && !practiceReady)) return;
  const practice = currentPractice();
  if (practiceStep === practice.steps.length) {
    applyCare(chosenCare);
    return;
  }
  practiceStep += 1;
  practiceReady = practiceStep === practice.steps.length;
  renderPractice();
});

document.addEventListener("visibilitychange", () => {
  if (!chosenCare || practiceStep < 0 || practiceStep === currentPractice().steps.length) return;
  if (document.hidden) {
    clearTimeout(practiceTimer);
    practiceReady = false;
    activityDone.disabled = true;
  } else {
    renderPractice();
  }
});

function applyCare(id, response) {
  if (!activeFlower || activeFlower.stage === bloomStage || !chosenCare || id !== chosenCare ||
      !practiceReady || practiceStep !== currentPractice().steps.length) return;
  const activity = emotions[chosenFeeling].activities[id];
  activeFlower.careDates ??= [];
  while (activeFlower.careDates.length < activeFlower.cares.length) activeFlower.careDates.push(activeFlower.date);
  activeFlower.cares.push(`${chosenFeeling}:${id}`);
  activeFlower.careDates.push(new Date().toISOString());
  activeFlower.stage += 1;
  activeFlower.growthVersion = gardenGrowthVersion;
  const bloomed = activeFlower.stage === bloomStage;
  careMessage = activeFlower.stage === budStage ? "Look, a bud!" : (response ?? activity.response);
  chosenCare = null;
  resetPractice();
  chosenFeeling = null;
  if (bloomed) {
    activeFlower.date = new Date().toISOString();
    activeFlower.seed = newBloomSeed(activeFlower.emotions);
    rememberDiscovery(activeFlower);
    activeFlower.awaitingPlot = true;
  }
  saveGarden();
  renderCare();
  document.querySelector("#care-message").focus({ preventScroll: true });
}

function renderCareChoices() {
  const hasChoices = Boolean(activeFlower && activeFlower.stage < bloomStage);
  careFeelings.hidden = !hasChoices || activeFlower.emotions.length < 2 || Boolean(chosenCare);
  careActionsGroup.hidden = !hasChoices || Boolean(chosenCare);
  careActivity.hidden = !hasChoices || !chosenCare;
  activityArt.hidden = careActivity.hidden;
  carePreview.classList.toggle("is-practicing", !activityArt.hidden);
  careGrowth.hidden = !careActivity.hidden;
  document.querySelector("#care-seed").hidden = !hasChoices || !careActivity.hidden;
  if (!hasChoices) {
    careTitle.textContent = activeFlower ? "Your flower bloomed!" : "Care for your feelings";
    return;
  }

  chosenFeeling ??= activeFlower.emotions[activeFlower.stage % activeFlower.emotions.length];
  const emotion = emotions[chosenFeeling];
  careTitle.textContent = `Caring for your ${emotion.label.toLowerCase()} feeling`;
  if (chosenCare) {
    const activity = emotion.activities[chosenCare];
    activityTitle.textContent = activity.label;
    careStage.style.setProperty("--activity-ink", emotion.ink);
    careStage.style.setProperty("--activity-tint", emotion.tint);
    renderPractice();
    return;
  }

  careFeelings.replaceChildren();
  for (const id of activeFlower.emotions) {
    const feeling = emotions[id];
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = feeling.label;
    button.style.setProperty("--activity-ink", feeling.ink);
    button.style.setProperty("--activity-tint", feeling.tint);
    button.setAttribute("aria-pressed", String(id === chosenFeeling));
    button.addEventListener("click", () => {
      chosenFeeling = id;
      renderCareChoices();
      careFeelings.querySelector('[aria-pressed="true"]').focus();
    });
    careFeelings.append(button);
  }
  careActionsGroup.replaceChildren();
  for (const key of Object.keys(practicalCare[chosenFeeling])) {
    const id = `try-${key}`;
    const activity = emotion.activities[id];
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.care = id;
    button.style.setProperty("--activity-ink", emotion.ink);
    button.style.setProperty("--activity-tint", emotion.tint);
    button.innerHTML = picture(activity.picture) + `<span>${activity.label}</span>`;
    button.addEventListener("click", () => {
      chosenCare = id;
      resetPractice();
      renderCareChoices();
      activityTitle.focus({ preventScroll: true });
    });
    careActionsGroup.append(button);
  }
}

function renderCare() {
  const scene = document.querySelector("#care-scene");
  const progress = document.querySelector("#progress");
  const message = document.querySelector("#care-message");
  const hasFlower = Boolean(activeFlower);
  const bloomed = activeFlower?.stage === bloomStage;
  renderFeelingBadges(document.querySelector("#care-feeling-badges"), activeFlower);
  scene.hidden = !hasFlower;
  progress.hidden = !hasFlower;
  renderCareChoices();
  finishCare.hidden = !bloomed;
  document.querySelector("#care-check-in").hidden = hasFlower;
  if (!activeFlower) {
    message.textContent = "Check in to find your seed.";
    return;
  }
  scene.innerHTML = flowerImage(activeFlower);
  progress.innerHTML = stages.map((label, index) => {
    const current = index === activeFlower.stage ? ' aria-current="step"' : "";
    return `<li${current} class="${index <= activeFlower.stage ? "reached" : ""}"><span></span>${label}</li>`;
  }).join("");
  message.textContent = bloomed ? "" : careMessage;
}

const plotsPerBed = 12;
const gardenPlaces = [
  { id: "park", name: "Park" },
  { id: "rooftop", name: "Rooftop" },
  { id: "seaside", name: "Seaside" },
];
const plots = document.querySelector("#garden-plots");
const gardenLandscape = plots.parentElement;
const storyCelebration = document.querySelector("#story-celebration");
let storyCelebrationPlot = null;
let storyCelebrationTimer;
document.querySelector("#story-celebration-done").addEventListener("click", () => dismissStoryCelebration(true));

function dismissStoryCelebration(restoreFocus = false) {
  clearTimeout(storyCelebrationTimer);
  if (!storyCelebrationPlot) return;
  storyCelebrationPlot.querySelector(".story-celebration-burst")?.remove();
  if (restoreFocus) storyCelebrationPlot.querySelector(".story-bloom-replay")?.focus({ preventScroll: true });
  storyCelebrationPlot = null;
  storyCelebration.hidden = true;
  gardenLandscape.after(storyCelebration);
}

function celebrateStoryBloom(plot) {
  const head = plot?.querySelector(".story-bloom-head");
  if (!head) return;
  storyCelebrationPlot = plot;
  const showCard = () => {
    if (storyCelebrationPlot !== plot || !plot.isConnected || currentScreen !== "garden" || !storyCelebration.hidden) return;
    clearTimeout(storyCelebrationTimer);
    const alongside = gardenLandscape.clientWidth >= 565 && gardenLandscape.clientHeight >= 285;
    if (alongside) gardenLandscape.append(storyCelebration);
    storyCelebration.classList.toggle("story-celebration-left", Number.parseFloat(plot.style.getPropertyValue("--spot-x")) > 50);
    plot.insertAdjacentHTML("beforeend", `
      <svg class="story-celebration-burst" viewBox="0 0 120 115" aria-hidden="true">
        <g fill="none" stroke-width="3.2" stroke-linecap="round">
          <path d="m23 37-6-8m33-7 1-8m27 12 5-7m15 23 8-3m-97 15-6-1" stroke="#f5d67d"/>
          <path d="M32 20q-7-3-7-9m70 22q6-5 10-2" stroke="#a2d8b8"/>
          <path d="M13 30q-7-2-9-6m105 21q6 0 8 5m-27-32q7-3 7-8" stroke="#e99b67"/>
        </g>
        <g fill="#fff5c7"><path d="M75 9q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Zm14 34q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4Z"/><circle cx="39" cy="6" r="2.5"/><circle cx="104" cy="24" r="2.2"/></g>
      </svg>`);
    storyCelebration.hidden = false;
    storyCelebration.focus({ preventScroll: alongside });
  };
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) head.addEventListener("animationend", showCard, { once: true });
  storyCelebrationTimer = setTimeout(showCard, reduced ? 0 : 2200);
}

const gardenToolsDialog = document.querySelector("#garden-tools-dialog");
document.querySelector("#open-garden-tools").addEventListener("click", () => {
  dismissStoryCelebration();
  gardenToolsDialog.showModal();
});
const previousBed = document.querySelector("#previous-bed");
const nextBed = document.querySelector("#next-bed");
const bedMarker = document.querySelector("#bed-marker");
const gardenLocationButtons = gardenPlaces.map((place, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "garden-location-button";
  button.textContent = place.name;
  button.addEventListener("click", () => {
    bedIndex = index;
    renderGarden();
  });
  document.querySelector("#garden-locations").append(button);
  return button;
});
const moveActions = document.querySelector("#garden-move-actions");
const movingFlowerDetails = document.querySelector("#moving-flower-details");
const movingFlowerStory = document.querySelector("#moving-flower-story");
movingFlowerStory.addEventListener("click", () => {
  const flower = flowerToMove;
  if (!flower) return;
  if (!Object.hasOwn(feelingBridges, flower.bridgeId)) {
    assignBridge(flower);
    saveGarden();
  }
  flowerToMove = null;
  renderGarden();
  openBridge(flower);
});
const movingPinwheelSpin = document.querySelector("#moving-pinwheel-spin");
document.querySelector("#cancel-garden-move").addEventListener("click", finishGardenMove);
movingFlowerDetails.addEventListener("click", () => {
  if (flowerToMove) openFlower(flowerToMove);
});
movingPinwheelSpin.addEventListener("click", () => spinSelectedPinwheel());
let bedIndex = 0;
let pendingPlant = null;
let bridgeOffer = null;
let flowerToPlace = null;
let flowerToMove = null;
let gardenerPosition = { x: 50, y: 88 };
let gardenerFigure;
let gardenerWalkTimer;
const plantingSpots = [
  [14, 19], [36, 17], [64, 18], [86, 16],
  [19, 42], [42, 40], [66, 45], [86, 40],
  [13, 72], [36, 77], [62, 73], [85, 79],
];

function getPlantedFlowers(blooms) {
  const planted = new Map();
  const unmapped = [];
  for (const flower of blooms) {
    if (flower.awaitingPlot) continue;
    if (Number.isInteger(flower.plot) && flower.plot >= 0 && !planted.has(flower.plot)) planted.set(flower.plot, flower);
    else unmapped.push(flower);
  }
  let position = 0;
  for (const flower of unmapped) {
    while (planted.has(position)) position += 1;
    flower.plot = position;
    planted.set(position, flower);
  }
  if (unmapped.length) saveGarden();
  return planted;
}

function renderFlowerInventory(blooms) {
  const waiting = blooms.filter(flower => flower.awaitingPlot);
  const shelf = document.querySelector("#flower-inventory");
  const list = document.querySelector("#flower-inventory-list");
  shelf.hidden = !waiting.length;
  list.replaceChildren();
  for (const flower of waiting) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "growing-seed";
    button.setAttribute("aria-pressed", String(flowerToPlace === flower));
    button.innerHTML = flowerImage(flower) + `<span>${feelingPhrase(flower)}</span>`;
    button.addEventListener("click", () => {
      flowerToPlace = flowerToPlace === flower ? null : flower;
      flowerToMove = null;
      placingDecoration = null;
      if (flowerToPlace && gardenToolsDialog.open) gardenToolsDialog.close();
      renderGarden();
      if (flowerToPlace) plots.querySelector(".garden-plant-target")?.focus();
      else list.firstElementChild?.focus();
    });
    list.append(button);
  }
}

function renderGardenPlot(slot, flower, revealedFlowerId) {
  const plot = document.createElement("div");
  const [oldX, oldY] = plantingSpots[slot];
  const position = flower?.position;
  const free = position && Number.isFinite(position.x) && Number.isFinite(position.y);
  const { x, y } = free ? position : { x: oldX, y: oldY };
  plot.className = free ? "garden-plot garden-free-flower" : "garden-plot";
  plot.style.setProperty("--spot-x", `${x}%`);
  plot.style.setProperty("--spot-y", `${y}%`);
  if (!flower) {
    plot.hidden = true;
    plots.append(plot);
    return;
  }

  const card = document.createElement("button");
  card.type = "button";
  card.className = `flower-card${flower.id === pendingPlant ? " new-plant" : ""}`;
  card.setAttribute("aria-label", `Move flower for ${feelingPhrase(flower)}`);
  const showStoryBloom = flower.id === revealedFlowerId;
  if (showStoryBloom) plot.classList.add("story-bloom-plot");
  card.innerHTML = flowerImage(flower, showStoryBloom);
  if (flower.id === pendingPlant && flower.id === bridgeOffer) {
    card.classList.add("flower-story-intro");
    card.querySelector("svg").insertAdjacentHTML("beforeend", `
      <g class="flower-invite-sparkles" fill="#fff7d3" stroke="#ba9a51" stroke-width=".85">
        <path d="M55 37q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z"/>
        <path d="M143 50q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5Z"/>
        <circle cx="132" cy="37" r="2"/>
      </g>`);
  }
  const selected = flowerToMove === flower;
  card.disabled = Boolean(placingDecoration || flowerToPlace || flowerToMove);
  if (selected) plot.classList.add("garden-item-selected");
  card.addEventListener("click", () => {
    flowerToMove = flower;
    renderGarden();
    plots.querySelector(".free-decoration-target")?.focus({ preventScroll: true });
  });
  plot.append(card);

  const bridge = Object.hasOwn(feelingBridges, flower.bridgeId) && feelingBridges[flower.bridgeId];
  if (bridge && flower.bridgeSeen && !card.disabled) {
    const replay = document.createElement("button");
    replay.type = "button";
    replay.className = "story-bloom-replay";
    replay.setAttribute("aria-label", `Read ${bridge.title} again`);
    replay.setAttribute("aria-haspopup", "dialog");
    replay.setAttribute("aria-controls", "feeling-bridge");
    replay.innerHTML = `<svg viewBox="${flowerViewBox}" aria-hidden="true"><circle cx="${storyBloomPosition.x}" cy="${storyBloomPosition.y}" r="28"/></svg>`;
    replay.addEventListener("click", () => openBridge(flower));
    plot.append(replay);
  }
  plots.append(plot);
}

function renderGardenInvitation(flower) {
  const plot = plots.children[flower.plot % plotsPerBed];
  const x = plot.style.getPropertyValue("--spot-x");
  const y = plot.style.getPropertyValue("--spot-y");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "bridge-offer";
  button.classList.toggle("bridge-offer-below", Number.parseFloat(y) < 49);
  button.classList.toggle("bridge-offer-new", flower.id === pendingPlant);
  button.style.setProperty("--invite-x", x);
  button.style.setProperty("--invite-y", y);
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-controls", "feeling-bridge");
  const prompt = document.createElement("span");
  const label = emotions[flower.emotions[0]].label.toLowerCase();
  prompt.textContent = `Wait… can you feel ${label} and something else, too?`;
  const action = document.createElement("strong");
  action.textContent = "See Amy’s story";
  button.append(prompt, action);
  button.addEventListener("click", () => openBridge(flower));
  plots.append(button);
}

function gardenPoint(x, y) {
  return {
    x: Math.max(6, Math.min(94, x)),
    y: Math.max(18, Math.min(97, y)),
  };
}

function gardenerPointFromEvent(event) {
  const bounds = plots.getBoundingClientRect();
  return gardenPoint(100 * (event.clientX - bounds.left) / bounds.width,
    100 * (event.clientY - bounds.top) / bounds.height);
}

function moveGardener(position) {
  const figure = gardenerFigure;
  if (!figure) return;
  if (position.x !== gardenerPosition.x) {
    figure.classList.toggle("gardener-faces-left", position.x < gardenerPosition.x);
  }
  gardenerPosition = position;
  setLawnPosition(figure, position.x, position.y);
  figure.classList.add("gardener-walking");
  clearTimeout(gardenerWalkTimer);
  gardenerWalkTimer = setTimeout(() => figure.classList.remove("gardener-walking"), 230);
}

plots.addEventListener("pointermove", event => {
  if (event.pointerType === "touch" || placingDecoration || gardenerFigure?.classList.contains("gardener-planting") ||
      gardenerFigure?.classList.contains("gardener-arriving")) return;
  moveGardener(gardenerPointFromEvent(event));
});
plots.addEventListener("click", event => {
  if (!flowerToPlace && !flowerToMove && !placingDecoration && !event.target.closest("button")) {
    moveGardener(gardenerPointFromEvent(event));
  }
});

function renderGardener(planted, plantingPlot) {
  clearTimeout(gardenerWalkTimer);
  if (flowerToPlace ? plantingPlot === undefined : planted.size) {
    gardenerFigure = null;
    return;
  }

  const figure = document.createElement("div");
  figure.className = "lawn-gardener";
  figure.setAttribute("aria-hidden", "true");
  figure.innerHTML = `<div class="gardener-pose">
    <svg class="gardener-avatar" viewBox="28 5 184 264" aria-hidden="true">${avatarDrawing}</svg>
    ${flowerToPlace ? `<div class="gardener-carry">${flowerImage(flowerToPlace)}</div>
      <svg class="gardener-watering-can" viewBox="0 0 55 42" aria-hidden="true" stroke="#356175" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17 16C10 5 1 16 6 24l7 5m10-15v-3a6 6 0 0 1 12 0v3" fill="none"/>
        <path d="M34 25 45 13l6 4-15 18" fill="#8ab8c6"/>
        <path d="M12 17h25v17a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4Z" fill="#80adbf"/>
        <path d="M46 11l8 6-3 4-8-6Z" fill="#a9ced8"/>
      </svg>` : ""}
  </div>`;
  setLawnPosition(figure, gardenerPosition.x, gardenerPosition.y);
  gardenerFigure = figure;
  plots.append(figure);
  if (!flowerToPlace) return;

  const target = document.createElement("button");
  target.className = "garden-plant-target";
  target.type = "button";
  target.setAttribute("aria-label", "Choose where to plant. Use the arrow keys to move, then press Enter.");
  target.setAttribute("aria-describedby", "garden-placement");
  const moves = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] };
  target.addEventListener("keydown", event => {
    const move = moves[event.key];
    if (target.disabled) return;
    if (event.key === "Escape") {
      flowerToPlace = null;
      renderGarden();
      document.querySelector("#open-garden-tools").focus();
    } else if (move) {
      event.preventDefault();
      moveGardener(gardenPoint(gardenerPosition.x + move[0], gardenerPosition.y + move[1]));
    }
  });
  target.addEventListener("click", event => {
    if (target.disabled || !flowerToPlace) return;
    const flower = flowerToPlace;
    const bed = bedIndex;
    const position = event.detail > 0 ? gardenerPointFromEvent(event) : gardenerPosition;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const stillPlantingHere = () => target.isConnected && currentScreen === "garden" &&
      flowerToPlace === flower && bedIndex === bed;
    const finishPlanting = () => {
      if (!stillPlantingHere()) return;
      flower.plot = plantingPlot;
      flower.position = position;
      delete flower.awaitingPlot;
      awardPlantingDecoration(flower);
      pendingPlant = flower.id;
      if (flower.emotions.length === 1) {
        assignBridge(flower);
        bridgeOffer = flower.id;
      }
      flowerToPlace = null;
      saveGarden();
      renderGarden();
      plots.children[flower.plot % plotsPerBed]?.querySelector(".flower-card")?.focus({ preventScroll: true });
    };

    target.disabled = true;
    document.querySelector("#garden-placement").textContent = "You’re planting your flower…";
    const beside = gardenPoint(position.x + (position.x < 82 ? 10 : -10), position.y);
    const distance = Math.hypot(beside.x - gardenerPosition.x, beside.y - gardenerPosition.y);
    moveGardener(beside);
    figure.classList.toggle("gardener-faces-left", beside.x > position.x);
    figure.classList.add("gardener-arriving");
    if (reducedMotion) {
      finishPlanting();
      return;
    }

    const plantingSpot = document.createElement("div");
    plantingSpot.className = "garden-planting-scene";
    plantingSpot.setAttribute("aria-hidden", "true");
    plantingSpot.style.setProperty("--spot-x", `${position.x}%`);
    plantingSpot.style.setProperty("--spot-y", `${position.y}%`);
    plantingSpot.innerHTML = `<span class="planting-soil"></span>
      <div class="planting-flower">${flowerImage(flower)}</div>
      <svg class="planting-water" viewBox="0 0 64 64" aria-hidden="true" fill="#b6dfed">
        <path d="M11 4q-5 7-5 10a5 5 0 0 0 10 0q0-3-5-10Zm19 9q-5 7-5 10a5 5 0 1 0 10 0q0-3-5-10ZM19 33q-4 6-4 8a4 4 0 0 0 8 0q0-2-4-8Z"/>
      </svg>`;
    plantingSpot.hidden = true;
    plots.append(plantingSpot);
    setTimeout(() => {
      if (!stillPlantingHere()) return;
      plantingSpot.hidden = false;
      figure.classList.remove("gardener-arriving", "gardener-walking");
      figure.classList.add("gardener-planting");
      setTimeout(() => {
        if (!stillPlantingHere()) return;
        plantingSpot.classList.add("planting-scene-watered");
        figure.classList.add("gardener-watering");
        setTimeout(finishPlanting, 850);
      }, 640);
    }, distance > 4 ? 380 : 190);
  });
  plots.append(target);
}

function getBlooms() {
  return garden.filter(flower => flower.stage === bloomStage).sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
}

function moveBed(offset, event) {
  bedIndex += offset;
  renderGarden();
  if (event.currentTarget.disabled) (offset < 0 ? nextBed : previousBed).focus();
}

previousBed.addEventListener("click", event => moveBed(-1, event));
nextBed.addEventListener("click", event => moveBed(1, event));

function renderGarden(revealedFlowerId) {
  dismissStoryCelebration();
  const items = renderGardenExtras();
  document.querySelector("#garden-title").textContent = `${profile.name}’s Feeling Garden`;
  const bloomed = getBlooms();
  const planted = getPlantedFlowers(bloomed);
  const newestBed = Math.max(gardenPlaces.length - 1, Math.floor(planted.size / plotsPerBed),
    ...[...planted.keys()].map(index => Math.floor(index / plotsPerBed)));
  const newlyPlanted = bloomed.find(flower => flower.id === pendingPlant);
  bedIndex = Math.max(0, Math.min(bedIndex, newestBed));
  renderFlowerInventory(bloomed);
  const instruction = document.querySelector("#garden-placement");
  const freeItem = items.find(([id]) => id === placingDecoration);
  const movingPlacedItem = Boolean(flowerToMove || Object.hasOwn(decorations, placingDecoration));
  const destination = flowerToMove ? availableGardenPlot(planted, flowerToMove) : null;
  const plantingPlot = flowerToPlace ? availableGardenPlot(planted) : undefined;
  instruction.hidden = !flowerToPlace && !flowerToMove && !freeItem;
  const noFlowerSpace = (flowerToMove && destination === undefined) || (flowerToPlace && plantingPlot === undefined);
  instruction.textContent = noFlowerSpace ? "This garden is full. Choose another garden."
    : flowerToMove ? "Tap a new spot for your flower."
    : freeItem ? `Tap a spot to ${movingPlacedItem ? "move" : "place"} your ${freeItem[1].toLowerCase()}.`
    : flowerToPlace ? "Tap a spot to plant your flower." : "";
  moveActions.hidden = !movingPlacedItem;
  movingFlowerDetails.hidden = !flowerToMove;
  movingFlowerStory.hidden = !flowerToMove || flowerToMove.emotions.length !== 1;
  movingPinwheelSpin.hidden = placingDecoration !== "pinwheel" || freePosition(decorations.pinwheel)?.bed !== bedIndex;
  previousBed.disabled = bedIndex === 0;
  nextBed.disabled = bedIndex === newestBed;
  const placeIndex = bedIndex % gardenPlaces.length;
  const place = gardenPlaces[placeIndex];
  const extraBed = Math.floor(bedIndex / gardenPlaces.length);
  document.querySelector("#garden-ground").dataset.place = place.id;
  const bedLabel = extraBed ? `${place.name} ${extraBed + 1}` : place.name;
  bedMarker.textContent = bedLabel;
  gardenLocationButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === placeIndex));
    button.textContent = index === placeIndex ? bedLabel : gardenPlaces[index].name;
  });
  const celebration = document.querySelector("#garden-celebration");
  const full = [...Array(plotsPerBed)].every((_, slot) => planted.has(bedIndex * plotsPerBed + slot));
  const discovery = Boolean(newlyPlanted?.discovered);
  const newDecoration = Boolean(newlyPlanted?.decorationReward);
  celebration.hidden = Boolean(revealedFlowerId) || (!full && !discovery && !newDecoration);
  celebration.textContent = newDecoration ? "✦ New decoration in your garden shelf!"
    : full ? "✦ A new garden bed is ready!" : discovery ? "✦ New flower!" : "";
  celebration.classList.toggle("new-discovery", discovery || newDecoration || (full && Boolean(newlyPlanted)));
  plots.replaceChildren();
  for (let slot = 0; slot < plotsPerBed; slot += 1) {
    renderGardenPlot(slot, planted.get(bedIndex * plotsPerBed + slot), revealedFlowerId);
  }
  renderFreeDecorations(items, freeItem, destination);
  renderGardener(planted, plantingPlot);
  if (!placingDecoration && !flowerToPlace && !flowerToMove) {
    const invitation = [...planted.values()].find(flower => flower.id === bridgeOffer &&
      !flower.bridgeSeen && Math.floor(flower.plot / plotsPerBed) === bedIndex);
    if (invitation) renderGardenInvitation(invitation);
  }
  if (revealedFlowerId) celebrateStoryBloom(plots.querySelector(".story-bloom-plot"));
  pendingPlant = null;
  document.querySelector("#reset").hidden = garden.length === 0;
}

function openFlower(flower) {
  document.querySelector("#detail-art").innerHTML = flowerImage(flower);
  const bridge = flower.bridgeSeen && Object.hasOwn(feelingBridges, flower.bridgeId) && feelingBridges[flower.bridgeId];
  document.querySelector("#detail-bridge").textContent = bridge
    ? `Story flower · ${bridge.feelings.map(id => emotions[id].label).join(" + ")}`
    : "";
  document.querySelector("#flower-story-library").hidden = !storyHistory.length;
  document.querySelector("#detail-discovery").hidden = !flower.discovered;
  document.querySelector("#detail-emotions").innerHTML = flower.emotions.map(id =>
    `<span style="background:${emotions[id].tint};color:${emotions[id].ink}">${emotions[id].label}</span>`
  ).join("");
  document.querySelector("#detail-description").textContent = flower.emotions.length > 1
    ? "Your feelings bloomed together."
    : emotions[flower.emotions[0]].bloomDescription;
  document.querySelector("#detail-cares").innerHTML = flower.cares.map(entry => {
    const care = describeCare(entry, flower);
    return care ? `<li>${care.art}${care.label}${care.feeling ? ` · ${emotions[care.feeling].label}` : ""}</li>` : "";
  }).join("");
  detail.showModal();
}

const parentGate = document.querySelector("#parent-gate");
const notebook = document.querySelector("#parent-notebook");
const holdGate = document.querySelector("#hold-gate");
const weekFeelings = document.querySelector("#week-feelings");
const weekActivities = document.querySelector("#week-activities");
const parentNote = document.querySelector("#parent-note");
const conversationStarter = document.querySelector("#conversation-starter");
const copyStatus = document.querySelector("#copy-status");
let gateTimer;
let gateSource;

const carePhrases = {
  proud: { words: "noticed something they worked hard on" },
  lonely: { words: "practiced asking someone to play" },
  joy: { words: "practiced enjoying the moment", share: "practiced sharing a happy moment", clap: "clapped along", listen: "remembered a happy moment", sit: "noticed how joy felt in their body" },
  sadness: { words: "used kind words", company: "practiced asking someone to sit nearby", soft: "felt something soft", sit: "sat quietly with the feeling", hug: "hugged themselves" },
  anger: { words: "practiced asking for space", palms: "pressed and released their palms", breathe: "took slow breaths", sit: "slowly opened their hands" },
  worry: { words: "planned one small step", feet: "noticed what was under their feet", sit: "looked for a shape nearby", listen: "named the worried feeling" },
};
const legacyPhrases = { sit: "sat with the feeling", breathe: "took slow breaths", listen: "listened to the feeling", hug: "tried a hug", clap: "clapped along" };
const conversationIdeas = {
  proud: ["What did you keep trying?", "What are you proud of?", "Would you like to show me what you did?"],
  lonely: ["When would you like some company?", "Who would you like to play with?", "What would make playing together feel good?"],
  joy: ["What did you enjoy about your joy flower?", "Where did you notice joy today?", "What happy moment would you like to tell me about?"],
  sadness: ["What was your sadness flower like?", "What is it like when someone sits with you while you feel sad?", "What would you like me to know about your sadness flower?"],
  anger: ["What would you tell a friend who feels angry?", "What did you notice in your body when you felt angry?", "What does asking for space feel like to you?"],
  worry: ["What did you notice about your worry today?", "What might one small step look like?", "What kind of help would you like when a worry shows up?"],
};

function describeCare(entry, flower) {
  if (typeof entry !== "string") return null;
  const [feeling, action] = entry.split(":");
  if (!action) return Object.hasOwn(careActions, feeling)
    ? { label: careActions[feeling], art: icon(feeling), phrase: legacyPhrases[feeling] } : null;
  if (!flower.emotions.includes(feeling) || !Object.hasOwn(emotions, feeling)) return null;
  const activities = emotions[feeling].activities;
  if (!Object.hasOwn(activities, action)) return null;
  const activity = activities[action];
  return { feeling, label: activity.label, art: picture(activity.picture), phrase: activity.notebookPhrase ?? carePhrases[feeling][action] ?? `tried “${activity.label.toLowerCase()}”` };
}

function startGate() {
  if (!parentGate.open || gateTimer !== undefined) return;
  holdGate.classList.add("holding");
  gateTimer = setTimeout(() => {
    cancelGate();
    if (!parentGate.open) return;
    parentGate.close();
    renderNotebook();
    notebook.showModal();
  }, 2000);
}

function cancelGate() {
  clearTimeout(gateTimer);
  gateTimer = undefined;
  holdGate.classList.remove("holding");
}

function openGate(event) {
  gateSource = event.currentTarget;
  parentGate.showModal();
}

document.querySelector("#profile-parent").addEventListener("click", openGate);
document.querySelector("#garden-parent").addEventListener("click", openGate);
holdGate.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  holdGate.setPointerCapture(event.pointerId);
  startGate();
});
for (const event of ["pointerup", "pointercancel", "lostpointercapture", "blur"]) {
  holdGate.addEventListener(event, cancelGate);
}
holdGate.addEventListener("contextmenu", event => event.preventDefault());
holdGate.addEventListener("keydown", event => {
  if (event.key !== " " && event.key !== "Enter") return;
  event.preventDefault();
  if (!event.repeat) startGate();
});
holdGate.addEventListener("keyup", event => {
  if (event.key === " " || event.key === "Enter") cancelGate();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cancelGate();
});
parentGate.addEventListener("close", () => {
  cancelGate();
  if (!notebook.open) gateSource?.focus();
});
notebook.addEventListener("close", () => gateSource?.focus());

function renderNotebook(now = new Date()) {
  const records = garden.filter(flower => !String(flower.id).startsWith("demo-"));
  const isToday = date => new Date(date).toDateString() === now.toDateString();
  const today = records.filter(flower => isToday(flower.startedAt ?? flower.date))
    .sort((a, b) => Date.parse(b.startedAt ?? b.date) - Date.parse(a.startedAt ?? a.date));
  const name = profile.name === "Me" ? "Your child" : profile.name;
  const list = new Intl.ListFormat("en", { style: "long", type: "conjunction" });
  const selectedToday = [...new Set(today.flatMap(feelingNames))];
  const practicedToday = [...new Set(records.flatMap(flower => flower.cares.map((care, index) =>
    isToday(flower.careDates?.[index] ?? flower.date) ? describeCare(care, flower)?.phrase : null)).filter(Boolean))];
  const checkInNote = selectedToday.length
    ? `${name} chose ${list.format(selectedToday)}.`
    : "No feelings were saved today.";
  const practiceNote = practicedToday.length
    ? ` They ${list.format(practicedToday)}.`
    : " No activities were recorded today.";
  parentNote.textContent = checkInNote + practiceNote;

  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - 6);
  const thisWeek = date => {
    const time = Date.parse(date);
    return time >= weekStart.getTime() && time <= now.getTime();
  };
  const feelings = new Set();
  const activities = new Map();
  for (const flower of records) {
    if (thisWeek(flower.startedAt ?? flower.date)) flower.emotions.forEach(id => feelings.add(id));
    for (const [index, entry] of flower.cares.entries()) {
      if (!thisWeek(flower.careDates?.[index] ?? flower.date)) continue;
      for (const id of flower.emotions) feelings.add(id);
      const care = describeCare(entry, flower);
      if (care) activities.set(care.label, care);
    }
  }
  weekFeelings.innerHTML = [...feelings].map(id =>
    `<span style="background:${emotions[id].tint};color:${emotions[id].ink}"><svg viewBox="0 0 104 104" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">${emotions[id].face}</svg>${emotions[id].label}</span>`
  ).join("");
  weekActivities.innerHTML = [...activities.values()].map(care => `<li>${care.art}${care.label}</li>`).join("");
  if (!feelings.size) weekFeelings.textContent = "The notebook has room for their next feeling.";
  const latest = today[0];
  if (latest) {
    const random = seededRandom(latest.seed ?? Date.parse(latest.startedAt ?? latest.date));
    const id = latest.emotions[Math.floor(random() * latest.emotions.length)];
    const prompts = conversationIdeas[id];
    conversationStarter.textContent = prompts[Math.floor(random() * prompts.length)];
  } else {
    conversationStarter.textContent = "What feeling would you like me to hear about?";
  }
  copyStatus.textContent = "";
}

document.querySelector("#copy-note").addEventListener("click", async () => {
  const note = document.querySelector("#print-note").innerText;
  try {
    await navigator.clipboard.writeText(note);
    copyStatus.textContent = "Note copied.";
  } catch {
    copyStatus.textContent = "Couldn’t copy automatically. You can select the note above and copy it.";
  }
});
document.querySelector("#print-button").addEventListener("click", () => window.print());

document.querySelector("#reset").addEventListener("click", () => {
  if (!window.confirm("Reset your garden? This removes your flowers from this device.")) return;
  if (gardenToolsDialog.open) gardenToolsDialog.close();
  garden.length = 0;
  storyHistory.length = 0;
  for (const id of Object.keys(decorations)) delete decorations[id];
  previousDecorationRewards.clear();
  saveStorage("checkInRewards", []);
  saveStorage("crystal", null);
  placingDecoration = null;
  flowerToPlace = null;
  flowerToMove = null;
  saveStorage("decorations", decorations);
  saveStorage("stories", storyHistory);
  discoveries.length = 0;
  usedBloomSeeds.clear();
  bedIndex = 0;
  pendingPlant = null;
  bridgeOffer = null;
  activeFlower = null;
  screenHistory = screenHistory.filter(entry => entry.id !== "seed" && entry.id !== "care");
  currentFlower = null;
  careMessage = "";
  chosenFeeling = null;
  chosenCare = null;
  try {
    localStorage.removeItem(`${storagePrefix}.garden`);
    localStorage.removeItem(`${storagePrefix}.discoveries`);
  } catch {
    // The garden is still cleared for this session.
  }
  renderCheckIn();
  showScreen("garden");
});

document.addEventListener("keydown", event => {
  if (event.key.toLowerCase() !== "d" || event.repeat || event.metaKey || event.ctrlKey ||
      event.altKey || event.target.matches("input, textarea, [contenteditable]") || detail.open || parentGate.open || notebook.open || storyDialog.open || gardenToolsDialog.open || careTogetherDialog.open || privacyAbout.open) return;
  const samples = [["joy"], ["sadness"], ["anger", "joy"], ["worry"], ["sadness", "worry"], ["anger"], ["joy", "sadness", "worry"], ["worry", "anger", "sadness", "joy"]];
  bedIndex = Math.floor(getBlooms().length / plotsPerBed);
  for (const [index, ids] of samples.entries()) {
    const id = `demo-${index}`;
    if (garden.some(flower => flower.id === id)) continue;
    const date = new Date();

    const cares = ids.flatMap(feeling =>
      Object.keys(emotions[feeling].activities).slice(0, bloomStage).map(action => `${feeling}:${action}`)
    ).slice(0, bloomStage);
    const flower = {
      id, emotions: ids, stage: bloomStage, growthVersion: gardenGrowthVersion,
      cares, seed: newBloomSeed(), date: date.toISOString(),
    };
    rememberDiscovery(flower);
    garden.push(flower);
    pendingPlant = id;
  }
  saveGarden();
  if (!["intro", "welcome", "returning"].includes(currentScreen)) showScreen("garden");
});

const stories = {
  joy: [
    makeStory("sprout", "A green surprise", "🌱", ["looking", "smiling", "heart-hand"], ["joy", "joy", "joy"], ["Pop! A tiny green leaf peeks out of Amy’s pot.", "Amy grins. “I’ve been waiting for you!”", "She pulls up a chair. She wants to enjoy this little surprise for a moment."]),
    makeStory("rhythm", "A clapping game", "♫", ["looking", "smiling", "clapping"], ["neutral", "joy", "joy"], ["Clap, clap, pause. Amy wonders where the sound came from.", "A friend is making up a beat. Amy smiles and copies it once.", "Then Amy makes her own beat. Her friend copies her this time."]),
  ],
  sadness: [
    makeStory("tower", "The fallen tower", "🧱", ["looking", "heart-hand", "soft-speaking"], ["sadness", "sadness", "sadness"], ["Crash! The last block tips, and Amy’s whole tower falls.", "“I worked so long on that.” Amy feels sad. She leaves the blocks where they fell.", "Amy pats the rug next to her. “Could you sit with me for a bit?”"]),
    makeStory("goodbye", "One last wave", "👋", ["looking", "resting", "waving"], ["neutral", "sadness", "sadness"], ["“Time to go!” Amy’s friend puts down the toy they were sharing.", "Amy wanted one more turn. She feels sad as her friend walks away.", "She runs to the window and waves. Her friend waves back."]),
  ],
  anger: [
    makeStory("zipper", "A stuck zipper", "🧥", ["pressing", "resting", "opening"], ["neutral", "anger", "neutral"], ["Zip, tug, stuck. Amy tries her jacket zipper again.", "She’s getting mad. She notices how tightly she’s holding it.", "Amy lets go of the zipper and opens her hands. She can try again when she’s ready."]),
    makeStory("block", "The last block", "🧱", ["looking", "step-back", "firm-speaking"], ["neutral", "anger", "anger"], ["Amy reaches for the blue block. Her friend picks it up first.", "“Hey!” Amy feels mad. She sets her other block down and takes one small step back.", "She says, “I was still using that. Can I have it back?”"]),
  ],
  worry: [
    makeStory("playground", "The new playground", "🛝", ["looking", "heart-hand", "step-forward"], ["worry", "worry", "worry"], ["Amy stops at a new playground. There’s a game already going on.", "Her tummy feels tight. She wants to see how the game works before joining.", "After one round, Amy asks, “Could you walk over with me?”"]),
    makeStory("sound", "A sound outside", "♫", ["looking", "grounded", "soft-speaking"], ["neutral", "worry", "worry"], ["Tap, tap, tap. Something’s making a sound outside Amy’s window.", "She feels worried. She stands still, listening for the next tap.", "“What was that?” Amy asks. Together they look out and spot a branch tapping the window."]),
  ],
  proud: [
    makeStory("proud-tower", "Amy’s Wobbly Tower", "🧱", ["looking", "thinking", "smiling"], ["sadness", "neutral", "proud"], ["Crash! Amy’s tower fell again.", "Amy tries a wider block at the bottom. This time, the tower stays up.", "Amy smiles. “I kept trying, and I figured it out!” She feels proud."]),
    makeStory("drawing", "I kept trying", "🖍️", ["thinking", "smiling", "pointing"], ["neutral", "proud", "proud"], ["Amy tries to draw a star. Her first one looks like a wobbly potato.", "On her third try, she finds a way to draw the points. She feels proud.", "Amy shows her friend both pictures. “Look how I figured it out!”"]),
    makeStory("pot", "The pot I made", "🪴", ["pressing", "smiling", "smile-speaking"], ["neutral", "proud", "proud"], ["Amy rolls clay into a pot and adds two little handles.", "It leans a bit. Amy is proud of it anyway.", "She shows a friend the handles. “These took me three tries!”"]),
  ],
  lonely: [
    makeStory("join", "Can I play too?", "⚽", ["looking", "resting", "soft-speaking"], ["lonely", "lonely", "lonely"], ["A ball rolls right up to Amy’s shoes. Everyone is playing farther away.", "Amy rolls it back. She feels lonely standing on her own.", "When the ball comes back, Amy waves. “Can I play with you?”"]),
    makeStory("picnic", "Room on the blanket", "🧺", ["resting", "thinking", "pointing"], ["lonely", "lonely", "neutral"], ["Amy spreads out her big picnic blanket. Only one corner is taken.", "Amy feels lonely. She spots a friend nearby with an apple.", "She pats the empty spot. “Want to sit here with me?”"]),
  ],
};
const mixedStory = makeStory("two-feelings", "Ready to share?", "🖍️",
  ["thinking", "heart-hand", "soft-speaking"], ["proud", "worry", "proud"],
  ["Amy brings her best drawing to class, tucked under her arm.", "She feels proud of the picture. She’s also worried about showing the whole class.", "Amy asks a friend to look first. She’s still a little worried, and still proud."]);

function makeStory(id, title, prop, motions, expressions, pages) {
  return { id, title, prop, motions, expressions, pages };
}

const savedStories = readStorage("stories", []);
const storyHistory = Array.isArray(savedStories) ? savedStories.filter(id => typeof id === "string") : [];
let currentStory = null;
let storyPage = 0;
let storyFromSeed = false;
const storyDialog = document.querySelector("#story-dialog");
const storyLibrary = document.querySelector("#story-library");
const storyView = document.querySelector("#story-view");
const storyTitle = document.querySelector("#story-title");
const storyLine = document.querySelector("#story-line");
const storyPrevious = document.querySelector("#story-prev");
const storyNext = document.querySelector("#story-next");
const storyAudio = document.querySelector("#story-audio");
const audioStatus = document.querySelector("#story-audio-status");
const decorations = readStorage("decorations", {}) ?? {};
const decorationItems = [
  ["butterfly", "Butterfly", `
    <path d="M24 25C18 8 6 8 6 19c0 7 7 11 16 10-9 0-13 5-9 10 3 4 9 1 11-8 3 9 9 12 12 8 4-5 0-10-10-10 10 1 16-3 16-10C42 8 30 8 24 25Z"
      fill="#8fadc0" stroke="#4c6e79" stroke-width="1.5"/>
    <path d="M22 27q-4-9-12-11 0 8 12 11Zm4 0q5-9 12-11 0 8-12 11Z" fill="#c9dbc9"/>
    <path d="M24 24v10m0-11q-2-5-5-5m5 5q2-5 5-5" fill="none" stroke="#4d675c" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M16 34q2 1 4-1m8 0q2 2 4 1" stroke="#e8e6d4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  `],
  ["pinwheel", "Pinwheel", `
    <ellipse cx="24" cy="43" rx="9" ry="2" fill="#7b7256" opacity=".24"/>
    <path d="M24 19v24" stroke="#805f42" stroke-width="2.6" stroke-linecap="round"/>
    <g class="pinwheel-blades" stroke="#64755a" stroke-width="1" stroke-linejoin="round">
      <path d="M24 17C17 15 12 10 15 5q5-2 9 12Z" fill="#96ae72"/>
      <path d="M24 17C25 10 31 5 36 8q2 5-12 9Z" fill="#d7b176"/>
      <path d="M24 17C31 18 36 23 33 29q-5 2-9-12Z" fill="#90aebd"/>
      <path d="M24 17C23 24 17 29 12 26q-2-5 12-9Z" fill="#be8b69"/>
      <circle cx="24" cy="17" r="2.7" fill="#f3e5bf"/>
    </g>
  `],
  ["lantern", "Garden lantern", `
    <ellipse cx="24" cy="43" rx="13" ry="2.3" fill="#7b7256" opacity=".22"/>
    <path d="M20 11V8a4 4 0 1 1 8 0v3" fill="none" stroke="#765b41" stroke-width="2"/>
    <path d="M12 21q9-9 10-10h4q1 1 10 10Z" fill="#a18256" stroke="#765b41" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M15 22h18v16H15Z" fill="#f0d9a1" stroke="#90734d" stroke-width="1.7"/>
    <path d="M18 41h12m-11-19v15m10-15v15" fill="none" stroke="#765b41" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 25q-5 6 0 8 5-2 0-8Z" fill="#c18d48"/>
    <path d="M15 39Q7 30 6 37q3 6 9 2m18 0q7-9 9-3-2 5-9 3Z" fill="#819765"/>
  `],
  ["mushroom", "Little mushroom", `
    <ellipse cx="24" cy="42" rx="15" ry="2.4" fill="#7b7256" opacity=".25"/>
    <path d="M21 23c1 8-2 13-4 16q7 6 14 0-3-7-3-16Z" fill="#ecddbe" stroke="#927555" stroke-width="1.4"/>
    <path d="M7 25C9 15 16 8 24 8s15 7 17 17c-6 5-27 5-34 0Z" fill="#b28468" stroke="#815e47" stroke-width="1.4"/>
    <path d="M9 25q15 4 30 0" fill="none" stroke="#ddc2a2" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M14 20q2-4 5-3 1 2-2 4m6-8q3-2 5 1-1 2-4 2m7 5q2-2 4 0" fill="#edcfad"/>
    <path d="M13 40q-3-7-8-4 1 5 8 6m22-2q3-7 8-4-1 5-8 6Z" fill="#879968"/>
  `],
  ["bird", "Garden bird", `
    <path d="M5 42q17-4 37 0" fill="none" stroke="#99805c" stroke-width="2" stroke-linecap="round"/>
    <path d="M21 35v6m6-7 2 6" fill="none" stroke="#957447" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M16 22 5 22q2 9 12 9m1-3q-3-6 2-11 5-6 11-4 6 2 6 9 0 13-15 14-9 0-12-6Z" fill="#8f9e78" stroke="#546950" stroke-width="1.5"/>
    <path d="M21 23q3 8 11 8-2 4-10 4-4-1-5-3 3-2 4-9Z" fill="#dbc8a4"/>
    <path d="m35 21 7 3-7 3Z" fill="#c3a26a" stroke="#8b754a" stroke-width="1.2"/>
    <circle cx="30" cy="20" r="1.5" fill="#3e5143"/>
    <path d="M17 24q-1 6 6 8" fill="none" stroke="#687f5d" stroke-width="1.2" stroke-linecap="round"/>
  `],
  ["stone", "Stepping stone", `
    <path d="M5 35q5-7 19-7t19 7q-4 8-20 8T5 35Z" fill="#827f6b" opacity=".25"/>
    <path d="M6 31q5-9 17-11t18 10q2 8-15 10Q10 41 6 35Z" fill="#aaa498" stroke="#777768" stroke-width="1.5"/>
    <path d="M10 31q5-6 14-7 9-1 14 6-5 4-15 5T10 31Z" fill="#c0bdb1"/>
    <path d="M21 37q5-3 9-2m-17-3q2-3 5-3" fill="none" stroke="#928d7d" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M9 39q-5-7-7-2 1 4 7 4m29-3q4-7 8-3-2 5-8 5Z" fill="#829468"/>
  `],
];
const savedDecorationRewards = readStorage("checkInRewards", []);
const previousDecorationRewards = new Set(Array.isArray(savedDecorationRewards) ? savedDecorationRewards : []);
const previousCrystalRewards = readStorage("crystal", null)?.unlocked;
for (const [id] of decorationItems) {
  if (Object.hasOwn(decorations, id) || (Array.isArray(previousCrystalRewards) && previousCrystalRewards.includes(id))) {
    previousDecorationRewards.add(id);
  }
}

let showcaseItems = [];
if (isShowcase) {
  const savedCount = readStorage("showcaseCount", 0);
  const count = Math.min(decorationItems.length, Math.max(0, Number.isInteger(savedCount) ? savedCount : 0) + 1);
  showcaseItems = decorationItems.slice(0, count);
  saveStorage("showcaseCount", count);
}

function earnedDecorationIds(records = garden) {
  const earned = new Set(previousDecorationRewards);
  for (const flower of records) {
    if (flower?.decorationReward) earned.add(flower.decorationReward.id);
  }
  return earned;
}

function awardPlantingDecoration(flower) {
  if (isShowcase || flower.stage !== bloomStage || String(flower.id).startsWith("demo-")) return;
  const day = new Date().toDateString();
  const stored = readStorage("garden", []);
  const records = Array.isArray(stored) ? [...garden, ...stored] : garden;
  if (records.some(record => record?.decorationReward?.day === day)) return;
  const earned = earnedDecorationIds(records);
  const next = decorationItems.find(([id]) => !earned.has(id));
  if (next) flower.decorationReward = { id: next[0], day };
}

let placingDecoration = null;

function renderGardenExtras() {
  const growing = garden.filter(flower => flower.stage < bloomStage).slice().reverse();
  const shelf = document.querySelector("#growing-seeds");
  const list = document.querySelector("#growing-list");
  shelf.hidden = !growing.length;
  list.replaceChildren();
  for (const flower of growing) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "growing-seed";
    button.innerHTML = flowerImage(flower) + `<span>${feelingPhrase(flower)}</span><small>${stages[flower.stage]}</small>`;
    button.addEventListener("click", () => {
      if (gardenToolsDialog.open) gardenToolsDialog.close();
      activeFlower = flower;
      chosenFeeling = null;
      chosenCare = null;
      careMessage = "";
      resetPractice();
      showScreen("seed");
    });
    list.append(button);
  }
  return renderDecorations();
}

function renderDecorations() {
  const rewards = document.querySelector("#garden-rewards");
  const earned = earnedDecorationIds();
  const items = isShowcase ? showcaseItems : decorationItems.filter(([id]) => earned.has(id));
  const hint = document.querySelector("#planting-reward-hint");
  hint.hidden = !isShowcase && items.length === decorationItems.length;
  hint.textContent = isShowcase ? `Showcase · ${items.length} of ${decorationItems.length} decorations`
    : "Plant a flower to find a garden decoration.";
  document.querySelector("#pinwheel-hint").hidden = !items.some(([id]) => id === "pinwheel");
  rewards.replaceChildren();

  for (const [id, label, art] of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "treasure";
    button.dataset.decoration = id;
    const caption = document.createElement("span");
    caption.textContent = label;
    button.innerHTML = decorationImage(art);
    button.append(caption);
    button.setAttribute("aria-pressed", String(placingDecoration === id));
    button.addEventListener("click", () => {
      placingDecoration = placingDecoration === id ? null : id;
      flowerToPlace = null;
      flowerToMove = null;
      if (placingDecoration && gardenToolsDialog.open) gardenToolsDialog.close();
      renderGarden();
      if (placingDecoration) plots.querySelector(".free-decoration-target")?.focus();
      else [...rewards.children][items.findIndex(item => item[0] === id)]?.focus();
    });
    rewards.append(button);
  }

  return items;
}

function decorationImage(art) {
  return `<svg class="decoration-illustration" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${art}</svg>`;
}

function decorationHolder([id, label, art]) {
  const holder = document.createElement("div");
  holder.className = "placed-decoration";
  const item = document.createElement("button");
  item.type = "button";
  item.disabled = Boolean(flowerToPlace || flowerToMove || placingDecoration);
  item.setAttribute("aria-label", `Move ${label.toLowerCase()}`);
  item.dataset.placedDecoration = id;
  item.innerHTML = decorationImage(art);
  item.addEventListener("click", () => {
    placingDecoration = id;
    renderGarden();
    plots.querySelector(".free-decoration-target")?.focus({ preventScroll: true });
  });
  holder.append(item);
  return holder;
}

function spinSelectedPinwheel() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  plots.querySelector(".garden-item-selected .pinwheel-blades")?.animate?.(
    [{ transform: "rotate(0turn)" }, { transform: "rotate(1turn)" }], 700);
}

function availableGardenPlot(planted, flower) {
  if (flower && Math.floor(flower.plot / plotsPerBed) === bedIndex) return flower.plot;
  const start = bedIndex * plotsPerBed;
  for (let slot = start; slot < start + plotsPerBed; slot += 1) {
    if (!planted.has(slot)) return slot;
  }
}

function finishGardenMove() {
  const flower = flowerToMove;
  const decoration = placingDecoration;
  flowerToMove = null;
  placingDecoration = null;
  renderGarden();
  const flowerCard = flower && Math.floor(flower.plot / plotsPerBed) === bedIndex
    ? plots.children[flower.plot % plotsPerBed]?.querySelector(".flower-card") : null;
  const decorationButton = decoration ? plots.querySelector(`[data-placed-decoration="${decoration}"]`) : null;
  (flowerCard ?? decorationButton ?? document.querySelector("#open-garden-tools")).focus({ preventScroll: true });
}

function freePosition(saved) {
  if (!saved && saved !== 0) return null;
  if (Number.isInteger(saved.bed) && Number.isFinite(saved.x) && Number.isFinite(saved.y)) return saved;
  // Older decorations were saved as a garden plot or a tray slot.
  const plot = saved.plot ?? [8, 9, 11][saved];
  if (!Number.isInteger(plot) || plot < 0) return null;
  const [x, y] = plantingSpots[plot % plotsPerBed];
  return { bed: Math.floor(plot / plotsPerBed), x, y };
}

function setLawnPosition(element, x, y) {
  element.style.setProperty("--lawn-x", `${x}%`);
  element.style.setProperty("--lawn-y", `${y}%`);
}

function renderFreeDecorations(items, selected, destination) {
  for (const item of items) {
    const [id] = item;
    const saved = freePosition(decorations[id]);
    if (saved?.bed !== bedIndex) continue;
    const holder = decorationHolder(item);
    holder.classList.add("free-decoration");
    if (id === placingDecoration) holder.classList.add("garden-item-selected");
    setLawnPosition(holder, saved.x, saved.y);
    plots.append(holder);
  }

  if (!selected && (!flowerToMove || destination === undefined)) return;
  const [id, label] = selected ?? ["", "flower"];
  const flower = flowerToMove;
  const originalBed = flower ? Math.floor(flower.plot / plotsPerBed) : null;
  const saved = flower
    ? freePosition(flower.position ? { bed: originalBed, ...flower.position } : { plot: flower.plot })
    : freePosition(decorations[id]);
  const start = saved?.bed === bedIndex ? saved : { x: 50, y: 50 };
  const target = document.createElement("button");
  target.type = "button";
  target.className = "free-decoration-target";
  target.setAttribute("aria-label", `Place ${label.toLowerCase()} here. Use the arrow keys to move, then press Enter.`);
  target.setAttribute("aria-describedby", "garden-placement");
  target.innerHTML = '<span aria-hidden="true">+</span>';
  const clamp = value => Math.max(0, Math.min(100, value));
  let { x, y } = start;

  const updateTarget = (nextX, nextY) => {
    ({ x, y } = flower ? gardenPoint(nextX, nextY) : { x: clamp(nextX), y: clamp(nextY) });
    setLawnPosition(target, x, y);
  };
  updateTarget(x, y);

  const updateFromPointer = event => {
    const bounds = target.getBoundingClientRect();
    updateTarget(100 * (event.clientX - bounds.left) / bounds.width,
      100 * (event.clientY - bounds.top) / bounds.height);
  };
  target.addEventListener("pointermove", event => {
    if (event.pointerType !== "touch") updateFromPointer(event);
  });
  target.addEventListener("click", event => {
    if (event.detail > 0) updateFromPointer(event);
    if (flower) {
      flower.plot = destination;
      flower.position = { x, y };
      saveGarden();
    } else {
      decorations[id] = { bed: bedIndex, x, y };
      saveStorage("decorations", decorations);
    }
    finishGardenMove();
  });
  target.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      finishGardenMove();
      return;
    }
    const move = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[event.key];
    if (!move) return;
    event.preventDefault();
    updateTarget(x + move[0], y + move[1]);
  });
  plots.append(target);
}

function storyForSeed(flower) {
  if (flower.emotions.includes("proud") && flower.emotions.includes("worry") && !storyHistory.includes(mixedStory.id)) {
    return { story: mixedStory, feeling: null };
  }
  const feelings = flower.emotions;
  const feeling = feelings.find(id => stories[id].some(story => !storyHistory.includes(story.id)))
    ?? feelings[flower.stage % feelings.length];
  const story = stories[feeling].find(item => !storyHistory.includes(item.id)) ?? stories[feeling][0];
  return { story, feeling };
}

function openStory(story, fromSeed) {
  currentStory = story;
  storyFromSeed = fromSeed;
  storyPage = 0;
  storyLibrary.hidden = true;
  storyView.hidden = false;
  renderStoryPage();
  if (!storyDialog.open) storyDialog.showModal();
}

function openStoryLibrary() {
  currentStory = null;
  storyFromSeed = false;
  storyTitle.textContent = "Story library";
  document.querySelector("#story-close").textContent = "Close library";
  storyView.hidden = true;
  storyLibrary.hidden = false;
  storyLibrary.replaceChildren();
  const seen = [...Object.values(stories).flat(), mixedStory].filter(story => storyHistory.includes(story.id));
  if (seen.length) {
    for (const story of seen) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "story-entry";
      button.textContent = story.title;
      button.addEventListener("click", () => openStory(story, false));
      storyLibrary.append(button);
    }
  } else {
    const text = document.createElement("p");
    text.textContent = "Read a story while caring for a seed. It will appear here to read again.";
    storyLibrary.append(text);
  }
  storyDialog.showModal();
}

function stopStoryAudio() {
  stopNarration();
  storyAudio.textContent = "Hear this page";
}

const sceneProps = {
  "proud-tower": '<path d="M7 49h46v10H7z" fill="#73a4c6"/><rect x="15" y="35" width="27" height="14" rx="2" fill="#efbd66"/><rect x="20" y="22" width="24" height="14" rx="2" fill="#80a779" transform="rotate(5 32 29)"/><rect x="19" y="10" width="19" height="14" rx="2" fill="#b88662"/><path d="M14 12 29 0l15 14Z" fill="#7797a9"/>',
  rhythm: '<path d="M23 44V14l23-5v28m-23-17 23-5" fill="none" stroke="#547386" stroke-width="4" stroke-linecap="round"/><ellipse cx="16" cy="44" rx="8" ry="5" fill="#c4a16a"/><ellipse cx="39" cy="38" rx="8" ry="5" fill="#c4a16a"/>',
  goodbye: '<rect x="9" y="10" width="42" height="40" rx="4" fill="#c3dfec" stroke="#6f8790" stroke-width="3"/><path d="M30 10v40M9 30h42" stroke="#6f8790" stroke-width="3"/><path d="M11 43q15-16 39-5v10H11Z" fill="#9ebf8d"/>',
  pot: '<path d="M13 21q-12 1-7 16 5 6 13 1m28-17q12 1 7 16-5 6-13 1" fill="none" stroke="#ab6f56" stroke-width="5"/><path d="M11 20h38l-7 29q-12 8-24 0Z" fill="#d99b77"/><ellipse cx="30" cy="20" rx="19" ry="6" fill="#a16b55"/>',
  join: '<circle cx="30" cy="30" r="23" fill="#fff9ed" stroke="#4f6473" stroke-width="3"/><path d="m30 19 11 8-4 13H23l-4-13Zm0 0V8m11 19 10-5m-14 18 6 9m-20-9-6 9m2-22L9 22" fill="#718da0" stroke="#4f6473" stroke-width="2"/>',
  picnic: '<path d="m11 20 31-8 13 34-38 7Z" fill="#ead4a6"/><path d="m16 29 30-8m-27 18 31-8m-23-15 12 34" fill="none" stroke="#fff3e8" stroke-width="3"/><path d="M35 26q8-6 13 0 3 5-2 10-3 5-6 1-4 3-6-3-2-5 1-8Z" fill="#a97b48"/>',
  tower: '<rect class="scene-top-block" x="17" y="7" width="20" height="15" rx="2" fill="#cf794d"/><rect x="10" y="35" width="35" height="13" rx="2" fill="#7f9db2"/><rect class="scene-middle-block" x="17" y="22" width="23" height="13" rx="2" fill="#e1b35c"/>',
  block: '<rect class="story-small-nudge" x="10" y="18" width="35" height="26" rx="3" fill="#71a3ca"/><path d="M10 23l11-10h30l-6 6H10m35 0 6-6v23l-6 8Z" fill="#497fba"/>',
  playground: '<path d="M8 17h17v32H13V17m2-2 6-9 7 9m-15 19h12m-12 9h12" fill="none" stroke="#587e95" stroke-width="4"/><path d="M26 18q4 0 12 15t17 14" fill="none" stroke="#d3a250" stroke-width="5" stroke-linecap="round"/>',
  sound: '<rect x="8" y="8" width="41" height="40" rx="3" fill="#dce9ee" stroke="#6d848b" stroke-width="4"/><path d="M28 8v40m-20-20h41" stroke="#6d848b" stroke-width="3"/><path class="story-small-nudge" d="M54 13q-8 2-17 14m3-5 2-7m-6 12-4-7" fill="none" stroke="#739366" stroke-width="4" stroke-linecap="round"/>',
  drawing: '<path d="M11 6h34v43H11Z" fill="#fffdf5" stroke="#c6aa92" stroke-width="3"/><path d="m28 13 4 9 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1Z" fill="#e5b653"/>',
  sprout: '<path d="M16 33h30l-5 18H21Z" fill="#cb875f"/><path class="story-small-nudge" d="M30 33v-17q-12 0-13-9 13-1 14 9 4-11 14-10-1 10-13 11" fill="#78a468" stroke="#53784e" stroke-width="2"/>',
  zipper: '<path d="M20 7h18l15 14-8 7-6-6v27H19V22l-7 6-8-7Z" fill="#83a2b6"/><path d="M29 8v39" stroke="#506b7c" stroke-width="3" stroke-dasharray="3 2"/><rect class="story-small-nudge" x="25" y="19" width="8" height="10" rx="2" fill="#f2c971"/>',
};

function storyThumbnail(story, feeling) {
  const prop = sceneProps[story.id === "two-feelings" ? "drawing" : story.id];
  return `<svg viewBox="0 0 112 88" aria-hidden="true">
    <rect width="112" height="88" rx="10" fill="#fff9ed"/>
    <path d="M0 76Q59 65 112 75v13H0Z" fill="#eadcc7"/>
    <g transform="translate(6 12)">
      <path d="M10 27C7 6 21 0 33 1c15 0 22 9 22 24v24q-24 15-46 0Z" fill="#3b292c"/>
      <path d="M7 64q0-20 24-20t25 20Z" fill="#4e7892"/>
      <path d="M13 25Q27 23 35 12q7 10 15 12v8c0 11-9 17-19 17S13 42 13 32Z" fill="#c28a6c"/>
      <g transform="translate(-17 -11) scale(.4)">${drawAvatarExpression(feeling ?? story.expressions[0])}</g>
      <path d="M20 64q2-12 11-10 9-2 12 10" fill="#c28a6c"/>
    </g>
    <g transform="translate(59 16) scale(.77)">${prop}</g>
  </svg>`;
}

function renderStoryPage() {
  stopStoryAudio();
  storyTitle.textContent = currentStory.title;
  storyLine.textContent = currentStory.pages[storyPage];
  document.querySelector("#story-close").textContent = storyFromSeed ? "Back to my seed" : "Close story";
  const art = document.querySelector("#story-art");
  art.innerHTML = practiceIllustration("story", {
    motion: currentStory.motions[storyPage],
    feeling: currentStory.expressions[storyPage],
    seconds: 1.8,
  });
  const prop = document.createElement("span");
  prop.className = "story-prop";
  const propId = currentStory.id === "two-feelings" ? "drawing"
    : currentStory.id === "proud-tower" && storyPage === 0 ? "tower" : currentStory.id;
  const propArt = sceneProps[propId];
  if (propArt) prop.innerHTML = `<svg class="scene-prop-svg" viewBox="0 0 60 60">${propArt}</svg>`;
  else prop.textContent = currentStory.prop;
  prop.setAttribute("aria-hidden", "true");
  art.dataset.page = String(storyPage + 1);
  art.append(prop);
  const pages = document.querySelector("#story-pages");
  pages.textContent = ["●", "●", "●"].map((dot, index) => index === storyPage ? "●" : "○").join(" ");
  pages.setAttribute("aria-label", `Page ${storyPage + 1} of ${currentStory.pages.length}`);
  storyPrevious.disabled = storyPage === 0;
  const last = storyPage === currentStory.pages.length - 1;
  storyNext.textContent = last ? (storyFromSeed ? "Try a care activity" : "Done") : "Next";
  updateStoryAudio();
  if (last && !storyHistory.includes(currentStory.id)) {
    storyHistory.push(currentStory.id);
    saveStorage("stories", storyHistory);
  }
}

function updateStoryAudio() {
  storyAudio.disabled = !narrationPlayer || !narrationClips[storyLine.textContent];
  audioStatus.textContent = storyAudio.disabled ? "Read along on this device." : "";
}

storyAudio.addEventListener("click", () => toggleNarration(storyLine.textContent, storyAudio, "Hear this page"));
storyPrevious.addEventListener("click", () => {
  if (storyPage === 0) return;
  storyPage -= 1;
  renderStoryPage();
});
storyNext.addEventListener("click", () => {
  if (!currentStory) return;
  if (storyPage === currentStory.pages.length - 1) {
    storyDialog.close();
    if (storyFromSeed) showScreen("care");
    return;
  }
  storyPage += 1;
  renderStoryPage();
});
storyDialog.addEventListener("close", () => {
  stopStoryAudio();
  if (storyFromSeed && currentScreen === "seed") renderSeedHub();
});
for (const id of ["seed-story-library", "flower-story-library"]) {
  document.querySelector(`#${id}`).addEventListener("click", openStoryLibrary);
}
document.querySelector("#seed-story").addEventListener("click", () => {
  if (activeFlower) openStory(storyForSeed(activeFlower).story, true);
});

const feelingBridges = {
  goodbye: {
    feelings: ["sadness", "joy"], title: "See you soon!", prop: "playground",
    moments: {
      sadness: "Amy feels sad that her friend is leaving.",
      joy: "Amy feels happy that they got to play together.",
    },
  },
  seat: {
    feelings: ["sadness", "lonely"], title: "An Empty Seat", prop: "seat",
    moments: {
      sadness: "Amy feels sad that her friend is home sick.",
      lonely: "Amy feels lonely at their table without her friend.",
    },
  },
  boat: {
    feelings: ["sadness", "anger"], title: "My Paper Boat", prop: "boat",
    moments: {
      sadness: "Amy feels sad that her paper boat tore.",
      anger: "Amy feels mad that a friend took her paper boat without asking.",
    },
  },
  game: {
    feelings: ["joy", "worry"], title: "A New Game", prop: "playground",
    moments: {
      joy: "Amy feels happy there’s a new game to play.",
      worry: "Amy feels worried about asking to join the game.",
    },
  },
  picture: {
    feelings: ["proud", "worry"], title: "My Big Picture", prop: "drawing",
    moments: {
      proud: "Amy feels proud of the picture she made.",
      worry: "Amy feels worried about showing her picture to the class.",
    },
  },
  shoes: {
    feelings: ["joy", "proud"], title: "Look, I Did It!", prop: "shoes",
    moments: {
      joy: "Amy feels happy she can go outside to play.",
      proud: "Amy feels proud she tied her own shoes.",
    },
  },
  turn: {
    feelings: ["anger", "worry"], title: "Still My Turn", prop: "block",
    moments: {
      anger: "Amy feels mad that someone took the toy during her turn.",
      worry: "Amy feels worried they might say no if she asks for the toy back.",
    },
  },
  room: {
    feelings: ["anger", "lonely"], title: "Room for Me?", prop: "seat",
    moments: {
      anger: "Amy feels mad that the others started without her.",
      lonely: "Amy feels lonely sitting by herself.",
    },
  },
  tower: {
    feelings: ["proud", "lonely"], title: "Look at My Tower", prop: "tower",
    moments: {
      proud: "Amy feels proud of the tall tower she built.",
      lonely: "Amy feels lonely because nobody is there to see her tower.",
    },
  },
};

const bridgeProps = {
  ...sceneProps,
  seat: '<path d="M14 8h28v25H14z" fill="#f0c18b" stroke="#896654" stroke-width="3"/><path d="M14 23v26m28-26v26M11 34h34" fill="none" stroke="#896654" stroke-width="5" stroke-linecap="round"/>',
  boat: '<path d="M6 32h48l-9 16H15Z" fill="#e3a797" stroke="#8b5d65" stroke-width="2"/><path d="M13 32 30 13l16 19m-11-9-7 6 5 3-6 13" fill="#fbdfcc" stroke="#8b5d65" stroke-width="2"/>',
  shoes: '<path d="M8 29h16l6 14H5q-3-7 3-14Zm28-8h14l6 16H32q-3-7 4-16Z" fill="#8aa8ce" stroke="#4c617f" stroke-width="3"/><path d="m13 31 8 5m0-5-8 5m27-12 8 5m0-5-8 5" stroke="white" stroke-width="2"/>',
};

function assignBridge(flower) {
  const feeling = flower.emotions[0];
  const choices = Object.entries(feelingBridges).filter(([, bridge]) => bridge.feelings.includes(feeling));
  const offered = garden.filter(entry => entry !== flower && entry.emotions.length === 1 &&
    entry.emotions[0] === feeling && Object.hasOwn(feelingBridges, entry.bridgeId)).length;
  flower.bridgeId = choices[offered % choices.length][0];
}

const storyBloomPosition = { x: 145, y: 111 };

function storyBloomArt(flower, reveal) {
  const bridge = flower.bridgeSeen && Object.hasOwn(feelingBridges, flower.bridgeId) && feelingBridges[flower.bridgeId];
  const primary = flower.emotions[0];
  const secondary = bridge?.feelings.find(id => id !== primary);
  if (!secondary) return "";

  const { x, y } = storyBloomPosition;
  const petals = Array.from({ length: 7 }, (_, index) => {
    const style = flowerStyles[index < 3 ? primary : secondary];
    const turn = 360 * index / 7 - 12;
    return `<path d="${style.path}" transform="rotate(${turn.toFixed(2)}) scale(.56)" fill="${style.palette[index % style.palette.length]}"/>`;
  }).join("");
  return `<g class="story-bloom${reveal ? " story-bloom-arriving" : ""}">
    <path class="story-bloom-branch" d="M104 144Q128 135 ${x} ${y}" pathLength="1" fill="none" stroke="#61885a" stroke-width="3.7" stroke-linecap="round"/>
    <path class="story-bloom-leaf" d="M127 130q1-13 11-17 0 12-11 17Z" fill="#8fac71"/>
    <g transform="translate(${x} ${y})">
      <g class="story-bloom-head">${petals}<g transform="scale(.55)">${bloomCenter(flowerStyles[primary])}</g></g>
      ${reveal ? '<g class="story-bloom-glints" fill="#fff7d3"><path d="M-3-28q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5Z"/><path d="M18-23q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4Z"/><circle cx="23" cy="-8" r="1.6"/></g>' : ""}
    </g>
  </g>`;
}

function bridgeFace(id) {
  const { label, color, tint, ink, face } = emotions[id];
  return `<span class="bridge-petal-card bridge-face" style="--petal-tint:${tint};--petal-ink:${ink}">
    <svg viewBox="0 0 56 62" aria-hidden="true">
      <path d="M28 58C7 46 3 25 13 15 20 8 32 6 41 2c4 9 12 23 10 34-2 12-12 21-23 22Z" fill="${color}" fill-opacity=".55" stroke="currentColor" stroke-width="1.4"/>
      <g transform="translate(8 11) scale(.39)" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round">${face}</g>
    </svg>
    ${label}</span>`;
}

const bridgeHead = document.querySelector("#avatar-drawing .avatar-head");
const bridgeBody = [...bridgeHead.parentElement.children].filter(part => part !== bridgeHead)
  .map(part => part.outerHTML).join("");

function bridgeActor(position, feeling, { friend = false, motion = "", look = 0, step = 0, shirt = "#b98340" } = {}) {
  const [x, y, size] = position;
  const arms = renderCareArms(motion);
  return `<g transform="translate(${x} ${y}) scale(${size})">
    <g class="${friend ? "story-friend" : "story-amy"}${arms ? " story-acting" : ""}"${friend ? ` style="--skin:#e5a779;--garden-accent:${shirt}"` : ""}>
      <g class="${step ? "bridge-actor-step" : ""}" style="--step-x:${step}px">
        ${bridgeBody}${arms}
        <g class="${look ? "bridge-actor-look" : ""}" style="--look-angle:${look}deg;--look-shift:${look > 0 ? 7 : -7}px">
          ${bridgeHead.innerHTML}
          ${drawAvatarExpression(feeling)}
        </g>
      </g>
    </g>
  </g>`;
}

function bridgeProp(id, x, y, size, effect = "") {
  return `<g transform="translate(${x} ${y}) scale(${size})"><g class="${effect}">${bridgeProps[id]}</g></g>`;
}

function bridgeMemory(contents) {
  return `<g transform="translate(175 7)">
    <g class="bridge-memory">
      <path d="M22 57C-1 57 2 15 30 13 47 2 70 3 87 10c23-5 39 8 39 25 0 21-16 29-36 27H25Z" fill="#fff2cf" stroke="#bea05d" stroke-width="1.3"/>
      <circle cx="12" cy="66" r="3.8" fill="#e8c467"/><circle cx="5" cy="73" r="2.4" fill="#e8c467"/>
      ${contents}
    </g>
  </g>`;
}

const bridgeStoryArt = {
  goodbye(feeling, revealed) {
    const rememberPlay = revealed || feeling === "joy";
    const leaving = bridgeActor([210, 52, .34], "joy", { friend: true, motion: "waving", step: 22 });
    const memory = rememberPlay ? bridgeMemory(`
      <path d="M29 53 47 20h46l16 33M51 20v27m16-27v27m10-27v27m12-27v27" fill="none" stroke="#b9955d" stroke-width="2" stroke-linecap="round"/>
      <path d="M46 48h25m3 0h18" stroke="#ad8155" stroke-width="2.2" stroke-linecap="round"/>
      ${bridgeActor([45, 24, .095], "joy")}
      ${bridgeActor([73, 25, .09], "joy", { friend: true })}
    `) : "";
    return { outdoor: true, behind: bridgeProp("playground", 17, 54, 1.2) + leaving, front: memory,
      amy: bridgeActor([75, 22, .50], feeling, { motion: feeling === "sadness" ? "waving" : "", look: 11 }) };
  },
  seat(feeling) {
    const table = `<g fill="#ba9067" stroke="#785d4f" stroke-width="3" stroke-linecap="round">
      <path d="M164 114h94m-81 0v25m70-25v25" fill="none"/>
      <rect x="160" y="107" width="102" height="9" rx="4"/>
      <path d="M181 96h11l-2 10h-7Zm49 0h11l-2 10h-7Z" fill="#e0e8e8" stroke="#798e83" stroke-width="1.4"/>
    </g>`;
    const memory = feeling === "sadness" ? bridgeMemory(`
      <path d="M31 47V23m68 26V34M31 47h68m-66 0v5m64-5v5" fill="none" stroke="#91745c" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="34" y="30" width="25" height="13" rx="6" fill="#fff9ee"/>
      <g class="story-friend" transform="translate(37 25) scale(.13)" style="--skin:#e5a779">
        ${bridgeHead.innerHTML}${drawAvatarExpression("sadness")}
      </g>
      <path d="M62 35h35v11H44c5-7 10-11 18-11Z" fill="#9bb8b2" stroke="#748f89" stroke-width="1.3"/>
    `) : "";
    return { behind: bridgeProp("seat", 243, 82, 1.05) + table, front: memory,
      amy: bridgeActor([57, 23, .50], feeling, { look: 14 }) };
  },
  boat(feeling) {
    if (feeling === "anger") {
      return { behind: bridgeActor([204, 54, .31], "neutral", { friend: true, motion: "holding-soft", step: 14 }),
        front: bridgeProp("boat", 224, 93, .43, "bridge-object-away"),
        amy: bridgeActor([71, 23, .48], feeling, { motion: "pointing", look: 11 }) };
    }
    return { behind: '<ellipse cx="235" cy="137" rx="56" ry="8" fill="#d8c29b"/>',
      front: `<g transform="translate(193 77) scale(1.3)" stroke="#8b5d65" stroke-width="1.7" stroke-linejoin="round">
        <path class="bridge-torn-left" d="M6 32h23l-5 6 5 3-5 7H15Z" fill="#e3a797"/>
        <path class="bridge-torn-right" d="M30 32h24l-9 16H29l5-7-5-3Z" fill="#e3a797"/>
        <path d="m15 31 15-16 15 17" fill="none"/>
      </g>`,
      amy: bridgeActor([71, 23, .48], feeling, { motion: "heart-hand", look: 16 }) };
  },
  game(feeling) {
    const happy = feeling === "joy";
    return { outdoor: true, behind: bridgeProp("playground", 207, 49, 1.28)
      + bridgeActor([224, 50, .32], "joy", { friend: true, motion: "waving" }),
      front: bridgeProp("join", happy ? 183 : 235, 107, .49, happy ? "bridge-ball-roll" : ""),
      amy: bridgeActor([62, 23, .50], feeling, { motion: happy ? "waving" : "heart-hand", look: 11, step: happy ? 20 : 0 }) };
  },
  picture(feeling) {
    const proud = feeling === "proud";
    return { behind: proud ? '<path d="M202 67h77m-66 19h55m-50 15h39" fill="none" stroke="#d3bd91" stroke-width="2" stroke-linecap="round"/>'
        : bridgeActor([203, 61, .30], "neutral", { friend: true }) + bridgeActor([251, 63, .28], "neutral", { friend: true, shirt: "#7a9771" }),
      front: bridgeProp("drawing", 103, proud ? 56 : 98, proud ? 1.05 : .65, proud ? "bridge-picture-lift" : ""),
      amy: bridgeActor([69, 23, .50], feeling, { motion: proud ? "pointing" : "holding-soft", look: proud ? 5 : 13 }) };
  },
  shoes(feeling) {
    const happy = feeling === "joy";
    const doorway = `<g transform="translate(210 52)">
      <path d="M0 89V19a19 19 0 0 1 19-19h39a19 19 0 0 1 19 19v70Z" fill="#e0bd8b"/>
      <path d="M7 83V20q0-13 13-13h37q13 0 13 13v63Z" fill="#d9edd0"/>
      <circle cx="52" cy="26" r="12" fill="#fff2b9"/><path d="M7 57q25-21 63 0v26H7Z" fill="#9cbc8b"/>
      <path d="m34 61-14 22h42L49 61Z" fill="#ead6a8"/>
    </g>`;
    return { outdoor: false, behind: doorway,
      front: happy ? "" : bridgeProp("shoes", 175, 100, .87),
      amy: bridgeActor([69, 23, .49], feeling, { motion: happy ? "waving" : "pointing", look: 12, step: happy ? 25 : 0 }) };
  },
  turn(feeling) {
    const mad = feeling === "anger";
    return { behind: bridgeActor([214, 54, .33], "neutral", { friend: true, motion: "holding-soft", step: mad ? 14 : 0 }),
      front: bridgeProp("block", 241, 95, .38, mad ? "bridge-object-away" : "")
        + (mad ? "" : '<g transform="translate(143 41)" class="bridge-memory"><path d="M10 1h27a9 9 0 0 1 0 18H22l-7 6v-6h-5a9 9 0 0 1 0-18Z" fill="#fff8df" stroke="#b7a170"/><circle cx="16" cy="10" r="1.5" fill="#81755e"/><circle cx="24" cy="10" r="1.5" fill="#81755e"/><circle cx="32" cy="10" r="1.5" fill="#81755e"/></g>'),
      amy: bridgeActor([69, 23, .49], feeling, { motion: mad ? "pointing" : "heart-hand", look: 12 }) };
  },
  room(feeling) {
    const lonely = feeling === "lonely";
    const peers = bridgeActor([199, 65, .31], "joy", { friend: true })
      + bridgeActor([252, 68, .29], "joy", { friend: true, shirt: "#769678" });
    return { behind: peers,
      front: lonely ? bridgeProp("seat", 146, 92, .83) : bridgeProp("block", 238, 116, .42),
      amy: bridgeActor([60, 23, .49], feeling, { motion: lonely ? "heart-hand" : "pointing", look: lonely ? 15 : 9 }) };
  },
  tower(feeling) {
    const proud = feeling === "proud";
    return { behind: bridgeProp("proud-tower", 196, 67, 1.33),
      front: proud ? '<g class="bridge-memory" fill="#dfbd68"><path d="M253 56q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z"/><circle cx="244" cy="53" r="2"/></g>'
        : bridgeProp("seat", 146, 94, .62),
      amy: bridgeActor([57, 23, .49], feeling, { motion: proud ? "pointing" : "heart-hand", look: 13 }) };
  },
};

function bridgeStoryIllustration(id, feeling, revealed) {
  const { outdoor, behind, amy, front = "" } = bridgeStoryArt[id](feeling, revealed);
  return `<svg class="bridge-story-scene" viewBox="0 0 330 166" data-story="${id}" data-beat="${revealed ? "reveal" : "opening"}">
    <rect width="330" height="166" rx="17" fill="${outdoor ? "#e8efdb" : "#f9f2e4"}"/>
    <circle cx="138" cy="73" r="55" fill="${emotions[feeling]?.tint ?? "#e6eef2"}"/>
    <path d="M0 128q72-23 168 1t162-10v30q0 17-17 17H17q-17 0-17-17Z" fill="${outdoor ? "#cadab8" : "#eae0cc"}"/>
    ${behind}${amy}${front}
  </svg>`;
}

const bridgeDialog = document.querySelector("#feeling-bridge");
const bridgeTitle = document.querySelector("#bridge-title");
const bridgeKicker = document.querySelector("#bridge-kicker");
const bridgeScene = document.querySelector("#bridge-scene");
const bridgeArt = document.querySelector("#bridge-art");
const bridgeLine = document.querySelector("#bridge-line");
const bridgeQuestion = document.querySelector("#bridge-question");
const bridgeFirstFeeling = document.querySelector("#bridge-first-feeling");
const bridgeSecondFeeling = document.querySelector("#bridge-second-feeling");
const bridgePeek = document.querySelector("#bridge-peek");
const bridgeDiscovery = document.querySelector("#bridge-discovery");
const bridgeRevealLine = document.querySelector("#bridge-reveal-line");
const bridgeMeaning = document.querySelector("#bridge-meaning");
const bridgeConversation = document.querySelector("#bridge-conversation");
const bridgeGrownUpPrompt = document.querySelector("#bridge-grown-up-prompt");
const bridgeChildPrompt = document.querySelector("#bridge-child-prompt");
const bridgeNext = document.querySelector("#bridge-next");
const bridgeSkip = document.querySelector("#bridge-skip");
const bridgeAudio = document.querySelector("#bridge-audio");
let currentBridgeFlower;
let bridgeNarration = "";

function openBridge(flower) {
  dismissStoryCelebration();
  if (!Object.hasOwn(feelingBridges, flower.bridgeId)) return;
  currentBridgeFlower = flower;
  dialogStoryReveal(false);
  bridgeDialog.showModal();
  bridgeTitle.focus();
}

function dialogStoryReveal(revealed) {
  const id = currentBridgeFlower.bridgeId;
  const bridge = feelingBridges[id];
  const primary = currentBridgeFlower.emotions[0];
  const secondary = bridge.feelings.find(feeling => feeling !== primary);
  bridgeDialog.dataset.page = revealed ? "discovery" : "peek";
  bridgeKicker.textContent = revealed ? "One moment. Two feelings." : "Did you know?";
  bridgeTitle.textContent = bridge.title;
  bridgeScene.hidden = false;
  bridgeConversation.hidden = true;
  bridgeLine.textContent = bridge.moments[primary];
  bridgeQuestion.hidden = revealed;
  bridgeFirstFeeling.innerHTML = bridgeFace(primary);
  bridgeSecondFeeling.hidden = !revealed;
  bridgeSecondFeeling.innerHTML = revealed ? bridgeFace(secondary) : "";
  bridgePeek.hidden = revealed;
  bridgeDiscovery.hidden = !revealed;
  bridgeRevealLine.textContent = revealed ? bridge.moments[secondary] : "";
  const sceneFeeling = revealed ? secondary : primary;
  bridgeArt.innerHTML = bridgeStoryIllustration(id, sceneFeeling, revealed);
  bridgeNarration = revealed
    ? `${bridgeRevealLine.textContent} ${bridgeMeaning.textContent}`
    : `${bridgeLine.textContent} ${bridgeQuestion.textContent}`;
  bridgeAudio.textContent = "Hear it";
  bridgeAudio.hidden = !narrationPlayer || !narrationClips[bridgeNarration];
  bridgeNext.textContent = "Talk together";
  bridgeNext.hidden = !revealed;
  bridgeSkip.hidden = revealed;
}

function showBridgeConversation() {
  const bridge = feelingBridges[currentBridgeFlower.bridgeId];
  const primary = currentBridgeFlower.emotions[0];
  const secondary = bridge.feelings.find(feeling => feeling !== primary);
  const pair = `${emotions[primary].label.toLowerCase()} and ${emotions[secondary].label.toLowerCase()}`;
  bridgeDialog.dataset.page = "conversation";
  bridgeKicker.textContent = "";
  bridgeTitle.textContent = "Talk together";
  bridgeScene.hidden = true;
  bridgeDiscovery.hidden = true;
  bridgeConversation.hidden = false;
  bridgeGrownUpPrompt.textContent = `Tell me about a time you felt ${pair} together.`;
  bridgeChildPrompt.textContent = `Have you felt ${pair} at the same time?`;
  bridgeNarration = `Grown-up first. ${bridgeGrownUpPrompt.textContent} Your turn. ${bridgeChildPrompt.textContent}`;
  bridgeAudio.textContent = "Hear it";
  bridgeAudio.hidden = !narrationPlayer || !narrationClips[bridgeNarration];
  bridgeNext.textContent = "Back to my garden";
  bridgeTitle.focus();
}

bridgePeek.addEventListener("click", () => {
  stopNarration();
  dialogStoryReveal(true);
  bridgeRevealLine.focus();
});
bridgeNext.addEventListener("click", () => {
  stopNarration();
  if (bridgeDialog.dataset.page === "discovery") {
    showBridgeConversation();
    return;
  }
  if (bridgeDialog.dataset.page !== "conversation") return;
  const flower = currentBridgeFlower;
  const firstRead = !flower.bridgeSeen;
  flower.bridgeSeen = true;
  if (bridgeOffer === flower.id) bridgeOffer = null;
  saveGarden();
  bridgeDialog.close();
  renderGarden(firstRead ? flower.id : undefined);
});
bridgeAudio.addEventListener("click", () => toggleNarration(bridgeNarration, bridgeAudio, "Hear it"));
bridgeSkip.addEventListener("click", () => bridgeDialog.close());
bridgeDialog.addEventListener("close", () => {
  if (bridgeDialog.open) return;
  stopNarration();
  if (currentScreen === "garden" && currentBridgeFlower) {
    const plot = plots.children[currentBridgeFlower.plot % plotsPerBed];
    const invitation = currentBridgeFlower.id === bridgeOffer && plots.querySelector(".bridge-offer");
    (invitation || plot?.querySelector(".story-bloom-replay") || plot?.querySelector(".flower-card"))?.focus({ preventScroll: true });
  }
  currentBridgeFlower = null;
});

renderCheckIn();
showScreen(isShowcase ? "garden" : "intro", false);

if (isShowcase) gardenToolsDialog.showModal();
