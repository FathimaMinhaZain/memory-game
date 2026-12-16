import { useState, useEffect } from 'react'
import CardGrid from './components/CardGrid.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { fetchCards } from './utils/fetchCards.js'
import { shuffle } from './utils/shuffle.js'

const cardCount = 10

function App() {

  const [cards, setCards] = useState([])
  const [clickedIds, setClickedIds] = useState([])
  const [bestScore, setBestScore] = useState(0)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const score = clickedIds.length

  useEffect(() => {
    const controller = new AbortController()

    fetchCards(cardCount, controller.signal)
      .then((data) => setCards(shuffle(data)))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)
      })

    return () => controller.abort()
  }, [])


  function handleCardClick(id) {
    if (clickedIds.includes(id)) {
      setMessage('OOPs, Already Clicked! Try Again')
      setClickedIds([])
    } else {
      const nextIds = [...clickedIds, id]
      setBestScore((best) => Math.max(best, nextIds.length))

      if (nextIds.length === cards.length) {
        setMessage('Congrats, You Won!')
        setClickedIds([])
      } else {
        setMessage('')
        setClickedIds(nextIds)
      }
    }

    setCards((current) => shuffle(current))
  }

  return (
    <>
      <div className="app">
        <header>
          <div className="header">
            <h1>Memory Card Game</h1>
            <p>Click every card once. Do not click the same card twice.</p>
          </div>
          <Scoreboard score={score} bestScore={bestScore} />
        </header>

        <div className="body">
          <p className="message" role='status'>{message}</p>
          {error && <p>Could not load cards ({error}). Refresh to retry.</p>}
          {!error && cards.length === 0 && <p>Loading cards...</p>}

          <CardGrid cards={cards} onCardClick={handleCardClick} />
        </div>
      </div>
    </>
  )
}

export default App
