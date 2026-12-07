export const faqCategories = [
  {
    id: 'basics',
    title: 'About SonixaIPTV',
    items: [
      { q: 'What is SonixaIPTV in plain words?', a: 'SonixaIPTV sells IPTV: live television, movies and series that reach your screen over the internet rather than through an aerial, a satellite dish or a cable box. You add a player app to a TV, stick, phone or computer, then sign in with the login we send you. Each common device has its own [setup guide](/installation/).' },
      { q: 'Is the name SonixaIPTV, Sonixa IPTV or Sonixa TV?', a: 'People write it several ways: SonixaIPTV, Sonixa IPTV, Sonixa TV, SonixaTV or simply Sonixa. All of them point to this one service, and sonixaiptv.site is its official website.' },
      { q: 'What does a subscription include?', a: 'Every plan unlocks 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and a TV guide. Plans differ in length and in the number of screens that can play together, nothing else. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Can I test SonixaIPTV before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and broadband first.' },
      { q: 'Where is the service available?', a: 'It is built for homes in the USA, Canada and Europe, and the line-up carries channels from many other countries too. Living elsewhere? [Ask us first](/contact/) and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can take 3, 6 or 12 months, each for 1, 2 or 3 screens. On the [pricing page](/pricing/) every card shows the total price and the cost per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is playing right now. Install the app on as many devices as you like; the plan only limits how many play at the same moment.' },
      { q: 'Is a two-screen plan cheaper than buying two?', a: 'Yes. Two screens on the same length cost 10% less than two separate one-screen plans, which suits a shared home.' },
      { q: 'Can I add a screen or extend my plan?', a: 'In most cases, yes. [Write to the team](/contact/) with your current plan and they explain how to add a screen or stretch the subscription.' },
      { q: 'Will my plan renew by itself?', a: 'No. The site holds no card details, so nothing is ever charged automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app do I need?', a: 'That depends on your device. When you order, we point you to a player that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each type of app asks for.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection as long as you stay within the screen limit of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How will I receive my login?', a: 'After the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address over WhatsApp. The [login types answer](/support/getting-started/#login-types) shows how they differ.' },
      { q: 'Is the setup complicated?', a: 'It takes a few minutes: install a player, type in the login and wait for the list to load. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes, the EPG comes with every plan and shows what is on now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally clears it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps in the chat and switches your line on. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and we cannot solve it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan on roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through the checks in order.' },
      { q: 'A single channel will not play. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More tips are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time of day or night. A person replies to WhatsApp messages about setup, playback and your account around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. Nothing is charged and no card is requested. You pay only if you later pick a [plan](/pricing/).' },
  { q: 'What does the trial give me?', a: 'Test access to the same line-up a paying customer sees, so you can try live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How long does the trial last?', a: 'The team states the exact length in the WhatsApp chat when it sends your access. It is long enough to try your favourite channels and your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, start a 4K title, check the TV guide and use the app on the device you will really use. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) can help.' },
  { q: 'How do I request it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already typed, and all you do is press send.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line takes 12 credits; a 3-month, two-screen line takes 6.' },
  { q: 'Who decides the retail price?', a: 'You do, to fit your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get into the panel?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'May I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. SonixaIPTV supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
