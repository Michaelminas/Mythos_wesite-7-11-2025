'use client'

import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import styles from '../refresh.module.css'

const ACCESS_KEY = 'mythos-seadeck-gallery-access-v1'
const FORM_ENDPOINT = 'https://formspree.io/f/mzegbwnp'

export default function GalleryAccess({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')

  useEffect(() => {
    try { setUnlocked(sessionStorage.getItem(ACCESS_KEY) === 'granted') } catch { /* Storage is optional. */ }
  }, [])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const first = String(data.get('first_name') ?? '').trim()
    const last = String(data.get('last_name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const compactPhone = phone.replace(/[\s()-]/g, '')
    const validMobile = /^(?:04\d{8}|\+614\d{8})$/.test(compactPhone)
    const phoneInput = form.elements.namedItem('phone') as HTMLInputElement
    phoneInput.setCustomValidity(validMobile ? '' : 'Enter an Australian mobile number: 0412 345 678 or +61 412 345 678.')
    if (!first || !last || !form.reportValidity()) return
    data.set('first_name', first)
    data.set('last_name', last)
    data.set('name', `${first} ${last}`)
    data.set('phone', compactPhone.startsWith('04') ? `+61${compactPhone.slice(1)}` : compactPhone)
    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error('Submission failed')
      try { sessionStorage.setItem(ACCESS_KEY, 'granted') } catch { /* Allow access when storage is unavailable. */ }
      setUnlocked(true)
    } catch { setStatus('error') }
  }

  if (unlocked) return <>{children}</>

  return <section className={styles.galleryAccess} aria-labelledby="gallery-access-title">
    <p className={styles.eyebrow}>The SEADECK photo gallery</p>
    <h2 id="gallery-access-title">MYTHOS WHITE BOAT PARTY PHOTOS</h2>
    <p>Enter your details to view the photos from our White Boat Party.</p>
    <form onSubmit={submit} className={styles.form}>
      <input type="hidden" name="_subject" value="MYTHOS SEADECK photo gallery access" />
      <input type="hidden" name="event" value="SEADECK White Boat Party - 27 November 2026" />
      <input type="hidden" name="source" value="SEADECK photo gallery" />
      <div hidden aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className={styles.fields}>
        <label>First name<input name="first_name" autoComplete="given-name" required maxLength={80} pattern=".*\S.*" /></label>
        <label>Last name<input name="last_name" autoComplete="family-name" required maxLength={80} pattern=".*\S.*" /></label>
      </div>
      <label>Australian mobile number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0412 345 678" aria-describedby="gallery-phone-help" required maxLength={30} onInput={event => event.currentTarget.setCustomValidity('')} /></label>
      <p id="gallery-phone-help" className={styles.formNote}>Use 04 or +61 4 followed by the rest of your mobile number.</p>
      <p className={styles.formNote}>Your details are collected by MYTHOS Entertainment through Formspree to record access to this gallery. For questions about your details, contact <a href="mailto:help@mythosentertainment.com.au">help@mythosentertainment.com.au</a>.</p>
      <button type="submit" className={styles.button} disabled={status === 'sending'}>{status === 'sending' ? 'Opening gallery…' : 'View SEADECK photos'}</button>
      <div role="status" aria-live="polite">{status === 'error' && <p>We couldn’t save your details. Please try again. The gallery will open once your submission succeeds.</p>}</div>
    </form>
  </section>
}
