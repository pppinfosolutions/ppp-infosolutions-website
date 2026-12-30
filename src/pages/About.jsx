import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import './Inner.css'

const mission = [
  'To deliver innovative and reliable engineering solutions to industries.',
  'To help customers improve product performance and manufacturing efficiency.',
  'To accelerate product development through digital engineering.',
  'To reduce physical prototyping, development time and engineering costs.',
  'To build long-term customer relationships through technical expertise and customer-focused services.',
  'To promote the adoption of simulation-driven product development.',
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="An engineering technology and services company."
        sub="PPP INFOSOLUTIONS is focused on helping industries improve their product development and manufacturing capabilities."
      />

      <section className="section">
        <div className="container narrow">
          <Reveal as="p" className="lead-text">
            We specialize in providing integrated CAD, CAM, CAE and PLM solutions, along with
            advanced engineering simulation services.
          </Reveal>
          <Reveal as="p" className="body-text" delay={80}>
            Our approach combines engineering knowledge, technological expertise and industry
            understanding to help customers solve complex engineering challenges. We aim to become
            a trusted engineering technology partner for organizations across automotive,
            aerospace, industrial machinery, heavy engineering, electronics, energy, transportation
            and manufacturing sectors.
          </Reveal>
          <Reveal as="p" className="body-text" delay={160}>
            Our focus is not just on providing software solutions but also on helping customers
            achieve measurable engineering and business outcomes.
          </Reveal>
        </div>
      </section>

      <section className="section alt-bg">
        <div className="container narrow">
          <Reveal className="section-head">
            <div className="eyebrow-line"><span className="stroke"></span><span>VISION</span></div>
            <h2>To become a trusted and recognized engineering technology partner.</h2>
          </Reveal>
          <Reveal as="p" className="body-text">
            Enabling industries to achieve excellence through innovation, digital engineering and
            advanced simulation technologies.
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div className="eyebrow-line"><span className="stroke"></span><span>MISSION</span></div>
            <h2>What we're working toward, every project.</h2>
          </Reveal>
          <div className="values-grid">
            {mission.map((text, i) => (
              <Reveal key={text} delay={i * 70} className="value-card">
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
