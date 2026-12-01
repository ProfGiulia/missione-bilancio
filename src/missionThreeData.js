
export const financialData = {
  capitaleSociale: 150000,
  riserve: 38000,
  capitaleProprio: 188000,
  patrimonioNetto: 210000,
  capitaleDebito: 290000,
  totaleImpieghi: 500000,
  redditoEsercizio: 22000,
  redditoOperativo: 37000,
  ricaviVendita: 620000,
  oneriFinanziari: 12000,
}

const allProfitabilityIndexes = [
    {
    id: 'roe',
    name: 'ROE',
    title: 'Redditività del capitale proprio',
    formula: '(Reddito d’esercizio / Capitale proprio) × 100',
    calculation: '(22.000 / 188.000) × 100',
    value: 22000 / 188000 * 100,
    unit: '%',
    explanation:
      'Misura la redditività del capitale investito dai proprietari dell’impresa.',
  },
  {
    id: 'roi',
    name: 'ROI',
    title: 'Redditività del capitale investito',
    formula: '(Reddito operativo / Totale impieghi) × 100',
    calculation: '(37.000 / 500.000) × 100',
    value: 37000 / 500000 * 100,
    unit: '%',
    explanation:
      'Misura la redditività della gestione operativa rispetto al capitale investito.',
  },
  {
    id: 'ros',
    name: 'ROS',
    title: 'Redditività delle vendite',
    formula: '(Reddito operativo / Ricavi di vendita) × 100',
    calculation: '(37.000 / 620.000) × 100',
    value: 37000 / 620000 * 100,
    unit: '%',
    explanation:
      'Indica quanto reddito operativo viene generato ogni 100 euro di ricavi di vendita.',
  },
  {
    id: 'rod',
    name: 'ROD',
    title: 'Onerosità del capitale di debito',
    formula: '(Oneri finanziari / Capitale di debito) × 100',
    calculation: '(12.000 / 290.000) × 100',
    value: 12000 / 290000 * 100,
    unit: '%',
    explanation:
      'Misura il costo medio del capitale di debito secondo la formula adottata nell’esercizio.',
  },
  {
    id: 'rot',
    name: 'ROT',
    title: 'Rotazione degli impieghi',
    formula: 'Ricavi di vendita / Totale impieghi',
    calculation: '620.000 / 500.000',
    value: 620000 / 500000,
    unit: 'volte',
    explanation:
      'Indica quante volte il capitale investito si rinnova attraverso i ricavi di vendita durante l’esercizio.',
  },
  {
    id: 'leverage',
    name: 'Leverage',
    title: 'Indice di indebitamento',
    formula: 'Totale impieghi / Capitale proprio',
    calculation: '500.000 / 188.000',
    value: 500000 / 188000,
    unit: '',
    explanation:
      'Misura il rapporto tra il capitale complessivamente investito e il capitale proprio.',
  },
  {
    id: 'tige',
    name: 'TIGE',
    title: 'Incidenza della gestione non caratteristica',
    formula: 'Reddito d’esercizio / Reddito operativo',
    calculation: '22.000 / 37.000',
    value: 22000 / 37000,
    unit: '',
    explanation:
      'Indica in quale misura il reddito operativo si traduce in reddito netto d’esercizio.',
  },
]
export const profitabilityIndexes = allProfitabilityIndexes.filter(
  index => ['roe', 'roi', 'rod'].includes(index.id)
)

export const interpretationQuestions = [
  {
    id: 'interpretation-roe',
    question: 'Che cosa misura il ROE?',
    options: [
      {
        id: 'a',
        text: 'La redditività del capitale proprio',
      },
      {
        id: 'b',
        text: 'Il costo del capitale di debito',
      },
      {
        id: 'c',
        text: 'La redditività del capitale investito',
      },
      {
        id: 'd',
        text: 'La capacità di pagare i debiti a breve termine',
      },
    ],
    correctAnswer: 'a',
    explanation:
      'Il ROE misura il rendimento del capitale investito dai proprietari dell’impresa.',
  },
  {
    id: 'interpretation-roi',
question: 'Che cosa esprime il ROI?',
options: [
  {
    id: 'a',
    text: 'Il reddito operativo generato ogni 100 euro di capitale investito',
  },
  {
    id: 'b',
    text: 'Il reddito netto generato ogni 100 euro di capitale proprio',
  },
  {
    id: 'c',
    text: 'Il costo sostenuto ogni 100 euro di capitale di debito',
  },
  {
    id: 'd',
    text: 'Il valore complessivo dei debiti dell’impresa',
  },
],
    correctAnswer: 'a',
    explanation:
      'Il ROI esprime il rendimento della gestione operativa rispetto al totale del capitale investito.',
  },
  {
    id: 'interpretation-rod',
    question: 'A parità di altre condizioni, una diminuzione del ROD indica che:',
    options: [
      {
        id: 'a',
        text: 'Il costo medio del capitale di debito diminuisce',
      },
      {
        id: 'b',
        text: 'La redditività operativa aumenta necessariamente',
      },
      {
        id: 'c',
        text: 'Il capitale proprio diminuisce',
      },
      {
        id: 'd',
        text: 'I debiti dell’impresa aumentano necessariamente',
      },
    ],
    correctAnswer: 'a',
    explanation:
      'Il ROD misura l’onerosità del capitale di debito. Una sua diminuzione indica un minore costo medio dell’indebitamento.',
  },
  {
    id: 'interpretation-comparison',
    question: 'Nella Rossi S.r.l. il ROI è superiore al ROD. Che cosa significa?',
    options: [
      {
        id: 'a',
        text: 'La redditività operativa del capitale investito supera il costo medio del capitale di debito',
      },
      {
        id: 'b',
        text: 'Il costo del capitale di debito supera la redditività operativa',
      },
      {
        id: 'c',
        text: 'L’impresa non ha debiti',
      },
      {
        id: 'd',
        text: 'L’impresa è sicuramente in grado di pagare tutti i debiti alla scadenza',
      },
    ],
    correctAnswer: 'a',
    explanation:
      'Un ROI superiore al ROD indica che il rendimento operativo del capitale investito è superiore al costo medio del capitale di debito. Questo, da solo, non garantisce l’equilibrio finanziario dell’impresa.',
  },
]
