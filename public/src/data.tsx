// ============================================================
// Bill — content & types (single page, editorial)
// ============================================================

interface Feature { no: string; title: string; body: string; }
interface HowStep { title: string; body: string; duck: string; }
interface FaqItem { q: string; a: string; }
interface Story { group: string; meta: string; react: string; quote: string; highlight: string; metric: string; metricLabel: string; stars: number; }

// ---- iMessage model ----
interface Person { name: string; color?: string; duck?: boolean; }
interface RcptRow { name: string; amount: string; sign: 'pos' | 'neg' | 'flat'; }
interface ChatLine {
  kind: 'date' | 'msg' | 'typing' | 'receipt';
  side?: 'in' | 'out';
  from?: Person;
  text?: string;
  receipt?: { title: string; rows: RcptRow[] };
}
interface ChatMeta { name: string; sub: string; avatars: Person[]; }

const ADDR = 'bill@bill.com';

// people
const BILL: Person = { name: 'Bill', duck: true };
const MAYA: Person = { name: 'Maya', color: '#E0567A' };
const LEO: Person = { name: 'Leo', color: '#33946A' };
const SAM: Person = { name: 'Sam', color: '#7A5AE0' };
const MARCUS: Person = { name: 'Marcus', color: '#1F9BB0' };

// ---- features (rendered as an editorial index, NOT an icon grid) ----
const FEATURES: Feature[] = [
  { no: '01', title: 'Just say it like you would', body: 'No forms, no categories. Type \u201cdinner was $120, I paid, split 4 ways\u201d and Bill takes it from there.' },
  { no: '02', title: 'It checks before it logs', body: 'Bill never guesses. It clarifies the fuzzy parts, reads it back, and waits for your \u201cyep.\u201d' },
  { no: '03', title: 'The tab, whenever you want it', body: 'Say \u201cshow the bill\u201d and Bill drops the full breakdown \u2014 who owes who, sorted in seconds.' },
  { no: '04', title: 'The whole group, one tab', body: 'Anyone in the chat can add things. Bill keeps a single tab that stays in sync for everybody.' },
];

const HOW_STEPS: HowStep[] = [
  { title: 'Add bill@bill.com to the group', body: 'Open your group, tap the people up top, add Bill as a contact. No app, no account \u2014 it just shows up in the chat.', duck: 'duck-wave' },
  { title: 'Text an expense like normal', body: '\u201cUber was $45, I paid, split with everyone.\u201d Amount, who paid, and the split all in one regular sentence.', duck: 'duck-rotate-01' },
  { title: 'Answer if Bill asks', body: 'If something\u2019s unclear \u2014 split evenly or by item? who\u2019s in? \u2014 Bill asks instead of assuming. One tap usually does it.', duck: 'duck-think' },
  { title: 'Say \u201cyep\u201d to confirm', body: 'Bill reads the expense back: amount, payer, who owes what. You confirm, it logs. Nothing hits the tab until you do.', duck: 'duck-rotate-02' },
  { title: 'Ask \u201cshow the bill\u201d anytime', body: 'Want the running total? Just ask. Bill posts a clean breakdown so the whole group\u2019s on the same page.', duck: 'duck-celebrate' },
];

const FAQ: FaqItem[] = [
  { q: 'Do I need to download an app?', a: 'Nope. Bill lives entirely in iMessage. You add bill@bill.com to a group chat the same way you\u2019d add a friend \u2014 no app store, no install, no account setup.' },
  { q: 'Does Bill read our old messages?', a: 'No. Bill only sees messages sent after it\u2019s added, and it only acts on the ones clearly about an expense or that tag it directly. Your group chaos stays your group chaos.' },
  { q: 'Can I undo or fix something?', a: 'Always. Just tell Bill \u2014 \u201cactually that was $40\u201d or \u201cremove the Uber.\u201d It updates the tab and shows the corrected balance. Nothing is ever locked in.' },
  { q: 'What if Bill gets it wrong?', a: 'It asks before logging, so a misread gets caught before it touches anyone\u2019s balance. If the read-back looks off, just correct it in plain words.' },
  { q: 'Can I use Bill in more than one group?', a: 'Yep. Roommates chat, ski-trip chat, dinner-club chat \u2014 each keeps its own private tab. Bill never mixes balances between groups.' },
  { q: 'How does everyone settle up?', a: 'Bill tracks who owes who and shows the simplest way to square up. When someone pays, just tell Bill and it clears that balance.' },
];

const STORIES: Story[] = [
  { group: 'Apt 4B', meta: 'roommates \u00b7 4 people', react: 'duck-relieved',
    quote: 'Rent, groceries, the wifi bill \u2014 it all just lands in the chat now. We stopped having the awkward you-still-owe-me talk entirely.',
    highlight: 'stopped having the awkward you-still-owe-me talk',
    metric: '6 weeks', metricLabel: 'settled up, running', stars: 5 },
  { group: 'Tahoe or Bust', meta: 'ski trip \u00b7 7 people', react: 'duck-proud',
    quote: 'Lift tickets, the cabin, gas, the giant grocery run. Bill logged all of it from the group chat while we were actually skiing.',
    highlight: 'while we were actually skiing',
    metric: '23', metricLabel: 'expenses in 4 days', stars: 5 },
  { group: 'Thursday Supper Club', meta: 'dinner crew \u00b7 5 people', react: 'duck-celebrate',
    quote: 'Whoever books the table just tells Bill the total and it splits it. No more one person fronting $300 and chasing everyone for weeks.',
    highlight: 'No more one person fronting $300',
    metric: '0', metricLabel: 'finance apps opened', stars: 5 },
  { group: 'Lisbon Crew', meta: 'weekend trip \u00b7 6 people', react: 'duck-chill',
    quote: 'Different currency, tiny expenses everywhere, everyone paying for random stuff. By the flight home the tab was already even.',
    highlight: 'the tab was already even',
    metric: 'even', metricLabel: 'before the flight home', stars: 5 },
];

// ---- iMessage conversations ----
const HERO_META: ChatMeta = { name: 'Apt 4B \uD83C\uDFE0', sub: 'you, Maya, Leo, Sam, Bill', avatars: [MAYA, BILL, LEO] };
const HERO_CHAT: ChatLine[] = [
  { kind: 'date', text: 'Today 7:42 PM' },
  { kind: 'msg', side: 'out', text: 'dinner was $120, I paid, split 4 ways' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Got it \u2014 $120 dinner, you paid. Split evenly across all 4 of you? That\u2019s $30 each.' },
  { kind: 'msg', side: 'out', text: 'yep' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Logged \u2705  Maya, Leo & Sam each owe you $30.' },
];

const FULL_META: ChatMeta = { name: 'Lisbon Crew \u2708\uFE0F', sub: 'you, Marcus, Tom, Dani, Bill', avatars: [MARCUS, BILL, MAYA] };
const FULL_CHAT: ChatLine[] = [
  { kind: 'date', text: 'Today 2:14 PM' },
  { kind: 'msg', side: 'out', text: 'Uber to the airport was $45, I paid' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Nice \u2014 split with everyone in the group (all 4 of you), or just some people?' },
  { kind: 'msg', side: 'out', text: 'everyone' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Got it: $45 Uber, you paid, split 4 ways = $11.25 each. Want me to log it?' },
  { kind: 'msg', side: 'out', text: 'yes please' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Done \u2705  Added it to the trip tab.' },
  { kind: 'msg', side: 'in', from: MARCUS, text: 'i grabbed the groceries btw, $82 \uD83D\uDED2' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Thanks Marcus \u2014 $82 groceries, split 4 ways = $20.50 each. Confirm?' },
  { kind: 'msg', side: 'in', from: MARCUS, text: 'yep' },
  { kind: 'msg', side: 'in', from: BILL, text: 'Logged. say \u201cshow the bill\u201d anytime for the full tab \uD83E\uDDFE' },
  { kind: 'msg', side: 'out', text: 'show the bill' },
  { kind: 'receipt', side: 'in', from: BILL, receipt: {
    title: 'Lisbon Crew \u00b7 the tab',
    rows: [
      { name: 'Marcus is owed', amount: '+$61.50', sign: 'pos' },
      { name: 'You\u2019re owed', amount: '+$33.75', sign: 'pos' },
      { name: 'Tom owes', amount: '\u2212$47.75', sign: 'neg' },
      { name: 'Dani owes', amount: '\u2212$47.50', sign: 'neg' },
    ],
  } },
];
