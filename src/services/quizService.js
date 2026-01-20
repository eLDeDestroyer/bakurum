import api from './api'

const MOCK_DATA = {
  "amount": 20,
  "question": [
    { "vocabulary": ["Bengkoang", "Bengkuang"], "standart_vocabulary": "Bengkuang" },
    { "vocabulary": ["Afdal", "Afdol"], "standart_vocabulary": "Afdal" },
    { "vocabulary": ["Coklat", "Cokelat"], "standart_vocabulary": "Cokelat" },
    { "vocabulary": ["Cendekia", "Cendikia"], "standart_vocabulary": "Cendekia" },
    { "vocabulary": ["Ajektif", "Adjektif"], "standart_vocabulary": "Adjektif" },
    { "vocabulary": ["Aditorium", "Auditorium"], "standart_vocabulary": "Auditorium" },
    { "vocabulary": ["Bisep", "Biseps"], "standart_vocabulary": "Biseps" },
    { "vocabulary": ["Esok", "Besok"], "standart_vocabulary": "Besok" },
    { "vocabulary": ["Bungker", "Bangker"], "standart_vocabulary": "Bungker" },
    { "vocabulary": ["Cengkih", "Cengkeh"], "standart_vocabulary": "Cengkih" },
    { "vocabulary": ["Balig", "Baligh"], "standart_vocabulary": "Balig" },
    { "vocabulary": ["Autentik", "Otentik"], "standart_vocabulary": "Autentik" },
    { "vocabulary": ["Cendekiawan", "Cendikiawan"], "standart_vocabulary": "Cendekiawan" },
    { "vocabulary": ["Agamais", "Agamis"], "standart_vocabulary": "Agamais" },
    { "vocabulary": ["Ambulan", "Ambulans"], "standart_vocabulary": "Ambulans" },
    { "vocabulary": ["Adzan", "Azan"], "standart_vocabulary": "Azan" },
    { "vocabulary": ["Bandrol", "Banderol"], "standart_vocabulary": "Banderol" },
    { "vocabulary": ["Cenderamata", "Cinderamata"], "standart_vocabulary": "Cenderamata" },
    { "vocabulary": ["Atlit", "Atlet"], "standart_vocabulary": "Atlet" },
    { "vocabulary": ["Abrasi", "Aberasi"], "standart_vocabulary": "Aberasi" }
  ]
}

export default {
  async getQuestions(letters = [], amount = 20) {
    // Determine if we should use mock data
    const useMock = false
    
    if (useMock) {
      return new Promise((resolve) => {
        setTimeout(() => {
          let filteredQuestions = MOCK_DATA.question;

          // Filter by letters if provided and not empty
          if (letters && letters.length > 0) {
            filteredQuestions = filteredQuestions.filter(q => {
              const firstLetter = q.standart_vocabulary.charAt(0).toUpperCase();
              return letters.includes(firstLetter);
            });
          }

          // Randomize or keep order? Usually quizzes are random. 
          // Let's shuffle first to allow random sampling if we have more than amount
          filteredQuestions = filteredQuestions.sort(() => 0.5 - Math.random());

          // Limit by amount
          filteredQuestions = filteredQuestions.slice(0, parseInt(amount));

          resolve({ data: { question: filteredQuestions } }) 
        }, 800)
      })
    }

    // Actual RPC call structure
    return api.post('/rpc/rpc_get_vocab_quiz', {
      p_alphabets: letters,
      p_amount: String(amount)
    })
  }
}
