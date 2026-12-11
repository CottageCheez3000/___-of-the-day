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
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';

  for (let attempt = 1; attempt <= 5; attempt++) {
    let randomQuery = '';
    for (let i = 0; i < 3; i++) {
      randomQuery += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    const ytUrl = new URL('/youtube/v3/search', 'https://' + 'https://googleapis.com');
    ytUrl.searchParams.set('part', 'snippet');
    ytUrl.searchParams.set('type', 'video');
    ytUrl.searchParams.set('videoEmbeddable', 'true');
    ytUrl.searchParams.set('maxResults', '15');
    ytUrl.searchParams.set('q', randomQuery);
    ytUrl.searchParams.set('key', apiKey);

    try {
      const res = await fetch(ytUrl.toString());
      const data = await res.json();

      if (data.error) {
        console.error(`Attempt ${attempt} YouTube API Error:`, data.error.message);
        break; // Stop retrying if the API key itself is invalid or out of quota
      }

      if (data.items && data.items.length > 0) {
        const randomVideo = data.items[Math.floor(Math.random() * data.items.length)];
        return {
          id: randomVideo.id.videoId,
          title: randomVideo.snippet.title
        };
      }
      console.log(`Attempt ${attempt} ("${randomQuery}") returned 0 videos, retrying...`);
    } catch (err) {
      console.error(`Attempt ${attempt} network error:`, err.message);
    }
  }

  return { id: "dQw4w9WgXcQ", title: "Fallback Video" };
}

async function getRandomWord() {
  try {
    const wordUrl = new URL('/word', 'https://' + 'https://herokuapp.com');
    const res = await fetch(wordUrl.toString());
    const [word] = await res.json();

    const defUrl = new URL('/api/v2/entries/en/' + word, 'https://' + 'api.dictionaryapi.dev');
    const defRes = await fetch(defUrl.toString());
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
