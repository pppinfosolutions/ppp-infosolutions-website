import { useState } from 'react'
import emailjs from '@emailjs/browser'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import './Contact.css'

// ── EmailJS configuration ────────────────────────────────────────────────
// 1. Create a free account at https://www.emailjs.com
// 2. Add an Email Service (e.g. Gmail) -> copy the Service ID
// 3. Create an Email Template with fields: from_name, company, from_email, phone, interest, message
//    -> copy the Template ID
// 4. Account > General > copy your Public Key
// Paste all three below. Full steps are in DEPLOYMENT.md.
const SERVICE_ID = 'YOUR_SERVICE_ID'
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  interest: '',
  message: '',
}

const interestOptions = [
  'CAD Design & Drafting',
  'CAM / Manufacturing',
  'CAE / Simulation',
  'PLM Solutions',
  'Engineering Consulting',
  'Other',
]

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (SERVICE_ID === 'YOUR_SERVICE_ID') {
      setStatus('not-configured')
      return
    }

    setStatus('sending')
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          company: form.company,
          from_email: form.email,
          phone: form.phone,
          interest: form.interest,
          message: form.message,
        },
        { publicKey: PUBLIC_KEY }
      )
      setStatus('sent')
      setForm(initialForm)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Have an engineering challenge? Let's solve it together."
        sub="Fill in the details below and it will land straight in our inbox — we'll get back to you shortly."
      />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <h2>PPP INFOSOLUTIONS</h2>
            <p className="body-text contact-subtitle">Engineering Technology &amp; Simulation Solutions</p>

            <div className="info-block">
              <span className="info-label">Email</span>
              <span>[Add official email address]</span>
            </div>
            <div className="info-block">
              <span className="info-label">Phone</span>
              <span>[Add contact number]</span>
            </div>
            <div className="info-block">
              <span className="info-label">Address</span>
              <span>[Add office address]</span>
            </div>
            <div className="info-block">
              <span className="info-label">Website</span>
              <span>[Add website URL]</span>
            </div>

            <div className="contact-cta-row">
              <a href="#contact-form" className="btn btn-outline contact-outline">Request a Demo</a>
              <a href="#contact-form" className="btn btn-outline contact-outline">Talk to Our Experts</a>
              <a href="#contact-form" className="btn btn-outline contact-outline">Send an Enquiry</a>
            </div>
          </Reveal>

          <Reveal as="form" id="contact-form" delay={100} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Full Name</label>
              <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
            </div>

            <div className="form-row-split">
              <div className="form-row">
                <label htmlFor="company">Company Name</label>
                <input id="company" name="company" type="text" value={form.company} onChange={handleChange} placeholder="Your company" />
              </div>
              <div className="form-row">
                <label htmlFor="phone">Contact Number</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Phone number" />
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="email">Business Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" />
            </div>

            <div className="form-row">
              <label htmlFor="interest">Area of Interest</label>
              <select id="interest" name="interest" required value={form.interest} onChange={handleChange}>
                <option value="" disabled>Select an area</option>
                {interestOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="message">Your Requirements</label>
              <textarea id="message" name="message" rows="5" required value={form.message} onChange={handleChange} placeholder="Tell us a bit about your project..." />
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
            </button>

            {status === 'sent' && (
              <p className="form-status success">Thanks — your message has been sent. We'll be in touch soon.</p>
            )}
            {status === 'error' && (
              <p className="form-status error">Something went wrong sending your message. Please try again or email us directly.</p>
            )}
            {status === 'not-configured' && (
              <p className="form-status warn">
                Form isn't connected to email yet — add your EmailJS Service ID, Template ID and
                Public Key in <code>src/pages/Contact.jsx</code> (see DEPLOYMENT.md).
              </p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
