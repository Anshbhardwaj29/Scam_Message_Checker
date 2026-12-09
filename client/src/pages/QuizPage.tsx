import { useState } from 'react'
import { Mascot } from '../components/characters/Mascot'
import { Icon } from '../components/Icon'
import { Confetti } from '../components/motion'
import { PageHero } from '../components/ui'
import { QUIZ } from '../data/quiz'
import { href } from '../lib/route'

export function QuizPage() {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<'Scam' | 'Safe' | null>(null)
  const [score, setScore] = useState(0)
  const finished = i >= QUIZ.length
  const q = QUIZ[Math.min(i, QUIZ.length - 1)]
  const correct = picked === q.answer

  function pick(a: 'Scam' | 'Safe') {
    if (picked) return
    setPicked(a)
    if (a === q.answer) setScore((s) => s + 1)
  }
  function next() {
    setPicked(null)
    setI((x) => x + 1)
  }
  function restart() {
    setI(0)
    setPicked(null)
    setScore(0)
  }

  const shareText = encodeURIComponent(
    `I scored ${score}/${QUIZ.length} on the "Real or Fake?" scam quiz! 🛡️ Can you beat me? If you're ever scammed, call 1930.`,
  )
  const verdictLine =
    score === QUIZ.length ? 'Perfect score. You are a scam-spotting pro! 🏆' : score >= 7 ? 'Great job! Just a few to watch out for.' : 'Good start. Read the Scam library and try again.'

  return (
    <>
      <PageHero eyebrow="60-second challenge" title="Real or Fake?" art={<Mascot mood="cheer" prop="trophy" size={170} />}>
        Read each message and decide: scam or safe? You'll see why after every answer.
      </PageHero>

      <div className="container">
        {finished ? (
          <section className="card quiz-done">
            {score >= 7 ? <Confetti pieces={60} /> : null}
            <Mascot mood={score >= 7 ? 'cheer' : 'thinking'} prop={score >= 7 ? 'trophy' : 'book'} size={150} />
            <div className="score-big">{score}/{QUIZ.length}</div>
            <h2 className="h3">{verdictLine}</h2>
            <div className="actions center">
              <button type="button" className="btn primary" onClick={restart}>Play again</button>
              <a className="btn whatsapp" href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={18} /> Challenge your family
              </a>
              {score < 7 ? <a className="btn secondary" href={href('library')}>Open Scam library</a> : null}
            </div>
          </section>
        ) : (
          <section className="card quiz" aria-live="polite">
            <div className="quiz-top">
              <span>Question {i + 1} of {QUIZ.length}</span>
              <span className="score-pill">⭐ {score}</span>
            </div>
            <div className="progress"><span style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>

            <div className="quiz-stage">
              <div className="quiz-mascot">
                <Mascot mood={!picked ? 'thinking' : correct ? 'cheer' : 'sad'} size={110} />
              </div>
              <div className="phone-frame" key={i}>
                <div className="phone-notch" aria-hidden="true" />
                <span className="sms-from">{q.from}</span>
                <div className="sms"><p>{q.text}</p></div>
              </div>
            </div>

            <div className="quiz-choices">
              {(['Scam', 'Safe'] as const).map((a) => {
                const state = !picked ? '' : a === q.answer ? 'right' : a === picked ? 'wrong' : 'dim'
                return (
                  <button key={a} type="button" className={`choice ${a.toLowerCase()} ${state}`} onClick={() => pick(a)} disabled={!!picked}>
                    {a === 'Scam' ? '⛔ Scam' : '✅ Safe'}
                  </button>
                )
              })}
            </div>

            {picked ? (
              <div className={`explain ${correct ? 'right' : 'wrong'}`}>
                <strong>{correct ? 'Correct!' : `Not quite. This one is ${q.answer.toLowerCase()}.`}</strong>
                <p>{q.explain}</p>
                <button type="button" className="btn primary" onClick={next} autoFocus>
                  {i + 1 === QUIZ.length ? 'See my score' : 'Next question'} <Icon name="arrow" size={16} />
                </button>
              </div>
            ) : null}
          </section>
        )}
      </div>
    </>
  )
}
