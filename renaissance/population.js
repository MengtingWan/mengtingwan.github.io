const population = {
  source: "E. Buringh (2020), European urban population, 700–2000, DANS, V1 (CC0 1.0)",
  url: "https://doi.org/10.17026/dans-xzy-u62q",
  note: "Estimated residents of selected cities, converted from thousands. Some estimates use indirect evidence, such as built-up area. Gaps mean the source lacks a figure or marks it as imputed, not that the city was empty.",
  years: [1300, 1400, 1500, 1600, 1700, 1750, 1800],
  cities: [
    { name: "Alessandria", lat: 44.9, lon: 8.62, values: [null, null, 8000, 14000, 12000, 17000, 30000] },
    { name: "Ancona", lat: 43.63, lon: 13.5, values: [null, null, null, 10000, 9000, 10000, 17000] },
    { name: "Arezzo", lat: 43.42, lon: 11.88, values: [10000, 4000, 6000, 7000, 6000, 7000, 8000] },
    { name: "Asti", lat: 44.9, lon: 8.2, values: [null, null, 8000, 10000, 10000, 13000, 21000] },
    { name: "Bari", lat: 41.12, lon: 16.87, values: [10000, 6000, 8000, 15000, 18000, 15000, 17000] },
    { name: "Benevento", lat: 41.13, lon: 14.75, values: [5000, null, null, 7000, 8000, 10000, 14000] },
    { name: "Bergamo", lat: 45.7, lon: 9.72, values: [14000, null, 18000, 24000, 25000, 27000, 24000] },
    { name: "Bologna", lat: 44.5, lon: 11.33, values: [40000, 45000, 50000, 63000, 63000, 69000, 68000] },
    { name: "Brescia", lat: 45.55, lon: 10.25, values: [24000, 27000, 49000, 36000, 35000, 30000, 32000] },
    { name: "Brindisi", lat: 40.65, lon: 17.93, values: [null, null, 4000, 9000, 8000, 8000, 6000] },
    { name: "Cagliari", lat: 39.22, lon: 9.1, values: [null, null, 4000, 8000, 15000, 20000, 25000] },
    { name: "Caltagirone", lat: 37.23, lon: 14.52, values: [5000, 4000, 8000, 11000, 12000, 17000, 20000] },
    { name: "Catania", lat: 37.5, lon: 15.1, values: [10000, null, 14000, 15000, 18000, 26000, 45000] },
    { name: "Catanzaro", lat: 38.9, lon: 16.6, values: [null, 4000, null, 10000, null, null, 13000] },
    { name: "Chioggia", lat: 45.22, lon: 12.28, values: [5000, null, null, 9000, null, 19000, 24000] },
    { name: "Como", lat: 45.78, lon: 9.08, values: [12000, 10000, 10000, 12000, 13000, 14000, 15000] },
    { name: "Cremona", lat: 45.12, lon: 10.03, values: [16000, null, 40000, 36000, 22000, 24000, 23000] },
    { name: "Ferrara", lat: 44.83, lon: 11.58, values: [17000, null, null, 33000, 27000, 30000, 30000] },
    { name: "Florence", lat: 43.77, lon: 11.25, values: [65000, 55000, 55000, 76000, 72000, 74000, 81000] },
    { name: "Genoa", lat: 44.42, lon: 8.95, values: [85000, null, 58000, 63000, 65000, 87000, 90000] },
    { name: "L’Aquila", lat: 42.35, lon: 13.37, values: [20000, null, 10000, 9000, 7000, null, 14000] },
    { name: "Lecce", lat: 40.38, lon: 18.18, values: [7000, 6000, 15000, 30000, 13000, 13000, 16000] },
    { name: "Livorno", lat: 43.55, lon: 10.32, values: [1000, 1000, 1000, 3000, 23000, 31000, 53000] },
    { name: "Lucca", lat: 43.83, lon: 10.48, values: [16000, 23000, 30000, 24000, 23000, 21000, 17000] },
    { name: "Mantua", lat: 45.15, lon: 10.8, values: [25000, null, 25000, 30000, 22000, 24000, 25000] },
    { name: "Messina", lat: 38.18, lon: 15.55, values: [27000, null, 25000, 50000, 40000, 27000, 35000] },
    { name: "Milan", lat: 45.47, lon: 9.18, values: [100000, 90000, 100000, 120000, 125000, 124000, 135000] },
    { name: "Modena", lat: 44.67, lon: 10.92, values: [18000, 8000, 18000, 21000, 19000, 20000, 23000] },
    { name: "Modica", lat: 36.85, lon: 14.78, values: [null, 3000, 6000, 16000, 19000, 20000, 17000] },
    { name: "Naples", lat: 40.85, lon: 14.28, values: [60000, 45000, 125000, 275000, 300000, 339000, 430000] },
    { name: "Padua", lat: 45.42, lon: 11.88, values: [35000, 34000, 29000, 33000, 37000, 31000, 33000] },
    { name: "Palermo", lat: 38.12, lon: 13.35, values: [51000, 27000, 55000, 105000, 100000, 124000, 139000] },
    { name: "Parma", lat: 44.8, lon: 10.33, values: [22000, 15000, 16000, 25000, 30000, 29000, 34000] },
    { name: "Pavia", lat: 45.17, lon: 9.17, values: [30000, 20000, 16000, 25000, 20000, 24000, 23000] },
    { name: "Perugia", lat: 43.13, lon: 12.37, values: [34000, null, 12000, 10000, 16000, 12000, 15000] },
    { name: "Piacenza", lat: 45.02, lon: 9.67, values: [20000, 25000, 25000, 33000, 31000, 28000, 28000] },
    { name: "Pisa", lat: 43.72, lon: 10.38, values: [38000, 23000, 10000, 13000, 11000, 15000, 23000] },
    { name: "Ravenna", lat: 44.42, lon: 12.2, values: [12000, 9000, 8000, 14000, 14000, 13000, 10000] },
    { name: "Rimini", lat: 44.07, lon: 12.57, values: [10000, 5000, 10000, 8000, 7000, 10000, 15000] },
    { name: "Rome", lat: 41.9, lon: 12.48, values: [30000, 33000, 55000, 100000, 135000, 158000, 153000] },
    { name: "Salerno", lat: 40.68, lon: 14.78, values: [10000, 3000, 5000, 11000, 8000, 8000, 10000] },
    { name: "Sassari", lat: 40.73, lon: 8.55, values: [null, null, 13000, 14000, 14000, 15000, 18000] },
    { name: "Siena", lat: 43.32, lon: 11.35, values: [null, 17000, 16000, 19000, 16000, 15000, 17000] },
    { name: "Syracuse", lat: 37.07, lon: 15.28, values: [4000, 8000, 10000, 12000, 17000, 18000, 16000] },
    { name: "Taranto", lat: 40.47, lon: 17.25, values: [null, null, 12000, 17000, 11000, 14000, 17000] },
    { name: "Trapani", lat: 38.02, lon: 12.52, values: [14000, 12000, 15000, 18000, 20000, 17000, 24000] },
    { name: "Trieste", lat: 45.67, lon: 13.77, values: [5000, null, null, 5000, 6000, null, 25000] },
    { name: "Turin", lat: 45.05, lon: 7.67, values: [3000, 4000, 15000, 16000, 40000, 69000, 82000] },
    { name: "Udine", lat: 46.05, lon: 13.23, values: [7000, null, 13000, 10000, 14000, 14000, 16000] },
    { name: "Urbino", lat: 43.72, lon: 12.63, values: [null, null, null, 3000, 3000, 5000, 7000] },
    { name: "Venice", lat: 45.45, lon: 12.35, values: [null, null, 100000, 151000, 138000, 150000, 138000] },
    { name: "Verona", lat: 45.45, lon: 11, values: [30000, 22000, 39000, 45000, 35000, 45000, 51000] },
    { name: "Vicenza", lat: 45.55, lon: 11.55, values: [9000, null, 17000, 32000, 25000, 27000, 28000] },
    { name: "Viterbo", lat: 42.42, lon: 12.1, values: [9000, 9000, 12000, 10000, 12000, 13000, 13000] }
  ]
};

// Published estimates that differ markedly from the dataset above, or fill a gap in it.
// Keys are city names and benchmark years. The dataset's own values are unchanged.
const populationDisputes = {
  'Florence': {
    1300: {
      range: 'about 100,000',
      note: 'Treccani puts the city at about 100,000 by the end of the 1200s, well above the 65,000 shown here.',
      source: 'Treccani · Enciclopedia dell’Arte Medievale',
      url: 'https://www.treccani.it/enciclopedia/firenze_(Enciclopedia-dell%27-Arte-Medievale)/'
    }
  },
  'Milan': {
    1300: {
      range: 'about 150,000',
      note: 'A review of Paolo Grillo’s history of Milan gives about 150,000 residents for the late 1200s.',
      source: 'JSTOR · Review of Paolo Grillo, Milano in età comunale',
      url: 'https://www.jstor.org/stable/26229571'
    }
  },
  'Naples': {
    1700: {
      range: 'about 185,000 (1688)',
      note: 'A count in 1688, a generation after the plague of 1656, found about 185,000 people in the city and its suburbs.',
      source: 'Treccani · Enciclopedia Italiana',
      url: 'https://www.treccani.it/enciclopedia/napoli_(Enciclopedia-Italiana)/'
    }
  },
  'Palermo': {
    1500: {
      range: '22,000–48,000',
      note: 'One study puts the city at about 22,000 in the late 1400s, while Treccani gives just over 48,000 for the early 1500s.',
      source: 'Palermo in the Late Middle Ages: Territory and Population',
      url: 'https://www.academia.edu/36139538/Palermo_in_the_late_Middle_Ages_territory_and_population_13th_15th_century_'
    }
  },
  'Paris': {
    1300: {
      range: '80,000–210,000',
      note: 'Historians disagree about how to read a household count from 1328.',
      source: 'JSTOR · Le chiffre de population de Paris au XIVe siècle',
      url: 'https://www.jstor.org/stable/pdf/40948721.pdf'
    }
  },
  'Siena': {
    1300: {
      range: '25,000–52,000',
      note: 'The dataset has no figure here, and estimates for the years before the Black Death vary widely.',
      source: 'William Bowsky (1964) · The Impact of the Black Death',
      url: 'https://www.academia.edu/43579388/W_Bowsky_The_Impact_of_the_Black_Death_1964_'
    }
  },
  'Venice': {
    1300: {
      range: 'about 133,000 (1338)',
      note: 'The dataset has no figure here, and Treccani gives 133,000 residents for 1338.',
      source: 'Treccani · Enciclopedia Italiana',
      url: 'https://www.treccani.it/enciclopedia/venezia_(Enciclopedia-Italiana)/'
    }
  }
};
