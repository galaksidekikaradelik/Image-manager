import { create } from "zustand";
import { imageService } from "../services/api";


export const useImageStore = create((set, get) => ({
  images: [],
  activeGroup: "all",

  getFiltered: () => {
    const { images, activeGroup } = get();
    return imageService.filterByGroup(images, activeGroup);
  },
  getGroups: () => imageService.getGroups(get().images),
  getSelectedCount: () => get().images.filter((i) => i.selected).length,
  getAllSelectedInView: () => {
    const filtered = get().getFiltered();
    return filtered.length > 0 && filtered.every((i) => i.selected);
  },

  addImages: (fileList) => {
    const newImages = imageService.processFiles(fileList);
    if (!newImages.length) return;
    set((state) => ({ images: [...newImages, ...state.images] }));
  },

  removeImage: (id) =>
    set((state) => ({ images: imageService.removeById(state.images, id) })),

  removeSelected: () =>
    set((state) => ({ images: imageService.removeSelected(state.images) })),

  renameImage: (id, name) =>
    set((state) => ({ images: imageService.rename(state.images, id, name) })),

  labelImage: (id, label) =>
    set((state) => {
      const images = imageService.setLabel(state.images, id, label);
      // Əgər aktiv qrup dəyişdirilib, "all"-a qayıt
      const img = state.images.find((i) => i.id === id);
      const activeGroup =
        img && img.label === state.activeGroup && label !== state.activeGroup
          ? "all"
          : state.activeGroup;
      return { images, activeGroup };
    }),

  toggleSelect: (id) =>
    set((state) => ({ images: imageService.toggleSelect(state.images, id) })),

  toggleSelectAll: () =>
    set((state) => {
      const filtered = imageService.filterByGroup(state.images, state.activeGroup);
      return { images: imageService.toggleSelectAll(state.images, filtered) };
    }),

  setActiveGroup: (group) => set({ activeGroup: group }),
}));