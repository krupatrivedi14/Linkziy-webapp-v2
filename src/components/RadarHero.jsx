import { motion } from 'framer-motion'

export default function RadarHero() {
  return (
    <div className="hero-visual">
      <svg viewBox="0 0 500 500" fill="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id="sweepGrad" cx="0" cy="0" r="1" gradientTransform="translate(250 250) rotate(90) scale(220)">
            <stop stopColor="#00e0ff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#00e0ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#00e0ff" /><stop offset="1" stopColor="#3b74ff" />
          </linearGradient>
        </defs>
        <circle cx="250" cy="250" r="210" stroke="#1a2340" strokeWidth="1" />
        <circle cx="250" cy="250" r="150" stroke="#1a2340" strokeWidth="1" />
        <circle cx="250" cy="250" r="90" stroke="#1a2340" strokeWidth="1" />
        <motion.g
          style={{ transformOrigin: '250px 250px' }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 6 }}
        >
          <path d="M250 250 L250 40 A210 210 0 0 1 397 118 Z" fill="url(#sweepGrad)" />
        </motion.g>
        <g stroke="url(#lineGrad)" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.5">
          <line x1="250" y1="250" x2="130" y2="150" />
          <line x1="250" y1="250" x2="370" y2="160" />
          <line x1="250" y1="250" x2="380" y2="340" />
          <line x1="250" y1="250" x2="150" y2="370" />
          <line x1="250" y1="250" x2="90" y2="250" />
        </g>
        {[[130, 150, '#00e0ff', 2.4], [370, 160, '#3b74ff', 2], [380, 340, '#00e0ff', 2.8], [150, 370, '#3b74ff', 2.2], [90, 250, '#00e0ff', 2.6]].map(([cx, cy, color, dur], i) => (
          <motion.circle
            key={i} cx={cx} cy={cy} r={5} fill={color}
            animate={{ r: [4, 8, 4] }}
            transition={{ repeat: Infinity, duration: dur, ease: 'easeInOut' }}
          />
        ))}
        <circle cx="250" cy="250" r="4" fill="#eaeefa" />
      </svg>
      <motion.div className="hero-card hero-card-1" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}>
        <div className="k">New Reply</div><div className="v">Sarah Chen <span>Hot</span></div>
      </motion.div>
      <motion.div className="hero-card hero-card-2" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1.4 }}>
        <div className="k">Reply rate uplift</div><div className="v">8.4× <span>▲ live</span></div>
      </motion.div>
    </div>
  )
}
