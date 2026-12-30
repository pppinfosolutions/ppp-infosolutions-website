import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import './WhyChooseUs.css'

const reasons = [
  { title: 'Integrated Solutions', text: 'CAD, CAM, CAE, PLM and Simulation under one roof.' },
  { title: 'Industry-Focused Approach', text: 'Solutions aligned with real manufacturing and engineering challenges.' },
  { title: 'Technical Expertise', text: 'Engineering-driven approach to product design and simulation.' },
  { title: 'Customer-Centric Support', text: 'Understanding customer requirements and delivering suitable solutions.' },
  { title: 'Improved Productivity', text: 'Helping reduce development time and engineering costs.' },
  { title: 'Long-Term Partnership', text: 'Building lasting relationships through continuous support and technical assistance.' },
]

const industries = [
  'Automotive & EV',
  'Aerospace & Defence',
  'Industrial Machinery',
  'Electronics & Electrical',
  'Foundry & Casting',
  'Railways & Transportation',
]

export default function WhyChooseUs() {
  return (
    <>
      <PageHero
        eyebrow="WHY CHOOSE PPP INFOSOLUTIONS"
        title="Your trusted partner in engineering excellence."
      />

      <section className="section">
        <div className="container">
          <div className="reasons-grid">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} className="reason-card">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="container">
          <Reveal className="section-head-sm">
            <div className="eyebrow-line"><span className="stroke"></span><span>INDUSTRIES WE SERVE</span></div>
            <h2>Built for the sectors that can't afford to guess.</h2>
          </Reveal>

          <div className="industries-grid">
            {industries.map((name, i) => (
              <Reveal key={name} delay={i * 60} className="industry-tile">
                <span className="industry-icon" aria-hidden="true" />
                <span className="industry-name">{name}</span>
              </Reveal>
            ))}
          </div>

          <div className="inline-cta">
            <p>See which of our simulation and engineering services fits your industry.</p>
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
