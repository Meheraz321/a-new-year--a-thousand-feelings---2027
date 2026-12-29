import heroMidnightMoonImg from '../assets/images/hero_midnight_moon_1797940231897.jpg';
import dreamStargazingImg from '../assets/images/dream_stargazing_1797940233661.jpg';
import dreamRainWalkImg from '../assets/images/dream_rain_walk_1797940235369.jpg';
import dreamWinterCoffeeImg from '../assets/images/dream_winter_coffee_1797940234271.jpg';
import dreamSunsetHorizonImg from '../assets/images/dream_sunset_horizon_1797940235407.jpg';
import dreamLanternMemoriesImg from '../assets/images/dream_lantern_memories_1797940236087.jpg';

export interface MonthFeeling {
  number: string;
  month: string;
  banglaTitle: string;
  englishSubtitle: string;
  message: string;
  closingLine: string;
}

export interface MemoryChapter {
  index: string;
  season: string;
  banglaLine: string;
  englishReflection: string;
}

export interface WishItem {
  number: string;
  banglaWish: string;
  englishNote: string;
}

export interface DreamItem {
  id: string;
  title: string;
  banglaCaption: string;
  description: string;
  quote?: string;
  image?: string;
  illustrationType?: 'laughter' | 'dreams';
}

export interface HeartLetterItem {
  id: string;
  number: string;
  tabLabel: string;
  englishTitle: string;
  subtitle: string;
  dateLabel: string;
  body: string;
}

export type CaptionCategory = 'all' | 'love' | 'memories' | 'hope';

export interface CaptionItem {
  id: string;
  number: string;
  category: Exclude<CaptionCategory, 'all'>;
  categoryLabel: string;
  bangla: string;
  english: string;
}

export interface NewYearConfig {
  year: number;
  timezone: string;
  specialPersonName: string;
  nickname: string;
  senderName: string;
  language: string;
  backgroundMusic: string;
  backgroundMusicTitle?: string;
  memories: MemoryChapter[];
  photos: string[];
  loveLetter: string;
  secretMessage: string;
  finalMessage: string;
  anniversaryDate: string;
}

export const HERO_MOON_IMAGE = heroMidnightMoonImg;

export const DEFAULT_BACKGROUND_MUSIC = `${import.meta.env.BASE_URL}assets/aistudio/Arijit_Singh_-_Baaghi__Girl_I_Need_You__Lyrics__HD_MP3_160K__81fb6ddb.mp3`;

export const DEFAULT_LOVE_LETTER = `প্রিয় মানুষ,

জানো, সময় কত দ্রুত চলে যায়!

দেখতে দেখতে আরও একটা বছর শেষ হয়ে গেল। কত কথা, কত হাসি, কত অভিমান, কত না বলা অনুভূতি জমে রইল এই সময়ের মধ্যে।

হয়তো সবসময় তোমাকে বোঝাতে পারিনি, তোমার উপস্থিতি আমার কাছে কতটা মূল্যবান।

হয়তো প্রতিটি অনুভূতি ঠিকভাবে প্রকাশ করাও সম্ভব হয়নি।

কিন্তু কিছু মানুষ থাকে, যাদের কথা ভাবলে মনের ভেতর অদ্ভুত একটা শান্তি কাজ করে।

তুমি আমার কাছে তেমনই একজন।

আমি চাই না নতুন বছর শুধু ক্যালেন্ডারের একটি পরিবর্তন হয়ে আসুক।

আমি চাই, নতুন বছর আমাদের জীবনে আরও সুন্দর মুহূর্ত নিয়ে আসুক।

পুরোনো কষ্টগুলো একটু একটু করে মুছে যাক।

অভিমানগুলো ভালোবাসায় বদলে যাক।

আর আমাদের জীবনে যত সুন্দর অনুভূতি আছে, সেগুলো আরও গভীর হোক।

Happy New Year 2027, My Special Person.

অনেক মায়া, অনেক ভালোবাসা আর হৃদয়ের গভীর থেকে অনেক শুভকামনা রইল তোমার জন্য।

ইতি,
একজন মানুষ, যার কাছে তুমি ভীষণ বিশেষ। ❤️`;

export const DEFAULT_SECRET_MESSAGE = `জানো, নতুন বছরে আমার খুব বেশি কিছু চাওয়ার নেই।

শুধু চাই তুমি ভালো থাকো।

তোমার দিনগুলো সুন্দর হোক।

তোমার চোখে স্বপ্ন থাকুক, মনে শান্তি থাকুক।

আর কখনো যদি কোনো কারণে মন খারাপ হয়, মনে রেখো—তোমার অনুভূতিগুলোও গুরুত্বপূর্ণ।

তুমি শুধু একটি বছরের সুন্দর স্মৃতি নও।

তুমি আমার কাছে এমন একজন, যাকে ঘিরে নতুন বছরের অনেক সুন্দর শুভকামনা জমে আছে।`;

export const DEFAULT_FINAL_MESSAGE = `আরেকটা বছর আসবে, সময় আবার এগিয়ে যাবে।

হয়তো জীবনের অনেক কিছুই বদলে যাবে।

কিছু মানুষ কাছে আসবে, কিছু মানুষ দূরে চলে যাবে।

কিছু স্বপ্ন পূরণ হবে, কিছু স্বপ্ন অপেক্ষায় থাকবে।

কিন্তু আমার মন থেকে তোমার জন্য একটা চাওয়া কখনো বদলাবে না...

তুমি ভালো থেকো।

মন খুলে হাসো।

নিজের স্বপ্নগুলো পূরণ করো।

জীবনের প্রতিটি সুন্দর মুহূর্ত উপভোগ করো।

আর কখনো নিজেকে একা ভেবো না।

কারণ কিছু মানুষকে শুধু নতুন বছরের শুভেচ্ছা জানানো হয় না...

তাদের জন্য হৃদয়ের গভীর থেকে প্রার্থনাও করা হয়।

তুমি আমার কাছে ঠিক তেমনই একজন।

Happy New Year 2027, My Dearest Person. ❤️`;

export const newYearConfig: NewYearConfig = {
  year: 2027,
  timezone: 'Asia/Dhaka',
  specialPersonName: 'Your Special Person',
  nickname: 'My Love',
  senderName: 'Someone Who Cares Deeply',
  language: 'Bangla + English',
  backgroundMusic: DEFAULT_BACKGROUND_MUSIC,
  backgroundMusicTitle: 'Girl I Need You — Arijit Singh',
  anniversaryDate: '',
  photos: [
    dreamStargazingImg,
    dreamRainWalkImg,
    dreamWinterCoffeeImg,
    dreamSunsetHorizonImg,
    dreamLanternMemoriesImg,
  ],
  memories: [
    {
      index: '01',
      season: 'Chapter One · Reflection',
      banglaLine: 'এই বছরটা হয়তো সবসময় নিখুঁত ছিল না।',
      englishReflection: 'Not every day was effortless, yet even the quiet storms taught the heart how deeply it can feel.',
    },
    {
      index: '02',
      season: 'Chapter Two · Contrast',
      banglaLine: 'কিছু দিন ছিল হাসিতে ভরা, কিছু দিন ছিল অভিমানে।',
      englishReflection: 'Soft laughter and unspoken silences learned to live side by side, each leaving its own gentle warmth.',
    },
    {
      index: '03',
      season: 'Chapter Three · Warmth',
      banglaLine: 'কিছু মুহূর্ত ছিল ভীষণ সুন্দর, আবার কিছু মুহূর্ত আজও মনে পড়ে।',
      englishReflection: 'Certain ordinary evenings still glow like lanterns whenever the rest of the world grows quiet.',
    },
    {
      index: '04',
      season: 'Chapter Four · Quiet Truth',
      banglaLine: 'তবুও প্রতিটি দিনের ভেতর কিছু না কিছু অনুভূতি জমে আছে।',
      englishReflection: 'Nothing sincere was ever lost; passing time simply folded every small care deeper into the heart.',
    },
    {
      index: '05',
      season: 'Chapter Five · You',
      banglaLine: 'আর সেই অনুভূতিগুলোর মাঝে তুমি একটি সুন্দর নাম।',
      englishReflection: 'And woven softly through every page of 2026 is the unmistakable calm of knowing you.',
    },
  ],
  loveLetter: DEFAULT_LOVE_LETTER,
  secretMessage: DEFAULT_SECRET_MESSAGE,
  finalMessage: DEFAULT_FINAL_MESSAGE,
};

export const HEART_LETTERS: HeartLetterItem[] = [
  {
    id: 'main',
    number: '01',
    tabLabel: 'বছরের শেষ চিঠি',
    englishTitle: 'Before Midnight Arrives',
    subtitle: 'Midnight, December 2026',
    dateLabel: 'Letter I',
    body: DEFAULT_LOVE_LETTER,
  },
  {
    id: 'gratitude',
    number: '02',
    tabLabel: 'নিঃশব্দ কৃতজ্ঞতা',
    englishTitle: 'Quiet Gratitude for You',
    subtitle: 'For every calm moment you gave',
    dateLabel: 'Letter II',
    body: `প্রিয় মানুষ,

বছরের শেষ প্রান্তে দাঁড়িয়ে যদি একটি শব্দের কথা ভাবতে হয়, তবে আমার মনে শুধু একটিই শব্দ আসে—ধন্যবাদ।

ধন্যবাদ, কোনো কারণ ছাড়াই আমার দিনগুলো একটু হালকা করে দেওয়ার জন্য।
ধন্যবাদ, ছোট ছোট কথায় হঠাৎ মন ভালো করে দেওয়ার জন্য।
ধন্যবাদ, তোমার হাসি দিয়ে এমন কিছু মুহূর্ত তৈরি করার জন্য, যেগুলো হয়তো তুমি নিজেও জানো না আমার কাছে কতটা মূল্যবান।

পৃথিবীতে অনেক মানুষ থাকে, যারা কেবল সময় কাটিয়ে চলে যায়।
আর খুব অল্প কিছু মানুষ থাকে, যারা সময়কে স্মৃতিতে বদলে দেয়।

২০২৬ সালে আমার কাছে সেই অল্প মানুষদের একজন ছিলে তুমি।

হয়তো কখনো সবটা মুখে বলা হয়নি, কিন্তু তোমার উপস্থিতির প্রতিটি ছোট চিহ্ন আমি ভীষণ যত্নে মনে রেখেছি।

ইতি,
চিরকৃতজ্ঞ এক মন।`,
  },
  {
    id: 'unspoken',
    number: '03',
    tabLabel: 'না বলা কথা',
    englishTitle: 'Words Behind a Smile',
    subtitle: 'Everything left gently unsaid',
    dateLabel: 'Letter III',
    body: `জানো,

কিছু অনুভূতি আছে, যেগুলো বারবার বললেও ফুরায় না—আবার কখনো কখনো একেবারেই বলা হয়ে ওঠে না।

আমি যখন চুপচাপ থাকি, তখনও মনের ভেতর অনেক কথা তোমার জন্য জমে থাকে।
কখনো ভাবি, আজকের আকাশটা ভীষণ সুন্দর—তোমারও নিশ্চয়ই ভালো লাগত।
কখনো কোনো প্রিয় গান শুনতে শুনতে হঠাৎ তোমার কথা মনে পড়ে যায়, আর অজান্তেই মুখে একটা ছোট্ট হাসি ফুটে ওঠে।

আমি জানি না, সময় আমাদের কোন পথে নিয়ে যাবে।
কিন্তু এটুকু জানি—কিছু মানুষকে ভালো লাগার জন্য কোনো বড় কারণের প্রয়োজন হয় না।

শুধু তারা পাশে থাকলে, কিংবা দূরে থেকেও ভালো থাকলে, মনটা অদ্ভুত রকমের শান্ত হয়ে যায়।

আমার এই না বলা অনুভূতিগুলো কখনো ভারী নয়—এগুলো শুধুই তোমাকে ঘিরে জমে থাকা নরম মায়া।`,
  },
  {
    id: 'promise-2027',
    number: '04',
    tabLabel: '২০২৭-এর প্রতিশ্রুতি',
    englishTitle: 'A Soft Promise for 2027',
    subtitle: 'Stepping into the new dawn together',
    dateLabel: 'Letter IV',
    body: `প্রিয়,

২০২৭-এ পা রাখার আগে আমি তোমাকে কোনো বড় প্রতিশ্রুতি দিতে চাই না, যেটা কেবল শুনতে সুন্দর লাগে।

আমি শুধু চাই, তোমার কঠিন দিনে পাশে দাঁড়ানোর মতো একটুখানি ভরসা হয়ে থাকতে।
আমি চাই, তোমার প্রতিটি আনন্দের খবরে সবচেয়ে আন্তরিকভাবে হাসতে।
আমি চাই, যদি কখনো মন ভারী হয়ে যায়, তাহলে তোমার কথাগুলো চুপচাপ শুনে যাওয়ার মতো একটা শান্ত জায়গা হয়ে থাকতে।

নতুন বছর আসবে, আবার নতুন সূর্য উঠবে, ব্যস্ততাও হয়তো বাড়বে।
তবুও আমার চাওয়াগুলো ভীষণ সহজ—

তুমি নিজের যত্ন নিও।
নিজের স্বপ্নগুলোর হাত ছেড়ো না।
আর মনে রেখো, দূরে হোক বা কাছে—এই নতুন বছরেও কারও প্রার্থনায় তুমি সবসময় ভীষণ যত্নে থাকবে।

Happy New Year 2027—এক নতুন ভোর, আর আরও সুন্দর কিছু গল্পের অপেক্ষায়।`,
  },
];

export const POETIC_CAPTIONS: CaptionItem[] = [
  {
    id: 'c1',
    number: '01',
    category: 'love',
    categoryLabel: 'Love',
    bangla: 'নতুন বছর বদলাক ক্যালেন্ডারের পাতায়, আমার মনের জায়গায় তুমি আজও প্রথম দিনের মতোই।',
    english: 'Let the calendar turn its pages; in my heart, you still feel like the very first day.',
  },
  {
    id: 'c2',
    number: '02',
    category: 'love',
    categoryLabel: 'Love',
    bangla: 'কিছু মানুষকে প্রতিদিন দেখতে হয় না, শুধু মনে থাকলেই মনটা ভীষণ শান্ত হয়ে যায়।',
    english: 'Some people do not need to be seen every day—simply remembering them brings quiet peace.',
  },
  {
    id: 'c3',
    number: '03',
    category: 'memories',
    categoryLabel: 'Memories',
    bangla: '২০২৬-এর সব স্মৃতি হয়তো ছবি হয়ে নেই, কিন্তু সবচেয়ে সুন্দরগুলো আজও মনে জমে আছে।',
    english: 'Not every moment of 2026 became a photograph, yet the finest ones still live warmly inside me.',
  },
  {
    id: 'c4',
    number: '04',
    category: 'hope',
    categoryLabel: '2027 Hope',
    bangla: 'নতুন বছরে খুব বেশি কিছু চাই না—শুধু তোমার হাসিটা অটুট থাকুক, আর দিনগুলো হোক নরম আলোয় ভরা।',
    english: 'I ask little of 2027—only that your smile stays effortless and your days glow gently.',
  },
  {
    id: 'c5',
    number: '05',
    category: 'love',
    categoryLabel: 'Love',
    bangla: 'তোমাকে ঘিরে আমার অনুভূতিগুলো কোনো শব্দের অপেক্ষায় থাকে না; নীরবতাতেও সেগুলো ভীষণ সত্য।',
    english: 'What I feel for you never waits for the right words; even in silence, it stays unmistakably true.',
  },
  {
    id: 'c6',
    number: '06',
    category: 'memories',
    categoryLabel: 'Memories',
    bangla: 'হাসি আর অভিমানের মাঝখানেই কেটে গেল একটা বছর, তবুও সবচেয়ে প্রিয় নামটা বদলায়নি।',
    english: 'A year passed between laughter and quiet misunderstandings, yet my favorite name never changed.',
  },
  {
    id: 'c7',
    number: '07',
    category: 'hope',
    categoryLabel: '2027 Hope',
    bangla: 'পুরোনো ক্লান্তিগুলো রেখে এসো ২০২৬-এর শেষ রাতে; ২০২৭ শুরু হোক নতুন আশা আর শান্ত হৃদয়ে।',
    english: 'Leave the old weariness with the last night of 2026; step into 2027 lighter and deeply loved.',
  },
  {
    id: 'c8',
    number: '08',
    category: 'love',
    categoryLabel: 'Love',
    bangla: 'হাজার মানুষের ভিড়েও কিছু মানুষ কেবল একটি শান্ত দৃষ্টি দিয়েই পুরো পৃথিবী বদলে দেয়।',
    english: 'In a crowded world, one gentle presence is enough to make everything suddenly feel softer.',
  },
  {
    id: 'c9',
    number: '09',
    category: 'memories',
    categoryLabel: 'Memories',
    bangla: 'সময় অনেক কিছু মুছে দেয় ঠিকই, কিন্তু মন থেকে করা প্রার্থনা আর খাঁটি মায়া কখনো মুছতে পারে না।',
    english: 'Time erases many things, yet it can never touch a sincere prayer or genuine tenderness.',
  },
  {
    id: 'c10',
    number: '10',
    category: 'hope',
    categoryLabel: '2027 Hope',
    bangla: '২০২৭ হোক তোমার স্বপ্নগুলোর ডানা মেলার বছর—যেখানে প্রতিটি সকাল শুরু হবে স্বস্তির নিঃশ্বাসে।',
    english: 'May 2027 be the year your quietest dreams unfold, and every morning begins with calm breath.',
  },
  {
    id: 'c11',
    number: '11',
    category: 'love',
    categoryLabel: 'Love',
    bangla: 'তোমাকে ভালোবাসা মানে কোনো বড় ঘোষণা নয়; মানে প্রতিদিন নীরবে তোমার ভালো থাকার দোয়া করা।',
    english: 'Caring for you is not a loud declaration—it is quietly wishing you peace every single day.',
  },
  {
    id: 'c12',
    number: '12',
    category: 'hope',
    categoryLabel: '2027 Hope',
    bangla: 'একটি নতুন সূর্য, নতুন গল্প, আর পুরোনো সেই সুন্দর অনুভূতি—চলো, ২০২৭-কে ভালোবাসায় বরণ করি।',
    english: 'A new sunrise, new stories, and one timeless feeling—here is to welcoming 2027 with grace.',
  },
];

export const TWELVE_MONTH_FEELINGS: MonthFeeling[] = [
  {
    number: '01',
    month: 'January',
    banglaTitle: 'নতুন শুরু।',
    englishSubtitle: 'A gentle beginning',
    message:
      'নতুন বছরের প্রথম সকালটার মতোই তুমি। কুয়াশার ভেতর একটুখানি উষ্ণ রোদের মতো, যে কোনো শুরুকে সুন্দর করে দেয়। এই জানুয়ারিতে তোমার প্রতিটি দিন হোক শান্ত আর আশায় ভরা।',
    closingLine: 'Every fresh page feels lighter with you in mind.',
  },
  {
    number: '02',
    month: 'February',
    banglaTitle: 'ভালোবাসার উষ্ণতা।',
    englishSubtitle: 'Warmth of affection',
    message:
      'শীতের শেষ বিকেলে যেমন একটুখানি উষ্ণতা ভালো লাগে, ঠিক তেমনই কিছু মানুষের উপস্থিতি মনটাকে নরম করে রাখে। বেশি কথা নয়, শুধু মনের ভেতরের নিঃশব্দ মায়াটুকুই থাক।',
    closingLine: 'True warmth never needs to shout to be felt.',
  },
  {
    number: '03',
    month: 'March',
    banglaTitle: 'নতুন স্বপ্ন।',
    englishSubtitle: 'New dreams unfolding',
    message:
      'তোমার চোখে যে স্বপ্নগুলো আজ ঘুম ভেঙে জেগে উঠছে, আমি চাই সেগুলোর প্রতিটি যেন সত্যি হওয়ার সাহস পায়। নিজের ওপর বিশ্বাস রেখো—তোমার পথটা সুন্দর হবেই।',
    closingLine: 'May every quiet ambition find its golden sky.',
  },
  {
    number: '04',
    month: 'April',
    banglaTitle: 'ছোট ছোট আনন্দ।',
    englishSubtitle: 'Little moments of joy',
    message:
      'জীবনের সবচেয়ে সুন্দর স্মৃতিগুলো বড় কোনো উৎসবে নয়, বরং ছোট ছোট হাসি আর হঠাৎ পাওয়া ভালো লাগার মুহূর্তেই জমে থাকে। তোমার দিনগুলো ভরে থাক সেই ছোট আনন্দে।',
    closingLine: 'It is always the smallest smiles that stay the longest.',
  },
  {
    number: '05',
    month: 'May',
    banglaTitle: 'মায়ার গল্প।',
    englishSubtitle: 'Stories of tenderness',
    message:
      'কিছু সম্পর্ক বা অনুভূতির কোনো নাম দিতে হয় না। শুধু মনে হয়, মানুষটা পাশে থাকলে পৃথিবীটা একটু বেশি শান্ত হয়ে যায়। মে মাসের এই গল্পটা ঠিক তেমনই মায়াময়।',
    closingLine: 'Some bonds are written in care, not in definitions.',
  },
  {
    number: '06',
    month: 'June',
    banglaTitle: 'অনুভূতির গভীরতা।',
    englishSubtitle: 'Depth of feeling',
    message:
      'শব্দের বাইরেও একটা ভাষা আছে, যেটা শুধু মন বুঝতে পারে। অনেক সময় সবটা বলা হয় না, তবুও গভীর থেকে অনেক শুভকামনা জমে থাকে তোমার জন্য।',
    closingLine: 'What the heart holds deepest is rarely spoken all at once.',
  },
  {
    number: '07',
    month: 'July',
    banglaTitle: 'বৃষ্টিভেজা স্মৃতি।',
    englishSubtitle: 'Rain-washed memories',
    message:
      'জুলাইয়ের প্রথম বৃষ্টির গন্ধ যেমন হঠাৎ পুরোনো কোনো সুন্দর দিনের কথা মনে করিয়ে দেয়, তেমনই কিছু মুহূর্ত কখনো পুরোনো হয় না। মন খারাপ হলে এক কাপ চা আর শান্ত বৃষ্টিই সঙ্গী হোক।',
    closingLine: 'Soft rain remembers the songs we hummed quietly.',
  },
  {
    number: '08',
    month: 'August',
    banglaTitle: 'পাশে থাকার প্রতিশ্রুতি।',
    englishSubtitle: 'A quiet promise to stay',
    message:
      'সব সময় সব সমাধান দেওয়া যায় না, কিন্তু কঠিন সময়ে কারও পাশে চুপচাপ থাকাটা অনেক বড় শক্তি। জীবনে যত পরিবর্তনই আসুক, আমার শুভকামনা সবসময় তোমার পাশেই থাকবে।',
    closingLine: 'Steady presence is the rarest kind of kindness.',
  },
  {
    number: '09',
    month: 'September',
    banglaTitle: 'সুন্দর অপেক্ষা।',
    englishSubtitle: 'Beautiful patience',
    message:
      'সব সুন্দর জিনিস একটু সময় নিয়েই আসে। তাড়াহুড়োর পৃথিবীতে কিছু অপেক্ষা আসলে খুব মধুর হয়—ঠিক শরতের আকাশে সাদা মেঘ ভেসে থাকার মতো।',
    closingLine: 'The finest chapters arrive when the heart is ready.',
  },
  {
    number: '10',
    month: 'October',
    banglaTitle: 'রঙিন মুহূর্ত।',
    englishSubtitle: 'Colors of twilight',
    message:
      'অক্টোবরের নরম আলোয় যেমন প্রতিটি বিকেল একটু বেশি সুন্দর দেখায়, আমি চাই তোমার জীবনও তেমনই রঙিন আর উজ্জ্বল হয়ে উঠুক। পুরোনো ক্লান্তিগুলো ঝরে যাক।',
    closingLine: 'May your evenings glow with rose and champagne gold.',
  },
  {
    number: '11',
    month: 'November',
    banglaTitle: 'কৃতজ্ঞতা।',
    englishSubtitle: 'Gratitude for you',
    message:
      'বছরটা শেষ হওয়ার আগে শুধু একটা কথাই মনে আসে—ধন্যবাদ। তোমার হাসির জন্য, তোমার কথার জন্য, আর আমার এই সময়ের গল্পে এত সুন্দর একটা অধ্যায় হয়ে থাকার জন্য।',
    closingLine: 'Thank you for turning ordinary days into keepsakes.',
  },
  {
    number: '12',
    month: 'December',
    banglaTitle: 'আরেকটি বছরের স্মৃতি।',
    englishSubtitle: 'Another year remembered',
    message:
      'বছরের শেষ পাতায় এসে পেছনে তাকালে মনটা একটু ভারী হয়, আবার একই সাথে শান্তিও লাগে। কারণ সময় যতই এগিয়ে যাক, সুন্দর অনুভূতিগুলো কখনো শেষ হয় না।',
    closingLine: 'December closes the book, never the feeling inside it.',
  },
];

export const WISHES_2027: WishItem[] = [
  {
    number: '01',
    banglaWish: 'তোমার প্রতিটি সকাল সুন্দর হোক।',
    englishNote: 'Gentle light, calm thoughts, and unhurried mornings.',
  },
  {
    number: '02',
    banglaWish: 'তোমার মুখের হাসিটা কখনো হারিয়ে না যাক।',
    englishNote: 'The kind of smile that reaches your eyes without effort.',
  },
  {
    number: '03',
    banglaWish: 'তোমার সব স্বপ্ন পূরণের পথ সহজ হোক।',
    englishNote: 'Open doors and steady grace for everything you hope for.',
  },
  {
    number: '04',
    banglaWish: 'জীবনের কঠিন সময়গুলোতে তুমি সাহস খুঁজে পাও।',
    englishNote: 'Quiet strength on days the wind blows a little stronger.',
  },
  {
    number: '05',
    banglaWish: 'তোমার জীবনে শান্তি, আনন্দ আর ভালোবাসা ভরে উঠুক।',
    englishNote: 'Peace that stays even long after the celebration fades.',
  },
  {
    number: '06',
    banglaWish: 'তোমার প্রতিটি ছোট সাফল্যও বড় আনন্দ হয়ে আসুক।',
    englishNote: 'Every quiet victory deserves to be celebrated deeply.',
  },
  {
    number: '07',
    banglaWish: 'তুমি সবসময় নিজের মতো করে সুন্দর থেকো।',
    englishNote: 'Never lose the warmth and authenticity that makes you, you.',
  },
  {
    number: '08',
    banglaWish: 'নতুন বছর তোমাকে তোমার প্রাপ্য সুখটুকু ফিরিয়ে দিক।',
    englishNote: 'May 2027 return every ounce of kindness you have given.',
  },
];

export const DREAMS_2027: DreamItem[] = [
  {
    id: 'stars',
    title: 'Watching the stars together',
    banglaCaption: 'একসাথে তারা দেখা',
    description: 'Quiet hills, warm silence, and a sky wide enough for every unspoken wish we carry into 2027.',
    quote: 'চুপচাপ আকাশের নিচে বসে থাকার মাঝেও অদ্ভুত সুন্দর এক কথোপকথন থাকে।',
    image: dreamStargazingImg,
  },
  {
    id: 'rain',
    title: 'Walking under the rain',
    banglaCaption: 'বৃষ্টিভেজা সন্ধ্যায় হাঁটা',
    description: 'Slow footsteps beneath golden streetlamps, listening to soft raindrops turn the whole night poetic.',
    quote: 'একটুখানি বৃষ্টি আর তোমার সাথে নিঃশব্দ পথচলা—এর চেয়ে সুন্দর সন্ধ্যা আর কী হতে পারে।',
    image: dreamRainWalkImg,
  },
  {
    id: 'coffee',
    title: 'Sharing coffee on a winter morning',
    banglaCaption: 'শীতের সকালে একসাথে কফি',
    description: 'Two warm mugs, curling steam in the dawn light, and unhurried conversations before the day wakes.',
    quote: 'কুয়াশাঘেরা সকালে এক কাপ গরম কফি আর তোমার হাসি—দিন শুরু করার সেরা উপহার।',
    image: dreamWinterCoffeeImg,
  },
  {
    id: 'sunsets',
    title: 'Enjoying beautiful sunsets',
    banglaCaption: 'নরম গোধূলির রঙ',
    description: 'Pausing at the edge of evening to watch burgundy, rose, and champagne light melt into stillness.',
    quote: 'সূর্যাস্তের নরম আলোয় মনে হয়, দিন শেষ হলেও কিছু অনুভূতির আলো কখনো নিভে না।',
    image: dreamSunsetHorizonImg,
  },
  {
    id: 'memories',
    title: 'Creating unforgettable memories',
    banglaCaption: 'ভুলে না যাওয়ার মতো স্মৃতি',
    description: 'Moments like rising sky lanterns—luminous, unforced, and impossible for passing time to dim.',
    quote: 'সবচেয়ে দামি স্মৃতিগুলো সাজিয়ে রাখতে হয় না—ওগুলো নিজের মতো করে মনে আলো জ্বালিয়ে রাখে।',
    image: dreamLanternMemoriesImg,
  },
  {
    id: 'laughter',
    title: 'Laughing over silly little things',
    banglaCaption: 'ছোট ছোট কারণে মন খুলে হাসা',
    description: 'Those spontaneous jokes and lighthearted glances that make even the simplest day feel unforgettable.',
    quote: 'অকারণ হাসির মুহূর্তগুলোই আসলে জীবনের সবচেয়ে সত্যি আর মধুর অধ্যায়।',
    illustrationType: 'laughter',
  },
  {
    id: 'support',
    title: 'Supporting each other’s dreams',
    banglaCaption: 'একে অন্যের স্বপ্নে পাশে থাকা',
    description: 'Offering quiet encouragement, steady faith, and genuine pride as every new chapter unfolds.',
    quote: 'পাশে থাকার আসল মানে হলো—তোমার স্বপ্নটাকেও আমার মতো করে বিশ্বাস করা।',
    illustrationType: 'dreams',
  },
];

export const MAIN_EMOTIONAL_QUOTE =
  '২০২৬ শেষ হয়ে যাচ্ছে, সময়ের সাথে হয়তো অনেক কিছু বদলে যাবে। কিন্তু কিছু অনুভূতি কখনো পুরোনো হয় না। নতুন বছর আসবে, নতুন দিন আসবে, নতুন গল্প তৈরি হবে। তবুও মনের গভীরে কিছু মানুষ সবসময় একই রকম বিশেষ থেকে যায়।';
