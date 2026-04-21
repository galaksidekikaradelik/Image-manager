
import { createImageObject, revokeImageURL } from "../utils/helpers";

export const imageService = {
  /**
   * Convert a FileList into image objects.
   * @param {FileList} fileList
   * @returns {Array} array of image objects
   */
  processFiles(fileList) {
    return Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .map(createImageObject);
  },

  /**
   * Remove an image and free its object URL.
   * @param {Array} images - current images array
   * @param {string} id - id of image to remove
   * @returns {Array} updated images
   */
  removeById(images, id) {
    const target = images.find((i) => i.id === id);
    if (target) revokeImageURL(target);
    return images.filter((i) => i.id !== id);
  },

  /**
   * Remove all selected images.
   * @param {Array} images
   * @returns {Array} 
   */
  removeSelected(images) {
    images.filter((i) => i.selected).forEach(revokeImageURL);
    return images.filter((i) => !i.selected);
  },

  rename(images, id, name) {
    return images.map((i) => (i.id === id ? { ...i, name } : i));
  },


  setLabel(images, id, label) {
    return images.map((i) => (i.id === id ? { ...i, label } : i));
  },


  toggleSelect(images, id) {
    return images.map((i) =>
      i.id === id ? { ...i, selected: !i.selected } : i
    );
  },

  /**
   * Toggle select-all within a filtered subset.
   * @param {Array} images - full list
   * @param {Array} subset - currently visible images
   */
  toggleSelectAll(images, subset) {
    const allSelected = subset.every((i) => i.selected);
    const ids = new Set(subset.map((i) => i.id));
    return images.map((i) =>
      ids.has(i.id) ? { ...i, selected: !allSelected } : i
    );
  },

  /**
   * Get unique group labels from images.
   * @param {Array} images
   * @returns {string[]} e.g. ["all", "Naturə", "Portret"]
   */
  getGroups(images) {
    const labels = images.map((i) => i.label).filter(Boolean);
    return ["all", ...Array.from(new Set(labels))];
  },

  /**
   * Filter images by group label.
   */
  filterByGroup(images, group) {
    if (group === "all") return images;
    return images.filter((i) => i.label === group);
  },
};