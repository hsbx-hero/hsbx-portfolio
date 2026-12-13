
import { useEffect, useState } from 'react'

function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)

    let current = 0
    let timeout

    const interval = setInterval(() => {
      current += 2
      setProgress(current)

      if (current >= 100) {
        clearInterval(interval)

        timeout = setTimeout(() => {
          onFinish()
        }, 700)
      }
    }, 30)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [onFinish])

  return (
    <div className="loader">
      <h1>HSBX<span>.</span></h1>

      <div className="loader-bottom">
        <span>INITIALIZING EXPERIENCE</span>
        <span>{String(progress).padStart(2, '0')}%</span>
      </div>

      <div className="loader-line">
        <div style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export default Loader
