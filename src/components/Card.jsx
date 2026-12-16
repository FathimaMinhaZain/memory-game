export default function Card({ card, onClick }) {
  return (
    <button type="button" className="card" onClick={() => onClick(card.id)}>
      <img src={card.image} alt="" />
      <span>{card.name}</span>
    </button>
  )
}