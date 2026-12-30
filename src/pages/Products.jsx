import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LetteredSection from '../components/LetteredSection'
import Reveal from '../components/Reveal'
import './Inner.css'

const sections = [
  {
    letter: 'A',
    title: 'CAD – Computer-Aided Design',
    points: [
      '2D CAD Design & Drafting',
      '3D Mechanical Design',
      'Product Design & Development',
      'Assembly Design',
      'Industrial Design',
      'Sheet Metal Design',
    ],
  },
  {
    letter: 'B',
    title: 'CAM – Computer-Aided Manufacturing',
    points: [
      'CNC Programming',
      'Milling & Turning',
      'Toolpath Generation',
      'Machining Simulation',
      'Die & Mold Manufacturing',
      'Manufacturing Process Optimization',
    ],
  },
  {
    letter: 'C',
    title: 'CAE – Computer-Aided Engineering',
    points: [
      'Finite Element Analysis',
      'Computational Fluid Dynamics',
      'Electromagnetic Simulation',
      'Multiphysics Simulation',
      'Thermal & Structural Analysis',
      'Design Optimization',
    ],
  },
  {
    letter: 'D',
    title: 'PLM – Product Lifecycle Management',
    points: [
      'Product Data Management',
      'Product Lifecycle Management',
      'Engineering Data Management',
      'Bill of Materials (BOM) Management',
      'Engineering Change Management',
      'Design Collaboration',
      'Digital Product Development',
    ],
  },
]

export default function Products() {
  return (
    <>
      <section className="page-hero-dark">
        <div className="container">
          <div className="eyebrow-line rise-in"><span className="stroke"></span><span>PRODUCTS</span></div>
          <h1 className="rise-in" style={{ animationDelay: '90ms' }}>Complete digital engineering solutions.</h1>
          <p className="page-hero-sub rise-in" style={{ animationDelay: '200ms' }}>
            PPP INFOSOLUTIONS offers a comprehensive portfolio of engineering software solutions to
            support product design, manufacturing, engineering analysis and product lifecycle
            management.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Reveal className="feature-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?fm=jpg&q=70&w=1400&auto=format&fit=crop"
              alt="Industrial robotic arm on a manufacturing line"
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
            <p>Want a walkthrough of any of these for your specific part or process?</p>
            <Link to="/contact" className="btn btn-primary">Request a demo</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
