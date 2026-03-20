// src/composables/useDarkMode.ts
import { ref, onMounted, watch } from "vue";

const theme = ref(localStorage.getItem("theme") || "system");

const applyTheme = (themeValue: string) => {
  const root = document.documentElement;
  if (themeValue === "dark") {
    root.classList.add("dark");
  } else if (themeValue === "light") {
    root.classList.remove("dark");
  } else {
    // System theme
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }
};

export function useDarkMode() {
  onMounted(() => {
    // Apply theme on initial load
    applyTheme(theme.value);

    // Watch for system theme changes
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        if (theme.value === "system") {
          applyTheme("system");
        }
      });
  });

  watch(theme, (newTheme) => {
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });

  const toggleDarkMode = () => {
    theme.value = theme.value === "light" ? "dark" : "light";
  };

  return {
    theme,
    toggleDarkMode,
  };
}
