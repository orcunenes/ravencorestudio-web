import './SectionLabel.css'

function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      {number && <span className="section-label__number">{number}</span>}
      <span className="section-label__text">{children}</span>
    </div>
  )
}

export default SectionLabel
