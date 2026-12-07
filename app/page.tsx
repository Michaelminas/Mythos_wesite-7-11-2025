import Image from 'next/image'
import Link from 'next/link'
import { LATEST_EVENT_GALLERY_URL, INSTAGRAM_URL } from './config'
import { pastEvents } from './events-data'
import VipForm from './components/VipForm'
import Reveal from './components/Reveal'
import SiteHeader from './components/SiteHeader'
import HeroImage from './components/HeroImage'
import styles from './refresh.module.css'

const event = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'MYTHOS Entertainment',
  url: 'https://www.mythosentertainment.com.au', sameAs: ['https://www.instagram.com/mythos.syd/'],
}
const faqs = [
  ['When is the next MYTHOS event?', 'Our next chapter is coming soon. The date, venue and ticket release will be announced here and on Instagram @mythos.syd.'],
  ['Where can I see the SEADECK photos?', 'The White Boat Party gallery is now in our archive below, alongside every chapter that came before it.'],
  ['Can I register interest in a VIP table?', 'Yes. Leave your group details in the VIP form and our team can get in touch when the next event is announced. This is an expression of interest, not a confirmed booking.'],
  ['What music can I expect?', 'Modern and classic Greek music, Eurohouse, RNB and global sounds, with live entertainment throughout the night.'],
  ['Can MYTHOS help plan my own event?', 'Visit Plan your event to explore our event planning services and send an enquiry.'],
]

export default function Home() {
  return <div className={styles.site}>
    <Reveal />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event) }} />
    <a className={styles.skip} href="#main">Skip to content</a>
    <SiteHeader overlay />
    <main id="main">
      <section id="event-hero" className={styles.hero} aria-labelledby="event-title">
        <HeroImage />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>SEADECK, THANK YOU · 27 NOVEMBER 2026</p>
          <h1 id="event-title" className={styles.nextChapterTitle}><span>THE NEXT</span><span>CHAPTER</span><span>IS COMING</span></h1>
          <div className={styles.heroBottom}>
            <p className={styles.heroMeta}>THE WHITE BOAT PARTY HAS WRAPPED</p>
            <p className={styles.heroTiming}>NEXT EVENT COMING SOON</p>
            <Link href={LATEST_EVENT_GALLERY_URL} className={styles.button}>SEADECK WHITE BOAT PARTY PHOTOS</Link>
          </div>
        </div>
      </section>
      <section id="next-event" className={`${styles.section} ${styles.eventSection}`}>
        <div data-reveal className={styles.eventIntro}><h2>THANK YOU</h2><p>To everyone who joined us aboard SEADECK on 27 November: thank you. The White Boat Party is over, but the memories are staying with us.</p><p>Find your people in the photos. Then stay close - the next MYTHOS chapter is on its way.</p><Link href={LATEST_EVENT_GALLERY_URL} className={styles.button}>View SEADECK photos</Link></div>
        <div data-reveal className={styles.eventCard}><div className={styles.cardTop}><span>THE NEXT CHAPTER</span><Image src="/mythos-branding/mythos-o-no-bg.png" width={48} height={48} alt="" /></div><h3>COMING<br />SOON</h3><p className={styles.cardVenue}>STAY CLOSE</p><dl><div><dt>Date</dt><dd>To be announced</dd></div><div><dt>Venue</dt><dd>To be announced</dd></div><div><dt>Tickets</dt><dd>Release details coming soon</dd></div></dl><a href={INSTAGRAM_URL} className={styles.button}>Follow MYTHOS</a></div>
      </section>
      <section id="past-events" className={`${styles.section} ${styles.archive}`}>
        <div data-reveal className={styles.sectionHeading}><div><p className={styles.eyebrow}>The archive</p><h2>NIGHTS THAT<br />MADE MYTHOS</h2></div><div className={styles.sectionAside}><p>FIVE CHAPTERS</p></div></div>
        <div className={styles.archiveGrid}>{pastEvents.map((item) => <Link data-reveal href={`/events/${item.slug}/`} className={styles.archiveCard} key={item.slug}><div className={styles.archiveImage}><Image src={`/events/${item.cover}.webp`} alt={`MYTHOS crowd at ${item.venue}, ${item.date}`} fill sizes="(max-width: 700px) 100vw, 45vw" /><span className={styles.viewPhotos}>View photos</span></div><div className={styles.archiveCaption}><div><h3>{item.venue}</h3><p>{item.edition}</p></div><time dateTime={item.iso}>{item.date}</time></div></Link>)}</div>
      </section>
      <section id="vip" className={`${styles.section} ${styles.vip}`}><div data-reveal className={styles.vipIntro}><h2>BOOK YOUR NEXT VIP NIGHT WITH US</h2><p>Register your group’s interest for our next event. Date, venue and table options will be announced soon.</p></div><VipForm /></section>
      <section className={`${styles.section} ${styles.faq}`}><div><p className={styles.eyebrow}>Before you join us</p><h2>THE DETAILS</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}<p className={styles.policyNote}>SEADECK has finished. Details and tickets for our next event will be announced here.</p></div></section>
      <section className={styles.closing} data-reveal><p className={styles.eyebrow}>The next chapter is coming</p><h2>YOU’LL WANT<br />TO BE THERE</h2><a href={INSTAGRAM_URL} className={styles.button}>Follow for the announcement</a></section>
      <section className={styles.sponsors} aria-label="Sponsors"><p>With the support of</p><a href="https://www.bayvista.com.au/" aria-label="Bay Vista"><Image src="/Sponsors/bayvista-black.png" alt="Bay Vista" width={120} height={60} /></a><a href="https://www.nieosgrille.com.au/" aria-label="Nieo’s Grille"><Image src="/Sponsors/nieos-black.png" alt="Nieo’s Grille" width={120} height={60} /></a></section>
    </main>
    <footer className={styles.footer}><Image src="/mythos-branding/logo-final.png" alt="MYTHOS" width={250} height={36} /><p>House meets heritage. Sydney, Australia.</p><div><a href="https://www.instagram.com/mythos.syd/">Instagram</a><a href="https://www.tiktok.com/@mythos.syd">TikTok</a><a href="https://www.facebook.com/profile.php?id=61571632207446">Facebook</a><a href="mailto:help@mythosentertainment.com.au">Contact</a></div><small>© {new Date().getFullYear()} MYTHOS Entertainment</small></footer>
    <div className={styles.mobileTickets}><span>NEXT EVENT COMING SOON</span><Link href={LATEST_EVENT_GALLERY_URL}>View photos</Link></div>
  </div>
}
