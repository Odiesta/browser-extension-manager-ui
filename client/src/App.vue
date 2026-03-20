<script setup lang="ts">
import { onMounted } from "vue";
import { useExtensionStore } from "./stores/useExtensionStore";
import ExtensionList from "./components/ExtensionList.vue";

const store = useExtensionStore();

onMounted(() => {
  store.fetchExtensions();
});
</script>

<template>
  <main class="min-h-screen bg-gray-400 p-6">
    <header class="mx-auto mb-8">
      <h1 class="text-3xl font-bold text-gray-800 text-center">
        Extension Manager
      </h1>
    </header>

    <div class="mx-auto">
      <ExtensionList />
    </div>
  </main>
</template>
