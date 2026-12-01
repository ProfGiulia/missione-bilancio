import { useState, useEffect } from 'react'
import MissionOne from './MissionOne'
import MissionTwo from './MissionTwo'
import MissionThree from './MissionThree'
import './App.css'
import { jsPDF } from 'jspdf'

function loadProgress() {
  try {
    const saved = localStorage.getItem('missione-bilancio-progress')
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}
function downloadCertificate(student, missionOneResult, missionTwoResult, missionThreeResult) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const totalScore = missionOneResult.score + missionTwoResult.score + missionThreeResult.score
  const totalQuestions = missionOneResult.total + missionTwoResult.total + missionThreeResult.total
  const percentage = Math.round((totalScore / totalQuestions) * 100)
  const date = new Date().toLocaleDateString('it-IT')

  const navy = [25, 63, 82]
  const teal = [39, 100, 119]
  const gold = [190, 148, 67]
  const paleGold = [234, 213, 168]
  const ink = [39, 57, 68]
  const muted = [94, 113, 123]
  const ivory = [252, 250, 245]
  const white = [255, 255, 255]

  function text(value, x, y, size, color, style = 'normal', align = 'center', font = 'helvetica') {
    doc.setFont(font, style)
    doc.setFontSize(size)
    doc.setTextColor(...color)
    doc.text(String(value), x, y, { align })
  }

  function line(x1, y1, x2, y2, color, width = 0.3) {
    doc.setDrawColor(...color)
    doc.setLineWidth(width)
    doc.line(x1, y1, x2, y2)
  }

  // Carta e doppia cornice
  doc.setFillColor(...ivory)
  doc.rect(0, 0, 210, 297, 'F')
  doc.setDrawColor(...navy)
  doc.setLineWidth(0.65)
  doc.rect(8, 8, 194, 281, 'S')
  doc.setDrawColor(...gold)
  doc.setLineWidth(0.25)
  doc.rect(10.5, 10.5, 189, 276, 'S')

  // Intestazione a contrasto e fregi geometrici
  doc.setFillColor(...navy)
  doc.rect(13, 13, 184, 60, 'F')
  doc.setFillColor(...teal)
  doc.triangle(13, 13, 43, 13, 13, 43, 'F')
  doc.triangle(197, 73, 167, 73, 197, 43, 'F')
  doc.setFillColor(...gold)
  doc.rect(13, 73, 184, 1.1, 'F')
  doc.setDrawColor(...paleGold)
  doc.setLineWidth(0.45)
  doc.circle(105, 26, 6, 'S')
  text('MB', 105, 27.5, 11, paleGold, 'bold')
  text('ATTESTATO DI PARTECIPAZIONE', 105, 46, 22, white, 'bold', 'center', 'times')
  line(83, 52, 127, 52, paleGold, 0.45)
  text('LABORATORIO DI ECONOMIA AZIENDALE', 105, 62, 10, paleGold, 'bold')

  // Intestazione nominativa
  text('Si attesta che', 105, 89, 12, muted)
  const fullName = `${student.name} ${student.surname}`.trim()
  doc.setFont('times', 'bold')
  let nameSize = 31
  doc.setFontSize(nameSize)
  while (doc.getTextWidth(fullName) > 164 && nameSize > 12) {
    nameSize -= 1
    doc.setFontSize(nameSize)
  }
  text(fullName, 105, 105, nameSize, navy, 'bold', 'center', 'times')
  line(43, 111, 167, 111, gold, 0.35)
  const classLabel = `Classe: ${student.className}`
  doc.setFont('helvetica', 'normal')
  let classSize = 11
  doc.setFontSize(classSize)
  while (doc.getTextWidth(classLabel) > 164 && classSize > 8) {
    classSize -= 0.5
    doc.setFontSize(classSize)
  }
  text(classLabel, 105, 120, classSize, muted)
  text('ha completato le tre missioni del laboratorio,', 105, 133, 12, ink)
  text('dedicate alla riclassificazione e all’analisi di bilancio.', 105, 140, 12, ink)

  // Risultati delle singole missioni
  text('RISULTATI OTTENUTI', 105, 157, 11, navy, 'bold')
  line(25, 160, 185, 160, paleGold)
  const results = [
    ['01', 'Missione 1 - Riclassificazione', missionOneResult],
    ['02', 'Missione 2 - Individuazione errori', missionTwoResult],
    ['03', 'Missione 3 - Analisi della redditività', missionThreeResult],
  ]

  results.forEach(([number, label, result], i) => {
    const y = 165 + i * 15
    doc.setFillColor(...white)
    doc.setDrawColor(224, 225, 219)
    doc.setLineWidth(0.25)
    doc.roundedRect(25, y, 160, 12, 2, 2, 'FD')
    doc.setFillColor(...navy)
    doc.roundedRect(28, y + 2, 10, 8, 1.2, 1.2, 'F')
    text(number, 33, y + 7.3, 10, paleGold, 'bold')
    text(label, 43, y + 7.5, 10.5, ink, 'normal', 'left')
    text(`${result.score}/${result.total}`, 179, y + 7.6, 12, navy, 'bold', 'right')
  })

  // Punteggio complessivo in evidenza
  doc.setFillColor(...navy)
  doc.roundedRect(25, 215, 160, 36, 3, 3, 'F')
  doc.setDrawColor(...gold)
  doc.setLineWidth(0.4)
  doc.roundedRect(26.5, 216.5, 157, 33, 2, 2, 'S')
  text('PUNTEGGIO FINALE', 105, 225, 10, paleGold, 'bold')
  text(`${totalScore}/${totalQuestions} (${percentage}%)`, 105, 237, 25, white, 'bold')
  doc.setFillColor(69, 100, 115)
  doc.roundedRect(52, 242, 106, 2.5, 1.25, 1.25, 'F')
  const progressWidth = Math.max(0, Math.min(106, 106 * totalScore / totalQuestions))
  if (progressWidth > 0) {
    doc.setFillColor(...gold)
    const radius = Math.min(1.25, progressWidth / 2)
    doc.roundedRect(52, 242, progressWidth, 2.5, radius, radius, 'F')
  }

  // Data di rilascio
  text(`Data di rilascio: ${date}`, 105, 268, 11, muted)
  line(87, 276, 123, 276, gold, 0.4)

  doc.save(`Attestato_${student.surname}_${student.name}.pdf`)
}

function App() {
const [student, setStudent] = useState(() =>
  loadProgress().student || {
    name: '',
    surname: '',
    className: '',
  }
)

const [started, setStarted] = useState(() =>
  Boolean(loadProgress().started)
)

const [activeMission, setActiveMission] = useState(null)

const [missionOneResult, setMissionOneResult] = useState(() =>
  loadProgress().missionOneResult || null
)

const [missionTwoResult, setMissionTwoResult] = useState(() =>
  loadProgress().missionTwoResult || null
)
const [missionThreeResult, setMissionThreeResult] = useState(() => {
  const saved = loadProgress().missionThreeResult
  return saved?.version === 2 ? saved : null
})

useEffect(() => {
  localStorage.setItem(
    'missione-bilancio-progress',
    JSON.stringify({
      student,
      started,
      missionOneResult,
      missionTwoResult,
      missionThreeResult,
    })
  )
}, [student, started, missionOneResult, missionTwoResult, missionThreeResult])
  function handleChange(e) {
    const { name, value } = e.target
    setStudent(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (
      student.name.trim() &&
      student.surname.trim() &&
      student.className.trim()
    ) {
      setStarted(true)
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Missione Bilancio">
          <span className="brand-icon">MB</span>
          <span>MISSIONE <strong>BILANCIO</strong></span>
        </a>
        <span className="topbar-label">LABORATORIO DI ECONOMIA AZIENDALE</span>
      </header>

      {!started ? (
        <main>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">
                <span className="eyebrow-dot"></span>
                LABORATORIO INTERATTIVO · QUINTA SIA
              </span>

              <h1>
                Missione
                <span>Bilancio.</span>
              </h1>

              <p className="hero-description">
                Un'azienda, un bilancio da riclassificare, errori da scoprire
                e indici di redditività da calcolare. Dimostra le tue competenze
                di economia aziendale.
              </p>

              <div className="hero-tags">
                <span>01 · Riclassificazione</span>
                <span>02 · Caccia agli errori</span>
                <span>03 · Analisi della redditività</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-card visual-card-back">
                <span className="visual-small">REPORT AZIENDALE</span>
                <div className="fake-lines">
                  <i></i><i></i><i></i><i></i>
                </div>
              </div>
              <div className="visual-card visual-card-front">
                <div className="document-top">
                  <span className="document-icon">▤</span>
                  <span>DOCUMENTO RISERVATO</span>
                </div>
                <div className="document-title">ROSSI S.r.l.</div>
                <div className="document-subtitle">
                  Bilancio d'esercizio 2025
                </div>
                <div className="document-divider"></div>
                <div className="document-row">
                  <span>Totale attivo</span>
                  <strong>500.000 €</strong>
                </div>
                <div className="document-row">
                  <span>Totale fonti</span>
                  <strong>500.000 €</strong>
                </div>
                <div className="document-row">
                  <span>Utile d'esercizio</span>
                  <strong className="gold-text">22.000 €</strong>
                </div>
                <div className="document-stamp">DA VERIFICARE</div>
              </div>
              <div className="floating-number">01 / 03</div>
            </div>
          </section>

          <section className="intro-section">
            <div className="section-heading">
              <span className="section-kicker">IL TUO INCARICO</span>
              <h2>Sei pronto a diventare un consulente?</h2>
              <p>
                La Rossi S.r.l. ha affidato al tuo studio di consulenza
                un incarico importante. Prima di presentare il bilancio
                alla banca, occorre verificarlo, riclassificarlo e analizzarne la redditività.
              </p>
            </div>

            <div className="mission-preview">
              <article className="mission-card">
                <div className="mission-icon blue">01</div>
                <div>
                  <span className="card-label">PRIMA MISSIONE</span>
                  <h3>Riclassifica il bilancio</h3>
                  <p>
                    Sistema lo Stato patrimoniale e il Conto economico
                    nelle rispettive categorie.
                  </p>
                </div>
              </article>

              <article className="mission-card">
                <div className="mission-icon gold">02</div>
                <div>
                  <span className="card-label">SECONDA MISSIONE</span>
                  <h3>Trova gli errori</h3>
                  <p>
                    Controlla il lavoro di un collega e correggi
                    le classificazioni sbagliate.
                  </p>
                </div>
              </article>

              <article className="mission-card">
                <div className="mission-icon blue">03</div>
                <div>
                  <span className="card-label">TERZA MISSIONE</span>
                  <h3>Analizza la redditività</h3>
                  <p>Calcola gli indici di redditività della Rossi S.r.l.</p>
                </div>
              </article>
            </div>
          </section>

          <section className="student-section">
            <div className="student-panel">
              <div className="student-heading">
                <span className="section-kicker">PRIMA DI INIZIARE</span>
                <h2>Identificati, consulente.</h2>
                <p>
                  Inserisci i tuoi dati per personalizzare il tuo
                  percorso e l'attestato finale.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="student-form">
                <div className="form-field">
                  <label htmlFor="name">Nome</label>
                  <input
                    id="name"
                    name="name"
                    value={student.name}
                    onChange={handleChange}
                    placeholder="Il tuo nome"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="surname">Cognome</label>
                  <input
                    id="surname"
                    name="surname"
                    value={student.surname}
                    onChange={handleChange}
                    placeholder="Il tuo cognome"
                    required
                  />
                </div>

                <div className="form-field full-field">
                  <label htmlFor="className">Classe</label>
                  <input
                    id="className"
                    name="className"
                    value={student.className}
                    onChange={handleChange}
                    placeholder="Es. 5 A SIA"
                    required
                  />
                </div>

                <button className="start-button" type="submit">
                  INIZIA LA MISSIONE <span>→</span>
                </button>
              </form>
            </div>
          </section>
        </main>
      ) : activeMission === 1 ? (
  <MissionOne
    onExit={() => setActiveMission(null)}
    onComplete={(score, total) => {
      if (!missionOneResult) {
        setMissionOneResult({ score, total })
      }
    }}
  />
) : activeMission === 2 ? (
  <MissionTwo
    onExit={() => setActiveMission(null)}
    onComplete={(score, total) => {
      if (!missionTwoResult) {
        setMissionTwoResult({ score, total })
      }
    }}
  />
) : activeMission === 3 ? (
  <MissionThree
    onExit={() => setActiveMission(null)}
    onComplete={(score, total) => {
setMissionThreeResult(prev => prev ?? {
  score,
  total,
  version: 2,
})    }}
  />
) : (
        <main className="dashboard">
          <div className="welcome-panel">
            <span className="section-kicker">AREA PERSONALE</span>
            <h1>
              Benvenuto, {student.name}!
            </h1>
            <p>
              {student.surname} · Classe {student.className}
            </p>
            <p className="dashboard-description">
              Il tuo incarico presso lo studio di consulenza
              Rossi S.r.l. sta per iniziare.
            </p>
          </div>

{missionOneResult && missionTwoResult && missionThreeResult && (
  <div className="certificate-section">
    <h2>Hai completato tutte e tre le missioni!</h2>
    <p>
      Il tuo punteggio complessivo è{' '}
      {missionOneResult.score + missionTwoResult.score + missionThreeResult.score}/
      {missionOneResult.total + missionTwoResult.total + missionThreeResult.total}.
    </p>
    <button
      className="primary-button"
      onClick={() =>
        downloadCertificate(student, missionOneResult, missionTwoResult, missionThreeResult)
      }
    >
      Scarica il tuo attestato PDF
    </button>
  </div>
)}
<h2>Le tue missioni</h2>

<div className="dashboard-missions">
  <article
    className="mission-card dashboard-card"
    onClick={() => setActiveMission(1)}
    style={{ cursor: 'pointer' }}
  >
    <div className="mission-icon blue">01</div>
    <div>
      <span className="card-label">PRIMA MISSIONE</span>
      <h3>Riclassifica il bilancio</h3>
      <p>Stato patrimoniale e Conto economico.</p>

      {missionOneResult ? (
        <span className="coming-soon">
          COMPLETATA · {missionOneResult.score}/{missionOneResult.total} RISPOSTE CORRETTE
        </span>
      ) : (
        <span className="coming-soon">INIZIA LA MISSIONE →</span>
      )}
    </div>
  </article>

  <article
    className="mission-card dashboard-card"
    onClick={() => setActiveMission(2)}
    style={{ cursor: 'pointer' }}
  >
    <div className="mission-icon gold">02</div>
    <div>
      <span className="card-label">SECONDA MISSIONE</span>
      <h3>Trova gli errori</h3>
      <p>Individua e correggi le classificazioni errate.</p>

      {missionTwoResult ? (
        <span className="coming-soon">
          COMPLETATA · {missionTwoResult.score}/{missionTwoResult.total} RISPOSTE CORRETTE
        </span>
      ) : (
        <span className="coming-soon">INIZIA LA MISSIONE →</span>
      )}
    </div>
  </article>

  <article
    className="mission-card dashboard-card"
    onClick={() => setActiveMission(3)}
    style={{ cursor: 'pointer' }}
  >
    <div className="mission-icon blue">03</div>
    <div>
      <span className="card-label">TERZA MISSIONE</span>
      <h3>Analizza la redditività</h3>
      <p>Calcola gli indici di redditività della Rossi S.r.l.</p>

      {missionThreeResult ? (
        <span className="coming-soon">
          COMPLETATA · {missionThreeResult.score}/{missionThreeResult.total} RISPOSTE CORRETTE
        </span>
      ) : (
        <span className="coming-soon">INIZIA LA MISSIONE →</span>
      )}
    </div>
  </article>
</div>

        </main>
      )}

      <footer className="footer">
        <span>MISSIONE BILANCIO</span>
        <span>LABORATORIO DI ECONOMIA AZIENDALE · QUINTA SIA</span>
      </footer>
    </div>
  )
}

export default App
