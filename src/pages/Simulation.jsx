import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import LetteredSection from '../components/LetteredSection'
import Reveal from '../components/Reveal'
import './Inner.css'

const sections = [
  {
    letter: 'A',
    title: 'FEA – Finite Element Analysis',
    text: 'Evaluate the structural integrity, strength and performance of engineering components under real-world operating conditions.',
    points: [
      'Linear Static Structural Analysis',
      'Nonlinear Structural Analysis',
      'Explicit Dynamics',
      'Implicit Dynamics',
      'Modal & Harmonic Analysis',
      'Fatigue & Durability Analysis',
      'Thermal Analysis',
      'Buckling Analysis',
      'Contact & Friction Analysis',
      'Topology & Design Optimization',
    ],
    benefits: 'Improved product reliability, reduced physical testing and optimized product designs.',
  },
  {
    letter: 'B',
    title: 'CFD – Computational Fluid Dynamics',
    text: 'Understand and optimize fluid flow, heat transfer and thermal performance using advanced computational simulation.',
    points: [
      'Fluid Flow Analysis',
      'Heat Transfer & Thermal Management',
      'Turbulence Modelling',
      'Multiphase Flow',
      'Combustion Analysis',
      'HVAC & Ventilation Analysis',
      'External Aerodynamics',
      'Internal Flow Analysis',
      'Pressure Drop Analysis',
      'Conjugate Heat Transfer',
    ],
    benefits: 'Improved flow performance, thermal efficiency and energy optimization.',
  },
  {
    letter: 'C',
    title: 'EMAG – Electromagnetic Simulation',
    text: 'Simulate electromagnetic fields and evaluate the performance of electrical and electronic systems.',
    points: [
      'Electromagnetic Field Analysis',
      'Low-Frequency Electromagnetics',
      'High-Frequency Electromagnetics',
      'Electric & Magnetic Field Analysis',
      'Motor & Generator Simulation',
      'Power Electronics Analysis',
      'Antenna & RF Analysis',
      'Signal & Power Integrity',
      'Electromagnetic Compatibility (EMC/EMI)',
    ],
    benefits: 'Improved electrical performance, reduced electromagnetic interference and optimized electronic product development.',
  },
  {
    letter: 'D',
    title: 'Forming Simulation',
    text: 'Optimize metal forming operations and improve manufacturing quality through virtual process simulation.',
    points: [
      'Sheet Metal Forming',
      'Deep Drawing',
      'Stamping & Press Forming',
      'Springback Analysis',
      'Wrinkling & Tearing Prediction',
      'Material Deformation Analysis',
      'Die Design Optimization',
      'Process Parameter Optimization',
    ],
    benefits: 'Reduced tooling iterations, minimized material wastage and improved production quality.',
  },
  {
    letter: 'E',
    title: 'Casting Simulation',
    text: 'Improve casting quality and minimize manufacturing defects through advanced casting process simulation.',
    points: [
      'Sand Casting',
      'Gravity Die Casting',
      'High Pressure Die Casting',
      'Low Pressure Die Casting',
      'Investment Casting',
      'Gating & Riser Design',
      'Solidification Analysis',
      'Shrinkage & Porosity Prediction',
      'Thermal Analysis',
      'Casting Defect Prediction',
    ],
    benefits: 'Reduced casting defects, improved yield, optimized gating systems and reduced production costs.',
  },
  {
    letter: 'F',
    title: 'Forging Simulation',
    text: 'Enhance forging process efficiency through virtual analysis and optimization of metal deformation.',
    points: [
      'Hot Forging Simulation',
      'Cold Forging Simulation',
      'Closed Die Forging',
      'Open Die Forging',
      'Metal Flow Analysis',
      'Die Filling Analysis',
      'Forging Load Prediction',
      'Temperature Distribution',
      'Defect Prediction',
      'Die Design Optimization',
    ],
    benefits: 'Improved die life, reduced material wastage, optimized forging processes and enhanced component quality.',
  },
]

export default function Simulation() {
  return (
    <>
      <PageHero
        eyebrow="SIMULATION"
        title="Predict. Validate. Optimize. Innovate."
        sub="Engineering simulation enables manufacturers to evaluate product performance, predict potential failures and optimize manufacturing processes before committing to expensive physical prototypes."
      />

      <section className="section">
        <div className="container narrow">
          <Reveal as="p" className="lead-text">
            At PPP INFOSOLUTIONS, we provide comprehensive simulation solutions that help industries
            improve product reliability, manufacturing quality and operational efficiency.
          </Reveal>

          <Reveal delay={80} className="feature-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1763568258458-ef825ca23fdd?fm=jpg&q=70&w=1400&auto=format&fit=crop"
              alt="Engineer reviewing simulation and analysis data on screen"
              loading="lazy"
              className="feature-image"
            />
          </Reveal>
        </div>

        <div className="container">
          {sections.map((s, i) => (
            <LetteredSection key={s.letter} delay={i * 60} {...s} />
          ))}

          <div className="inline-cta">
            <p>Want to see how simulation could de-risk your next design before it goes to tooling?</p>
            <Link to="/contact" className="btn btn-primary">Talk to Our Experts</Link>
          </div>
        </div>
      </section>
    </>
  )
}
