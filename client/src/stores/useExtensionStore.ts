import { defineStore } from "pinia";
import { ref } from "vue";
import type { Extension } from "../types/extension";
import axios from "axios";

export const useExtensionStore = defineStore("extension", () => {
  const extensions = ref<Extension[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const API_URL = "http://localhost:3000/api/extensions";

  async function fetchExtensions() {
    loading.value = true;
    try {
      const response = await axios.get(`${API_URL}`);

      extensions.value = response.data;
    } catch (err) {
      error.value = "Gagal mengambil data ekstensi";
    } finally {
      loading.value = false;
    }
  }

  async function handleToggle(id: string) {
    const extension = extensions.value.find((ext) => ext.id === id);
    if (!extension) return;

    const newIsActive = extension.isActive === true ? true : false;

    try {
      await axios.patch(`${API_URL}/${id}`, { isActive: newIsActive });

      extension.isActive = newIsActive;
    } catch (err) {
      error.value = "Gagal memperbarui isActive";
      console.error(err);
    }
  }

  async function handleRemove(id: string | number) {
    if (!confirm("Apakah kamu yakin ingin menghapus ekstensi ini?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      extensions.value = extensions.value.filter((ext) => ext.id === id);
    } catch (err) {
      error.value = "Gagal menghapus ekstensi";
      console.error(err);
    }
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
