<script setup lang="ts">
import { onMounted } from "vue";
import ExtensionCard from "./ExtensionCard.vue";
import { useExtensionStore } from "../stores/useExtensionStore";
import type { Extension } from "../types/extension";

const props = defineProps<{
  extensions: Extension[];
}>();

const store = useExtensionStore();

onMounted(() => {
  store.fetchExtensions();
});
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <ExtensionCard
      v-for="item in props.extensions"
      :key="item.id"
      :extension="item"
      @toggle="store.handleToggle"
      @remove="store.handleRemove"
    />
  </div>

  <div v-if="store.loading" class="text-center mt-10">
    Sedang memuat data...
  </div>

  <div v-if="store.error" class="bg-red-100 text-red-700 p-4 rounded mt-4">
    {{ store.error }}
  </div>
</template>
