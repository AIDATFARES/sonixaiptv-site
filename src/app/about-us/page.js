import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SonixaIPTV: Who We Are and How the Service Works';
const description =
  'SonixaIPTV (Sonixa IPTV): the best IPTV subscription for the USA, Canada and Europe, 50,000+ channels, 200,000+ VOD in 4K, free trial and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Plans, prices, setup guides and [policies](/terms-of-service/) are published on this site, so you decide knowing everything.' },
  { icon: 'devices', title: 'No extra hardware', text: 'SonixaIPTV plays on the [screens already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Each [setup guide](/installation/) is about one device, so you read only the steps that concern you.' },
  { icon: 'chat', title: 'Real people reply', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About SonixaIPTV"
        lead="SonixaIPTV (also written Sonixa IPTV, Sonixa TV or simply Sonixa) is a [4K IPTV service](/features/) for people who want live TV, sport and movies when it suits them, with no cable contract, no dish and no technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/sx-series-wall.webp" alt="SonixaIPTV player showing a wall of series covers with years and scores" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What SonixaIPTV puts on your screen</h2>
            <p>
              Live channels and an on-demand library arrive over your internet connection, in up to 4K. Add a player to a <Link href="/devices/">device you own</Link>, enter the login we send and the full line-up opens, grouped by genre and country.
            </p>
            <h2>Why it is set up this way</h2>
            <p>
              Hardly any home runs on one screen now. The game is on in the lounge, a drama plays on a tablet and the news streams on a phone, often at once. SonixaIPTV is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that does not assume you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="SonixaIPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="What we stand for" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              SonixaIPTV is made for viewers in the USA, Canada and Europe, with national and local channels from those regions alongside packages from the rest of the world. Need something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer SonixaIPTV to their own clients through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs.
            </p>
            <h2>Rights holders</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and every valid notice from a rights holder is acted on.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/sx-college-football.webp" alt="SonixaIPTV player with a live college football game and a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Questions before you buy?" text="Message us on WhatsApp first. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
