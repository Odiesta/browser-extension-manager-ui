import { defineStore } from "pinia";
import { ref } from "vue";
import type { Extension } from "../types/extension";
import { v4 as uuidv4 } from "uuid";

const initialData: Extension[] = [
  {
    id: uuidv4(),
    logo: "./assets/images/logo-devlens.svg",
    name: "DevLens",
    description:
      "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-style-spy.svg",
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-speed-boost.svg",
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-json-wizard.svg",
    name: "JSONWizard",
    description:
      "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-tab-master-pro.svg",
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-viewport-buddy.svg",
    name: "ViewportBuddy",
    description:
      "Simulates various screen resolutions directly within the browser.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-markup-notes.svg",
    name: "Markup Notes",
    description:
      "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-grid-guides.svg",
    name: "GridGuides",
    description:
      "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-palette-picker.svg",
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-link-checker.svg",
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-dom-snapshot.svg",
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
  },
  {
    id: uuidv4(),
    logo: "./assets/images/logo-console-plus.svg",
    name: "ConsolePlus",
    description:
      "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
  },
];

export const useExtensionStore = defineStore("extension", () => {
  const extensions = ref<Extension[]>(initialData);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchExtensions() {
    loading.value = true;
    try {
      // Simulate 500ms delay to mimic async data fetching
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (err) {
      error.value = "Gagal mengambil data ekstensi";
    } finally {
      loading.value = false;
    }
  }

  function handleToggle(id: string) {
    const extension = extensions.value.find((ext) => ext.id === id);
    if (!extension) return;

    extension.isActive = !extension.isActive;
  }

  function handleRemove(id: string | number) {
    if (!confirm("Apakah kamu yakin ingin menghapus ekstensi ini?")) return;

    extensions.value = extensions.value.filter((ext) => ext.id !== id);
  }

  return {
    extensions,
    loading,
    error,
    fetchExtensions,
    handleToggle,
    handleRemove,
  };
});
