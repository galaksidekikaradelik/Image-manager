export function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / 1048576).toFixed(1) + " MB";
}

export function getFileExtension(type) {
  return type.split("/")[1]?.toUpperCase() || "IMG";
}

export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString("az");
}

export function createImageObject(file) {
  return {
    id: uid(),               
    file,
    url: URL.createObjectURL(file),
    name: file.name,
    size: file.size,
    type: file.type,
    label: "",
    selected: false,
    uploadedAt: Date.now(),
  };
}

export function revokeImageURL(image) {
  if (image?.url) {
    URL.revokeObjectURL(image.url);
  }
}