import Image from 'next/image'
import Link from 'next/link'
import { NEXT_EVENT, INSTAGRAM_URL } from './config'
import { pastEvents } from './events-data'
import VipForm from './components/VipForm'
import Reveal from './components/Reveal'
import SiteHeader from './components/SiteHeader'
import HeroImage from './components/HeroImage'
import styles from './refresh.module.css'

const organization = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'MYTHOS Entertainment',
  url: 'https://www.mythosentertainment.com.au', sameAs: ['https://www.instagram.com/mythos.syd/'],
}
const faqs = [
  ['When and where do I arrive?', `Arrive by ${NEXT_EVENT.arrival} at ${NEXT_EVENT.location}. The party runs from ${NEXT_EVENT.hours} and the boat cannot wait for late arrivals.`],
  ['What is the dress code?', 'Smart and sophisticated. For women, think dressy two-piece sets, jumpsuits, heels or dressy flats. For men, polos, linen or collared shirts, and dress shorts are welcome. Please avoid sneakers, hoodies and hats.'],
  ['Is the event 18+?', 'Yes. This event is for guests aged 18 and over.'],
  ['What happens if the weather is unsafe?', 'The event may be rescheduled if weather conditions are extreme or unsafe.'],
  ['Will there be photography?', 'Photos and video may be taken during the event and used for MYTHOS promotions.'],
]

export default function Home() {
  return <div className={styles.site}>
    <Reveal />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
    <a className={styles.skip} href="#main">Skip to content</a>
    <SiteHeader overlay />
    <main id="main">
      <section id="event-hero" className={styles.hero} aria-labelledby="event-title">
        <HeroImage />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{NEXT_EVENT.date} · {NEXT_EVENT.venue}</p>
          <h1 id="event-title" className={styles.nextChapterTitle}><span>AUSTRALIA DAY</span><span>WEEKEND</span></h1>
          <div className={styles.heroBottom}>
            <p className={styles.heroTiming}>BOAT PARTY ON SYDNEY HARBOUR</p>
            <a href={NEXT_EVENT.ticketsUrl} className={styles.button}>Get tickets</a>
          </div>
        </div>
      </section>
      <section id="next-event" className={`${styles.section} ${styles.eventSection}`}>
        <div data-reveal className={styles.eventIntro}>
          <h2>BACK ON SEADECK</h2>
          <p>MYTHOS returns to Sydney Harbour for Australia Day weekend. Join us aboard SEADECK for Greek music, Eurohouse, Ibiza anthems and live entertainment.</p>
          <dl className={styles.eventFacts}>
            <div><dt>Date</dt><dd>{NEXT_EVENT.date}</dd></div>
            <div><dt>Arrival</dt><dd>{NEXT_EVENT.arrival}</dd></div>
            <div><dt>Event</dt><dd>{NEXT_EVENT.hours}</dd></div>
            <div><dt>Location</dt><dd><a href={NEXT_EVENT.directionsUrl}>{NEXT_EVENT.location}</a></dd></div>
            <div><dt>Admission</dt><dd>18+</dd></div>
          </dl>
          <a href={NEXT_EVENT.ticketsUrl} className={styles.button}>Get tickets</a>
        </div>
        <figure data-reveal className={styles.previousEventPhoto}>
          <Image src="/seadeck/white-boat-party-raised-hands.webp" width={1440} height={960} alt="Guests raise their hands around the DJ booth on SEADECK at the MYTHOS White Boat Party" sizes="(max-width: 600px) 88vw, (max-width: 900px) 41vw, (max-width: 1450px) 42vw, 605px" />
        </figure>
      </section>
      <section id="past-events" className={`${styles.section} ${styles.archive}`}>
        <div data-reveal className={styles.sectionHeading}><div><p className={styles.eyebrow}>The archive</p><h2>NIGHTS THAT<br />MADE MYTHOS</h2></div><div className={styles.sectionAside}><p>FIVE CHAPTERS</p></div></div>
        <div className={styles.archiveGrid}>{pastEvents.map((item) => <Link data-reveal href={`/events/${item.slug}/`} className={styles.archiveCard} key={item.slug}><div className={styles.archiveImage}><Image src={`/events/${item.cover}.webp`} alt={`MYTHOS crowd at ${item.venue}, ${item.date}`} fill sizes="(max-width: 700px) 100vw, 45vw" /><span className={styles.viewPhotos}>View photos</span></div><div className={styles.archiveCaption}><div><h3>{item.venue}</h3><p>{item.edition}</p></div><time dateTime={item.iso}>{item.date}</time></div></Link>)}</div>
      </section>
      <section id="vip" className={`${styles.section} ${styles.vip}`}><div data-reveal className={styles.vipIntro}><h2>BOOK YOUR NEXT VIP NIGHT WITH US</h2><p>Enquire about a VIP table aboard SEADECK on Friday 22 January. Use the form or message <a href={INSTAGRAM_URL}>@mythos.syd on Instagram</a>.</p></div><VipForm /></section>
      <section className={`${styles.section} ${styles.faq}`}><div><p className={styles.eyebrow}>Before you join us</p><h2>THE DETAILS</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}<p className={styles.policyNote}>See <a href={NEXT_EVENT.ticketsUrl}>Eventbrite</a> for ticket terms.</p></div></section>
      <section className={styles.sponsors} aria-label="Sponsors"><p>With the support of</p><a href="https://www.bayvista.com.au/" aria-label="Bay Vista"><Image src="/Sponsors/bayvista-black.png" alt="Bay Vista" width={120} height={60} /></a><a href="https://www.nieosgrille.com.au/" aria-label="Nieo’s Grille"><Image src="/Sponsors/nieos-black.png" alt="Nieo’s Grille" width={120} height={60} /></a></section>
    </main>
    <footer className={styles.footer}><Image src="/mythos-branding/logo-final.png" alt="MYTHOS" width={250} height={36} /><p>House meets heritage. Sydney, Australia.</p><div><a href="https://www.instagram.com/mythos.syd/">Instagram</a><a href="https://www.tiktok.com/@mythos.syd">TikTok</a><a href="https://www.facebook.com/profile.php?id=61571632207446">Facebook</a><a href="mailto:help@mythosentertainment.com.au">Contact</a></div><small>© {new Date().getFullYear()} MYTHOS Entertainment</small></footer>
    <div className={styles.mobileTickets}><span>22 JAN 2027 · SEADECK</span><a href={NEXT_EVENT.ticketsUrl}>Get tickets</a></div>
  </div>
}
