
import { useState } from 'react'
import './Calculator.css'

function Calculator() {
  const [open, setOpen] = useState(false)
  const [display, setDisplay] = useState('0')
  const [previous, setPrevious] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waiting, setWaiting] = useState(false)

  function calculate(a, b, operation) {
    switch (operation) {
      case '+': return a + b
      case '−': return a - b
      case '×': return a * b
      case '÷': return b === 0 ? NaN : a / b
      default: return b
    }
  }

  function formatResult(value) {
    if (!Number.isFinite(value)) return 'Errore'
    return String(Number(value.toPrecision(12)))
  }

  function clear() {
    setDisplay('0')
    setPrevious(null)
    setOperator(null)
    setWaiting(false)
  }

  function handlePress(key) {
    if (key === 'AC') {
      clear()
      return
    }

    if (key === '⌫') {
      if (waiting || display === 'Errore') return

      setDisplay(
        display.length > 1
          ? display.slice(0, -1)
          : '0'
      )
      return
    }

    if (key === '%') {
      setDisplay(formatResult(Number(display) / 100))
      return
    }

    if (key === '±') {
      setDisplay(formatResult(-Number(display)))
      return
    }

    if (['+', '−', '×', '÷', '='].includes(key)) {
      if (display === 'Errore') {
        clear()
        return
      }

      const current = Number(display)

      const result =
        previous !== null && operator && !waiting
          ? calculate(previous, current, operator)
          : current

      setDisplay(formatResult(result))

      if (key === '=' || !Number.isFinite(result)) {
        setPrevious(null)
        setOperator(null)
      } else {
        setPrevious(result)
        setOperator(key)
      }

      setWaiting(true)
      return
    }

    const digit = key === ',' ? '.' : key

    if (waiting || display === 'Errore') {
      setDisplay(digit === '.' ? '0.' : digit)
      setWaiting(false)
      return
    }

    if (digit === '.' && display.includes('.')) return
    if (display.length >= 16) return

    setDisplay(
      display === '0' && digit !== '.'
        ? digit
        : display + digit
    )
  }

  const keys = [
    'AC', '⌫', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '±', '0', ',', '=',
  ]

  return (
    <div className="calculator-widget">

      {open && (
        <section
          className="calculator-panel"
          aria-label="Calcolatrice"
        >
          <header className="calculator-header">
            <div>
              <span>STRUMENTI DI SUPPORTO</span>
              <h3>Calcolatrice</h3>
            </div>

            <button
              type="button"
              className="calculator-close"
              aria-label="Chiudi calcolatrice"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>

          <div className="calculator-display">
            <div className="calculator-operation">
              {previous !== null
                ? `${String(previous).replace('.', ',')} ${operator}`
                : 'CALCOLO'}
            </div>

            <div className="calculator-value">
              {display.replace('.', ',')}
            </div>
          </div>

          <div className="calculator-keys">
            {keys.map(key => (
              <button
                key={key}
                type="button"
                className={`calculator-key ${
                  ['+', '−', '×', '÷', '='].includes(key)
                    ? 'operator'
                    : ['AC', '⌫', '%', '±'].includes(key)
                      ? 'utility'
                      : ''
                } ${key === '=' ? 'equals' : ''}`}
                onClick={() => handlePress(key)}
              >
                {key}
              </button>
            ))}
          </div>

          <p className="calculator-note">
            Strumento di supporto · Nessuna penalizzazione
          </p>
        </section>
      )}

      <button
        type="button"
        className="calculator-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <rect x="4" y="2" width="16" height="20" rx="3" />
          <path d="M8 6h8v4H8z" />
          <path d="M8 14h1m6 0h1M8 18h1m6 0h1" />
        </svg>

        {open ? 'Chiudi calcolatrice' : 'Calcolatrice'}
      </button>

    </div>
  )
}

export default Calculator
