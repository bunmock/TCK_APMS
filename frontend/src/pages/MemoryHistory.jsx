// src/pages/MemoryHistory.jsx
export default function MemoryHistory() {
  return (
    <div style={S.card}>
      <div style={S.cardHeader}>
        <h2 style={S.cardTitle}>Memory-History</h2>
        <span style={S.badge}>Additional</span>
      </div>

      <div style={S.panelRow}>
        <div /> {/* 왼쪽 공간 */}
        <div style={S.darkPanel} /> {/* 오른쪽 다크 패널 */}
      </div>
    </div>
  )
}

const S = {
  card: { background: '#EEEEEE', borderRadius: 2, padding: 24 },
  cardHeader: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 },
  cardTitle: { margin: 0, fontSize: 18, fontWeight: 500, color: '#333' },
  badge: {
    display: 'inline-block',
    fontSize: 11,
    padding: '6px 10px',
    background: '#4A4A4A',
    color: '#fff',
    borderRadius: 6,
    boxShadow: 'inset 0 -1px 0 rgba(0,0,0,.15)',
  },
  panelRow: { display: 'grid', gridTemplateColumns: '1fr 520px', gap: 16, minHeight: 240 },
  darkPanel: { background: '#3D3D3D', height: 280, borderRadius: 2 },
}
