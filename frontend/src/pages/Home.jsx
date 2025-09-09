// src/pages/MemoryHistory.jsx
import { useMemo } from 'react'

// 조절 파라미터
const CARD_HEIGHT = 300          // 회색 카드 고정 높이
const MAX_LOGS = 500             // 화면에 표시할 최대 로그 줄 수

export default function MemoryHistory() {
  // TODO: 실제 로그 소스와 연결하세요.
  // 여기서는 가라 데이터(샘플)로 동작 확인만 합니다.
  const logs = useMemo(() => {
    const base = [
      '10:01:02 INFO Server started...',
      '10:01:03 INFO Listening on port 8080',
      '10:01:05 WARN Connection timeout',
      '10:01:08 ERROR DB connection failed',
    ]
    // 샘플을 늘려 스크롤 확인
    const many = []
    for (let i = 0; i < 200; i++) {
      many.push(
        `${String(10 + (i % 10)).padStart(2, '0')}:01:${String(i % 60).padStart(2, '0')} INFO Sample log line #${i}`
      )
      if (i % 17 === 0) many.push(`10:02:${String(i % 60).padStart(2, '0')} WARN Intermittent latency detected`)
      if (i % 41 === 0) many.push(`10:03:${String(i % 60).padStart(2, '0')} ERROR DB connection failed`)
    }
    return base.concat(many)
  }, [])

  const visibleLogs = useMemo(() => logs.slice(-MAX_LOGS), [logs])

  return (
    <>
      {/* 회색 카드: 고정 높이 */}
      <div style={S.card}>
        <div style={S.cardHeader}>
          <h2 style={S.cardTitle}>Memory-History</h2>
          <span style={S.badge}>Additional</span>
        </div>
      </div>

      {/* 다크 패널(검정 박스 내부에서 스크롤) */}
      <div style={S.darkPanel}>
        <div style={S.logBox} className="logBox">
          {visibleLogs.map((line, i) => {
            const cls =
              line.includes('ERROR') ? 'log error' :
              line.includes('WARN')  ? 'log warn'  :
              'log info'
            return (
              <div key={i} className={cls}>
                {line}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

const S = {
  /* 회색 카드 */
  card: {
    background: '#EEEEEE',
    borderRadius: 2,
    padding: 24,
    height: CARD_HEIGHT,      // 고정 높이 사용
  },
  cardHeader: {
    display: 'flex',
    flexDirection: 'column',  // 세로 배치
    alignItems: 'flex-start', // 왼쪽 기준 (필요 시 center)
    marginTop: 180,           // 위쪽 공간 띄우기
  },
  cardTitle: {
    margin: 0,
    fontSize: 22,
    fontWeight: 600,
    color: '#333',
    marginBottom: 12,         // 버튼과 간격
    marginLeft: 100,          // 오른쪽으로 밀기
  },
  badge: {
    display: 'inline-block',
    fontSize: 13,
    padding: '8px 14px',
    background: '#4A4A4A',
    color: '#fff',
    borderRadius: 6,
    fontWeight: 500,
    marginLeft: 100,          // 제목과 같은 라인으로 밀기
  },

  /* 다크 패널 (뷰포트 기준 고정 배치) */
  darkPanel: {
    position: 'fixed',
    top: '20%',               // 시작 위치(원하시면 조절)
    left: '42%',              // 중앙선 기준 오른쪽으로만 보이게 조절
    width: '53%',
    height: '60%',            // 패널 자체 높이
    background: '#000000',    // 요청대로 검정
    borderRadius: 6,
    zIndex: 10,
    boxShadow: '0 8px 24px rgba(0,0,0,.25)',
    display: 'flex',
    flexDirection: 'column',
    padding: 0,
    minHeight: 0,
  },

  /* 로그 박스 (실제 스크롤 영역) */
  logBox: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    padding: '12px 16px',     // 여백
    fontFamily: 'monospace',
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: '0.3px',
    color: '#FAFAFA',         // 가독성 높게
    scrollbarWidth: 'thin',   // Firefox
    scrollbarColor: '#555 #000000',
    // height: 300,           // ← 제거: 부모 높이를 채우도록
  },
}
