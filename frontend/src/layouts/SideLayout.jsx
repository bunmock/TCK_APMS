// src/layouts/SideLayout.jsx
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function SideLayout() {
  return (
    <div style={S.app}>
      <Sidebar />
      <main style={S.main}>
        {/* 상단 얇은 가로 보더 */}
        <div style={S.topbar} />
        {/* 페이지 컨텐츠가 바뀌는 영역 */}
        <div style={S.pageWrap}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

const S = {
  app: {
    display: 'flex',
    height: '100vh',
    background: '#FFFFFF',
    color: '#000',
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
  },
  main: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    borderLeft: '1px solid #DADDE1', // 좌측 세로 구분선(끊김 없음)
  },
  topbar: {
    height: 1,
    background: '#DADDE1',
    width: '100%',
  },
  pageWrap: {
    flex: 1,
    overflow: 'auto',
    padding: 24,
  },
}
