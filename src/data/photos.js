const SUPPORTS_WEBP =
  typeof document !== "undefined" &&
  document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");

const photoUrl = (n) =>
  SUPPORTS_WEBP
    ? `${import.meta.env.BASE_URL}assets/photo${n}.webp`
    : `${import.meta.env.BASE_URL}assets/photo${n}.jpg`;

const fallbackUrl = (n) => `${import.meta.env.BASE_URL}assets/photo${n}.jpg`;

export const PHOTOS = [
  { image: photoUrl(1), fallback: fallbackUrl(1), title: "Memory 1", description: "One of my favorite moments with you ♥" },
  { image: photoUrl(2), fallback: fallbackUrl(2), title: "Memory 2", description: "Main character energy, always ✨" },
  { image: photoUrl(3), fallback: fallbackUrl(3), title: "Memory 3", description: "Smiles worth keeping forever 🎀" },
  { image: photoUrl(4), fallback: fallbackUrl(4), title: "Memory 4", description: "Caught being iconic as usual 💖" },
  { image: photoUrl(5), fallback: fallbackUrl(5), title: "Memory 5", description: "Pure sunshine on an ordinary day 🌷" },
  { image: photoUrl(6), fallback: fallbackUrl(6), title: "Memory 6", description: "Little snapshot, big happiness 🌸" },
  { image: photoUrl(7), fallback: fallbackUrl(7), title: "Memory 7", description: "Always making life brighter ✨" },
  { image: photoUrl(8), fallback: fallbackUrl(8), title: "Memory 8", description: "Never losing that sparkle 💫" },
  { image: photoUrl(9), fallback: fallbackUrl(9), title: "Memory 9", description: "One for the birthday scrapbook 📖" },
  { image: photoUrl(10), fallback: fallbackUrl(10), title: "Memory 10", description: "My favorite sister in every timeline 🐾" },
  { image: photoUrl(11), fallback: fallbackUrl(11), title: "Memory 11", description: "Good vibes only today 🍓" },
  { image: photoUrl(12), fallback: fallbackUrl(12), title: "Memory 12", description: "Forever one of my favorite clicks 📸" },
  { image: photoUrl(13), fallback: fallbackUrl(13), title: "Memory 13", description: "Sweetest chapter yet 🎂" },
  { image: photoUrl(14), fallback: fallbackUrl(14), title: "Memory 14", description: "Too wholesome not to include 💗" },
  { image: photoUrl(15), fallback: fallbackUrl(15), title: "Memory 15", description: "Tiny time capsule of smiles 🌷" },
  { image: photoUrl(16), fallback: fallbackUrl(16), title: "Memory 16", description: "Certified queen of the day 👑" },
  { image: photoUrl(17), fallback: fallbackUrl(17), title: "Memory 17", description: "Every frame tells a story ✨" },
  { image: photoUrl(18), fallback: fallbackUrl(18), title: "Memory 18", description: "Still the coolest, don't let it get to your head 😌" },
  { image: photoUrl(19), fallback: fallbackUrl(19), title: "Memory 19", description: "Saved right here for your special day 🎁" },
  { image: photoUrl(20), fallback: fallbackUrl(20), title: "Memory 20", description: "A golden little memory 🌟" },
  { image: photoUrl(21), fallback: fallbackUrl(21), title: "Memory 21", description: "More laughs and adventures ahead 🎀" },
  { image: photoUrl(22), fallback: fallbackUrl(22), title: "Memory 22", description: "Always rooting for you 💕" },
  { image: photoUrl(23), fallback: fallbackUrl(23), title: "Memory 23", description: "Another year of being amazing 🌼" },
  { image: photoUrl(24), fallback: fallbackUrl(24), title: "Memory 24", description: "Happy Birthday, Sammu — love you loads ♥" }
];
