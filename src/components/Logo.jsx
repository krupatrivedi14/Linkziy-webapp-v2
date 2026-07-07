export default function Logo({ size = 28, dark = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: dark ? '#05070d' : 'var(--text)' }}>
      <span style={{
        width: size, height: size, borderRadius: 8,
        background: 'linear-gradient(145deg,var(--accent),var(--primary))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 20px -2px rgba(0,224,255,0.6)', flexShrink: 0
      }}>
        <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
          <path d="M4 12L11 5M4 12L11 19M4 12H20" stroke="#05070d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      linkziy
    </span>
  )
}
