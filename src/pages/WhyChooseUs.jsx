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
  {
    name: 'Automotive & EV',
    img: 'https://images.unsplash.com/photo-1639246473723-5d6946d45878?fm=jpg&q=70&w=800&auto=format&fit=crop',
  },
  {
    name: 'Aerospace & Defence',
    img: 'https://images.unsplash.com/photo-1684073891328-a97d7eb6eadd?fm=jpg&q=70&w=800&auto=format&fit=crop',
  },
  {
    name: 'Industrial Machinery',
    img: 'https://images.unsplash.com/photo-1684259499227-e9844ab79747?fm=jpg&q=70&w=800&auto=format&fit=crop',
  },
  {
    name: 'Electronics & Electrical',
    img: 'https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?fm=jpg&q=70&w=800&auto=format&fit=crop',
  },
  {
    name: 'Foundry & Casting',
    img: 'https://images.unsplash.com/photo-1738162837389-3b02d6dd507b?fm=jpg&q=70&w=800&auto=format&fit=crop',
  },
  {
    name: 'Railways & Transportation',
    img: 'https://images.unsplash.com/photo-1638042395171-df4240d8c2ad?fm=jpg&q=70&w=800&auto=format&fit=crop',
  },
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
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 60} className="industry-tile">
                <div className="industry-photo-wrap">
                  <img src={ind.img} alt={ind.name} loading="lazy" className="industry-photo" />
                </div>
                <span className="industry-name">{ind.name}</span>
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
