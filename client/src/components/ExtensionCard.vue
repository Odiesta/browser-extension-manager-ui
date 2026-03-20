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
    class="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
  >
    <div class="w-12 h-12 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
      <img
        :src="extension.logo || `https://placehold.co/40x40`"
        :alt="extension.name"
        class="w-full h-full object-cover"
      />
    </div>

    <div class="flex-grow">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="font-bold text-gray-800 text-lg leading-tight">
            {{ extension.name }}
          </h3>
          <p class="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
            {{ extension.description }}
          </p>
        </div>

        <button
          @click="emit('toggle', extension.id)"
          :class="isActive ? 'bg-green-500' : 'bg-gray-300'"
          class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          <span
            :class="isActive ? 'translate-x-6' : 'translate-x-1'"
            class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
          />
        </button>
      </div>

      <div
        class="mt-4 flex items-center justify-between border-t border-gray-50 pt-3"
      >
        <span
          :class="
            isActive ? 'text-green-600 bg-green-50' : 'text-gray-400 bg-gray-50'
          "
          class="text-xs font-semibold px-2 py-1 rounded uppercase tracking-wider"
        >
          {{ extension.isActive }}
        </span>

        <button
          @click="emit('remove', extension.id)"
          class="text-sm text-red-400 hover:text-red-600 font-medium transition-colors flex items-center gap-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          Remove
        </button>
      </div>
    </div>
  </div>
</template>
