// Content extracted from https://nor.ma/ (desktop, EN, USD). Generated from docs/research/nor-ma.
export type Review = { name: string; quote: string; photo: string | null; rating: number };
export type Faq = { q: string; a: string; icon: string[] };
export type Post = { href: string; img: string; title: string; tag: string; date: string; desc: string };
export type Feature = { key: string; label: string; title: string; desc: string; poster: string; video: string | null };
export type Moment = { title: string; count: number; desc: string; img: string; pos: string };
export type CompareCell = boolean | string;
export type CompareRow = { label: string; tip: string | null; cells: CompareCell[] };

export const reviews: Review[] = [
  {
    "name": "laurens",
    "quote": "best product i bought in 2026",
    "photo": "/sites/nor-ma/sb/review-photos/photos/f1c0349c-49fb-4d14-9db1-7d56706abcd5-1790060239.jpg",
    "rating": 5
  },
  {
    "name": "Tyler",
    "quote": "",
    "photo": "/sites/nor-ma/sb/review-photos/photos/01386859-63a4-43d6-b177-3f94deb858a2-1791492617.jpg",
    "rating": 5
  },
  {
    "name": "Ritwik Pavan",
    "quote": "Great product. Love the UI on the app and how simple it is. The product itself looks elegant on my nightstand. Highly recommend!",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Ondřej Pulc",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Sunnie Kapar",
    "quote": "Love the product, feels so well crafted and makes me want to keep on using it. It also tackles the focus problem much better than other apps, and it’s great to also see other people do it alongside yourself",
    "photo": null,
    "rating": 5
  },
  {
    "name": "jez",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Harshit Beni",
    "quote": "Norma has blended into my life and become a daily ritual!\nIt has helped me sleep on time and start my mornings without doomscrolling.",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Arthaud",
    "quote": "Been loving Norma for the past 3 months. Has changed my relationship to my phone",
    "photo": "/sites/nor-ma/sb/review-photos/photos/eaab2f72-9671-482e-8e8a-1d77162f3404-1786948800.jpg",
    "rating": 5
  },
  {
    "name": "Leonard Gorges",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Cedrik Stephen",
    "quote": "Norma made me realize how many times I unneccesarily pick up my phone. Blocking certain apps has helped me to focus a lot more. Also love the leaderboard feature! Gamifies it a bit which helps too :)",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Mariel García",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Jack Hillery",
    "quote": "Great!",
    "photo": null,
    "rating": 5
  },
  {
    "name": "MatikKutik",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "maxim rebeyrol",
    "quote": "Just perfect  !",
    "photo": null,
    "rating": 5
  },
  {
    "name": "hugo díaz",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Tom Grimshaw",
    "quote": "It’s been a complete life changer. I basically only unblock my apps for about 30 minutes a day now. At first I was blocking/unblocking fairly consistently, now the default is all of my social media is blocked 23 hours a day. \n\nI’ve read three books since getting it, which is rather amazing as I hadn’t been able to finish a book in the previous three years. \n\nOne of the best purchases I’ve made in a long time.",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Halle",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "vlad",
    "quote": "it has changed my day-to-day home office life drastically. i highly recommend it to anyone who's working from home. being able to \"clock in\" hasn't been possible before. and i'm telling you, its not the same as just setting some screen time limits on your iphone. it's much much easier to control yourself with this device, couldn't have been happier with my purchase. shoutout to Drice!!",
    "photo": "/sites/nor-ma/sb/review-photos/web/18157a80-0084-452a-8e0c-f12ebd0e0f64.jpeg",
    "rating": 5
  },
  {
    "name": "Felix",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Everett",
    "quote": "Very appreciative of how good the build quality is. The disc is beautiful. The app is great because I can set it up in a way that works for me. Also so great that the Mac app can block websites. Overall amazing product.",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Alfar",
    "quote": "",
    "photo": "/sites/nor-ma/sb/review-photos/photos/4faa3131-6b3e-481c-8341-775c7bee4115-1785155555.jpg",
    "rating": 5
  },
  {
    "name": "Ruy Rebollo",
    "quote": "Norma has helped me stay off social media and helped me disconnect and enjoy time with the people that mean most to me. As well as maximizing my productivity.",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Andrew",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Julien",
    "quote": "even cats are obsessed",
    "photo": "/sites/nor-ma/root/review/Julien.jpeg",
    "rating": 5
  },
  {
    "name": "Hamza",
    "quote": "feels like a small physical eclipse between you and the infinite scroll\nrare to see hardware this intentional anymore",
    "photo": "/sites/nor-ma/root/review/Hamza.jpeg",
    "rating": 5
  },
  {
    "name": "Maxime Lebrun",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Jonathan",
    "quote": "it's a beautiful object paired with a beautiful app that helps you honor your beautiful intentions… go out and order one now",
    "photo": "/sites/nor-ma/root/review/Jonathan.jpeg",
    "rating": 5
  },
  {
    "name": "Victor Azuara Sanchez",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Valentin",
    "quote": "A beautiful object to help create a beautiful lifestyle",
    "photo": "/sites/nor-ma/root/review/Valentin.jpeg",
    "rating": 5
  },
  {
    "name": "Jilles",
    "quote": "",
    "photo": null,
    "rating": 5
  },
  {
    "name": "Gabriel",
    "quote": "the kind of object that reminds you why people used to line up for Apple launches",
    "photo": "/sites/nor-ma/root/review/Gabriel.jpeg",
    "rating": 5
  },
  {
    "name": "Amjad",
    "quote": "",
    "photo": null,
    "rating": 5
  }
];

export const faq: Faq[] = [
  {
    "q": "What does Norma do?",
    "a": "Norma blocks the apps you select and their notifications. When you scan the Unit Disc with your iPhone, the apps you chose become inaccessible and their notifications stop. Scan again to restore access.",
    "icon": [
      "M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"
    ]
  },
  {
    "q": "Does it work on Android?",
    "a": "No. Norma currently works with iPhone only.",
    "icon": [
      "M176,148a12,12,0,1,1-12-12A12,12,0,0,1,176,148ZM92,136a12,12,0,1,0,12,12A12,12,0,0,0,92,136Zm148,24v24a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V161.13A113.38,113.38,0,0,1,51.4,78.72L26.34,53.66A8,8,0,0,1,37.66,42.34L63.82,68.5a111.43,111.43,0,0,1,128.55-.19l26-26a8,8,0,0,1,11.32,11.32L204.82,78.5c.75.71,1.5,1.43,2.24,2.17A111.25,111.25,0,0,1,240,160Zm-16,0a96,96,0,0,0-96-96h-.34C74.91,64.18,32,107.75,32,161.13V184H224Z"
    ]
  },
  {
    "q": "Does it require a subscription or battery?",
    "a": "No. You pay once, and the disc has no battery to charge.",
    "icon": [
      "M200,56H32A24,24,0,0,0,8,80v96a24,24,0,0,0,24,24H200a24,24,0,0,0,24-24V80A24,24,0,0,0,200,56Zm8,120a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H200a8,8,0,0,1,8,8Zm48-80v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM138.81,123.79a8,8,0,0,1,.35,7.79l-16,32a8,8,0,0,1-14.32-7.16L119.06,136H100a8,8,0,0,1-7.16-11.58l16-32a8,8,0,1,1,14.32,7.16L112.94,120H132A8,8,0,0,1,138.81,123.79Z"
    ]
  },
  {
    "q": "How does it connect to my phone?",
    "a": "Norma uses NFC. To activate it, place the top of your iPhone (near the camera area) against the disc. Heavy or thick cases can sometimes interfere with the signal and make the connection a little weaker; that's normal.",
    "icon": [
      "M128,88a40,40,0,1,0,40,40A40,40,0,0,0,128,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,152Zm73.71,7.14a80,80,0,0,1-14.08,22.2,8,8,0,0,1-11.92-10.67,63.95,63.95,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67,80.08,80.08,0,0,1,14.08,84.47ZM69,103.09a64,64,0,0,0,11.26,67.58,8,8,0,0,1-11.92,10.67,79.93,79.93,0,0,1,0-106.67A8,8,0,1,1,80.29,85.34,63.77,63.77,0,0,0,69,103.09ZM248,128a119.58,119.58,0,0,1-34.29,84,8,8,0,1,1-11.42-11.2,103.9,103.9,0,0,0,0-145.56A8,8,0,1,1,213.71,44,119.58,119.58,0,0,1,248,128ZM53.71,200.78A8,8,0,1,1,42.29,212a119.87,119.87,0,0,1,0-168,8,8,0,1,1,11.42,11.2,103.9,103.9,0,0,0,0,145.56Z"
    ]
  },
  {
    "q": "Will it slow down my phone or drain the battery?",
    "a": "No. Norma works through your iPhone's built-in Screen Time, and nothing runs in the background, so there's no performance hit and no extra battery drain.",
    "icon": [
      "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z"
    ]
  },
  {
    "q": "Can I customize which apps are blocked?",
    "a": "During setup, you choose which apps Norma will control. You can change it at any time by switching between different Focus modes directly from the app's home screen.",
    "icon": [
      "M64,105V40a8,8,0,0,0-16,0v65a32,32,0,0,0,0,62v49a8,8,0,0,0,16,0V167a32,32,0,0,0,0-62Zm-8,47a16,16,0,1,1,16-16A16,16,0,0,1,56,152Zm80-95V40a8,8,0,0,0-16,0V57a32,32,0,0,0,0,62v97a8,8,0,0,0,16,0V119a32,32,0,0,0,0-62Zm-8,47a16,16,0,1,1,16-16A16,16,0,0,1,128,104Zm104,64a32.06,32.06,0,0,0-24-31V40a8,8,0,0,0-16,0v97a32,32,0,0,0,0,62v17a8,8,0,0,0,16,0V199A32.06,32.06,0,0,0,232,168Zm-32,16a16,16,0,1,1,16-16A16,16,0,0,1,200,184Z"
    ]
  },
  {
    "q": "Can I block websites, not just apps?",
    "a": "Yes, you can block distracting websites alongside apps, all grouped into your presets.",
    "icon": [
      "M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"
    ]
  },
  {
    "q": "What happens if I lose the disc?",
    "a": "Norma includes a limited number of emergency unblocks you can use if you don't have your disc on hand.",
    "icon": [
      "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm39.1,131.79a47.84,47.84,0,0,0,0-55.58l28.5-28.49a87.83,87.83,0,0,1,0,112.56ZM96,128a32,32,0,1,1,32,32A32,32,0,0,1,96,128Zm88.28-67.6L155.79,88.9a47.84,47.84,0,0,0-55.58,0L71.72,60.4a87.83,87.83,0,0,1,112.56,0ZM60.4,71.72l28.5,28.49a47.84,47.84,0,0,0,0,55.58L60.4,184.28a87.83,87.83,0,0,1,0-112.56ZM71.72,195.6l28.49-28.5a47.84,47.84,0,0,0,55.58,0l28.49,28.5a87.83,87.83,0,0,1-112.56,0Z"
    ]
  },
  {
    "q": "When will my order arrive?",
    "a": "We ship within 24–48 hours. Delivery then depends on where you are: 24–48 working hours in metropolitan France, 2–5 working days in the EU with DHL, 4–10 elsewhere with DHL Express. Standard shipping takes longer.",
    "icon": [
      "M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z"
    ]
  },
  {
    "q": "Will I pay customs or import fees?",
    "a": "France and the EU: no customs fees. Outside the EU (including the US and the UK), your country may charge import duties and taxes when the parcel arrives. They're set and collected by your customs authority and the carrier, not by us: they aren't included in our prices and we unfortunately can't cover or refund them. The same goes for returns and refused deliveries: any duties, taxes or carrier fees charged when the parcel comes back to us are yours to cover and may be deducted from the refund.",
    "icon": [
      "M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"
    ]
  },
  {
    "q": "Can I return my Norma?",
    "a": "Yes, within 14 days of delivery. We refund the price of the product; shipping costs paid at checkout aren't refunded, except standard delivery for EU consumers exercising their right of withdrawal, as the law requires. Return postage is paid by you, and any customs or import charges billed when your return reaches us may be deducted from the refund.",
    "icon": [
      "M232,144a64.07,64.07,0,0,1-64,64H80a8,8,0,0,1,0-16h88a48,48,0,0,0,0-96H51.31l34.35,34.34a8,8,0,0,1-11.32,11.32l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,85.66,45.66L51.31,80H168A64.07,64.07,0,0,1,232,144Z"
    ]
  },
  {
    "q": "Is checkout secure?",
    "a": "Yes. Checkout runs on Shopify. Your card details go to the payment processor and are never seen or stored by us. You can pay by card or Apple Pay.",
    "icon": [
      "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-68-56a12,12,0,1,1-12-12A12,12,0,0,1,140,152Z"
    ]
  }
];

export const posts: Post[] = [
  {
    "href": "/blog/how-to-block-apps-on-iphone",
    "img": "/sites/nor-ma/sb/blog-images/76f1ba3f-058a-4718-98a9-94a603e5c9f3.jpg",
    "title": "How to block apps on iPhone: every method",
    "tag": "Focus",
    "date": "",
    "desc": "Six ways to block apps with what you already have (App Limits, Downtime, Face ID locks, Restrictions, Guided Access) and the weakness they share."
  },
  {
    "href": "/blog/phone-addiction-signs",
    "img": "/sites/nor-ma/sb/blog-images/3f8b4569-4055-46c9-8fb3-d039269551b8.jpg",
    "title": "Phone addiction: the signs, and what helps",
    "tag": "Attention",
    "date": "Aug 8, 2026",
    "desc": ""
  },
  {
    "href": "/blog/stop-doomscrolling",
    "img": "/sites/nor-ma/sb/blog-images/7cad5442-abfa-4046-95ec-1e5d06236060.jpg",
    "title": "How to stop doomscrolling when willpower fails",
    "tag": "Attention",
    "date": "Aug 8, 2026",
    "desc": ""
  },
  {
    "href": "/blog/phone-before-bed",
    "img": "/sites/nor-ma/sb/blog-images/b7954619-46c1-4214-baad-6a4b9648cc93.jpg",
    "title": "How to stop using your phone before bed",
    "tag": "Attention",
    "date": "Aug 8, 2026",
    "desc": ""
  },
  {
    "href": "/blog/the-steel-disc",
    "img": "/sites/nor-ma/sb/blog-images/848c2f26-8a0a-4f99-98f2-fd3eb150d9b4.jpeg",
    "title": "The steel disc: why focus works as an object",
    "tag": "How it works",
    "date": "Jun 18, 2026",
    "desc": ""
  }
];

export const features: Feature[] = [
  {
    "key": "blocking",
    "label": "Blocking",
    "title": "Scan once to turn off the apps you chose.",
    "desc": "Pick the apps you want gone and start a session. They vanish from your phone and stay gone until you scan your Norma again.",
    "poster": "/sites/nor-ma/r2/features/v3/blocking-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/blocking"
  },
  {
    "key": "presets",
    "label": "Presets",
    "title": "A set for every part of your day.",
    "desc": "Build presets with their own name, icon and apps. Swipe between work, sleep or dinner and start the right one in a second.",
    "poster": "/sites/nor-ma/r2/features/v3/presets-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/presets"
  },
  {
    "key": "holdtoblock",
    "label": "Hold to block",
    "title": "Start without the disc.",
    "desc": "Press and hold the button for three seconds to begin a session. Ending it still takes a scan.",
    "poster": "/sites/nor-ma/r2/features/v3/holdtoblock-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/holdtoblock"
  },
  {
    "key": "timer",
    "label": "Timer",
    "title": "Sessions that end on their own.",
    "desc": "Give the session a length. When the time is up it ends on its own and your apps come back.",
    "poster": "/sites/nor-ma/r2/features/v3/timer-poster.jpg",
    "video": null
  },
  {
    "key": "hardlock",
    "label": "Hard lock",
    "title": "No way out until it ends.",
    "desc": "Lock a session for a set time. Until it runs out there is no way to unblock, not even by scanning your Norma.",
    "poster": "/sites/nor-ma/r2/features/v3/hardlock-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/hardlock"
  },
  {
    "key": "winddown",
    "label": "Wind-down",
    "title": "Focus that starts on its own.",
    "desc": "Choose a time in the evening and the session starts without you. Your apps are still blocked when you wake up, until you scan.",
    "poster": "/sites/nor-ma/r2/features/v3/winddown-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/winddown"
  },
  {
    "key": "mac",
    "label": "Websites",
    "title": "Block the web on your Mac too.",
    "desc": "Choose the websites from your iPhone, and the same session blocks them on your Mac too.",
    "poster": "/sites/nor-ma/r2/features/v3/mac-poster.jpg",
    "video": null
  },
  {
    "key": "insights",
    "label": "Insights",
    "title": "See the time you get back.",
    "desc": "Total focus time, today, this week and this month. Your current and best streak, your longest session, and the hours you focus most.",
    "poster": "/sites/nor-ma/r2/features/v3/insights-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/insights"
  },
  {
    "key": "leaderboard",
    "label": "Leaderboard",
    "title": "Compete, if you want to.",
    "desc": "Off by default. Turn it on to see how your focus time compares, and race the people who did the same.",
    "poster": "/sites/nor-ma/r2/features/v3/leaderboard-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/leaderboard"
  },
  {
    "key": "achievements",
    "label": "Achievements",
    "title": "Streaks and milestones.",
    "desc": "Badges unlock as your focus time adds up.",
    "poster": "/sites/nor-ma/r2/features/v3/achievements-poster.jpg",
    "video": null
  },
  {
    "key": "soon",
    "label": "Coming soon",
    "title": "Focus that knows where you are.",
    "desc": "Set a place on the map and the session starts the moment you arrive. To stop it, scan your Norma there or leave the area.",
    "poster": "/sites/nor-ma/r2/features/v3/places-poster.jpg",
    "video": "/sites/nor-ma/r2/features/v3/places"
  }
];

export const moments: Moment[] = [
  {
    "title": "Deep work",
    "count": 7,
    "desc": "Interruptions off until the work is done.",
    "img": "/sites/nor-ma/r2/promo.jpg",
    "pos": "55% 50%"
  },
  {
    "title": "Family time",
    "count": 22,
    "desc": "Phones down at home, until you decide otherwise.",
    "img": "/sites/nor-ma/r2/shop/shop-4.jpg",
    "pos": "52% 62%"
  },
  {
    "title": "Wind-down",
    "count": 6,
    "desc": "No feeds in the evening. It starts on its own at the time you set.",
    "img": "/sites/nor-ma/r2/shop/winddown.jpg",
    "pos": "40% 45%"
  },
  {
    "title": "Study session",
    "count": 13,
    "desc": "Notes open, social apps closed.",
    "img": "/sites/nor-ma/r2/shop/study-mode.webp",
    "pos": "50% 50%"
  },
  {
    "title": "Slow morning",
    "count": 9,
    "desc": "Coffee first, feeds later. The day starts on your terms.",
    "img": "/sites/nor-ma/r2/shop/shop-2.jpg",
    "pos": "50% 62%"
  },
  {
    "title": "Workout",
    "count": 12,
    "desc": "Leave the feed in the locker. Your body gets your full attention.",
    "img": "/sites/nor-ma/r2/shop/gym.webp",
    "pos": "50% 50%"
  },
  {
    "title": "Sunday reset",
    "count": 11,
    "desc": "One day a week with only the apps you need.",
    "img": "/sites/nor-ma/r2/shop/sunday.webp",
    "pos": "50% 50%"
  },
  {
    "title": "Commute",
    "count": 7,
    "desc": "Read, listen, or just look out the window. The scroll can wait.",
    "img": "/sites/nor-ma/r2/shop/commute.jpg",
    "pos": "50% 50%"
  }
];

export const compareRows: CompareRow[] = [
  {
    "label": "A physical object you scan",
    "tip": null,
    "cells": [
      true,
      false,
      false,
      true
    ]
  },
  {
    "label": "No bypass",
    "tip": null,
    "cells": [
      true,
      false,
      false,
      true
    ]
  },
  {
    "label": "Hardlock",
    "tip": "Lock a session for a set time. Until it ends, there is no way to unblock, not even for you.",
    "cells": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "label": "Blocks when you arrive",
    "tip": "A session can start on its own the moment you reach a place you set, like the office.",
    "cells": [
      true,
      false,
      "~",
      false
    ]
  },
  {
    "label": "One scan blocks your Mac too",
    "tip": null,
    "cells": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "label": "Optional leaderboard",
    "tip": null,
    "cells": [
      true,
      false,
      "~",
      false
    ]
  },
  {
    "label": "Streaks & achievements",
    "tip": null,
    "cells": [
      true,
      false,
      false,
      false
    ]
  },
  {
    "label": "No subscription",
    "tip": null,
    "cells": [
      true,
      true,
      false,
      true
    ]
  },
  {
    "label": "Material",
    "tip": null,
    "cells": [
      "Stainless steel",
      "-",
      "-",
      "Plastic"
    ]
  },
  {
    "label": "Price",
    "tip": null,
    "cells": [
      "$99, once",
      "Free",
      "$4–$20/mo",
      "$69–$77"
    ]
  }
];

export const appleIcon: string = "M17.05 12.04c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.79 1.3 10.34.86 1.25 1.89 2.65 3.23 2.6 1.3-.05 1.79-.84 3.36-.84 1.57 0 2.01.84 3.39.81 1.4-.02 2.28-1.27 3.13-2.53.99-1.45 1.4-2.85 1.42-2.92-.03-.01-2.72-1.04-2.75-4.13zM14.69 4.5c.71-.86 1.19-2.06 1.06-3.25-1.02.04-2.26.68-2.99 1.54-.66.76-1.23 1.98-1.08 3.15 1.14.09 2.3-.58 3.01-1.44z";

export const focusIcon: string[] = [
  "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"
];
