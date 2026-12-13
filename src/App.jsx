import { useEffect, useState, useCallback } from 'react'
import Loader from './Loader'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import SkillDetails from './SkillDetails'
import Terminal from './Terminal'
import { Analytics } from '@vercel/analytics/react'

function magneticMove(e) {
  const button = e.currentTarget
  const rect = button.getBoundingClientRect()

  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2

  button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`
}

function magneticReset(e) {
  e.currentTarget.style.transform = 'translate(0, 0)'
}
function HomePage() {
  const [showTopButton, setShowTopButton] = useState(false)
  const [showLoader, setShowLoader] = useState(true)
  const [heroReady, setHeroReady] = useState(false)

  const finishLoader = useCallback(() => {
    setShowLoader(false)

    requestAnimationFrame(() => {
      setHeroReady(true)
    })
  }, [])
  useEffect(() => {
  const handleScroll = () => {
    setShowTopButton(window.scrollY > 500)
  }

  window.addEventListener('scroll', handleScroll, { passive: true })

  return () => {
    window.removeEventListener('scroll', handleScroll)
  }
}, [])

  // SCROLL REVEAL
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          } else {
            entry.target.classList.remove('active')
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('.reveal:not(.hero-reveal)').forEach((element) => {
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])
  

  // HERO PARALLAX
  useEffect(() => {
    const hero = document.querySelector('.hero')

    if (!hero) return

    const handleScroll = () => {
      const rect = hero.getBoundingClientRect()
      const movement = rect.top * -0.25

      hero.style.setProperty('--parallax-y', `${movement}px`)
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true
    })

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  useEffect(() => {
  const updateProgress = () => {
    const scrollTop = window.scrollY
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight

    const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0

    document.querySelector('.scroll-progress')?.style.setProperty(
      'transform',
      `scaleX(${progress})`
    )
  }

  window.addEventListener('scroll', updateProgress, { passive: true })
  updateProgress()

  return () => {
    window.removeEventListener('scroll', updateProgress)
  }
}, [])

//rest of the site  
  return (
 <>
    <div className="scroll-progress"></div>

    <main className="website">    {showLoader && <Loader onFinish={finishLoader} />}
      {/* NAVBAR */}
      <nav className="navbar">
        <a className="logo" href="#">HSBX.</a>

        <div className="nav-links">
          <a href="#">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT</a>
        </div>

        <span className="nav-status">● AVAILABLE</span>
      </nav>


      {/* HERO */}

<section className="hero">
  <div className={`hero-content hero-reveal ${heroReady ? 'active' : ''}`}>
    <p className="eyebrow">
            PERSONAL ARCHIVE — 001
          </p>

          <h1>
            BEYOND
            <br />
            THE <span>ORDINARY.</span>
          </h1>

          <p className="description">
            Exploring the digital world through
            technology, creativity and curiosity.
            
          </p>

          <a
  href="#projects"
  className="explore-btn"
  onMouseMove={magneticMove}
  onMouseLeave={magneticReset}
>
  EXPLORE MY WORLD ↗
</a>
        </div>

<div className="hero-footer reveal h<div className={`hero-footer hero-reveal ${heroReady ? 'active' : ''}`}>ero-reveal">          
  <span>DESIGNED BY HSBX</span>
          <span>SCROLL TO DISCOVER ↓</span>
          <span>2026 — 2027</span>
        </div>

      </section>


      {/* ABOUT */}
      <section className="about" id="about">

        <div className="about-label">
          <span>01 / ABOUT</span>
          <span>THE PERSON BEHIND THE SCREEN</span>
        </div>

        <div className="about-content reveal">
          <p className="about-small">
            A LITTLE INTRODUCTION
          </p>

          <h2>
            NOT JUST A
            <br />
            <span>STUDENT.</span>
            <br />
            A CONSTANT EXPLORER.
          </h2>

          <p className="about-description">
            I'm a computer science student interested in
            cybersecurity, Linux systems and web development (for fun).
            I enjoy learning how things work and building
            projects along the way.
          </p>

          <div className="about-footer">
            <span>BASED IN MOROCCO</span>
            <span>ALWAYS LEARNING ↗</span>
          </div>
        </div>

      </section>

<section className="skills" id="skills">

  <div className="skills-label">
    <span>02 — SKILLS</span>
    <span>TOOLS & TECHNOLOGIES</span>
  </div>

  <div className="skills-intro">
    <p>WHAT I WORK WITH</p>
    <h2>
      MY TECHNICAL<br />
      <span>UNIVERSE.</span>
    </h2>
  </div>

  <div className="skills-list">

    <Link to="/skills/systems" className="skill-item reveal">
      <div className="skill-number">01</div>
      <div className="skill-info">
        <h3>SYSTEMS</h3>
        <p>Linux / Bash Scripting / SSH</p>
      </div>
      <span className="skill-arrow">↗</span>
    </Link>

    <Link to="/skills/network" className="skill-item reveal">
      <div className="skill-number">02</div>
      <div className="skill-info">
        <h3>NETWORK</h3>
        <p>TCP/IP / VLAN / DHCP</p>
      </div>
      <span className="skill-arrow">↗</span>
    </Link>

    <Link to="/skills/development" className="skill-item reveal">
      <div className="skill-number">03</div>
      <div className="skill-info">
        <h3>DEVELOPMENT</h3>
        <p>Python / C / OOP / Data Structures / UML</p>
      </div>
      <span className="skill-arrow">↗</span>
    </Link>

    <Link to="/skills/security" className="skill-item reveal">
      <div className="skill-number">04</div>
      <div className="skill-info">
        <h3>SECURITY</h3>
        <p>Cybersecurity Fundamentals</p>
      </div>
      <span className="skill-arrow">↗</span>
    </Link>

  </div>

  <div className="skills-footer">
    <span>ALWAYS LEARNING</span>
    <span>04 CATEGORIES</span>
  </div>

</section>



{/* PROJECTS */}
<section className="projects" id="projects">

  <div className="projects-label">
    <span>03 / SELECTED WORK</span>
    <span>EXPERIMENTS & CREATIONS</span>
  </div>

  <div className="projects-intro reveal">
    <p>BEHIND THE CODE</p>
    <h2>SELECTED<br /><span>WORKS.</span></h2>
    <span className="projects-count">02 PROJECTS — 2026</span>
  </div>

  <div className="project-item reveal">
    <div className="project-top">
      <span>01 — SYSTEM ADMINISTRATION</span>
      <span>LINUX / BASH</span>
    </div>

    <div className="project-main">
      <span className="project-big-number">01</span>
      <div className="project-info">
        <h3>LINUX<br />ADMINISTRATION<br /><span>LAB.</span></h3>
        <p>
          A practical Linux environment exploring
          system administration, permissions,
          SSH, services and networking.
        </p>
        <a href="https://github.com/hsbx-hero/linux-administration-lab"target='_blank' className="project-link">EXPLORE PROJECT ↗</a>
      </div>
    </div>
  </div>

  <div className="project-item">
    <div className="project-top">
      <span>02 — SYSTEM MONITORING</span>
      <span>LINUX / SHELL SCRIPT</span>
    </div>

    <div className="project-main">
      <span className="project-big-number">02</span>
      <div className="project-info">
        <h3>CYBERLAB<br />SYSTEM<br /><span>MONITOR.</span></h3>
        <p>
          A Bash-based monitoring tool for
          system statistics, network information,
          activity logs and backups.
        </p>
        <a href="https://github.com/hsbx-hero/Cyber-Lab-Monitor" target='_blank' className="project-link">EXPLORE PROJECT ↗</a>
      </div>
    </div>
  </div>

  <div className="projects-end">
    <span>MORE EXPERIMENTS IN PROGRESS</span>
    <span>HSBX. © 2026</span>
  </div>

</section>
<Terminal />

{/* CONTACT */}
<section className="contact" id="contact">

  <div className="contact-label">
    <span>04 / GET IN TOUCH</span>
    <span>OPEN TO CONNECTIONS</span>
  </div>

  <div className="contact-content reveal">
    <p>HAVE AN IDEA?</p>

    <h2>
      LET'S MAKE
      <br />
      <span>IT HAPPEN.</span>
    </h2>
    <a
  href="mailto:hassibmoodad17@gmail.com"
  className="contact-email"
  onMouseMove={magneticMove}
  onMouseLeave={magneticReset}
>
      GET IN TOUCH ↗
    </a>
  </div>
<div className="social-links">

  <a
    href="https://github.com/hsbx-hero"
    target="_blank"
    rel="noreferrer"
  >
    GITHUB ↗
  </a>

  <a
    href="https://www.linkedin.com/in/hassib-moodad-18647439a/"
    target="_blank"
    rel="noreferrer"
  >
    LINKEDIN ↗
  </a>

  <a
    href="https://www.instagram.com/aves_mortis/"
    target="_blank"
    rel="noreferrer"
  >
    INSTAGRAM ↗
  </a>

</div>
     </section>
     <button
  className={`back-to-top ${showTopButton ? 'visible' : ''}`}
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  aria-label="Back to top"
>
  ↑
</button>
    </main>
    </>
  )
}


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/skills/:category" element={<SkillDetails />} />
      </Routes>

      <Analytics />
    </>
  )
}


export default App
