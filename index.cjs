require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const xml2js = require('xml2js');
const fetch = require('node-fetch');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const tvGroup = {
  lost: 'https://www.imdb.com/title/tt0411008/',
  leftovers: 'https://www.imdb.com/title/tt2699128/',
  whc: 'https://www.imdb.com/title/tt20234568/',
  soa: 'https://www.imdb.com/title/tt1124373/',
  twinpeaks: 'https://www.imdb.com/title/tt0098936/',
  thewire: 'https://www.imdb.com/title/tt0306414/',
  sopranos: 'https://www.imdb.com/title/tt0141842/',
  mouse: 'https://www.imdb.com/title/tt13634792/',
  cobrakai: 'https://www.imdb.com/title/tt7221388/',
  poi: 'https://www.imdb.com/title/tt1839578/',
  bojack: 'https://www.imdb.com/title/tt3398228/',
  atla: 'https://www.imdb.com/title/tt0417299/',
  brba: 'https://www.imdb.com/title/tt0903747/',
  bcs: 'https://www.imdb.com/title/tt3032476/',
  got: 'https://www.imdb.com/title/tt0944947/',
  chernobyl: 'https://www.imdb.com/title/tt7366338/',
  totody: 'https://www.imdb.com/title/tt6517320/',
  theknick: 'https://www.imdb.com/title/tt2937900/',
  utopia: 'https://www.imdb.com/title/tt2384811/',
  youngpope: 'https://www.imdb.com/title/tt3655448/',
  rectify: 'https://www.imdb.com/title/tt2183404/',
  hacf: 'https://www.imdb.com/title/tt2543312/',
  bureau: 'https://www.imdb.com/title/tt4063800/',
  gomorrah: 'https://www.imdb.com/title/tt2049116/',
  mbfriend: 'https://www.imdb.com/title/tt7278862/',
  theoa: 'https://www.imdb.com/title/tt4635282/',
  station11: 'https://www.imdb.com/title/tt10574236/',
  patriot: 'https://www.imdb.com/title/tt4687882/',
  d83: 'https://www.imdb.com/title/tt4445154/',
  slowhorses: 'https://www.imdb.com/title/tt5875444/',
  counterpart: 'https://www.imdb.com/title/tt4643084/',
  yellowstone: 'https://www.imdb.com/title/tt4236770/',
  americans: 'https://www.imdb.com/title/tt2149175/',
  madmen: 'https://www.imdb.com/title/tt0804503/',
  deadwood: 'https://www.imdb.com/title/tt0348914/',
  mrrobot: 'https://www.imdb.com/title/tt4158110/',
  dark: 'https://www.imdb.com/title/tt5753856/',
  truedetective: 'https://www.imdb.com/title/tt2356777/',
  fargo: 'https://www.imdb.com/title/tt2802850/',
  mindhunter: 'https://www.imdb.com/title/tt5290382/',
  hannibal: 'https://www.imdb.com/title/tt2243973/',
  devs: 'https://www.imdb.com/title/tt8134186/',
  legion: 'https://www.imdb.com/title/tt5114356/',
  terror: 'https://www.imdb.com/title/tt2708480/',
  quarry: 'https://www.imdb.com/title/tt2980696/',
  nightof: 'https://www.imdb.com/title/tt2401256/',
  showmehero: 'https://www.imdb.com/title/tt2492296/',
  talesloop: 'https://www.imdb.com/title/tt8741290/'
};

const animeGroup = {
  aot: 'https://www.imdb.com/title/tt2560140/',
  fmab: 'https://www.imdb.com/title/tt1355642/',
  eva: 'https://www.imdb.com/title/tt0112159/',
  bebop: 'https://www.imdb.com/title/tt0213338/',
  champloo: 'https://www.imdb.com/title/tt0423731/',
  monster: 'https://www.imdb.com/title/tt0434706/',
  lain: 'https://www.imdb.com/title/tt0500092/',
  ergo: 'https://www.imdb.com/title/tt0791205/',
  texhn: 'https://www.imdb.com/title/tt0409630/',
  flcl: 'https://www.imdb.com/title/tt0279077/',
  nhk: 'https://www.imdb.com/title/tt0857291/',
  tatami: 'https://www.imdb.com/title/tt1672675/',
  pingpong: 'https://www.imdb.com/title/tt3592032/',
  haibane: 'https://www.imdb.com/title/tt0380113/',
  mushishi: 'https://www.imdb.com/title/tt0807832/',
  paranoia: 'https://www.imdb.com/title/tt0433722/',
  trigun: 'https://www.imdb.com/title/tt0251439/',
  berserk: 'https://www.imdb.com/title/tt0318871/',
  vinland: 'https://www.imdb.com/title/tt10233448/',
  madeabyss: 'https://www.imdb.com/title/tt7222086/',
  steinsgate: 'https://www.imdb.com/title/tt1910272/',
  oddtaxi: 'https://www.imdb.com/title/tt14102480/',
  monogatari: 'https://www.imdb.com/title/tt1480925/',
  katanagatari: 'https://www.imdb.com/title/tt1645764/',
  codegeass: 'https://www.imdb.com/title/tt0994314/',
  deathnote: 'https://www.imdb.com/title/tt0877057/',
  mob100: 'https://www.imdb.com/title/tt5897304/',
  hxh: 'https://www.imdb.com/title/tt2098220/',
  jojos: 'https://www.imdb.com/title/tt2359704/',
  baccano: 'https://www.imdb.com/title/tt1334722/',
  durarara: 'https://www.imdb.com/title/tt1584000/',
  utena: 'https://www.imdb.com/title/tt0161718/',
  kaiba: 'https://www.imdb.com/title/tt1209388/',
  sonnyboy: 'https://www.imdb.com/title/tt13888780/',
  acca13: 'https://www.imdb.com/title/tt6710082/',
  shouwa: 'https://www.imdb.com/title/tt5192030/',
  erased: 'https://www.imdb.com/title/tt5249462/',
  violet: 'https://www.imdb.com/title/tt7078180/',
  marchlion: 'https://www.imdb.com/title/tt6074194/',
  gitsSAC: 'https://www.imdb.com/title/tt0346314/',
  spacedandy: 'https://www.imdb.com/title/tt3158246/',
  kyousougiga: 'https://www.imdb.com/title/tt3115644/',
  shinsekai: 'https://www.imdb.com/title/tt2395695/',
  houseki: 'https://www.imdb.com/title/tt7790724/',
  kaiji: 'https://www.imdb.com/title/tt1202625/'
};

const mangaGroup = {
  berserk: 'https://myanimelist.net/manga/2/Berserk',
  vagabond: 'https://myanimelist.net/manga/656/Vagabond',
  monster: 'https://myanimelist.net/manga/1/Monster',
  centuryboys: 'https://myanimelist.net/manga/3/20th_Century_Boys',
  punpun: 'https://myanimelist.net/manga/4632/Oyasumi_Punpun',
  climber: 'https://myanimelist.net/manga/7375/Kokou_no_Hito',
  homunculus: 'https://myanimelist.net/manga/936/Homunculus',
  holyland: 'https://myanimelist.net/manga/3285/Holyland',
  usogui: 'https://myanimelist.net/manga/998/Usogui',
  blame: 'https://myanimelist.net/manga/149/Blame',
  dorohedoro: 'https://myanimelist.net/manga/1133/Dorohedoro',
  goldenkamuy: 'https://myanimelist.net/manga/85968/Golden_Kamuy',
  kingdom: 'https://myanimelist.net/manga/16765/Kingdom',
  vinlandsaga: 'https://myanimelist.net/manga/642/Vinland_Saga',
  akira: 'https://myanimelist.net/manga/664/Akira',
  ghostshell: 'https://myanimelist.net/manga/303/Ghost_in_the_Shell',
  uzumaki: 'https://myanimelist.net/manga/436/Uzumaki',
  tomie: 'https://myanimelist.net/manga/912/Tomie',
  solanin: 'https://myanimelist.net/manga/3731/Solanin',
  nijigahara: 'https://myanimelist.net/manga/4239/Nijigahara_Holograph',
  deaddeaddemons: 'https://myanimelist.net/manga/70801/Dead_Dead_Demons_Dededede_Destruction',
  pluto: 'https://myanimelist.net/manga/745/Pluto',
  real: 'https://myanimelist.net/manga/657/Real',
  ultrahaven: 'https://myanimelist.net/manga/185/Ultra_Heaven',
  freesia: 'https://myanimelist.net/manga/1131/Freesia',
  himizu: 'https://myanimelist.net/manga/4553/Himizu',
  chinowadachi: 'https://myanimelist.net/manga/104271/Chi_no_Wadachi',
  firepunch: 'https://myanimelist.net/manga/98270/Fire_Punch',
  girlslasttour: 'https://myanimelist.net/manga/72467/Shoujo_Shuumatsu_Ryokou',
  blueperiod: 'https://myanimelist.net/manga/107931/Blue_Period',
  witchhatatelier: 'https://myanimelist.net/manga/100035/Tongari_Boushi_no_Atelier',
  onaniemaster: 'https://myanimelist.net/manga/8967/Onanie_Master_Kurosawa',
  theworldismine: 'https://myanimelist.net/manga/128/The_World_Is_Mine'
};

const movieGroup = {
  godfather: 'https://www.imdb.com/title/tt0068646/',
  godfather2: 'https://www.imdb.com/title/tt0071562/',
  darkknight: 'https://www.imdb.com/title/tt0468569/',
  pulpfiction: 'https://www.imdb.com/title/tt0110912/',
  fightclub: 'https://www.imdb.com/title/tt0137523/',
  goodfellas: 'https://www.imdb.com/title/tt0099685/',
  taxidriver: 'https://www.imdb.com/title/tt0075314/',
  casino: 'https://www.imdb.com/title/tt0112641/',
  heat: 'https://www.imdb.com/title/tt0113277/',
  se7en: 'https://www.imdb.com/title/tt0114369/',
  zodiac: 'https://www.imdb.com/title/tt0443706/',
  socialnetwork: 'https://www.imdb.com/title/tt1285016/',
  whiplash: 'https://www.imdb.com/title/tt2582802/',
  interstellar: 'https://www.imdb.com/title/tt0816692/',
  memento: 'https://www.imdb.com/title/tt0209144/',
  inception: 'https://www.imdb.com/title/tt1375666/',
  oppenheimer: 'https://www.imdb.com/title/tt15398776/',
  bladerunner: 'https://www.imdb.com/title/tt0083658/',
  br2049: 'https://www.imdb.com/title/tt1856101/',
  drive: 'https://www.imdb.com/title/tt0780504/',
  nightcrawler: 'https://www.imdb.com/title/tt2872718/',
  therewillbeblood: 'https://www.imdb.com/title/tt0469494/',
  ncfom: 'https://www.imdb.com/title/tt0477348/',
  mulholland: 'https://www.imdb.com/title/tt0166924/',
  bluevelvet: 'https://www.imdb.com/title/tt0090756/',
  eraserhead: 'https://www.imdb.com/title/tt0074486/',
  persona: 'https://www.imdb.com/title/tt0060827/',
  stalker: 'https://www.imdb.com/title/tt0079944/',
  solaris: 'https://www.imdb.com/title/tt0069293/',
  mirror: 'https://www.imdb.com/title/tt0072443/',
  ran: 'https://www.imdb.com/title/tt0089881/',
  ikiru: 'https://www.imdb.com/title/tt0044741/',
  rashomon: 'https://www.imdb.com/title/tt0042876/',
  parasite: 'https://www.imdb.com/title/tt6751668/',
  memoriesofmurder: 'https://www.imdb.com/title/tt0353969/',
  oldboy: 'https://www.imdb.com/title/tt0364569/',
  incendies: 'https://www.imdb.com/title/tt1255953/',
  prisoners: 'https://www.imdb.com/title/tt1392190/',
  dune: 'https://www.imdb.com/title/tt1160419/',
  dune2: 'https://www.imdb.com/title/tt15239678/',
  satantango: 'https://www.imdb.com/title/tt0111341/',
  werckmeister: 'https://www.imdb.com/title/tt0249241/',
  holymotors: 'https://www.imdb.com/title/tt2076220/',
  entervoid: 'https://www.imdb.com/title/tt1191111/',
  underskin: 'https://www.imdb.com/title/tt0465203/',
  dogtooth: 'https://www.imdb.com/title/tt1379182/',
  lahaine: 'https://www.imdb.com/title/tt0113247/',
  irreversible: 'https://www.imdb.com/title/tt0290673/',
  burning: 'https://www.imdb.com/title/tt7282468/',
  columbus: 'https://www.imdb.com/title/tt5990474/',
  lilya4ever: 'https://www.imdb.com/title/tt0300140/',
  perfectblue: 'https://www.imdb.com/title/tt0156887/',
  paprika: 'https://www.imdb.com/title/tt0851578/',
  akira: 'https://www.imdb.com/title/tt0094625/',
  ghostshell: 'https://www.imdb.com/title/tt0113568/',
  endofeva: 'https://www.imdb.com/title/tt0169858/',
  tokyogodfathers: 'https://www.imdb.com/title/tt0388473/',
  redline: 'https://www.imdb.com/title/tt1483797/'
};

client.once('ready', () => {  
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === 'c! TVshow') {
    const keys = Object.keys(tvGroup);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const randomTv = tvGroup[randomKey];

    await message.reply(randomTv);  
    return;
  }

  if (message.content === 'c! anime') {
    const keys = Object.keys(animeGroup);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const randomAnime = animeGroup[randomKey];

    await message.reply(randomAnime); 
    return;
  }

  if (message.content === 'c! manga') {
    const keys = Object.keys(mangaGroup);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const randomManga = mangaGroup[randomKey];

    await message.reply(randomManga);  
    return;
  }

  if (message.content === 'c! film') {
    const keys = Object.keys(movieGroup);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const randomMovie = movieGroup[randomKey];

    await message.reply(randomMovie);  
    return;
  }

  if (message.content === 'c! help') {
    await message.reply('Commands:\n c! TVshow = TV-show recommendation\n c! anime = anime recommendation\n c! film = film recommendation\n c! manga = manga recommendation\n c! rating [name] = get media rating\n c! fanart [description] = free fanart');
    return;
  }

if (message.content.startsWith('c! rating')) {
  const media_name = message.content.replace('c! rating', '').trim();

  if (!media_name) {
    await message.reply('Please provide a media name. Example: `c! rating inception`');
    return;
  }

  try {
    console.log('[rating] Searching for:', media_name);

    const url = `https://www.omdbapi.com/?t=${encodeURIComponent(media_name)}&apikey=dbcdce74`;
    console.log('[rating] Fetching URL:', url);

    const response = await fetch(url);

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error('[rating] Failed to parse OMDb response:', text);
      await message.reply('Something went wrong parsing the data.');
      return;
    }

    if (data.Response === "False") {
      await message.reply(`Couldn’t find any media with that name: ${data.Error}`);
      return;
    }

    console.log('[media] Found:', data.Title);

    const replyMessage = `**${data.Title} (${data.Year})**\nIMDb Rating: **${data.imdbRating}**\nAwards: **${data.Awards}**`;

    if (data.Poster && data.Poster !== "N/A") {
      await message.reply({
        content: replyMessage,
        files: [data.Poster]
      });
    } else {
      await message.reply(replyMessage);
    }

  } catch (err) {
    console.error('[rating] Fetch error:', err);
    await message.reply('Something went wrong fetching data from OMDb.');
  }
}

  if (message.content.startsWith('c! fanart')) {
    const fanArt = message.content.replace('c! fanart', '').trim();

    if (!fanArt) {
      await message.reply('Please provide a fanart description. Example: `c! fanart anime`');
      return;
    }

    try {
      console.log('[fanart] Searching for:', fanArt);

      const url = `https://backend.deviantart.com/rss.xml?type=deviation&q=boost%3Apopular+in%3Adigitalart%2Fdrawings+${encodeURIComponent(fanArt)}`;

      const response = await fetch(url);

      if (!response.ok) {
        await message.reply("Something went wrong");
        return;
      }

      const xml = await response.text();
      const parser = new xml2js.Parser();
      const result = await parser.parseStringPromise(xml);

      const channel = result?.rss?.channel?.[0];
      const items = channel?.item;

      if (!items || items.length === 0) {
        await message.reply('Couldn´t find any fanart for that prompt..');
        return;
      }

      console.log('[fanart] Found', items.length, 'items');

      const random = items[Math.floor(Math.random() * (items.length >= 30 ? 30 : items.length))];

      if (!random['media:content'] || !random['media:content'][0]?.$?.url) {
        await message.reply("Something went wrong");
        return;
      }

      const imageUrl = random['media:content'][0].$.url;
      const title = random.title?.[0];

      await message.reply({
        content: title,
        files: [imageUrl]
      });

    } catch (err) {
      console.error(err);
      await message.reply('Something went wrong.');
    }
  }
});

client.login(process.env.DISCORD_TOKEN);