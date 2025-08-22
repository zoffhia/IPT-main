<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

function handleLogout() {
  router.push('/login')
}

function handleCancel() {
  router.back()
}
</script>

<template>
    <div class="fixed inset-0 flex items-center justify-center min-h-screen z-50">
        <div class="absolute inset-0 backdrop-blur-sm"></div>
            <div class="relative bg-white p-8 rounded shadow text-center z-10">
            <button @click="handleCancel" class="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl font-bold focus:outline-none" aria-label="Cancel">
                &times;
            </button>
            <h2 class="text-2xl font-bold mb-4">Log Out</h2>
            <p class="mb-6 text-gray-700">Are you sure you want to log out?</p>
            <button @click="handleLogout" class="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                Log Out
            </button>
        </div>
    </div>
</template>