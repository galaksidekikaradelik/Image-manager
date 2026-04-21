import { useState, useRef, useCallback } from "react";
import { useImageStore } from "../store/useImageStore";
import "../styles.css";

export default function UploadBox() {
  const addImages = useImageStore((s) => s.addImages);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef();

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDrag(false);
    addImages(e.dataTransfer.files);
  }, [addImages]);

  return (
    <div
      className={`upload-box${drag ? " drag-active" : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => addImages(e.target.files)}
      />

      <p className="upload-box-title">
        {drag ? "Buraxın!" : "Şəkilləri yükləyin"}
      </p>
      <p className="info">
        {drag ? "Buraxın!" : " Sürükləyib-buraxmaq da mümkündür · JPG, PNG, GIF, WebP"}
      </p>
    </div>
  );
}