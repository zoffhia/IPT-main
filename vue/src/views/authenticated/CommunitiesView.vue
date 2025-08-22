<script setup>
const communities = [
  {
    name: "Computer Science Society",
    members: "1.2K",
    description: "A community for computer science enthusiasts to discuss coding, algorithms, and emerging technologies. Share resources, ask questions, and collaborate on projects.",
    color: "indigo",
    short: "CS"
  },
  {
    name: "Biology Club",
    members: "850",
    description: "Join us to explore the wonders of life science. From genetics to ecology, our members collaborate on research, share articles, and organize lab sessions.",
    color: "green",
    short: "Bio"
  },
  {
    name: "Arts Society",
    members: "620",
    description: "A haven for painters, sculptors, and creators of all kinds. Share your work, join art challenges, and organize exhibitions on campus.",
    color: "pink",
    short: "Art"
  },
  {
    name: "Mathematics Club",
    members: "950",
    description: "Delve into the world of numbers and theories. Participate in problem‑solving sessions, math competitions, and collaborative study groups.",
    color: "yellow",
    short: "Math"
  },
  {
    name: "Environmental Club",
    members: "540",
    description: "Passionate about sustainability and conservation? Join us to participate in cleanup drives, awareness campaigns, and green initiatives around campus.",
    color: "blue",
    short: "Eco"
  },
  {
    name: "Literature Circle",
    members: "430",
    description: "For lovers of books, poetry, and creative writing. Share recommendations, host readings, and collaborate on writing projects.",
    color: "purple",
    short: "Lit"
  }
]
</script>

<template>
    <h1 class="text-2xl font-bold mb-4">Explore Communities</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="community in communities" :key="community.name" class="bg-white rounded-lg shadow p-5 flex flex-col">
        <div class="flex items-center space-x-3 mb-3">
          <span :class="`w-10 h-10 bg-${community.color}-100 text-${community.color}-600 rounded-full flex items-center justify-center font-semibold`">{{ community.short }}</span>
        <div>
          <h3 class="font-semibold text-gray-800">{{ community.name }}</h3>
          <p class="text-xs text-gray-500">{{ community.members }} members</p>
        </div>
      </div>
      <p class="text-sm text-gray-600 flex-1">{{ community.description }}</p>
      <div class="mt-4 flex justify-between items-center">
        <a href="#" class="text-indigo-600 hover:underline text-sm">View</a>
        <button class="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm hover:bg-indigo-700">
          Join
        </button>
      </div>
    </div>
  </div>
 
  <div class="mt-8 bg-white rounded-lg shadow p-6 text-center">
    <h2 class="text-lg font-semibold mb-2">
      Want to start your own community?
    </h2>
    <p class="text-sm text-gray-600 mb-4">
      If you can’t find what you’re looking for, create a new community
      for your interest or study group.
    </p>
    <button class="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">
      Create Community
    </button>
  </div>
</template>