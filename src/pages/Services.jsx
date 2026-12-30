import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LetteredSection from '../components/LetteredSection'
import Reveal from '../components/Reveal'
import './Inner.css'

const sections = [
  {
    letter: 'A',
    title: 'CAD – Computer-Aided Design',
    text: 'We help organizations convert product concepts into detailed engineering designs.',
    points: [
      '2D Drafting and Detailing',
      '3D Part and Assembly Modelling',
      'Product Design and Development',
      'Sheet Metal Design',
      'Surface Modelling',
      'Reverse Engineering',
      'Design Modification and Optimization',
      'Manufacturing Drawings',
      'Design Documentation',
    ],
  },
  {
    letter: 'B',
    title: 'CAE – Computer-Aided Engineering',
    text: 'We help engineering teams validate product designs virtually before physical manufacturing.',
    points: [
      'Structural Analysis',
      'Linear and Nonlinear Analysis',
      'Static and Dynamic Analysis',
      'Thermal Analysis',
      'Fatigue and Durability Analysis',
      'Vibration and Modal Analysis',
      'Fluid Flow Analysis',
      'Electromagnetic Analysis',
      'Manufacturing Process Simulation',
      'Design Optimization',
    ],
  },
  {
    letter: 'C',
    title: 'Engineering Consulting & Support',
    points: [
      'Engineering Design Consulting',
      'Simulation Consulting',
      'Product Development Support',
      'Design Validation',
      'Engineering Process Optimization',
      'Technical Training and Knowledge Transfer',
    ],
  },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title="Engineering services that drive innovation."
        sub="We provide comprehensive engineering services designed to support organizations throughout their product development journey."
      />

      <section className="section">
        <div className="container narrow">
          <Reveal className="feature-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1666618090858-fbcee636bd3e?fm=jpg&q=70&w=1400&auto=format&fit=crop"
              alt="Precision CNC machining for engineering components"
              loading="lazy"
              className="feature-image"
            />
          </Reveal>
        </div>

        <div className="container">
          {sections.map((s, i) => (
            <LetteredSection key={s.letter} delay={i * 80} {...s} />
          ))}

          <Reveal className="inline-cta">
            <p>Tell us what you're working on — we'll scope the right combination of services.</p>
            <Link to="/contact" className="btn btn-primary">Get a quote</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
