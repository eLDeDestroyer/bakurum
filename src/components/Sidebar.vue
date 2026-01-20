<template>
  <div class="h-full flex flex-col bg-white border-r border-gray-100 shadow-sm overflow-y-auto font-sans">
    <!-- Header -->
    <div class="p-6 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-white to-gray-50">
      <h2 class="text-xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">
        Configuration
      </h2>
      <button 
        @click="$emit('close')" 
        class="md:hidden p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all focus:outline-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Content -->
    <div class="p-6 flex-1 space-y-8">
      <!-- Question Count -->
      <div class="transform transition-all duration-300">
        <label class="block text-gray-700 text-sm font-bold mb-3 uppercase tracking-wider">Number of Questions</label>
        <div class="flex space-x-3">
          <div class="relative flex-1">
            <input 
              v-model.number="questionAmount" 
              type="number" 
              min="1" 
              max="50"
              :disabled="isAllQuestions"
              class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm disabled:opacity-50 disabled:bg-gray-100"
            >
            <div class="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-400 font-medium">
               Questions
            </div>
          </div>
          
          <button 
            @click="isAllQuestions = !isAllQuestions"
            class="px-5 py-3 rounded-xl font-bold transition-all duration-200 border-2 focus:outline-none active:scale-95"
            :class="isAllQuestions 
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-200 ring-offset-1' 
              : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'"
          >
            All
          </button>
        </div>
      </div>

      <!-- Letter Selection -->
      <div>
        <div class="flex justify-between items-end mb-4">
          <label class="block text-gray-700 text-sm font-bold uppercase tracking-wider">Target Letters</label>
          <button 
            @click="toggleSelectAll" 
            class="text-xs font-bold px-3 py-1 rounded-full transition-colors focus:outline-none"
            :class="allSelected ? 'text-red-500 hover:bg-red-50' : 'text-indigo-600 hover:bg-indigo-50'"
          >
            {{ allSelected ? 'Clear All' : 'Select All' }}
          </button>
        </div>
        
        <div class="grid grid-cols-5 gap-3">
          <button 
            v-for="letter in alphabet" 
            :key="letter" 
            @click="toggleLetter(letter)"
            class="aspect-square flex items-center justify-center rounded-xl text-sm font-bold transition-all duration-200 focus:outline-none transform active:scale-95 shadow-sm border"
            :class="selectedLetters.has(letter) 
              ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-transparent shadow-indigo-200 shadow-md ring-2 ring-indigo-200 ring-offset-1' 
              : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300 hover:text-indigo-500 hover:shadow-md'"
          >
            {{ letter }}
          </button>
        </div>
      </div>
    </div>

    <!-- Footer / Action -->
    <div class="p-6 border-t border-gray-100 bg-gray-50 bg-opacity-50">
      <button 
        @click="fetchData" 
        :disabled="selectedLetters.size === 0"
        class="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-98 focus:outline-none focus:ring-4 focus:ring-indigo-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
      >
        <span class="flex items-center justify-center space-x-2">
          <span>Start Quiz</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const emit = defineEmits(['close'])
const router = useRouter()
const route = useRoute()

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")
// Default selection is now empty as requested
const selectedLetters = ref(new Set()) 
const questionAmount = ref(20)
const isAllQuestions = ref(false)

const allSelected = computed(() => selectedLetters.value.size === alphabet.length)

onMounted(() => {
  // Restore from URL query
  if (route.query.letters) {
    const letters = route.query.letters.split(',')
    letters.forEach(l => {
      if (alphabet.includes(l)) {
        selectedLetters.value.add(l)
      }
    })
  }
  
  if (route.query.amount) {
    if (route.query.amount === 'all') {
      isAllQuestions.value = true
    } else {
      questionAmount.value = parseInt(route.query.amount)
    }
  }
})

const toggleLetter = (letter) => {
  if (selectedLetters.value.has(letter)) {
    selectedLetters.value.delete(letter)
  } else {
    selectedLetters.value.add(letter)
  }
}

const toggleSelectAll = () => {
  if (allSelected.value) {
    selectedLetters.value.clear()
  } else {
    alphabet.forEach(l => selectedLetters.value.add(l))
  }
}

const fetchData = () => {
  if (selectedLetters.value.size === 0) return

  const letters = Array.from(selectedLetters.value).join(',')
  const amount = isAllQuestions.value ? 'all' : questionAmount.value
  
  router.push({
    path: '/',
    query: {
      letters: letters,
      amount: amount,
      t: Date.now()
    }
  })
  
  // Close sidebar on mobile after action
  emit('close')
}
</script>
