import Reveal from './Reveal'
import './LetteredSection.css'

export default function LetteredSection({ letter, title, text, points, benefits, delay = 0 }) {
  return (
    <Reveal delay={delay} className="lettered-section">
      <div className="lettered-head">
        <span className="lettered-badge">{letter}</span>
        <h3>{title}</h3>
      </div>
      {text && <p className="body-text lettered-text">{text}</p>}
      {points && points.length > 0 && (
        <div className="lettered-grid">
          {points.map((pt) => (
            <div className="lettered-point" key={pt}>{pt}</div>
          ))}
        </div>
      )}
      {benefits && (
        <p className="lettered-benefits"><strong>Key Benefits:</strong> {benefits}</p>
      )}
    </Reveal>
  )
}
