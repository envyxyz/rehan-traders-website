/**
 * All site copy. Components import from here; no user-facing strings live in components.
 * Sources: PRODUCT.md, ../growth/Documents/Business Profile.html, Adnan's answers in docs/PRD.md §11.
 * Anything marked `TODO(adnan): confirm` must be resolved before launch: grep for it.
 * The repair pages, reviews, booking and quote copy live in content-large.ts, so they are not in every page's first load.
 */

export type PriceMode = "from" | "quote"

/** A link inside a sentence of copy: `phrase` is part of that sentence, `href` where it goes. Set by `Linked` (typography.tsx); the copy stays plain text. */
export type InlineLink = { phrase: string; href: string }
/** The money page: linked from copy on other pages. */
export const touchGlassHref = "/repairs/touch-glass-replacement"

/** One-line switch. Adnan chose "Get a quote" (PRD §11 q3). */
export const priceMode: PriceMode = "quote"

export const price = {
  from: (rs: number) => `From Rs ${rs.toLocaleString("en-PK")}`,
} as const

/** Copied from the Google listing, with reviews.asOf in content-large.ts. */
export const googleRating = 4.9

const phoneDial = "+923058874839"

export const site = {
  name: "Rehan Traders",
  /** Brand descriptor from the logo lockup (../growth/Brand/DESIGN.md). */
  descriptor: "Mobile & Tab Repair Lab",
  /** The name on the Google listing (Adnan, 31 Oct 2026). Schema alternateName, so search ties the two together. */
  googleName: "Rehan Traders & Mobile Repairing Shop",
  url: "https://rehanmobiletraders.com",
  entity:
    "Rehan Traders is a phone and tablet repair lab at Shop G-88, Ground Floor, Hafeez Center, Gulberg III, Lahore.",
  founded: 2010, // opened 2 Feb 2010, the Google Business Profile opening date (Ameer, 15 Nov 2026); replaces 2009 from PRD §11 q12
  opened: "2010-02-02",
  phone: { display: "0305 8874839", dial: phoneDial, href: `tel:${phoneDial}` },
  whatsapp: {
    href: "https://wa.me/923058874839",
    /** Prefilled chat. `text` is URL-encoded by the caller. */
    withText: (text: string) => `https://wa.me/923058874839?text=${encodeURIComponent(text)}`,
  },
  email: "rehanmobiletraders@gmail.com", // Adnan, PRD §11 q8
  address: {
    // Adnan confirmed the address, 31 Oct 2026
    lines: ["Shop G-88, Ground Floor", "Hafeez Center, Main Boulevard", "Block E1, Gulberg III, Lahore"],
    short: "Shop G-88, Hafeez Center",
    city: "Lahore",
    region: "Punjab",
    postalCode: "54660",
    country: "PK",
  },
  geo: { lat: 31.5161006, lng: 74.3433894 },
  mapsUrl: "https://maps.google.com/?cid=7044160813583291979",
  /**
   * Confirmed profiles only, for JSON-LD sameAs. The Google Maps place page for now.
   * The old Facebook page (rehantraders0, wrong phone and hours) was deleted by 15 Nov 2026. Add the new
   * Facebook page and the other profiles here as each one goes live with the exact NAP.
   */
  sameAs: [
    "https://maps.google.com/?cid=7044160813583291979",
    "https://www.instagram.com/rehantraders.lab/",
    "https://www.facebook.com/profile.php?id=61596135745889",
    "https://www.tiktok.com/@rehantraders.lab",
    "https://www.youtube.com/@rehantraderslab",
    "https://www.threads.com/@rehantraders.lab",
  ], // the shop's own profiles (growth/Notes/Citations.md); all four socials listed on the Business Profile 23 Nov 2026
  /** Square brand avatar, public/images/logo.png. */
  logo: "/images/logo.png",
  /** 24h times, Asia/Karachi. 0 = Sunday. */
  hours: {
    timezone: "Asia/Karachi",
    days: [
      { day: 1, label: "Monday", open: "11:00", close: "22:00" },
      { day: 2, label: "Tuesday", open: "11:00", close: "22:00" },
      { day: 3, label: "Wednesday", open: "11:00", close: "22:00" },
      { day: 4, label: "Thursday", open: "11:00", close: "22:00" },
      { day: 5, label: "Friday", open: "11:00", close: "22:00", break: { from: "13:00", to: "14:00" } },
      { day: 6, label: "Saturday", open: "11:00", close: "22:00" },
      { day: 0, label: "Sunday", open: null, close: null },
    ],
    oneLine: "Monday to Saturday 11:00 AM to 10:00 PM, Sunday closed",
    short: "Mon - Sat: 11:00 AM to 10:00 PM",
    /** Footer, one phrase per line. */
    lines: ["Monday to Saturday", "11:00 AM to 10:00 PM", "Friday break 1:00 to 2:00 PM", "Sunday closed"],
    fridayBreak: "Friday prayer break 1:00 to 2:00 PM",
    // Adnan, 31 Oct 2026: the shop opens whenever Hafeez Center does, so it closes only when the building closes.
    holidays: "Also closed when Hafeez Center closes, such as Eid and Ashura",
  },
  payments: "All payment methods accepted", // Adnan, PRD §11 q4
  courier: true, // Adnan, PRD §11 q6: courier and out-of-city repairs
} as const

/** How a courier repair travels (Adnan, 30 Oct 2026). The customer chooses; the customer pays. */
const delivery = "Send it however suits you: inside Lahore, inDrive, Yango or any other ride service; nationwide, TCS. You pay for delivery."

/**
 * Warranty, turnaround and courier, as Adnan answered on 30 Oct 2026 (PRD §11). One sentence each, written to be quoted
 * alone, and reused by the FAQ, the visit page, llms.txt and the chat assistant. No warranty length, no "guaranteed", no
 * general "original parts" claim (the battery line is only about what the customer chooses). The 60 minutes belongs to a
 * normal panel (screen) change only.
 */
export const facts = {
  warranty:
    "Rehan Traders discusses warranty once the fault is diagnosed or the job is confirmed. Whether a repair carries one, and its terms, depend on the repair, the model and the quality of parts you choose.",
  turnaround:
    "Repair time at Rehan Traders, Hafeez Center, Lahore depends on the type of repair, parts availability, and how rare and complex the model is. A normal screen (panel) change can take as little as 60 minutes.",
  foldables: "Rehan Traders repairs all foldables, not only Galaxy Z Fold and Z Flip: Duo, every Galaxy Z Series generation, Pixel Fold and any other foldable.",
  brands:
    "Rehan Traders repairs Samsung, Apple (iPhone and iPad), Google Pixel, OnePlus, Oppo, Vivo, Infinix, Xiaomi (Mi and Redmi) and Tecno phones, and all foldables. For a particular model, send the exact model on WhatsApp and the shop confirms it.",
  turnaroundFold:
    "Complex devices such as foldables can take up to a day.",
  courier: `Rehan Traders repairs phones sent by courier from outside Lahore. Fill in the form on this website or call ${site.phone.display}, and send photos of the phone on WhatsApp. If possible the shop quotes over the phone. Otherwise you send the phone, the shop inspects it and quotes, repairs it once you agree, and sends it back. ${delivery}`,
  check:
    "Rehan Traders checks your device free of cost at Shop G-88, Hafeez Center, Lahore. The shop tells you what the issue is, whether it can be repaired, what it will cost and how long it will take.",
  delivery,
  battery:
    "On an iPhone, if you choose an original battery, the \"Unknown Part\" message can be removed and battery health is shown. If you choose a cheaper copy battery, the IC from your old original battery can be moved to the new one. In some very rare cases this is not possible, and the shop tells you after checking the phone.",
  // Ameer, 1 Nov 2026.
  secondFault: "If a fault appears because of a mistake on the shop's side, the shop takes responsibility and fixes it at no extra cost. If it was already there and was not found earlier, the shop tells you.",
  certified: "A repair counts as certified when the phone works well and the customer has no issues with it.",
  courierReturn: "Checking is free. If you decline the quote, the shop pays to send the phone back.",
  courierRisk: "Choose a reliable courier. The shop does not take responsibility for theft or damage in transit, so pack it well.",
  packing: "Wrap the phone in bubble wrap, put it in a cardboard box, then in a shopping bag with foam or other padding around it.",
  remotePayment: "From outside Lahore you can pay by Raast ID, bank transfer, JazzCash or EasyPaisa.",
  seal: "Rehan Traders re-applies the water-resistance seal after a repair on request.",
  quote: `Send photos of the phone and its model on WhatsApp to ${site.phone.display}, or create a ticket with photos on the Get a Quote page of this website. You can also visit Rehan Traders at Shop G-88, Ground Floor, Hafeez Center, Lahore. The shop replies with a quote; prices are not published online.`,
} as const

export const nav = {
  links: [
    { label: "Repairs", href: "/repairs" },
    { label: "Brands", href: "/repairs#brands" },
    { label: "Guides", href: "/guides" },
    { label: "Get a Quote", href: "/quote" },
    { label: "Reviews", href: "/reviews" },
    { label: "About", href: "/about" },
  ],
  /** The About menu (15 Nov 2026: About, FAQ and Contact under one menu, so the bar has room for Brands). */
  aboutMenu: [
    { label: "About Rehan Traders", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact and directions", href: "/visit" },
  ],
  call: `Call ${site.phone.display}`,
  menu: "Menu",
  courier: "Send by courier",
  /** Phones: back from the Repairs or Guides list to the menu. */
  back: "Back",
  /** Phones: the menu's first row. */
  homeLink: "Home",
  label: "Main",

} as const

export const actions = {
  book: "Book a visit",
  /** The main call to action: opens the repair picker, then the booking. */
  start: "Start my repair",
  askAi: "Ask AI",
  /** On repair cards, repair pages and the estimate result: names the free check at the counter, the first step of every repair. */
  bookRepair: "Book a free check",
  whatsapp: "WhatsApp",
  // Starts with the visible "WhatsApp" (WCAG 2.5.3 label in name).
  whatsappLabel: `WhatsApp, chat on ${site.phone.display}`,
  call: "Call",
  directions: "Directions",
  allRepairs: "All repairs",
  readReviews: "Read all reviews on Google",
  moreReviews: "More reviews",
  allQuestions: "All questions",
  /** The nav, the How pricing works section, and the button on the booking form opened by "Book a free check", with its success message. */
  getQuote: "Get a Quote",
  quoteSent: "Ticket created. We'll send your quote on WhatsApp.",
} as const

export const hero = {
  title: "Cracked glass? Fixed at G‑88.", // ‑ is a non-breaking hyphen: "G-88" never splits
  /** Tablet and up only: a phone starts the lede at "Rehan Traders checks". */
  ledeLead: "A reliable repair in a confusing market. ",
  lede: "Rehan Traders checks your phone free of cost and tries to save your panel, and your money, first. Touch glass, foldables, iPhone and board repairs in Hafeez Center, Lahore.",
  // Confirmed by Ameer, 1 Nov 2026.
  track: "10,000+ Certified Repairs",
  proof: (rating: number) => ({ before: `Rated ${rating.toFixed(1)} on`, link: "Google Maps" }),
  /** The 3D fold: status bar on its screen, and the label of the button that folds and opens it. */
  fold: {
    time: "11:00",
    network: "5G",
    close: "Fold the phone",
    open: "Open the phone",
    /** The poster image of the fold: the button's own label says what a tap does. */
    alt: "Rehan Traders business card on the screen of a folding phone",
    /** The business card on its screen (growth/Brand/Print/Business Card - Front.png). */
    card: { brandFirst: "Rehan", brandSecond: "Traders", name: "Adnan Ali", address: "Shop G-88, Hafeez Center, Lahore", descriptor: "Mobile & Tab Repair Lab", hours: "Mon to Sat · 11 AM to 10 PM" },
  },
} as const

export const jobCardContent = {
  brandFirst: "Rehan",
  brandSecond: "Traders",
  qrAria: `${site.name} QR Code`,
  phone: site.phone.display,
  fields: {
    jobNo: { label: "Job no.", aria: "Job number", initial: "RT-2849" },
    date: { label: "Date", aria: "Date", initial: "12-11-2024" },
    device: { label: "Device", aria: "Device model", initial: "iPhone 13 Pro Max" },
    warranty: { label: "Warranty to", aria: "Warranty to", initial: "As agreed" },
  },
  sealAlt: "Rehan Traders tamper seal",
  sampleNote: "A sample card. Your job gets its own number and details.",
} as const

export const process = [
  { title: "Free check at the counter", text: "The shop tells you what is wrong, what it will cost and how long it will take. If you go ahead, your device goes on a numbered job card." },
  // PRD §11 and Adnan, 31 Oct 2026: not every repair carries one. Never a length.
  { title: "Warranty, discussed up front", text: "Once the fault is diagnosed or the job is confirmed, the shop tells you plainly whether the repair carries a warranty and on what terms. It depends on the repair, the model and the quality of parts you choose." },
  { title: "Repaired at the open bench", text: "The work happens at the bench in the shop. Ask to watch when it is not busy." },
  { title: "Tested and sealed", text: "Every repair is tested, then sealed in a pouch until you collect it." },
] as const

export const faq: readonly { q: string; a: string; link?: InlineLink }[] = [
  {
    q: "Can you replace only the broken glass and keep my original display?",
    a: "Yes, when the display still works. In a glass-only repair, Rehan Traders separates the cracked glass from the display under heat and vacuum and laminates new glass onto the display your phone came with. Lines, dark patches or no picture mean the panel itself is damaged and needs a screen replacement.",
    link: { phrase: "glass-only repair", href: touchGlassHref },
  },
  {
    q: "Is checking my phone free?",
    a: `Yes. ${facts.check}`,
  },
  {
    q: "Do you give a warranty on repairs?",
    a: `It depends on the repair. ${facts.warranty}`,
  },
  {
    q: "What if another fault appears after the repair?",
    a: facts.secondFault,
  },
  {
    q: "What does a certified repair mean?",
    a: facts.certified,
  },
  {
    q: "Mobile pani mein gir gaya. What should I do first?",
    a: "Switch it off and do not charge it. Skip the rice and the hair dryer, and bring it to Shop G-88, Hafeez Center, Lahore as soon as you can, because water left on the board corrodes it. Our guide on a phone that fell in water lists the steps in order.",
    link: { phrase: "guide on a phone that fell in water", href: "/guides/phone-fell-in-water" },
  },
  {
    q: "How long does a phone repair take at Rehan Traders?",
    a: `${facts.turnaround} ${facts.turnaroundFold}`,
  },
  {
    q: "How long does a foldable repair take?",
    a: "A foldable repair at Rehan Traders, Hafeez Center, Lahore can take up to a day, depending on parts availability and how complex the model is.",
  },
  {
    q: "How do I get a price for my repair?",
    a: `Send photos of the device and its model on WhatsApp to ${site.phone.display}, or send the problem with photos through the form on the Get a Quote page, and Rehan Traders replies with a quote. You can also bring the device to Shop G-88, Ground Floor, Hafeez Center, Lahore.`,
  },
  {
    q: "Can I send my phone by courier from outside Lahore?",
    a: `Yes. Fill in the form on the website or call ${site.phone.display}, then send photos of the phone on WhatsApp. If possible, Rehan Traders quotes over the phone; otherwise you send the phone to Shop G-88, Hafeez Center, Lahore, where it is inspected and quoted, repaired once you agree, and sent back. ${facts.delivery}`,
  },
  {
    q: "Will my iPhone show \"Unknown Part\" after a battery change?",
    a: facts.battery,
  },
  {
    q: "Do you re-seal the phone after a repair?",
    a: `Yes, on request. ${facts.seal}`,
  },
  {
    q: "Can I watch my phone being repaired?",
    a: "Yes. Repairs happen at the open bench at Rehan Traders, Hafeez Center, Lahore, and you can ask to watch when the bench is not busy. You can also ask for your old parts back, except swollen batteries, which are disposed of straight away for safety.",
  },
  {
    q: "How can I pay?",
    a: "Rehan Traders accepts all payment methods: cash, card, JazzCash, EasyPaisa, bank transfer and Raast.",
  },
  {
    q: "Where is Rehan Traders and when is it open?",
    a: `Rehan Traders is at ${site.address.lines.join(", ")} ${site.address.postalCode}, Pakistan. It is open ${site.hours.oneLine}. ${site.hours.fridayBreak}. ${site.hours.holidays}.`,
  },
  {
    q: "My phone or tablet is broken. Where can I get it repaired in Lahore?",
    a: `Rehan Traders repairs phones and tablets at Shop G-88, Ground Floor, Hafeez Center, Main Boulevard, Gulberg III, Lahore: cracked glass, broken screens, foldables, iPhone, iPad, batteries and charging, water damage and motherboard faults. Checking is free. Call or WhatsApp ${site.phone.display}, or walk in ${site.hours.oneLine}.`,
  },
]

/**
 * Broken-phone problems as people type them, in Pakistani English and Roman Urdu (plus Urdu script for llms.txt),
 * each mapped to the confirmed repair page that fixes it. Used by llms.txt and llms-full.txt. Only confirmed repairs:
 * speaker, microphone, overheating, buttons and software faults wait for Adnan (docs/launch/search-plan.md).
 */
export const problems = [
  { problem: "Cracked phone glass, display still works", says: ["mobile ki screen toot gayi", "sirf ooper wala glass toota hai", "touch glass change karwana hai"], urdu: "موبائل کی سکرین ٹوٹ گئی", service: "touch-glass-replacement" },
  { problem: "Touch not working", says: ["touch kaam nahi kar raha"], urdu: "ٹچ کام نہیں کر رہا", service: "touch-glass-replacement" },
  { problem: "Lines on the screen, black, green, pink or flickering display", says: ["screen pe lines aa gayi", "screen black ho gayi", "panel change karwana hai"], urdu: "سکرین پر لائنیں آ گئیں", service: "screen-replacement" },
  { problem: "Foldable inner screen, outer glass or hinge: Duo, Galaxy Z Series, Pixel Fold", says: ["Fold ki andar wali screen kharab ho gayi", "hinge tight ho gaya"], urdu: "فولڈ کی اندر والی سکرین خراب ہو گئی", service: "galaxy-z-fold-flip" },
  { problem: "Phone fell in water or got wet", says: ["phone pani mein gir gaya", "mobile geela ho gaya"], urdu: "فون پانی میں گر گیا", service: "water-damage-data-recovery" },
  { problem: "Photos and data needed from a dead or water-damaged phone", says: ["data wapas chahiye", "photos recover karni hain"], urdu: "ڈیٹا واپس چاہیے", service: "water-damage-data-recovery" },
  { problem: "Phone not charging or loose charging port", says: ["charging nahi ho rahi", "charger nahi lag raha"], urdu: "چارجنگ نہیں ہو رہی", service: "battery-charging" },
  { problem: "Battery drains fast or has swollen", says: ["battery jaldi khatam ho jati hai", "battery phool gayi"], urdu: "بیٹری جلدی ختم ہو جاتی ہے", service: "battery-charging" },
  { problem: "Phone dead, will not turn on", says: ["mobile on nahi ho raha", "set dead ho gaya"], urdu: "موبائل آن نہیں ہو رہا", service: "board-repair" },
  { problem: "No signal, no network or SIM not detected", says: ["SIM nahi chal rahi", "signal nahi aa rahe"], urdu: "سم نہیں چل رہی", service: "board-repair" },
  { problem: "Camera not working", says: ["camera kaam nahi kar raha"], urdu: "کیمرہ کام نہیں کر رہا", service: "board-repair" },
  { problem: "iPhone Face ID not working", says: ["Face ID kaam nahi kar raha"], urdu: "فیس آئی ڈی کام نہیں کر رہی", service: "iphone" },
  { problem: "iPhone back glass cracked", says: ["back glass toot gaya"], urdu: "بیک گلاس ٹوٹ گیا", service: "iphone" },
  { problem: "iPad glass or screen broken, iPad battery or charging", says: ["iPad ki screen toot gayi"], urdu: "آئی پیڈ کی سکرین ٹوٹ گئی", service: "ipad-tablet" },
] as const

export const visit = {
  title: "Visit Shop G-88",
  directions: "Ground Floor, Hafeez Center, Main Boulevard, Block E1, Gulberg III, Lahore.", // TODO(adnan): confirm walking directions to G-88
  mapTitle: "Google Map showing Rehan Traders at Hafeez Center, Lahore",
  /** "Embed a map" from the listing's Share menu: no API key, no billing. */
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3401.293694128489!2d74.3433854!3d31.516092600000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919050c3198a217%3A0x61c1e2f03a5bd64b!2sRehan%20Traders%20%26%20Mobile%20Repairing%20Shop!5e0!3m2!1sen!2s!4v1793211191069!5m2!1sen!2s",
  today: "Today",
  hoursTitle: "Hours",
  /** Compact hours. `days` (0 = Sunday) picks the row marked as today; the last match wins. */
  hours: [
    { label: "Monday to Saturday", value: "11 AM to 10 PM", days: [1, 2, 3, 4, 5, 6] },
    { label: "Friday prayer break", value: "1 to 2 PM", days: [5] },
    { label: "Sunday, Eid and Ashura", value: "Closed", days: [0] },
  ],
  courier: "Outside Lahore? We repair phones sent by courier.",
  courierLink: "See the four steps", // links to /courier
} as const

export const estimate = {
  title: "Find your issue",
  label: "Describe the problem",
  lede: "Describe it in your own words, add photos if you like, and the shop replies on WhatsApp with a quote.",
  placeholder: "My Fold's inner screen has a black line",
  submit: "Continue",
} as const

/** Homepage section copy, in PRD §5 order. */
export const home = {
  repairs: {
    title: "What we repair",
    lede: "Need mobile repair in Lahore for cracked glass? A touch glass replacement changes only the glass and keeps the display your phone came with.",
    link: { phrase: "touch glass replacement", href: touchGlassHref },
  },
  beforeAfter: {
    // TODO(adnan): real before-and-after pair from a finished job (PRD §12 q6). Hidden until then; set true with the real images.
    show: false as boolean,
    title: "Same phone, new glass.",
    caption: "Example pair, to be replaced by a real job: cracked front glass, replaced with the display kept.",
    before: { image: "placeholder-before", alt: "Placeholder: phone with shattered front glass before repair", label: "Before" },
    after: { image: "placeholder-after", alt: "Placeholder: the same phone with new front glass after repair", label: "After" },
    slider: "Before and after comparison",
    valueText: (after: number) => `${after}% after, ${100 - after}% before`,
  },
  process: {
    title: "How a repair works",
    jobCardAlt: "The Rehan Traders repair job card, with fields for the customer, device and fault",
    sealAlt: "Rehan Traders tamper seal",
  sampleNote: "A sample card. Your job gets its own number and details.",
  },
  reviews: {
    title: "What customers say",
    summary: "on Google",
  },
  pricing: {
    title: "How pricing works",
    guide: { label: "What decides a repair price", href: "/guides/what-decides-phone-repair-price-lahore" },
    points: [
      { title: "Parts prices change daily", text: "A price list online would be wrong by tomorrow, so your repair is priced on the day." },
      { title: "The check is free", text: "The shop tells you what is wrong, whether it can be repaired, what it will cost and how long it will take." },
      { title: "You hear the price first", text: "No work starts until you know the cost." },
      { title: "You decide", text: "Go ahead, or take your phone back. The check costs nothing either way." },
      { title: "If another fault appears", text: facts.secondFault },
    ],
  },
  bench: {
    title: "The open bench",
    lede: "Your phone is repaired at the open bench in Shop G-88, which has a microscope for board work.",
    link: { phrase: "Shop G-88", href: "/visit" },
    points: [
      { title: "Watch it happen", text: "Ask to watch when the bench is not busy." },
      { title: "Get your old parts back", text: "Ask for them if you want them. Swollen batteries are the exception: the shop disposes of them safely straight away." },
      { title: "Numbered and sealed", text: "Your device goes on a numbered job card. The finished repair is tested and sealed in a pouch." },
    ],
    owner: {
      name: "Adnan Ali",
      role: "Owner",
      text: "Rehan Traders has repaired phones since 2010.",
      alt: "Adnan Ali, owner of Rehan Traders",
      more: "About the shop",
    },
  },
  faq: { title: "Questions" },
} as const

export const cta = {
  title: "Cracked glass? Bring it to G‑88.",
} as const

export const footer = {
  groups: {
    repairs: "Repairs",
    brands: "Brands",
    shop: "Shop",
    visit: "Visit",
    legal: "Legal",
  },
  shopLinks: [
    { label: "About", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact and directions", href: "/visit" },
    { label: "Send by courier", href: "/courier" },
    { label: "Repair guides", href: "/guides" },
    // Warranty page publishes only once Adnan confirms terms
  ],
  directions: "Directions on Google Maps",
  /** The shop's own profiles, the same ones as site.sameAs (minus Maps and Threads). rel="me" links them to the site. */
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/rehantraders.lab/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596135745889" },
    { label: "TikTok", href: "https://www.tiktok.com/@rehantraders.lab" },
    { label: "YouTube", href: "https://www.youtube.com/@rehantraderslab" },
  ],
  legalLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  registered: null as string | null, // TODO(adnan): confirm registered business name and NTN
  copyright: (year: number) => `© ${year} ${site.name}`,
} as const

export const breadcrumbs = {
  home: "Home",
  repairs: "Repairs",
  reviews: "Reviews",
  visit: "Visit",
  faq: "Questions",
  courier: "Courier",
  guides: "Guides",
  about: "About",
  privacy: "Privacy",
  terms: "Terms",
  label: "Breadcrumbs",
} as const

export const repairsPage = {
  title: "Mobile phone and tablet repair in Lahore",
  lede: "Phone and tablet repairs at Shop G-88, Hafeez Center, Lahore. Every repair starts with a free check, and when only the glass is cracked, the shop does a glass-only repair.",
  link: { phrase: "glass-only repair", href: touchGlassHref },
  problemsTitle: "What's wrong with your phone?",
  whatWeFix: "What we fix",
  howItWorks: "How it works",
  faqTitle: "Questions about this repair",
  relatedTitle: "Related repairs",
  byBrandTitle: "This repair by phone brand",
  answersTitle: "What you need to know",
  answers: {
    model: "Can you fix my model?",
    what: "What will you do?",
    time: "How long will it take?",
    price: "How is the price decided?",
    priceText: "Parts prices change daily, so prices are not listed here. The check is free, you hear the price before work starts, and you decide. Our guide explains what decides a repair price.",
    priceLink: { phrase: "what decides a repair price", href: "/guides/what-decides-phone-repair-price-lahore" },
    warranty: "What about warranty?",
    warrantyText: facts.warranty,
    next: "What happens next?",
    nextText: "Book a free check or send your model on WhatsApp. If you go ahead, your device goes on a numbered job card, and the finished repair is tested and sealed in a pouch.",
    courier: "Outside Lahore? Send it by courier.",
  },
  proofTitle: "From customers",
  /** Prefilled on each repair page, so the shop knows the repair and the customer is prompted for the model. */
  whatsapp: (repair: string) => `Assalam o alaikum. I need a quote for: ${repair}.\nMy phone model: `,
  ctaTitle: "Book the free check at G‑88.",
  bookHeading: "Need this repair?",
  bookLede: "Book a visit to Shop G-88 or ask for a quote on WhatsApp.",
  allRepairsLede: "Select a repair below to see what we fix, how the repair works, and book your visit.",
  priceTitle: "Price",
  intro: [
    "Most repairs come down to four questions: is the glass cracked or the screen itself broken, will it charge, is it wet, will it turn on. The list below starts from what you see on the phone and sends you to the page that explains the repair.",
    "Every repair at Shop G-88, Hafeez Center starts with a free check. You hear what is wrong, whether it can be repaired, what it will cost and how long it will take, and you decide before any work starts.",
  ],
  brandsTitle: "Repairs by phone brand",
  brandsLede: "Rehan Traders repairs Samsung, Apple, Google Pixel, OnePlus, Oppo, Vivo, Infinix, Xiaomi (Mi and Redmi) and Tecno. Each brand page covers the faults that are common on that brand and links to the repair that fixes them.",
  /** Under the logo wall (15 Nov 2026): the logos name the phones repaired; no claim of being an authorised centre. */
  brandsNote: "Brand names and logos belong to their owners. They are shown only to say which phones the shop repairs.",
  guidesTitle: "Guides for what you see",
  guidesLede: "Plain answers to what people search when a phone breaks, with a link to the repair for each.",
} as const

/** The /repairs/<brand> pages: strings around each brand's own copy (content-large.ts `brands`). */
export const brandPage = {
  introTitle: (name: string) => `${name} repair at Shop G-88, Hafeez Center`,
  whatLead: (name: string) => `${name} repairs at Shop G-88:`,
  saysTitle: "In your own words",
  faqTitle: (name: string) => `${name} repair questions`,
  otherBrandsTitle: "Other brands",
  whatsapp: (name: string) => `Assalam o alaikum. I need a quote for a ${name} repair.\nMy phone model: `,
  /** Brand pages are listed in the hub, the footer and the visit page under this label. */
  allBrands: "All brands",
  /** The Apple page is the iPhone repair page. */
  apple: "Apple",
} as const

/** /guides: answers to the questions people search before they need a repair. Each guide is in content-large.ts. */
export const guidesPage = {
  title: "Phone repair guides",
  lede: "Plain answers to what people search when a phone breaks: what the fault looks like, what you can try yourself, and when it needs the bench.",
  updated: "Updated",
  by: "Rehan Traders, Shop G-88, Hafeez Center, Lahore",
  faqTitle: "More questions",
  repairTitle: "The repair for this",
  /** On a repair page: the guides that lead to it. */
  forRepair: "Guides for this repair",
  all: "All guides",
  /** On a guide: the other guides. */
  more: "More guides",
} as const

/** The 3D phone on a guide (phone-3d.tsx): taken apart in layers, with the guide's part lit. */
export const phone3d = {
  show: "See the parts in 3D",
  open: "Take it apart",
  close: "Put it back together",
  hint: (part: string) => `Drag to turn the phone. The ${part} is in red.`,
  none: "3D is not available in this browser.",
  alt: (part: string) => `A phone taken apart in layers, with the ${part} in red`,
  parts: { glass: "outer glass", panel: "display panel", battery: "battery", board: "main board", port: "charging port" },
} as const

export const reviewsPage = {
  title: "Customer reviews",
  lede: "Reviews that customers of Rehan Traders, Shop G-88, Hafeez Center, left on Google.",
  viewOnGoogle: "View on Google Maps",
  readAllOnGoogle: "Read reviews on Google Maps",
  googleReview: "Google review",
  starSummary: (rating: number) => `${rating.toFixed(1)} out of 5 stars on Google`,
} as const

export const visitPage = {
  title: "Mobile repair shop in Hafeez Center, Lahore",
  lede: "Among the mobile shops in Hafeez Center, Rehan Traders is Shop G-88, Ground Floor, Hafeez Center, Main Boulevard, Block E1, Gulberg III, Lahore 54660. The shop has repaired phones here since 2010. It is a walk-in shop: bring the phone and it is checked free of cost.",
  contactTitle: "Contact number and WhatsApp",
  contactText: `The number for Shop G-88 is ${site.phone.display}. It is the same number for calls and WhatsApp, and WhatsApp is the quickest way to reach the shop. Hafeez Center has many mobile shops, and this is the number of one of them, not a directory for the building.`,
  contactSend: "Send the exact model and a photo of the fault, and the shop replies with a quote. Prices are not published online because parts prices change daily.",
  repairsTitle: "What the shop repairs",
  repairsText: "Eight repairs have their own page, each with its questions answered.",
  brandsTitle: "Phone brands",
  brandsText: "Rehan Traders repairs Samsung, Apple, Google Pixel, OnePlus, Oppo, Vivo, Infinix, Xiaomi (Mi and Redmi) and Tecno, plus iPads and every foldable. Pick yours for the faults that are common on it.",
  hoursNote: "The shop opens whenever Hafeez Center does, so on Eid, Ashura and any other day the building closes, the shop is closed as well. Friday has a prayer break from 1:00 to 2:00 PM.",
  photosTitle: "The shop",
  /** Photos from public/images: the bench and the lamination machine at Shop G-88 (no AI mockups of jobs). */
  photos: ["workbench-team", "microscope-bench", "machine-corner"],
  faqTitle: "Questions about visiting",
  faq: [
    { q: "What is the contact number of Rehan Traders in Hafeez Center?", a: `${site.phone.display}, for calls and WhatsApp. The shop is G-88, on the ground floor of Hafeez Center, Main Boulevard, Gulberg III, Lahore.` },
    { q: "Where is Shop G-88 in Hafeez Center?", a: "On the ground floor. The big sign says OPPO: look for G-88 at its left edge and for Tab House & Rehan Traders Lab along the bottom." },
    { q: "What time does Rehan Traders open and close?", a: "Monday to Saturday, 11:00 AM to 10:00 PM, with a Friday prayer break from 1:00 to 2:00 PM. The shop is closed on Sundays and whenever Hafeez Center closes, such as Eid and Ashura." },
    { q: "Do I need an appointment?", a: "No. It is a walk-in shop and checking is free. You can also book a time on this website so the shop expects you." },
    { q: "Which phones are repaired at Shop G-88?", a: "Samsung, Apple, Google Pixel, OnePlus, Oppo, Vivo, Infinix, Xiaomi (Mi and Redmi) and Tecno, plus iPads and foldables. Send the exact model on WhatsApp and the shop confirms it." },
    { q: "I live outside Lahore. Can I still use the shop?", a: "Yes. Phones are repaired by courier from anywhere in Pakistan. Send photos on WhatsApp first; if the shop can quote from them it does, otherwise you send the phone." },
  ],
  directionsTitle: "How to find Shop G-88",
  floorLabel: "Floor",
  floorValue: "Ground Floor",
  shopLabel: "Shop number",
  shopValue: "Shop G-88",
  buildingLabel: "Building",
  buildingValue: "Hafeez Center, Main Boulevard, Block E1, Gulberg III, Lahore",
  entranceLabel: "Entrance",
  entranceValue: "Shop G-88 is on the ground floor of Hafeez Center, Main Boulevard.", // TODO(adnan): confirm the entrance and walking route
  landmarksLabel: "Landmarks",
  landmarksValue: null as string | null, // TODO(adnan): confirm exact walking landmarks and entrance gate. Hidden while null.
  hoursTitle: "Shop hours",
  mapPrompt: "Tap to load interactive Google Map",
  mapLoading: "Loading map…",
  mapAlt: "Rehan Traders storefront at Hafeez Center",
  signLabel: "The sign",
  signValue: "The big sign says OPPO. Look for G-88 at its left edge and Tab House & Rehan Traders Lab along the bottom.",
  courierLink: "Outside Lahore? You can send your phone by courier.",
  courierTitle: "Can I send my phone by courier from outside Lahore?",
  courierLede: "Yes. Rehan Traders repairs phones sent by courier from outside Lahore. It takes four steps.",
  courierSteps: [
    { title: "Fill in the form", text: `Fill in the form on this website, or call ${site.phone.display}.` },
    { title: "Send photos", text: "Send photos of the phone on WhatsApp." },
    { title: "Get a quote", text: "If possible, we give you a quote over the phone, before you send anything." },
    { title: "Send it if needed", text: "If it needs a look first, you send the phone. We inspect it, quote, repair it once you agree, and send it back." },
  ],
  courierDelivery: delivery,
  courierActions: {
    ticket: "Start a courier repair",
    /** Prefilled, so the shop sees it is a courier job. */
    ticketText: "Courier repair. My city: ",
    whatsapp: "Send photos on WhatsApp",
    whatsappText: "Assalam o alaikum. Courier repair from outside Lahore.\nMy city: \nMy phone model: ",
    call: `Call ${site.phone.display}`,
  },
} as const

/** The /courier page. Steps, delivery line and actions are the ones /visit#courier shows (Adnan, 30 Oct 2026). */
export const courierPage = {
  title: "Send your phone by courier",
  lede: "Live outside Lahore? Rehan Traders, Shop G-88, Hafeez Center, Lahore repairs phones sent by courier from anywhere in Pakistan. It takes four steps.",
  stepsTitle: "The four steps",
  beforeTitle: "Before you send it",
  before: [
    { title: "Pack it like this", text: facts.packing },
    { title: "Send it to", text: `${site.name}, ${site.address.lines.join(", ")} ${site.address.postalCode}. Phone ${site.phone.display}.` },
    { title: "If it is lost or damaged on the way", text: facts.courierRisk },
    { title: "If you decline the quote", text: facts.courierReturn },
    { title: "How to pay", text: facts.remotePayment },
  ],
  faqTitle: "Courier questions",
  faq: [
    {
      q: "Can I send my phone by courier from outside Lahore?",
      a: `Yes. Fill in the form on the website or call ${site.phone.display}, then send photos of the phone on WhatsApp. If possible, Rehan Traders quotes over the phone; otherwise you send the phone to Shop G-88, Hafeez Center, Lahore, where it is inspected and quoted, repaired once you agree, and sent back.`,
    },
    {
      q: "How do I send the phone to Rehan Traders?",
      a: facts.delivery,
    },
    {
      q: "Do I agree to the price before the repair?",
      a: "Yes. If a quote over the phone is not possible, Rehan Traders inspects the phone, gives you a quote, and repairs it once you agree.",
    },
    {
      q: "How do I start a courier repair?",
      a: `Fill in the form on this website or call ${site.phone.display}, and send photos of the phone on WhatsApp.`,
    },
  ],
} as const

export const faqPage = {
  title: "Frequently asked questions",
  lede: "Plain answers about repairs, quotes, warranty, repair time and visiting Shop G-88, Hafeez Center.",
  generalTitle: "General questions",
  serviceTitle: "Service questions",
  stillHaveQuestions: "Have a question not answered here?",
  askWhatsApp: "Ask on WhatsApp",
} as const

export const aboutPage = {
  title: "About Rehan Traders",
  lede: `${site.entity} Hafeez Center is Lahore's phone market, and getting a reliable repair there can be confusing. The shop's aim is to make repairing easy.`,
  sinceTitle: "Since 2010",
  sinceText: "Rehan Traders has repaired phones since 2010. A repair counts as certified when the phone works well and the customer has no issues with it. Every job starts with a free check: the shop tells you plainly what is wrong, whether it can be fixed, what it will cost and how long it will take. Then you decide.",
  benchTitle: "The open repair bench",
  benchText: "Repairs happen at the open bench in Shop G-88, which has a microscope for board work. Ask to watch when the bench is not busy, and ask for your old parts back if you want them. Swollen batteries are the exception: the shop disposes of them straight away.",
  benchLink: { phrase: "Shop G-88", href: "/visit" },
  adnanTitle: "Adnan Ali",
  adnanRole: "Owner", // Adnan, PRD §11; his title as a technician is not confirmed
  adnanText: "The shop is run by its owner, Adnan Ali. Saving the customer's damaged panel is the shop's main priority.",
  panelTitle: "We try to save your panel, and your money, first",
  panelText: "When the glass is cracked but the display still works, the shop separates the cracked glass under heat and vacuum and replaces the glass alone. The display your phone came with stays, and you pay for glass rather than a new screen. When the panel itself is damaged, the shop tells you that plainly too.",
  processTitle: "The job card process",
  processText: "Every repair follows the same four steps.",
  processSteps: [
    { step: "01", title: "Job card intake", text: "Your device and fault are recorded on a numbered job card at the counter." },
    { step: "02", title: "Open bench repair", text: "Work happens at the open bench in the shop." },
    { step: "03", title: "Testing and sealing", text: "The repair is tested, then sealed in a protective pouch." },
    { step: "04", title: "Handover", text: "You collect your sealed phone with the completed job card." },
  ],
  repairsTitle: "What the shop repairs",
  repairsText: "Rehan Traders repairs phones and tablets: cracked glass, broken screens, foldables, iPhone, iPad, batteries and charging, water damage and motherboard faults. Checking is free. Each repair below has its own page, with the questions people ask about it answered.",
  allRepairs: "See all repairs",
  brandsTitle: "Brands the shop repairs",
  brandsText: "The shop repairs Samsung, Apple (iPhone and iPad), Google Pixel, OnePlus, Oppo, Vivo, Infinix, Xiaomi (Mi and Redmi) and Tecno phones, and all foldables. Pick your brand to see the faults that are common on it. For a particular model, send the exact model on WhatsApp and the shop confirms it.",
  findTitle: "Finding the shop",
  findText: "Shop G-88 is on the ground floor of Hafeez Center, Main Boulevard, Block E1, Gulberg III, Lahore. The big sign says OPPO: look for G-88 at its left edge. It is a walk-in shop, so there is no need to book, and checking is free.",
  findHours: `The shop is open ${site.hours.oneLine}. ${site.hours.fridayBreak}. ${site.hours.holidays}.`,
  findLink: { phrase: "Shop G-88", href: "/visit" },
  courierText: "Live outside Lahore? Rehan Traders repairs phones sent by courier from anywhere in Pakistan.",
  courierLink: { phrase: "repairs phones sent by courier", href: "/courier" },
  reviewsTitle: "What customers say",
  reviewsText: "Customers of Rehan Traders have left reviews on Google, and you can read them on the reviews page.",
  reviewsLink: { phrase: "the reviews page", href: "/reviews" },
  guidesTitle: "Useful guides",
  guidesText: "Not sure what is wrong with your phone? These guides explain common faults and what to try before you bring it in.",
  guideSlugs: ["cracked-screen-glass-or-full-screen", "phone-not-charging", "phone-fell-in-water", "what-decides-phone-repair-price-lahore"],
  allGuides: "All guides",
  images: {
    bench: "microscope-bench",
    benchAlt: "Technician working at the microscope repair bench in Shop G-88",
    team: "workbench-team",
    teamAlt: "Rehan Traders repair workbench in Hafeez Center",
  },
} as const

export const privacyPage = {
  title: "Privacy policy",
  lede: "Plain English explanation of what information we collect and how we handle it.",
  lastUpdated: "Last updated: 29 October 2026",
  sections: [
    {
      title: "Booking information",
      text: "When you book a visit or request a quote, we collect your name, Pakistani mobile number, device model, and reported fault. You can optionally attach photos of the broken device.",
    },
    {
      title: "How your data is used",
      text: "Your contact details are used solely to create your repair job card, provide a price quote, and coordinate your visit. We do not sell, rent, or share personal information with third-party advertisers.",
    },
    {
      title: "AI chat data",
      // The providers' own terms decide whether they keep or train on what they receive, so this text promises nothing about that.
      text: "When you use the chat assistant, your message is sent to AI providers (Anthropic through OpenRouter, Google AI Studio and Groq) to write a reply. This site does not store these messages. Do not type your name, number or other private details into them.",
    },
    {
      title: "Data storage and security",
      // Access: Adnan, 31 Oct 2026
      text: "A booking is saved in the shop's Google Sheet and emailed to the shop, and any photos you attach are saved in the shop's Google Drive. Only Adnan Ali and the shop's technical team can open them. The shop uses them to manage repair job numbers (RT-####).",
    },
    {
      title: "Contact regarding your data",
      text: "You can request to view or delete your contact records by emailing rehanmobiletraders@gmail.com or calling 0305 8874839.",
    },
  ],
} as const

export const termsPage = {
  title: "Terms of service",
  lede: "Plain English terms covering repair bookings, estimates, bench services, and collection.",
  lastUpdated: "Last updated: 29 October 2026",
  sections: [
    {
      title: "Estimates and bench inspection",
      text: "Online estimates and quotes are initial assessments based on customer descriptions. Final repair feasibility and pricing depend on physical inspection of the device at the bench.",
    },
    {
      title: "Data backup and customer responsibility",
      text: "Customers are advised to back up all personal data before handing over any device. While we take care and offer data recovery, preexisting hardware damage or liquid corrosion can affect data integrity.",
    },
    {
      title: "Replaced parts and safe disposal",
      text: "Replaced parts can be returned to the customer on request when safe. Swollen, punctured, or hazardous batteries are disposed of immediately for safety reasons and cannot be returned.",
    },
    {
      title: "Accepted payment methods",
      text: "Payment is due upon completion of the repair. We accept cash, direct bank transfer, debit and credit cards, JazzCash, EasyPaisa and Raast.",
    },
    {
      title: "Device collection with job card",
      text: "Repaired devices are returned upon presentation of the numbered job card issued at intake, or sent back by courier for courier repairs. Customers should collect completed devices promptly upon notification.",
    },
  ],
} as const

export const states = {
  error: {
    title: "Something went wrong",
    lede: "This page did not load. Try again, or contact the shop directly.",
    retry: "Try again",
    whatsapp: "Message on WhatsApp",
    call: "Call 0305 8874839",
  },
  loading: {
    text: "Loading…",
  },
  notFound: {
    title: "Page not found",
    code: "404",
    lede: "This page does not exist or has moved.",
    home: "Back to home",
    repairs: "View all repairs",
  },
} as const

export const seo = {
  home: {
    title: "Mobile repair in Lahore, Hafeez Center · Rehan Traders",
    description: "Mobile repair in Lahore at Shop G-88, Hafeez Center. Free checking, touch glass replacement that keeps your display, foldables, iPhone.",
  },
  titleTemplate: "%s · Rehan Traders",
  /** Alt text for the share image; keep in step with src/app/opengraph-image.alt.txt. */
  shareImageAlt: "Rehan Traders, Mobile & Tab Repair Lab, Shop G-88, Hafeez Center, Lahore",
  book: {
    title: "Book a phone repair visit in Lahore",
    description: "Book a phone repair visit to Shop G-88, Hafeez Center, Lahore. Pick your device, fault and a time. Free checking, no account needed.",
  },
  bookConfirmed: { title: "Booking confirmed", description: "Your Rehan Traders booking." },
  repairs: {
    title: "Mobile phone and tablet repair in Lahore",
    description: "Phone and tablet repair at Hafeez Center, Lahore: Samsung, iPhone, Pixel, OnePlus, Oppo, Vivo, Infinix, Xiaomi, Tecno. Free check.",
  },
  reviews: {
    title: "Phone repair reviews, Hafeez Center",
    description: "Customer reviews of Rehan Traders, the phone repair shop at Shop G-88, Hafeez Center, Lahore, copied from Google as written.",
  },
  visit: {
    // 23 Nov 2026: worded as searched ("mobile repairing shop in hafeez center", "... contact numbers"). Compare CTR on 21 Dec.
    title: "Mobile repairing shop in Hafeez Center, G-88",
    description: "Rehan Traders, Shop G-88, Hafeez Center, Lahore. Contact number 0305 8874839, call or WhatsApp. Open Mon to Sat, 11 AM to 10 PM.",
  },
  courier: {
    title: "Phone repair by courier, all Pakistan",
    description: "Phone repair by courier from anywhere in Pakistan. Rehan Traders, Hafeez Center, Lahore checks it free, repairs it and sends it back.",
  },
  guides: {
    title: "Phone repair guides: screen, water, battery",
    description: "What to do when a phone screen cracks or shows lines, falls in water, stops charging or will not turn on. Answers from a Lahore lab.",
  },
  faq: {
    title: "Phone repair questions, Lahore",
    description: "Phone repair questions answered plainly: free checking, warranty, repair time, quotes and courier repairs at Hafeez Center, Lahore.",
  },
  about: {
    title: "About the shop at Hafeez Center, Lahore",
    description: "Rehan Traders has repaired phones at Shop G-88, Hafeez Center, Lahore since 2010. Run by Adnan Ali, it tries to save your panel first.",
  },
  privacy: {
    title: "Privacy policy for repair bookings",
    description: "Privacy policy for Rehan Traders, Hafeez Center, Lahore: how booking, estimate and chat information is handled, in plain English.",
  },
  terms: {
    title: "Terms of service for phone repairs",
    description: "Terms of service for phone and tablet repair bookings, estimates, bench work and collection at Rehan Traders, Hafeez Center, Lahore.",
  },
  /** Service pages use each service's own `seo` (problem, Hafeez Center, Lahore). */
  notFound: { title: "Page not found", description: "This page does not exist." },
  kitchenSink: { title: "Kitchen sink" },
} as const

export const chat = {
  greeting: "Assalam o alaikum. Ask about your phone's fault, our hours or how to find G-88.",
  fallback: `Sorry, I can't answer right now. WhatsApp or call us on ${site.phone.display}.`,
  launcher: "Ask a question",
} as const

/** Labels for UI chrome and screen readers. */
export const ui = {
  close: "Close",
  skipToContent: "Skip to content",
  search: "Search",
  noResults: "No results",
  stars: (rating: number) => `${rating} out of 5 stars`,
  externalLink: "opens in a new tab",
  /** alt for images that only repeat nearby text (reviewer avatars next to the name). */
  decorative: "",
  toastSent: "Request sent",
  breadcrumbHome: "Home",
  breadcrumbRepairs: "Repairs",
  breadcrumbLabel: "Breadcrumbs",
  loading: "Loading content",
  retry: "Try again",
  backHome: "Back to home",
  viewAllRepairs: "View all repairs",
  mapPin: "Location pin",
  step: "Step",
  backToRepairs: "Back to all repairs",
  tapToLoadMap: "Tap to load interactive map",
  disclaimerReviews: "Reviews are copied directly from our public Google Business Profile without edits.",
} as const

// ─── Phase 6: chat assistant and repair estimator ─────────────────────────────────────────────────────────
// Kept in one block at the end so it merges cleanly with Phase 7's inner-page copy.
// The assistant's knowledge is built from the exports above (src/lib/assistant.ts); nothing here adds facts.

export const assistant = {
  title: chat.launcher,
  greeting: chat.greeting,
  /** Shown when every model is down, the turn cap is hit, or the reply breaks off. */
  fallback: chat.fallback,
  limit: "That's all this chat can take. Message the shop on WhatsApp or call to continue.",
  disclosure: "Answers come from this site only. For a price or anything else, the shop replies on WhatsApp.",
  input: "Your question",
  placeholder: "Type in English or Urdu",
  send: "Send",
  typing: "Typing",
  tooLong: (max: number) => `Keep it under ${max} characters.`,
  you: "You",
  shop: site.name,
  /** First quick replies, before the model suggests its own. */
  chips: ["Fold inner screen?", "Is checking free?", "Opening hours?", "Where is G-88?"],
  actions: { book: actions.book, whatsapp: actions.whatsapp, call: actions.call },
  whatsappText: "Assalam o alaikum. I have a question about a repair.",
  /** The "custom form" link inside a reply: the Describe it tab (name, number, device, message, photos). */
  formHref: "/quote?tab=describe",
} as const

