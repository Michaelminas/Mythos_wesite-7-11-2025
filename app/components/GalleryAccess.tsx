'use client'

import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import styles from '../refresh.module.css'
import { GALLERY_REGISTRATION_URL, GALLERY_PUBLIC_KEY } from '../gallery-config'

const ACCESS_KEY = 'mythos-seadeck-gallery-access-v2'

export default function GalleryAccess({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState('')
  const [canContinue, setCanContinue] = useState(false)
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
    setStatus('sending')
    setError('')
    setCanContinue(false)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 10000)
    try {
      const response = await fetch(GALLERY_REGISTRATION_URL, {
        method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${GALLERY_PUBLIC_KEY}`, apikey: GALLERY_PUBLIC_KEY },
        body: JSON.stringify({ first_name: first, last_name: last, phone: compactPhone, event_slug: 'seadeck-white-boat-party-november-2026', website: data.get('_gotcha') || '' }),
      })
      if (!response.ok) {
        setCanContinue(response.status !== 400)
        setError(response.status === 400 ? 'Please check your name and Australian mobile number.' : 'Registration is temporarily unavailable. You can still view the photos below.')
        setStatus('error')
        return
      }
      const result = await response.json()
      if (result.ok !== true) throw new Error('Unable to save')
      try { sessionStorage.setItem(ACCESS_KEY, 'granted') } catch { /* Allow access when storage is unavailable. */ }
      setUnlocked(true)
    } catch {
      setError('Registration is temporarily unavailable. You can still view the photos below.')
      setCanContinue(true)
      setStatus('error')
    } finally { window.clearTimeout(timeout) }
  }

  if (unlocked) return <>{children}</>

  return <section className={styles.galleryAccess} aria-labelledby="gallery-access-title">
    <p className={styles.eyebrow}>The SEADECK photo gallery</p>
    <h2 id="gallery-access-title">MYTHOS WHITE BOAT PARTY PHOTOS</h2>
    <p>Enter your details to view the photos from our White Boat Party.</p>
    <form onSubmit={submit} className={styles.form}>
      <input type="hidden" name="event" value="SEADECK White Boat Party - 27 November 2026" />
      <input type="hidden" name="source" value="SEADECK photo gallery" />
      <div hidden aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className={styles.fields}>
        <label>First name<input name="first_name" autoComplete="given-name" required maxLength={80} pattern=".*\S.*" /></label>
        <label>Last name<input name="last_name" autoComplete="family-name" required maxLength={80} pattern=".*\S.*" /></label>
      </div>
      <label>Australian mobile number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0412 345 678" aria-describedby="gallery-phone-help" required maxLength={30} onInput={event => event.currentTarget.setCustomValidity('')} /></label>
      <p id="gallery-phone-help" className={styles.formNote}>Use 04 or +61 4 followed by the rest of your mobile number.</p>
      <p className={styles.formNote}>MYTHOS Entertainment stores your name and mobile number privately to record access to this gallery. Your details are not added to an SMS marketing list. For questions about your details, contact <a href="mailto:help@mythosentertainment.com.au">help@mythosentertainment.com.au</a>.</p>
      <button type="submit" className={styles.button} disabled={status === 'sending'}>{status === 'sending' ? 'Opening gallery…' : 'View SEADECK photos'}</button>
      <div role="status" aria-live="polite">{status === 'error' && <p>{error}</p>}</div>
      {canContinue && <button type="button" className={styles.galleryContinue} onClick={() => setUnlocked(true)}>Continue to photos without registering</button>}
    </form>
  </section>
}
