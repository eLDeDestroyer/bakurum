<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="max-w-3xl w-full space-y-6">
      <!-- Header / Progress -->
      <transition enter-active-class="transition-all duration-500 ease-out" enter-from-class="opacity-0 -translate-y-4" enter-to-class="opacity-100 translate-y-0" appear>
        <div v-if="!loading && !completed" class="flex flex-col md:flex-row justify-between items-center bg-white border border-gray-100 px-8 py-5 rounded-2xl shadow-sm">
          <div class="flex items-center space-x-3 text-gray-500 font-bold tracking-wide uppercase text-xs md:text-sm">
             <span class="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">Progress</span>
             <span class="text-gray-900 text-lg md:text-xl">{{ currentQuestionIndex + 1 }}</span>
             <span class="text-gray-300">/</span>
             <span>{{ questions.length }}</span>
          </div>
          <div class="flex items-center space-x-3 text-gray-500 font-bold tracking-wide uppercase text-xs md:text-sm mt-2 md:mt-0">
             <span class="px-3 py-1 bg-green-50 text-green-600 rounded-full">Score</span>
             <span class="text-green-600 text-lg md:text-xl">{{ score }}</span>
          </div>
        </div>
      </transition>

      <!-- Loading State -->
      <transition enter-active-class="transition duration-300" enter-from-class="opacity-0" enter-to-class="opacity-100">
        <div v-if="loading" class="bg-white rounded-3xl shadow-lg shadow-indigo-100/50 p-12 text-center border border-gray-100">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600 mx-auto mb-6"></div>
          <h2 class="text-2xl font-extrabold text-gray-800 tracking-tight">Preparing Challenge...</h2>
          <p class="text-gray-500 mt-2 font-medium">Curating your vocabulary set</p>
        </div>
      </transition>

      <!-- Quiz Card -->
      <transition mode="out-in" enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
        <div v-if="!loading && !completed" :key="currentQuestionIndex" class="bg-white rounded-3xl shadow-xl shadow-indigo-100/40 overflow-hidden border border-gray-100">
          <div class="p-8 md:p-12 text-center">
            <h2 class="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4 tracking-tight">
              Manakah yang baku?
            </h2>
            <p class="text-gray-400 font-medium text-sm md:text-base">Select the standard Indonesian word</p>
          </div>
          
          <div class="px-8 pb-12 md:px-12 grid gap-4 md:grid-cols-2">
            <button 
              v-for="(option, index) in currentQuestion.vocabulary" 
              :key="index"
              @click="handleAnswer(option)"
              class="group relative overflow-hidden py-6 px-4 rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none"
              :class="[
                selectedOption === option 
                  ? (isCorrect ? 'border-green-500 bg-green-50 shadow-green-100' : 'border-red-500 bg-red-50 shadow-red-100') 
                  : 'border-gray-100 bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50 shadow-sm'
              ]"
              :disabled="answering"
            >
              <div v-if="selectedOption === option" class="absolute inset-x-0 top-0 h-1" :class="isCorrect ? 'bg-green-500' : 'bg-red-500'"></div>
              
              <span 
                class="absolute right-4 top-1/2 -translate-y-1/2 text-2xl transition-all duration-300"
                :class="selectedOption === option ? 'opacity-100 scale-100' : 'opacity-0 scale-50'"
              >
                {{ isCorrect ? '🎉' : '❌' }}
              </span>

              <span class="text-lg md:text-xl font-bold transition-colors"
                :class="[
                  selectedOption === option 
                    ? (isCorrect ? 'text-green-700' : 'text-red-700') 
                    : 'text-gray-700 group-hover:text-indigo-600'
                ]"
              >
                {{ option }}
              </span>
            </button>
          </div>
        </div>

        <!-- Results Card -->
        <div v-else-if="completed" class="bg-white rounded-3xl shadow-xl shadow-indigo-100/40 p-10 md:p-16 text-center border border-gray-100 animate-fade-in-up">
          <div class="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-orange-200 text-5xl transform rotate-12">
            🏆
          </div>
          <h2 class="text-3xl md:text-5xl font-black text-gray-900 mb-2 tracking-tight">Challenge Complete!</h2>
          <p class="text-gray-500 mb-10 text-lg font-medium">Here is your final accuracy report</p>
          
          <div class="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-12 transform scale-100 hover:scale-110 transition-transform cursor-default">
            {{ score }}<span class="text-2xl md:text-4xl text-gray-300 font-bold ml-2">/ {{ questions.length }}</span>
          </div>

          <div class="flex flex-col sm:flex-row justify-center gap-4">
            <button @click="resetQuiz" class="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:from-indigo-700 hover:to-purple-700 transition-all transform active:scale-95 focus:outline-none focus:ring-4 focus:ring-indigo-100">
              Play Again
            </button>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import quizService from '../services/quizService'

const questions = ref([])
const currentQuestionIndex = ref(0)
const score = ref(0)
const loading = ref(true)
const completed = ref(false)

const answering = ref(false)
const selectedOption = ref(null)
const isCorrect = ref(false)

const currentQuestion = computed(() => {
  return questions.value[currentQuestionIndex.value] || { vocabulary: [] }
})


const route = useRoute()

const fetchQuestions = async () => {
  loading.value = true
  try {
    const letters = route.query.letters ? route.query.letters.split(',') : []
    const amount = route.query.amount || 20
    
    const response = await quizService.getQuestions(letters, amount)
    
    // Supabase RPC returns array directly in data
    if (Array.isArray(response.data)) {
      questions.value = response.data
    } else if (response.data && Array.isArray(response.data.question)) {
      questions.value = response.data.question
    } else {
      questions.value = [] // Fallback to avoid 'undefined' error
    }
    
    // Safety check if no questions returned
    if (questions.value.length === 0) {
      // Could show an error or a message. For now, completed state might be confusing.
      // But if completed is false and questions length 0, the UI won't show much.
      // Let's ensure currentQuestionIndex handles empty
    }
  } catch (err) {
    console.error("Failed to load quiz", err)
  } finally {
    loading.value = false
  }
}

const handleAnswer = async (option) => {
  if (answering.value) return
  answering.value = true
  selectedOption.value = option
  
  const correct = option === currentQuestion.value.standart_vocabulary
  isCorrect.value = correct
  
  if (correct) {
    score.value++
  }

  // Delay before next question
  await new Promise(resolve => setTimeout(resolve, 800))
  
  if (currentQuestionIndex.value < questions.value.length - 1) {
    currentQuestionIndex.value++
    resetState()
  } else {
    completed.value = true
  }
}

const resetState = () => {
  answering.value = false
  selectedOption.value = null
  isCorrect.value = false
}

const resetQuiz = () => {
  currentQuestionIndex.value = 0
  score.value = 0
  completed.value = false
  resetState()
  fetchQuestions()
}

onMounted(() => {
  fetchQuestions()
})

watch(() => route.query, () => {
  resetQuiz()
}, { deep: true })
</script>
