<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
    <div class="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 text-center animate-fade-in-up">
      <h1 class="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 mb-4">
        Welcome to Bakum
      </h1>
      <p class="text-gray-600 mb-8 text-lg">
        Master standard Indonesian vocabulary.
      </p>

      <div class="flex justify-center space-x-4">
        <router-link 
          to="/quiz" 
          class="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
        >
          Start Quiz
        </router-link>
      </div>

      <div class="mt-6">
        <a 
          href="https://vuejs.org" 
          target="_blank" 
          class="text-sm text-gray-400 hover:text-gray-600 transition"
        >
          Built with Vue 3
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
// Simplified Home Page
</script>

<style>
@keyframes fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
}
</style>
