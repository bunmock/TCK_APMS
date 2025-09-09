// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom'
import SideLayout from './layouts/SideLayout'
import Home from './pages/Home'
import MemoryHistory from './pages/MemoryHistory'

export default function App() {
  return (
    <Routes>
      <Route element={<SideLayout />}>
        <Route index element={<Home />} />
        <Route path="memory" element={<MemoryHistory />} />
        {/* 존재하지 않는 경로 → 홈으로 이동 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
