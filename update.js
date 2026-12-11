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
  if (!apiKey) {
    return { id: "dQw4w9WgXcQ", title: "ERROR: YOUTUBE_API_KEY secret is empty" };
  }

  const topics = ["music", "gaming", "science", "nature", "funny", "news", "art", "space", "cooking", "history", "geometrydash", "chess", "ai", "drama", "kidbooks", "autobiography", "animation", "spongebob", "meme", "moviereview", "coding", "horror", "car", "political", "christian", "sports", "math"];
  const randomQuery = topics[Math.floor(Math.random() * topics.length)];
  const ytHost = 'https://' + 'www' + '.' + 'googleapis' + '.' + 'com';

  const ytUrl = new URL('/youtube/v3/search', ytHost);
  ytUrl.searchParams.set('part', 'snippet');
  ytUrl.searchParams.set('type', 'video');
  ytUrl.searchParams.set('maxResults', '25');
  ytUrl.searchParams.set('q', randomQuery);
  ytUrl.searchParams.set('key', apiKey);

  try {
    const res = await fetch(ytUrl.toString());
    const data = await res.json();

    if (data.error) {
      return { id: "dQw4w9WgXcQ", title: "API ERROR: " + data.error.message };
    }

    if (data.items && data.items.length > 0) {
      const randomVideo = data.items[Math.floor(Math.random() * data.items.length)];
      return {
        id: randomVideo.id.videoId,
        title: randomVideo.snippet.title
      };
    }

    return { id: "dQw4w9WgXcQ", title: "EMPTY ITEMS: " + JSON.stringify(data).slice(0, 100) };
  } catch (err) {
    return { id: "dQw4w9WgXcQ", title: "FETCH ERROR: " + err.message };
  }
}

async function getRandomWord() {
  try {
    const wordHost = 'https://' + 'random-word-api' + '.' + 'herokuapp' + '.' + 'com';
    const wordUrl = new URL('/word', wordHost);
    const res = await fetch(wordUrl.toString());
    const [word] = await res.json();

    const defHost = 'https://' + 'api' + '.' + 'dictionaryapi' + '.' + 'dev';
    const defUrl = new URL('/api/v2/entries/en/' + word, defHost);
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
