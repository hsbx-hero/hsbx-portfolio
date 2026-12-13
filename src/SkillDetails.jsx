
import { useParams, Link } from 'react-router-dom'
import './SkillDetails.css'

const skills = {
  systems: {
    number: '01',
    title: 'SYSTEMS',
    subtitle: 'Understanding the systems beneath the interface.',
    description:
      'Operating systems and command-line tools used to manage and interact with computers and servers.',
    technologies: [
      {
        name: 'Linux',
        description: 'An open-source operating system widely used in servers, development and cybersecurity.',
        use: 'Manage files, users, permissions, processes and system services.'
      },
      {
        name: 'Bash Scripting',
        description: 'A scripting language used to automate tasks in Linux environments.',
        use: 'Automate repetitive commands, backups and system administration tasks.'
      },
      {
        name: 'SSH',
        description: 'A secure protocol for connecting to remote computers.',
        use: 'Access and manage remote servers securely.'
      }
    ]
  },

  network: {
    number: '02',
    title: 'NETWORK',
    subtitle: 'Understanding how devices communicate.',
    description:
      'Networking concepts that explain how computers exchange information.',
    technologies: [
      {
        name: 'TCP/IP',
        description: 'The fundamental communication protocols used across the Internet.',
        use: 'Understand addressing, communication and data transmission.'
      },
      {
        name: 'VLAN',
        description: 'A way to divide a physical network into separate logical networks.',
        use: 'Organize networks and isolate groups of devices.'
      },
      {
        name: 'DHCP',
        description: 'A protocol that automatically assigns IP configuration to devices.',
        use: 'Manage IP addresses and network configuration.'
      }
    ]
  },

  development: {
    number: '03',
    title: 'DEVELOPMENT',
    subtitle: 'Building logic, applications and solutions.',
    description:
      'Programming and software development concepts used to create applications and solve problems.',
    technologies: [
      {
        name: 'Python',
        description: 'A versatile programming language known for its readable syntax.',
        use: 'Build scripts, automate tasks and explore cybersecurity tools.'
      },
      {
        name: 'C',
        description: 'A low-level programming language that gives direct control over memory.',
        use: 'Understand memory, pointers and how software works internally.'
      },
      {
        name: 'OOP',
        description: 'Object-Oriented Programming organizes code around objects and classes.',
        use: 'Build structured, reusable and maintainable applications.'
      },
      {
        name: 'Data Structures',
        description: 'Ways of organizing and storing data efficiently.',
        use: 'Understand lists, stacks, queues, trees and algorithms.'
      },
      {
        name: 'UML',
        description: 'A visual language for describing software systems.',
        use: 'Plan and represent application structure and behavior.'
      }
    ]
  },

  security: {
    number: '04',
    title: 'SECURITY',
    subtitle: 'Learning how to protect digital environments.',
    description:
      'Fundamental concepts for understanding risks and protecting systems, networks and information.',
    technologies: [
      {
        name: 'Cybersecurity Fundamentals',
        description: 'The basic principles behind protecting digital systems and information.',
        use: 'Understand threats, vulnerabilities and security practices.'
      },
      {
        name: 'System Security',
        description: 'Practices that help protect operating systems and their resources.',
        use: 'Understand permissions, updates and access control.'
      },
      {
        name: 'Network Security',
        description: 'Techniques used to protect network communications and infrastructure.',
        use: 'Understand network risks, segmentation and secure communication.'
      }
    ]
  }
}

export default function SkillDetails() {
  const { category } = useParams()
  const skill = skills[category]

  if (!skill) {
    return (
      <main className="skill-detail">
        <h1>PAGE NOT FOUND.</h1>
        <Link to="/">← BACK HOME</Link>
      </main>
    )
  }

  return (
    <main className="skill-detail">
      <nav className="detail-nav">
        <Link to="/">HSBX.</Link>
        <span>SKILLS / {skill.number}</span>
      </nav>

      <section className="detail-hero">
        <p>PERSONAL ARCHIVE — {skill.number}</p>
        <h1>{skill.title}.</h1>
        <h2>{skill.subtitle}</h2>
        <p>{skill.description}</p>
      </section>

      <section className="technology-list">
        <p className="detail-label">WHAT I EXPLORE</p>

        {skill.technologies.map((tech, index) => (
          <article className="technology-item" key={tech.name}>
            <span>0{index + 1}</span>

            <div>
              <h3>{tech.name}</h3>
              <p>{tech.description}</p>
              <p className="technology-use">
                <strong>WHAT IT'S USEFUL FOR</strong>
                {tech.use}
              </p>
            </div>
          </article>
        ))}
      </section>

      <footer className="detail-footer">
        <Link to="/">← BACK TO HOME</Link>
        <span>DESIGNED BY HSBX — 2026</span>
      </footer>
    </main>
  )
}
