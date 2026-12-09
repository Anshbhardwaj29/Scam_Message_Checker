import { Mascot } from './Mascot'
import { Scammer } from './Scammer'

const BUBBLES = [
  { text: 'Update your KYC now!', y: '-10px' },
  { text: "You're under digital arrest", y: '40px' },
  { text: 'You won ₹25 lakh 🎁', y: '-50px' },
  { text: 'Enter UPI PIN to get refund', y: '10px' },
]

/** Scammer throws scam messages, Shieldy's force field blocks them. Loops forever. */
export function HeroScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-villain"><Scammer size={170} /></div>
      {BUBBLES.map((b, i) => (
        <div key={b.text} className="fly" style={{ animationDelay: `${i * 1.6}s`, ['--y' as string]: b.y }}>
          <span className="fly-msg" style={{ animationDelay: `${i * 1.6}s` }}>{b.text}</span>
          <span className="fly-blk" style={{ animationDelay: `${i * 1.6}s` }}>🛡️ Blocked</span>
        </div>
      ))}
      <div className="scene-hero">
        <span className="forcefield" />
        <span className="forcefield f2" />
        <Mascot size={190} />
      </div>
    </div>
  )
}
