/** Marketing blocks. Every claim in this file must stay true for SonixaIPTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'League fixtures, cup ties and international tournaments, with the kick-off time shown in the guide before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'American leagues on the national sports networks, plus extra game channels that switch on around the fixtures.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing weekends and fight nights', text: 'Grand Prix sessions, boxing and MMA cards are filed in their own folders, so a busy Saturday needs no scrolling.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library of 200,000+ titles', text: 'Recent releases next to old favourites. Each one has a cover, a score and a short synopsis before you hit play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets split by season', text: 'Series are broken into seasons and episodes, so you can begin at the pilot or pick up right after your last episode.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf kept for 4K', text: 'Ultra HD titles and channels are collected in one group, with Full HD versions close by for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from dawn to midnight', text: 'National and international bulletins all day, and live coverage on the channels that break into programming for big stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and city stations', text: 'Major US networks and local affiliates sorted by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and cooking', text: 'Nature, travel, food, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids channels share one folder, and most players let you hide it from the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film evenings', text: 'Animated features and all-ages movies in the on-demand library, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when a household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or request a [free trial](/free-trial/) to test first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send us the WhatsApp message', text: `The order form writes the text for you. Once payment is sorted, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Log in and press play', text: 'Open the [guide for your device](/installation/), type in the login and the channel list fills. Stuck? Someone replies on WhatsApp.', href: '/installation/', cta: 'Find your guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('sx-college-football'), title: 'College football playing live', text: 'A game in progress in the preview pane, with a list of US sports channels and their current shows beside it.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('sx-series-wall'), title: 'A shelf of streaming-service series', text: 'Rows of series covers showing title, year and score, filed under service folders in the left column.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('sx-nba-package'), title: 'NBA games, one channel each', text: 'A basketball group where every fixture gets its own numbered channel, with an end-of-game screen in the preview.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('sx-uefa-replay'), title: 'Football replays from Europe', text: 'A cup replay running in the player while the list of replay channels sits in the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('sx-anime-shelf'), title: 'The anime shelf on demand', text: 'A grid of anime covers inside an animation folder, with other category groups listed alongside.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('sx-mlb-package'), title: 'Baseball with one channel per game', text: 'An MLB package with a pitcher mid-throw in the preview and each game listed as a separate entry.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('sx-sports-vip'), title: 'A studio panel on a sports channel', text: 'A pundit on a sports network, with the numbered channels of the same premium group stacked on the left.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('sx-disney-shelf'), title: 'Family series grouped by service', text: 'A page of bright family and teen series covers, each with its year and rating underneath.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('sx-news-aerial'), title: 'A live news bulletin', text: 'A news broadcast with a ticker along the bottom edge and a column of news channels at its side.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('sx-champions-replay'), title: 'Champions League replay channels', text: 'A match replay open in the player, with the numbered replay channels of the competition listed next to it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('sx-f1-interview'), title: 'Formula 1 channels and paddock talk', text: 'A paddock interview on a racing channel, with a motorsport group and its programme lines on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('sx-hbo-originals'), title: 'A period drama from a premium group', text: 'A costume drama on screen in the built-in player, beside a long column of premium network channels.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('sx-nhl-night'), title: 'NHL hockey with a programme timeline', text: 'Ice hockey in the large preview, with the timeline of programmes running under the player.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Ultra HD where the feed has it', text: 'A lot of channels and titles come in 4K and the rest in Full HD. The picture you end up with also depends on the source, your TV and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide in the app', text: 'In supported players the [EPG](/support/troubleshooting/#empty-guide) lists what is on now and next, so nobody flips through channels hunting for the game.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Install a player app on a [device you own already](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login your app likes best. The [login types answer](${LOGIN}) explains the three in everyday language.` },
  { icon: 'grid', title: 'A line-up that is easy to read', text: 'Sport, news, films, kids and world TV are sorted by type and country, which keeps the [channel list](/channels/) quick to scan.' },
  { icon: 'screens', title: 'Up to three screens at once', text: 'Pick how many screens stream together. The app can live on more devices; the [plan](/pricing/) only caps simultaneous streams.' },
  { icon: 'chat', title: 'A real person replies', text: 'Write to the [support team](/support/) on WhatsApp whatever the hour. Someone looks at your setup and answers with a fix, not a pasted script.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and broadband before spending a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test SonixaIPTV on your own screen before you order.' },
  { icon: 'plans', title: 'The full price is on the card', text: '[Every plan](/pricing/) states its length, screens and total price. No contract, no add-ons afterwards.' },
  { icon: 'shield', title: 'A 5-day refund window', text: 'If a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
