export type Greeting = {
  g: string;
  lang: string;
  place: string;
  pron: string;
  note: string;
};

export const GREETINGS: Greeting[] = [
  { g: "Hola", lang: "Spanish", place: "Spain & LatAm", pron: "OH-lah", note: "Default setting. Works virtually everywhere." },
  { g: "Bonjour", lang: "French", place: "France", pron: "bohn-ZHOOR", note: "Say it fast and they assume you're joking." },
  { g: "Ciao", lang: "Italian", place: "Italy", pron: "CHOW", note: "Also means goodbye. A multitasker." },
  { g: "Hallo", lang: "German", place: "Germany", pron: "HAH-loh", note: "Efficient. Delivered in 0.8 seconds flat." },
  { g: "你好", lang: "Mandarin", place: "China", pron: "nǐ hǎo", note: "Literally 'you good.' Strong opening line." },
  { g: "こんにちは", lang: "Japanese", place: "Japan", pron: "kon-ni-chi-wa", note: "The full form. Maximum respect." },
  { g: "Привет", lang: "Russian", place: "Russia", pron: "pree-VYET", note: "Warm and blunt. Do not add O's." },
  { g: "Olá", lang: "Portuguese", place: "Brazil", pron: "oh-LAH", note: "Ships with a hand wave included." },
  { g: "Hej", lang: "Swedish", place: "Sweden", pron: "hAY", note: "Two letters of hello. Scandinavian efficiency." },
  { g: "Merhaba", lang: "Turkish", place: "Türkiye", pron: "mair-HAH-bah", note: "Three syllables of pure welcome." },
  { g: "Sawubona", lang: "Zulu", place: "South Africa", pron: "sah-woo-BOH-nah", note: "Means 'I see you.' The best one on this page." },
  { g: "Habari", lang: "Swahili", place: "East Africa", pron: "hah-BAH-ree", note: "Formally 'how are you.' Casual power." },
  { g: "Namaste", lang: "Hindi", place: "India", pron: "nah-muh-STEH", note: "Carries a small bow inside the vowels." },
  { g: "Xin chào", lang: "Vietnamese", place: "Vietnam", pron: "sin CHOW", note: "Two words, one warm tone, zero formalities." },
  { g: "Yassas", lang: "Greek", place: "Greece", pron: "yah-SAS", note: "Also means thanks. Doubles as a thank-you." },
  { g: "Szia", lang: "Hungarian", place: "Hungary", pron: "SEE-yah", note: "The Hungarian way of winking at you." },
];

export const YO_FLAVOR = ["YO", "YOO", "HEY", "HEYY", "CIAO", "HEJA", "HALLO", "SUP", "SALUT"];

export const SCRAMBLE_WORDS = ["YO", "YOO", "CIAO", "SALUT", "HALLO", "HEJ", "YO!"];

export const MARQUEE_ROW_A = [
  "YO", "CIAO", "SALUT", "HALLO", "你好", "OLA", "HEJ", "MERHABA",
  "NAMAStE", "SAWUBONA", "HABARI", "HOLA", "BONJOUR", "YOOO",
];

export const MARQUEE_ROW_B = [
  "YOO", "HEYYY", "SZNIA", "Привет", "HELLO", "YOOOO", "こんにちは", "YASSAS",
  "SHALOM", "HEJA", "HI", "SUP", "YOOOOO", "XIN CHÀO",
];

export const STATS = [
  { n: "1.2B", l: "yos exchanged daily (est.)" },
  { n: "0.4s", l: "median yo duration" },
  { n: "26", l: "languages with an official yo" },
  { n: "0", l: "times it has been a noun" },
];

export type AnatomyBlock = { no: string; title: string; body: string };

export const ANATOMY: AnatomyBlock[] = [
  {
    no: "01",
    title: "ORIGIN",
    body: "Born in the 1970s surf-and-skate scene, carried into the mainstream by '90s hip-hop, and quietly installed as the world's default hello ever since. No inventor. No committee. It just arrived, like it always had.",
  },
  {
    no: "02",
    title: "PHONETICS",
    body: "/JOʊ/ — one consonant, one diphthong, one breath. The shortest greeting in any major language family. It contains a vowel, which, scientifically, makes it 40% harder to say while lying down.",
  },
  {
    no: "03",
    title: "ESCALATION",
    body: "The trailing O is the only dial the yo has, and it's a master dial. Length encodes intensity. Distance. Love. Emergencies. You do not add punctuation. You add O's.",
  },
  {
    no: "04",
    title: "GRAMMAR",
    body: "An interjection. Always. It is never a noun, never a verb, never a question — though asked the way it is, 'yo…?' it functions as one. Linguists have filed 14 petitions. None were heard.",
  },
  {
    no: "05",
    title: "REGISTER",
    body: "Capitalized 'YO' is a command. Lowercase 'yo' is a chill. A yo with a period is, against all probability, formal. A yo with a question mark is the most polite version of 'are you alive' on Earth.",
  },
];

export const O_METER = [
  { o: "YO", label: "casual, same room" },
  { o: "YOO", label: "calling someone over" },
  { o: "YOOO", label: "across the street" },
  { o: "YOOOO", label: "across the room (the good kind)" },
  { o: "YOOOOO", label: "emergency / pure joy" },
];

export const RULES = [
  { t: "One yo per stranger.", d: "Two is a conversation. Three is a dare. Know the difference before you open your mouth." },
  { t: "Never yo back a yo over a shared meal.", d: "Food is neutral territory. Your yo is a border crossing. Wait for the fork to stop." },
  { t: "Match or escalate. Never match.", d: "They give you YO, you give back YOO or stay silent. Matching the exact length is how fights start." },
  { t: "A trailing O is a commitment.", d: "Once you say YOOOO you are contractually a friendly person for the rest of the day. Budget accordingly." },
  { t: "If they say 'heyyy', your yo is dead.", d: "The four-vowel hello outranks everything. Lower your volume and admire." },
  { t: "The last yo of the day goes to the helper.", d: "Cashier. Barista. The person who held the door. This one is not optional." },
];

export function todLabel(h: number): string {
  if (h >= 5 && h < 11) return "MORNING YOS — licensed";
  if (h < 14) return "MIDDAY YOS — peak traffic";
  if (h < 18) return "AFTERNOON YOS — steady";
  if (h < 22) return "EVENING YOS — long O's allowed";
  return "MIDNIGHT YOS — unlicensed operation";
}
