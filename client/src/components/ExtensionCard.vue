<script lang="ts" setup>
import { computed } from "vue";
import type { Extension } from "../types/extension";

const props = defineProps<{
  extension: Extension;
}>();

const emit = defineEmits<{
  (e: "toggle", id: string): void;
  (e: "remove", id: string): void;
}>();

const isActive = computed(() => props.extension.isActive === true);
</script>

<template>
  <div
    class="bg-neutral-0 dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-600 p-5 gap-4 hover:shadow-md transition-shadow"
  >
    <div class="flex gap-4">
      <div class="w-12 h-12 shrink-0 bg-gray-100 rounded-lg overflow-hidden">
        <img
          :src="extension.logo || `https://placehold.co/40x40`"
          :alt="extension.name"
          class="w-full h-full object-cover"
        />
      </div>

      <div class="grow">
        <div class="flex justify-between items-start">
          <div>
            <h3
              class="font-bold text-gray-800 dark:text-neutral-0 text-lg leading-tight font-noto-sans"
            >
              {{ extension.name }}
            </h3>
            <p
              class="text-sm text-gray-500 dark:text-neutral-300 mt-1 line-clamp-2 leading-relaxed font-noto-sans"
            >
              {{ extension.description }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 flex items-center justify-between pt-3">
      <button
        @click="emit('remove', extension.id)"
        class="text-sm text-neutral-900 dark:text-neutral-0 hover:text-neutral-0 dark:hover:text-neutral-900 hover:bg-red-700 border-neutral-600 font-medium transition-colors flex items-center gap-1 border px-4 py-2 rounded-3xl focus:border-red-500 focus:border-2 cursor-pointer"
      >
        Remove
      </button>

      <button
        @click="emit('toggle', extension.id)"
        :class="isActive ? 'bg-red-700' : 'bg-gray-300'"
        class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer font-noto-sans"
      >
        <span
          :class="isActive ? 'translate-x-6' : 'translate-x-1'"
          class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
        />
      </button>
    </div>
  </div>
</template>
