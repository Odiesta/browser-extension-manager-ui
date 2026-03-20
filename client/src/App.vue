<script setup lang="ts">
import { onMounted } from "vue";
import { useExtensionStore } from "./stores/useExtensionStore";
import ExtensionList from "./components/ExtensionList.vue";
import { ref, computed } from "vue";
import { useDarkMode } from "./composables/useDarkTheme";
import ButtonState from "./components/ButtonState.vue";

const store = useExtensionStore();

const currentFilter = ref<"all" | "active" | "inactive">("all");
const { theme, toggleDarkMode } = useDarkMode();

const isDarkMode = computed(() => theme.value === "dark");

const filteredExtensions = computed(() => {
  if (currentFilter.value === "all") {
    return store.extensions;
  } else if (currentFilter.value === "active") {
    return store.extensions.filter((ext) => ext.isActive === true);
  } else {
    return store.extensions.filter((ext) => ext.isActive === false);
  }
});

const onSwitchMode = () => {
  toggleDarkMode();
};

onMounted(() => {
  store.fetchExtensions();
});
</script>

<template>
  <main
    :class="[
      'min-h-screen p-6',
      isDarkMode ? 'dark-gradient' : 'light-gradient',
    ]"
  >
    <header class="mx-auto mb-8">
      <div
        class="bg-neutral-0 dark:bg-neutral-800 p-4 rounded-xl flex justify-between"
      >
        <img
          v-if="!isDarkMode"
          src="../public/assets/images/logo.svg"
          alt="logo white"
        />
        <img
          v-else
          src="../public/assets/images/logo-dark.svg"
          alt="logo dark"
        />

        <div>
          <button
            class="p-4 bg-neutral-100 hover:bg-neutral-300 rounded-2xl cursor-pointer transition"
            v-if="!isDarkMode"
            @click="onSwitchMode"
          >
            <img src="../public/assets/images/icon-moon.svg" alt="" />
          </button>
          <button
            class="p-4 bg-neutral-700 hover:bg-neutral-400 rounded-2xl cursor-pointer transition"
            v-else
            @click="onSwitchMode"
          >
            <img src="../public/assets/images/icon-sun.svg" alt="" />
          </button>
        </div>
      </div>
    </header>

    <div class="mx-auto">
      <div class="mb-8 mt-16 sm:flex justify-between">
        <h1
          class="text-3xl font-bold text-gray-800 dark:text-neutral-0 font-noto-sans text-center sm:text-left"
        >
          Extension List
        </h1>

        <div class="text-center mt-4 sm:mt-0 sm:text-left">
          <ButtonState
            label="All"
            :is-active="currentFilter === 'all'"
            @click="currentFilter = 'all'"
          />

          <ButtonState
            label="Active"
            :is-active="currentFilter === 'active'"
            @click="currentFilter = 'active'"
          />

          <ButtonState
            label="Inactive"
            :is-active="currentFilter === 'inactive'"
            @click="currentFilter = 'inactive'"
          />
        </div>
      </div>
      <ExtensionList :extensions="filteredExtensions" />
    </div>
  </main>
</template>
