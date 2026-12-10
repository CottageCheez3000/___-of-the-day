const fs = require('fs');

const metals = [
  "Lithium", "Beryllium", "Sodium", "Magnesium", "Aluminum", "Potassium", 
  "Calcium", "Titanium", "Chromium", "Manganese", "Iron", "Cobalt", 
  "Nickel", "Copper", "Zinc", "Gallium", "Silver", "Cadmium", "Indium", 
  "Tin", "Tungsten", "Platinum", "Gold", "Mercury", "Lead", "Bismuth", "Uranium"
];

const towns = [
  "Huntsville, TX", "Boring, OR", "Intercourse, PA", "Truth or Consequences, NM", 
  "Zzyzx, CA", "Hell, MI", "Why, AZ", "Chicken, AK", "Dull, Scotland", 
  "Batman, Turkey", "Oymyakon, Russia", "Longyearbyen, Norway", "Coober Pedy, Australia"
];

async function getRandomYouTubeVideo() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  // Generate a random 3-character string (e.g., "x4b") to discover random videos
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let randomQuery = '';
  for (let i = 0; i < 3; i++) {
    randomQuery += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  const url = `https://googleapis.com{randomQuery}&key=${apiKey}`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.items || data.items.length === 0) {
    return { id: "dQw4w9WgXcQ", title: "Fallback Video" }; // Safety fallback
  }

  const randomVideo = data.items[Math.floor(Math.random() * data.items.length)];
  return {
    id: randomVideo.id.videoId,
    title: randomVideo.snippet.title
  };
}

async function getRandomWord() {
  try {
    const res = await fetch('https://herokuapp.com');
    const [word] = await res.json();
    // Fetch definition from free dictionary API
    const defRes = await fetch(`https://dictionaryapi.dev{word}`);
    const defData = await defRes.json();
    const definition = defData[0]?.meanings[0]?.definitions[0]?.definition || "A mysterious word with no definition found today.";
    return { word, definition };
  } catch {
    return { word: "Serendipity", definition: "The occurrence of events by chance in a happy way." };
  }
}

async function run() {
  const video = await getRandomYouTubeVideo();
  const wordObj = await getRandomWord();
  const metal = metals[Math.floor(Math.random() * metals.length)];
  const town = towns[Math.floor(Math.random() * towns.length)];
  
  // Generate random GPS coordinates
  const lat = (Math.random() * 180 - 90).toFixed(4);
  const lng = (Math.random() * 360 - 180).toFixed(4);

  const dailyPicks = {
    date: new Date().toISOString().split('T')[0],
    youtube: video,
    word: wordObj,
    metal: metal,
    town: town,
    gps: { lat, lng }
  };

  fs.writeFileSync('daily-picks.json', JSON.stringify(dailyPicks, null, 2));
  console.log("Successfully updated daily-picks.json:", dailyPicks);
}

run();
