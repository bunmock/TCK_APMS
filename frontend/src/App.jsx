import { useEffect, useState } from 'react'

export default function App(){
  const [msg, setMsg] = useState('Loading...')
  useEffect(() => {
    fetch('/api/hello?name=JH')
      .then(r => r.json())
      .then(d => setMsg(d.message))
      .catch(() => setMsg('Error'))
  }, [])
  return <h1 style={{fontFamily:'sans-serif'}}>{msg}</h1>
}
