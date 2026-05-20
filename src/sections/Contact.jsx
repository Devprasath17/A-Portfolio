import React, { useState } from 'react'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/links'

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
const initialForm = { name: '', email: '', message: '' }

function buildMailtoUrl({ name, email, message }){
  const subject = encodeURIComponent(`Portfolio message from ${name}`)
  const body = encodeURIComponent(
    `Hi Ashwitha,\n\n${message}\n\n— ${name}\nReply to: ${email}`,
  )
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`
}

export default function Contact(){
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('')
  const [successVia, setSuccessVia] = useState(null) // 'inbox' | 'email_client'

  function updateField(e){
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status === 'error') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  function validate(){
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name) return 'Please enter your name.'
    if (!email) return 'Please enter your email.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address.'
    if (!message) return 'Please enter a message.'
    return null
  }

  function sendViaMailClient(){
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    window.location.href = buildMailtoUrl({ name, email, message })
    setSuccessVia('email_client')
    setStatus('success')
    setErrorMessage('')
  }

  async function sendViaWeb3Forms(){
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        subject: `Portfolio message from ${form.name.trim()}`,
        from_name: 'Ashwitha Portfolio',
      }),
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Could not deliver your message.')
    }

    setSuccessVia('inbox')
    setStatus('success')
    setForm(initialForm)
    setErrorMessage('')
  }

  async function handleSubmit(e){
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setStatus('error')
      setErrorMessage(validationError)
      return
    }

    setStatus('sending')
    setErrorMessage('')
    setSuccessVia(null)

    if (WEB3FORMS_KEY) {
      try {
        await sendViaWeb3Forms()
        return
      } catch {
        sendViaMailClient()
        return
      }
    }

    sendViaMailClient()
  }

  const successText =
    successVia === 'inbox'
      ? "Transmission received. I'll get back to you soon."
      : 'Your email app should open — click Send there to deliver your message to me.'

  return (
    <section className="space-y-12 scroll-mt-28" id="contact">
      <div className="text-center">
        <h2 className="font-display text-4xl md:text-[48px] text-on-surface font-bold">Get In Touch</h2>
        <p className="text-on-surface-variant mt-2">Ready to collaborate on high-performance infrastructure projects.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="glass-panel p-8 rounded-3xl space-y-6">
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div className="space-y-2">
              <label htmlFor="contact-name" className="font-mono text-xs text-primary uppercase tracking-wider">
                Identity Name
              </label>
              <input
                id="contact-name"
                className="w-full bg-surface-container border border-white/10 rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary outline-none transition-all disabled:opacity-60"
                placeholder="Full Name"
                type="text"
                name="name"
                value={form.name}
                onChange={updateField}
                disabled={status === 'sending'}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-email" className="font-mono text-xs text-primary uppercase tracking-wider">
                Email Protocol
              </label>
              <input
                id="contact-email"
                className="w-full bg-surface-container border border-white/10 rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary outline-none transition-all disabled:opacity-60"
                placeholder="email@example.com"
                type="email"
                name="email"
                value={form.email}
                onChange={updateField}
                disabled={status === 'sending'}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="font-mono text-xs text-primary uppercase tracking-wider">
                Transmission Message
              </label>
              <textarea
                id="contact-message"
                className="w-full bg-surface-container border border-white/10 rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary outline-none transition-all resize-y min-h-[120px] disabled:opacity-60"
                placeholder="Brief about the project or role..."
                rows={4}
                name="message"
                value={form.message}
                onChange={updateField}
                disabled={status === 'sending'}
                required
              />
            </div>

            {status === 'success' && (
              <p
                className="text-sm text-tertiary font-mono rounded-lg bg-tertiary/10 border border-tertiary/30 px-4 py-3"
                role="status"
              >
                {successText}
              </p>
            )}
            {status === 'error' && errorMessage && (
              <p className="text-sm text-error font-mono rounded-lg bg-error/10 border border-error/30 px-4 py-3" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-primary-container text-on-primary-container py-4 rounded-xl font-bold cyan-glow transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? 'Transmitting…' : 'Send Transmission'}
            </button>

            {!WEB3FORMS_KEY && (
              <p className="text-xs text-on-surface-variant font-mono text-center leading-relaxed">
                Sends via your email app (Gmail, Outlook, etc.). No third-party activation required.
              </p>
            )}
          </form>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <a
            href={`mailto:${EMAIL}`}
            className="glass-panel p-8 rounded-3xl flex items-center gap-6 group hover:border-primary/40 transition-all border border-transparent"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined text-3xl">mail</span>
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-on-surface-variant tracking-wider">Direct Mail</div>
              <div className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors">{EMAIL}</div>
            </div>
          </a>
          <div className="grid grid-cols-2 gap-6">
            <a
              className="glass-panel p-6 rounded-3xl flex flex-col items-center gap-4 hover:border-primary/40 transition-all border border-transparent"
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
            >
              <span className="material-symbols-outlined text-primary text-4xl">code</span>
              <span className="font-bold text-on-surface">GitHub</span>
            </a>
            <a
              className="glass-panel p-6 rounded-3xl flex flex-col items-center gap-4 hover:border-primary/40 transition-all border border-transparent"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
            >
              <span className="material-symbols-outlined text-primary text-4xl">share</span>
              <span className="font-bold text-on-surface">LinkedIn</span>
            </a>
          </div>
          <div className="glass-panel p-8 rounded-3xl bg-secondary/5 text-center border border-white/5">
            <p className="text-on-surface-variant font-mono text-sm mb-2">Location: Chennai, India</p>
            <p className="text-sm text-on-surface">Available for global remote opportunities &amp; relocation.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
