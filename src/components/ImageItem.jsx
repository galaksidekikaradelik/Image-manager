import { memo, useState } from "react";
import { useImageStore } from "../store/useImageStore";
import { formatSize, getFileExtension, formatDate } from "../utils/helpers";
import "../styles.css";

const ImageItem = memo(function ImageItem({ img }) {
  const removeImage  = useImageStore((s) => s.removeImage);
  const renameImage  = useImageStore((s) => s.renameImage);
  const labelImage   = useImageStore((s) => s.labelImage);
  const toggleSelect = useImageStore((s) => s.toggleSelect);
  const [editingName, setEditingName] = useState(false);
  const [editingLabel, setEditingLabel] = useState(false);
  const [nameVal, setNameVal] = useState(img.name);
  const [labelVal, setLabelVal] = useState(img.label);

  const commitName = () => {
    renameImage(img.id, nameVal.trim() || img.name);
    setEditingName(false);
  };

  const commitLabel = () => {
    labelImage(img.id, labelVal.trim());
    setEditingLabel(false);
  };

  return (
    <div className={`image-item${img.selected ? " selected" : ""}`}>

      
      <div className="image-item-thumb-wrapper">
        <img
          src={img.url}
          alt={img.name}
          className="image-item-thumb"
          loading="lazy"
        />

        
        <div
          className={`image-item-checkbox${img.selected ? " checked" : ""}`}
          onClick={() => toggleSelect(img.id)}
        >
          {img.selected && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <polyline
                points="2,6 5,9 10,3"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>

        <span className="image-item-type-badge">
          {getFileExtension(img.type)}
        </span>
      </div>

      <div className="image-item-body">


        {editingName ? (
          <input
            autoFocus
            className="image-item-name-input"
            value={nameVal}
            onChange={(e) => setNameVal(e.target.value)}
            onBlur={commitName}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitName();
              if (e.key === "Escape") { setNameVal(img.name); setEditingName(false); }
            }}
          />
        ) : (
          <div
            className="image-item-name-display"
            onClick={() => setEditingName(true)}
            title="Adı dəyişmək üçün klikləyin"
          >
            {img.name}
            <span className="image-item-name-edit-icon">✎</span>
          </div>
        )}


        <div className="image-item-meta">
          {[
            ["Növ", getFileExtension(img.type)],
            ["Ölçü", formatSize(img.size)],
            ["Tarix", formatDate(img.file.lastModified)],
          ].map(([label, val]) => (
            <div key={label} className="image-item-meta-row">
              <span className="image-item-meta-key">{label}</span>
              <span className="image-item-meta-val">{val}</span>
            </div>
          ))}
        </div>


        <div className="image-item-label-row">
          {img.label && !editingLabel && (
            <span className="image-item-label-badge">{img.label}</span>
          )}
          {editingLabel ? (
            <input
              autoFocus
              className="image-item-label-input"
              value={labelVal}
              onChange={(e) => setLabelVal(e.target.value)}
              onBlur={commitLabel}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitLabel();
                if (e.key === "Escape") { setLabelVal(img.label); setEditingLabel(false); }
              }}
              placeholder="Qrup adı..."
            />
          ) : (
            <span
              className="image-item-label-placeholder"
              onClick={() => setEditingLabel(true)}
            >
              {img.label ? "Dəyişdir" : "Qrup əlavə et..."}
            </span>
          )}
        </div>
      </div>

      <div className="image-item-footer">
        <button
          className="image-item-delete-btn"
          onClick={() => removeImage(img.id)}
        >
          Sil
        </button>
      </div>
    </div>
  );
});

export default ImageItem;