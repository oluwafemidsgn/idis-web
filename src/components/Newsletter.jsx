'use client'

import { useState } from 'react'
import { EMAIL } from '../data/site'
import { sendToWeb3Forms } from '../lib/web3forms'
import { FadeUp, RevealHeading } from './ui'

/**
 * Brand-blue "One sharp email a month." sign-up card (Blog + Blog Post).
 * Sign-ups are emailed to the team through Web3Forms (see lib/web3forms);
 * there's no mailing-list tool yet, so the team adds each address by hand.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setStatus('sending')
    setError('')
    try {
      await sendToWeb3Forms(data, {
        subject: `Newsletter sign-up: ${email} — idisdigital website`,
        from_name: 'IDIS Digital website',
        signed_up_on: window.location.href,
      })
      setEmail('')
      setStatus('sent')
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setStatus('error')
    }
  }
  const sending = status === 'sending'
  return (
    <section className="page-shell">
      <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] bg-brand px-5 py-12 md:rounded-[40px] md:px-[72px] md:py-[72px] lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-16">
        <div className="flex flex-col gap-5">
          <RevealHeading text="One sharp email a month." className="text-h2 font-semibold text-white" />
          <p className="text-body-lg text-white/80">
            Our best thinking, a teardown of a campaign we love, and one thing you can try tomorrow. No spam, no fluff.
          </p>
        </div>
        <FadeUp delay={150} className="flex flex-col gap-3">
          {status === 'sent' ? (
            <p role="status" className="rounded-full bg-white px-6 py-4 text-center text-body font-medium text-ink md:py-5">
              You're on the list — thanks for subscribing.
            </p>
          ) : (
          <form onSubmit={submit} className="flex items-center gap-2 rounded-full bg-white p-2 pl-6">
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-gray-300"
            />
            <button
              type="submit"
              disabled={sending}
              className="shrink-0 rounded-full bg-ink px-5 py-3 text-body font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60 md:px-7 md:py-4"
            >
              {sending ? 'Sending…' : 'Subscribe'}
            </button>
          </form>
          )}
          {status === 'error' ? (
            <p role="alert" className="text-center text-[15px] text-white">
              {error} Please try again, or email{' '}
              <a href={`mailto:${EMAIL}`} className="font-medium underline">
                {EMAIL}
              </a>
              .
            </p>
          ) : (
            <p className="text-center text-[15px] text-white/70">Free forever. Unsubscribe anytime.</p>
          )}
        </FadeUp>
      </div>
    </section>
  )
}
