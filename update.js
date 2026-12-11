const fs = require('fs');

const metals = [
  "Lithium", "Beryllium", "Sodium", "Magnesium", "Aluminum", "Potassium", 
  "Calcium", "Scandium", "Titanium", "Vanadium", "Chromium", "Manganese", 
  "Iron", "Cobalt", "Nickel", "Copper", "Zinc", "Gallium", "Rubidium", 
  "Strontium", "Yttrium", "Zirconium", "Niobium", "Molybdenum", "Technetium", 
  "Ruthenium", "Rhodium", "Palladium", "Silver", "Cadmium", "Indium", 
  "Tin", "Cesium", "Barium", "Lanthanum", "Cerium", "Praseodymium", 
  "Neodymium", "Promethium", "Samarium", "Europium", "Gadolinium", "Terbium", 
  "Dysprosium", "Holmium", "Erbium", "Thulium", "Ytterbium", "Lutetium", 
  "Hafnium", "Tantalum", "Tungsten", "Rhenium", "Osmium", "Iridium", 
  "Platinum", "Gold", "Mercury", "Thallium", "Lead", "Bismuth", "Polonium", 
  "Francium", "Radium", "Actinium", "Thorium", "Protactinium", "Uranium", 
  "Neptunium", "Plutonium", "Americium", "Curium"
];

const towns = [
  "Huntsville, TX", "Boring, OR", "Intercourse, PA", "Truth or Consequences, NM", 
  "Zzyzx, CA", "Hell, MI", "Why, AZ", "Chicken, AK", "Dull, Scotland", 
  "Batman, Turkey", "Oymyakon, Russia", "Longyearbyen, Norway", "Coober Pedy, Australia",
  "Tokyo, Japan", "Reykjavik, Iceland", "Cusco, Peru", "Ushuaia, Argentina",
  "Timbuktu, Mali", "Kathmandu, Nepal", "Queenstown, New Zealand", "Chefchaouen, Morocco",
  "Hallstatt, Austria", "Svalbard, Norway", "Yellowknife, Canada", "Taos, NM",
  "Sedona, AZ", "Marfa, TX", "Roswell, NM", "Area 51, NV", "Tombstone, AZ",
  "Deadwood, SD", "Barrow (Utqiagvik), AK", "Whittier, AK", "Monowi, NE",
  "Slab City, CA", "Accident, MD", "No Name, CO", "Ding Dong, TX", "Uncertain, TX",
  "Cut and Shoot, TX", "Llanfairpwllgwyngyll, Wales", "Saint-Louis-du-Ha! Ha!, Canada",
  "Bananier, Guadeloupe", "Condom, France", "Nice, France", "Split, Croatia",
  "Pula, Croatia", "Silly, Belgium", "Wankum, Germany", "Kissing, Germany",
  "Petting, Germany", "Fucking (Fugging), Austria", "Middelfart, Denmark",
  "Bitchfield, England", "Shitterton, England", "Twatt, Scotland",
  "Giggleswick, England", "Sandwich, England", "Toast, NC", "Bacon Level, AL",
  "Pie Town, NM", "Lollipop, TX", "Santa Claus, IN", "North Pole, AK",
  "Christmas Island", "Easter Island, Chile", "Tristan da Cunha", "Pitcairn Island",
  "Nuuk, Greenland", "Thimphu, Bhutan", "Ulaanbaatar, Mongolia", "Samarkand, Uzbekistan",
  "Petra, Jordan", "Zanzibar City, Tanzania", "Bruges, Belgium", "Tallinn, Estonia"
];

const colors = [
  { name: "Crimson", hex: "#DC143C" },
  { name: "Coral", hex: "#FF7F50" },
  { name: "Tangerine", hex: "#F28500" },
  { name: "Amber", hex: "#FFBF00" },
  { name: "Chartreuse", hex: "#7FFF00" },
  { name: "Emerald", hex: "#50C878" },
  { name: "Mint", hex: "#3EB489" },
  { name: "Teal", hex: "#008080" },
  { name: "Turquoise", hex: "#40E0D0" },
  { name: "Cerulean", hex: "#007BA7" },
  { name: "Cobalt Blue", hex: "#0047AB" },
  { name: "Indigo", hex: "#4B0082" },
  { name: "Periwinkle", hex: "#CCCCFF" },
  { name: "Lavender", hex: "#B57EDC" },
  { name: "Amethyst", hex: "#9966CC" },
  { name: "Magenta", hex: "#FF00FF" },
  { name: "Fuchsia", hex: "#FF00AA" },
  { name: "Rose Gold", hex: "#B76E79" },
  { name: "Burgundy", hex: "#800020" },
  { name: "Terracotta", hex: "#E2725B" },
  { name: "Ochre", hex: "#CC7722" },
  { name: "Saffron", hex: "#F4C430" },
  { name: "Olive", hex: "#808000" },
  { name: "Sage", hex: "#BCB88A" },
  { name: "Seafoam", hex: "#9FE2BF" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Midnight Blue", hex: "#191970" },
  { name: "Plum", hex: "#8E4585" },
  { name: "Mauve", hex: "#E0B0FF" },
  { name: "Charcoal", hex: "#36454F" },
  { name: "Slate", hex: "#708090" },
  { name: "Ivory", hex: "#FFFFF0" },
  { name: "Vermilion", hex: "#E34234" },
  { name: "Marigold", hex: "#EAA221" },
  { name: "Viridian", hex: "#40826D" },
  { name: "Ultramarine", hex: "#3F00FF" }
];

const flowers = [
  "Rose", "Sunflower", "Tulip", "Daisy", "Orchid", "Lily", "Daffodil", 
  "Marigold", "Lavender", "Peony", "Hydrangea", "Chrysanthemum", "Carnation", 
  "Hibiscus", "Jasmine", "Magnolia", "Poppy", "Iris", "Dahlia", "Bluebell", 
  "Buttercup", "Camellia", "Gardenia", "Geranium", "Foxglove", "Snapdragon", 
  "Zinnia", "Aster", "Begonia", "Bougainvillea", "Clematis", "Cosmos", 
  "Crocus", "Delphinium", "Edelweiss", "Forget-Me-Not", "Freesia", "Gladiolus", 
  "Honeysuckle", "Hyacinth", "Lantana", "Lilac", "Lotus", "Morning Glory", 
  "Narcissus", "Nasturtium", "Pansy", "Petunia", "Primrose", "Rhododendron", 
  "Sweet Pea", "Violet", "Water Lily", "Wisteria", "Yarrow", "Bird of Paradise",
  "Corpse Flower", "Night-Blooming Cereus", "Bleeding Heart", "Black-Eyed Susan"
];

async function getRandomYouTubeVideo() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return { id: "dQw4w9WgXcQ", title: "ERROR: YOUTUBE_API_KEY secret is empty" };
  }

  const topics = [
    "music", "gaming", "science", "nature", "funny", "news", "art", "space", 
    "cooking", "history", "geometry dash", "chess", "ai", "drama", "kid books", 
    "autobiography", "animation", "spongebob", "meme", "movie review", "coding", 
    "horror", "car", "political", "christian", "sports", "math"
  ];

  // Add any words you want to automatically skip
  const blockedWords = [
    "nsfw", "18+", "nude", "naked", "uncensored", "explicit", 
    "adult", "sexy", "erotic", "onlyfans", "lewd", "porn", "xxx"
  ];

  const randomQuery = topics[Math.floor(Math.random() * topics.length)];
  const ytHost = 'https://' + 'www' + '.' + 'googleapis' + '.' + 'com';

  const ytUrl = new URL('/youtube/v3/search', ytHost);
  ytUrl.searchParams.set('part', 'snippet');
  ytUrl.searchParams.set('type', 'video');
  ytUrl.searchParams.set('safeSearch', 'strict'); // Enforces YouTube Restricted Mode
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
      // Filter out any videos containing blocked words in the title or description
      const cleanVideos = data.items.filter(item => {
        const text = (item.snippet.title + " " + item.snippet.description).toLowerCase();
        return !blockedWords.some(word => text.includes(word));
      });

      if (cleanVideos.length > 0) {
        const randomVideo = cleanVideos[Math.floor(Math.random() * cleanVideos.length)];
        return {
          id: randomVideo.id.videoId,
          title: randomVideo.snippet.title
        };
      }
    }

    return { id: "dQw4w9WgXcQ", title: "Fallback Video" };
  } catch (err) {
    return { id: "dQw4w9WgXcQ", title: "FETCH ERROR: " + err.message };
  }
}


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
  const color = colors[Math.floor(Math.random() * colors.length)];
  const flower = flowers[Math.floor(Math.random() * flowers.length)];
  
  // Random integer between -1,000,000,000,000 and 1,000,000,000,000
  const min = -1000000000000;
  const max = 1000000000000;
  const number = Math.floor(Math.random() * (max - min + 1)) + min;

  const lat = (Math.random() * 180 - 90).toFixed(4);
  const lng = (Math.random() * 360 - 180).toFixed(4);

  const dailyPicks = {
    date: new Date().toISOString().split('T')[0],
    youtube: video,
    word: wordObj,
    metal: metal,
    town: town,
    color: color,
    number: number,
    flower: flower,
    gps: { lat, lng }
  };

  fs.writeFileSync('daily-picks.json', JSON.stringify(dailyPicks, null, 2));
  console.log("Successfully updated daily-picks.json:", dailyPicks);
}

run();
