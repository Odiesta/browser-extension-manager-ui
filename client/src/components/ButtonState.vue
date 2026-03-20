<script setup lang="ts">
// Define props
interface Props {
  label: string;
  isActive: boolean;
}

const props = defineProps<Props>();

// Define emits untuk memberitahu parent saat tombol diklik
const emit = defineEmits<{
  (e: "click"): void;
}>();
</script>

<template>
  <button
    @click="emit('click')"
    type="button"
    :class="[
      // Base Styles (Static)
      'px-5 py-2 ml-4 rounded-3xl transition cursor-pointer font-noto-sans border-none',

      // Conditional Styles (Active vs Inactive)
      props.isActive
        ? 'bg-red-500 text-white shadow-sm'
        : 'bg-neutral-0 dark:bg-neutral-700 text-gray-800 dark:text-neutral-0 hover:opacity-80 dark:hover:bg-neutral-600',
    ]"
  >
    {{ props.label }}
  </button>
</template>
