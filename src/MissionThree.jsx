import { useState } from 'react'
import {
  financialData,
  profitabilityIndexes,
  interpretationQuestions,
} from './missionThreeData'
import './MissionThree.css'
import Calculator from './Calculator'

function formatEuro(value) {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatNumber(value) {
  return new Intl.NumberFormat('it-IT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

function parseAnswer(value) {
  const cleaned = (value || '').trim().replace(',', '.')
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return NaN
  return Number(cleaned)
}

function isCorrect(answer, expected) {
  return Math.abs(parseAnswer(answer) - Number(expected.toFixed(2))) < 0.000001
}

function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function prepareQuestions() {
  return interpretationQuestions.map(question => ({
    ...question,
    options: shuffleArray(question.options),
  }))
}

const financialRows = [
  ['Reddito d’esercizio', financialData.redditoEsercizio],
  ['Reddito operativo', financialData.redditoOperativo],
  ['Capitale sociale', financialData.capitaleSociale],
  ['Riserve', financialData.riserve],
  ['Capitale proprio', financialData.capitaleProprio],
  ['Patrimonio netto', financialData.patrimonioNetto],
  ['Capitale di debito', financialData.capitaleDebito],
  ['Totale impieghi', financialData.totaleImpieghi],
  ['Ricavi di vendita', financialData.ricaviVendita],
  ['Oneri finanziari', financialData.oneriFinanziari],
]

function MissionThree({ onComplete, onExit }) {
  const [answers, setAnswers] = useState({})
  const [interpretationAnswers, setInterpretationAnswers] = useState({})
  const [questions, setQuestions] = useState(prepareQuestions)
  const [submitted, setSubmitted] = useState(false)

  const total = profitabilityIndexes.length + questions.length
  const answeredCount = profitabilityIndexes.filter(
    index => Number.isFinite(parseAnswer(answers[index.id]))
  ).length + questions.filter(
    question => question.options.some(option => option.id === interpretationAnswers[question.id])
  ).length

  const calculationScore = profitabilityIndexes.filter(
    index => isCorrect(answers[index.id], index.value)
  ).length
  const interpretationScore = questions.filter(
    question => interpretationAnswers[question.id] === question.correctAnswer
  ).length
  const score = calculationScore + interpretationScore

  function handleAnswer(id, value) {
    if (submitted) return
    setAnswers(prev => ({ ...prev, [id]: value }))
  }

  function handleInterpretation(id, value) {
    if (submitted) return
    setInterpretationAnswers(prev => ({ ...prev, [id]: value }))
  }

  function handleSubmit() {
    if (answeredCount !== total || submitted) return
    setSubmitted(true)
    onComplete?.(score, total)
  }

  function resetPractice() {
    setAnswers({})
    setInterpretationAnswers({})
    setQuestions(prepareQuestions())
    setSubmitted(false)
  }

  return (
    <main className="mission-three-page">
      <button type="button" className="secondary-mission-button" onClick={onExit}>
        ← Torna alle missioni
      </button>

      <header className="mission-three-header">
        <span className="mission-three-eyebrow">MISSIONE 03 · ROSSI S.R.L.</span>
        <h1>Analisi della redditività</h1>
        <p>Calcola ROE, ROI e ROD e interpreta i risultati economici dell'impresa.</p>
      </header>

      <div className="mission-three-progress">
        <span>Avanzamento della missione</span>
        <strong>{answeredCount}/{total}</strong>
        <div className="mission-three-progress-track">
          <div style={{ width: `${answeredCount / total * 100}%` }} />
        </div>
      </div>

      <section className="mission-three-data">
        <span className="mission-three-eyebrow">DOCUMENTO AZIENDALE</span>
        <h2>I dati della Rossi S.r.l.</h2>
        <p>Esercizio 2025</p>
        <table>
          <thead><tr><th>Voce di bilancio</th><th>Importo</th></tr></thead>
          <tbody>
            {financialRows.map(([label, value]) => (
              <tr key={label}><td>{label}</td><td>{formatEuro(value)}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <details className="mission-three-formulas">
        <summary>📖 Consulta il formulario</summary>
        <p>Consulta le formule se hai bisogno di supporto. Non sono previste penalizzazioni.</p>
        <div className="mission-three-formula-grid">
          {profitabilityIndexes.map(index => (
            <article key={index.id}>
              <strong>{index.name}</strong>
              <h4>{index.title}</h4>
              <p>{index.formula}</p>
            </article>
          ))}
        </div>
      </details>

      <section className="mission-three-exercises">
        <span className="mission-three-eyebrow">PARTE A · {profitabilityIndexes.length} PUNTI</span>
        <h2>Calcola gli indici di redditività</h2>
        <p>Inserisci i risultati arrotondati a due cifre decimali. Puoi utilizzare la virgola o il punto. Non inserire il simbolo %.</p>
        {profitabilityIndexes.map((index, number) => {
          const correct = isCorrect(answers[index.id], index.value)
          return (
            <article key={index.id} className={`mission-three-exercise ${submitted ? (correct ? 'correct' : 'incorrect') : ''}`}>
              <span className="mission-three-eyebrow">INDICATORE {number + 1}</span>
              <h3>{index.name}</h3>
              <p>{index.title}</p>
              <label htmlFor={`index-${index.id}`}>Il tuo risultato</label>
              <div className="mission-three-answer">
                <input id={`index-${index.id}`} type="text" inputMode="decimal" autoComplete="off" placeholder="0,00" value={answers[index.id] || ''} disabled={submitted} onChange={event => handleAnswer(index.id, event.target.value)} />
                <span>{index.unit || 'coefficiente'}</span>
              </div>
              {submitted && (
                <div className="mission-three-feedback">
                  <strong>{correct ? '✓ Risposta corretta' : '✗ Risposta errata'}</strong>
                  <p><b>Formula:</b> {index.formula}</p>
                  <p><b>Calcolo:</b> {index.calculation}</p>
                  <p><b>Risultato corretto:</b> {formatNumber(index.value)} {index.unit}</p>
                  <p>{index.explanation}</p>
                </div>
              )}
            </article>
          )
        })}
      </section>

      <section className="mission-three-exercises mission-three-interpretation">
        <span className="mission-three-eyebrow">PARTE B · {questions.length} PUNTI</span>
        <h2>Interpreta i risultati</h2>
        <p>Seleziona una sola risposta per ogni domanda.</p>
        {questions.map((question, number) => {
          const correct = interpretationAnswers[question.id] === question.correctAnswer
          return (
            <article key={question.id} className={`mission-three-exercise ${submitted ? (correct ? 'correct' : 'incorrect') : ''}`}>
              <span className="mission-three-eyebrow">QUESITO {number + 1}</span>
              <h3 className="mission-three-question-title" id={`question-${question.id}`}>{question.question}</h3>
              <div className="mission-three-options" role="radiogroup" aria-labelledby={`question-${question.id}`}>
                {question.options.map(option => {
                  const selected = interpretationAnswers[question.id] === option.id
                  const optionStatus = submitted ? (option.id === question.correctAnswer ? 'option-correct' : selected ? 'option-incorrect' : '') : ''
                  return (
                    <label key={option.id} className={`mission-three-option ${selected ? 'selected' : ''} ${optionStatus}`}>
                      <input type="radio" name={question.id} value={option.id} checked={selected} disabled={submitted} onChange={() => handleInterpretation(question.id, option.id)} />
                      <span>{option.text}</span>
                    </label>
                  )
                })}
              </div>
              {submitted && (
                <div className="mission-three-feedback">
                  <strong>{correct ? '✓ Risposta corretta' : '✗ Risposta errata'}</strong>
                  <p><b>Risposta corretta:</b> {question.options.find(option => option.id === question.correctAnswer)?.text}</p>
                  <p>{question.explanation}</p>
                </div>
              )}
            </article>
          )
        })}
      </section>

      {!submitted && (
        <div className="mission-three-submit">
          <button type="button" className="primary-button" disabled={answeredCount !== total} onClick={handleSubmit}>Consegna la missione</button>
          {answeredCount !== total && <p>Completa tutti i calcoli e i quesiti prima di consegnare.</p>}
        </div>
      )}

      {submitted && (
        <section className="mission-three-result">
          <span className="mission-three-eyebrow">MISSIONE COMPLETATA</span>
          <h2>Il tuo risultato</h2>
          <div className="mission-three-score">{score}/{total}</div>
          <p>Calcolo degli indici: {calculationScore}/{profitabilityIndexes.length}</p>
          <p>Interpretazione: {interpretationScore}/{questions.length}</p>
          <p>Puoi esercitarti nuovamente senza modificare il tuo punteggio ufficiale.</p>
          <div className="mission-three-result-actions">
            <button type="button" className="primary-button" onClick={resetPractice}>Esercitati ancora</button>
            <button type="button" className="secondary-mission-button" onClick={onExit}>Torna alle missioni</button>
          </div>
        </section>
      )}

      <Calculator />
    </main>
  )
}

export default MissionThree
