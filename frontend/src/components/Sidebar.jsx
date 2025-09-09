// src/components/Sidebar.jsx
import logo from '../assets/tckLogo.png'

export default function Sidebar() {
  const ips = ['10.10.9.43','10.10.9.44','10.10.9.45','10.10.9.46','10.10.9.59','10.10.9.60']

  return (
    <aside style={S.sidebar}>
      <div style={S.logoWrap}>
        <img src={logo} alt="TCK Logo" style={S.logo} />
      </div>

      {/* 필요 시 보이는 선로 바꾸려면 background를 '#DADDE1' 등으로 변경 */}
      <div style={S.hr} />

      {/* 로고 아래 남은 공간 전체에서 가로/세로 중앙 정렬 */}
      <div style={S.ipZone}>
        <nav style={S.ipList}>
          {ips.map(ip => (
            <div key={ip} className="ip-item">{ip}</div>
          ))}
        </nav>
      </div>
    </aside>
  )
}

const S = {
  sidebar: {
    width: 280,
    flex: '0 0 280px',
    background: '#FFFFFF',
    paddingTop: 24,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  logoWrap: {
    marginTop: 40,
    marginBottom: 70,
    display: 'flex',
    justifyContent: 'center',
  },
  logo: {
      height: 60,
      objectFit: 'contain'
  },
  hr: {
    width: '60%',
    height: 1,
    background: '#FFFFFF',   // 눈에 띄게 하려면 '#DADDE1'
    margin: '16px 0',
    alignSelf: 'center',
  },
  ipZone: {
    //flex: 1,
    width: '100%',
    display: 'flex',
    alignItems: 'center',     // 수직 중앙
    justifyContent: 'center', // 수평 중앙
  },
  ipList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 35,
    alignItems: 'center',
  },
}
