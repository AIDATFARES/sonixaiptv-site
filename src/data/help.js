/**
 * SonixaIPTV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'SonixaIPTV First Steps: Order, Login, First Channel',
    metaDescription: 'SonixaIPTV first steps: your best IPTV subscription begins with a WhatsApp order, an Xtream, M3U or MAG login and a player app for 50,000+ channels.',
    intro: 'All you need for day one: how an order works, which login arrives, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a number of screens on the [pricing page](/pricing/) or in the [order form](/order/). Each opens WhatsApp with your choice already written, so all that is left is to press send.',
          'A person from the SonixaIPTV team replies in that chat, confirms the total and the way to pay, then switches your line on. Nothing is ever paid on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login do I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most current players prefer it because it loads channel groups, the guide, movies and series in one go.',
          'An **M3U link** is a single web address that holds the whole playlist, useful for VLC, older apps and some Smart TV players. A **MAG portal** is an address entered on a MAG box, which knows your box by its MAC address.',
          'Tell us which device you own and we send the login that fits. Each [device guide](/installation/) shows where the details are typed.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'SonixaIPTV plays inside player apps built by independent developers. The right one depends on your hardware, so the team names a player that runs well on your model today.',
          'Once it is installed, open the [guide for your device](/installation/). You can put the player on any number of devices; your plan only limits how many play at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your very first sign-in',
        body: [
          'Enter the details exactly as sent. Usernames and passwords are case-sensitive, and even one trailing space produces an error. The first load fetches the channel list and the guide, which may take a minute or two.',
          'When it has finished, star the channels you watch most so they move to the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Requesting the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels that matter to you. WhatsApp opens with the answers ready to send.',
          'Test access comes back in the chat at no charge, and you pick a plan only if you like what you see. The [plan length guide](/blog/choose-iptv-plan/) lists what to check.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'SonixaIPTV Fixes: Buffering, Login Errors, Blank Guide',
    metaDescription: 'SonixaIPTV troubleshooting for the #1 IPTV service: cure buffering, a refused login, a blank TV guide, a dead channel or a crashing app, with 24/7 help.',
    intro: 'Fast remedies for the problems we hear about most. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. While you test, stop downloads, console updates and any other streams in the house.',
          'Count the screens on your plan as well: a phone or a second TV still playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details by hand instead of pasting them. Watch for capital letters, a zero that is really the letter O, and a server address missing its http:// or port number.',
          'Still no luck? Send a photo of the screen to the [team](/contact/) and we check the line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Find Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit better, and check that the date, time and time zone on the device are correct.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not start',
        body: [
          'Try two or three others. If they play, the fault sits with that channel alone, so send us its exact name and the group it belongs to.',
          'If nothing plays, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player closes by itself',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'SonixaIPTV Billing Help: Renewals, Screens, Refunds',
    metaDescription: 'SonixaIPTV billing help for the best IPTV subscription: how to renew, add a screen and use the 5-day refund window. Plans from $35, no auto-renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews on its own, because this site holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Want one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line up to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you can ask for your money back. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Do not post it online or pass it to people outside your home: shared lines can be suspended, and extra viewers eat into your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
