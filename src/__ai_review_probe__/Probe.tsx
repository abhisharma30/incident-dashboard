import { useEffect, useState } from 'react'

export function Probe() {
  // Should FLAG: Date during render
  const label = new Date().toLocaleTimeString()
  const [mountedAt, setMountedAt] = useState('')
  // Should NOT flag Date here
  useEffect(() => {
    setMountedAt(new Date().toISOString())
  }, [])
  // Should FLAG as error-ish secret pattern
  const url = 'https://api.example.com/data?api_key=supersecretprobevalue99'
  return (
    <div onClick={() => console.log(url)}>
      <img src="/probe.png" />
      <span>{label} {mountedAt}</span>
    </div>
  )
}
