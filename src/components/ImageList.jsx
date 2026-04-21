import { memo } from "react";
import { useImageStore } from "../store/useImageStore";
import ImageItem from "./ImageItem";
import "../styles.css";

const ImageList = memo(function ImageList() {
  const images = useImageStore((s) => s.images);
  const activeGroup = useImageStore((s) => s.activeGroup);

  const setActiveGroup = useImageStore((s) => s.setActiveGroup);
  const removeSelected = useImageStore((s) => s.removeSelected);
  const toggleSelectAll = useImageStore((s) => s.toggleSelectAll);

  const filtered = images.filter((i) =>
    activeGroup === "all" ? true : i.label === activeGroup
  );

  const groups = ["all", ...new Set(images.map((i) => i.label).filter(Boolean))];

  const selectedCount = images.filter((i) => i.selected).length;

  const allSelectedInView =
    filtered.length > 0 && filtered.every((i) => i.selected);

  if (images.length === 0) return null;

  return (
    <div className="image-list">

      <div className="image-list-toolbar">
        <span className="image-count-badge">{images.length} şəkil</span>

        {selectedCount > 0 && (
          <button className="delete-selected-btn" onClick={removeSelected}>
            {selectedCount} şəkili sil
          </button>
        )}
      </div>

      {groups.length > 1 && (
        <div className="group-pills">
          {groups.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGroup(g)}
              className={`group-pill${activeGroup === g ? " active" : ""}`}
            >
              {g === "all" ? "Hamısı" : g}
            </button>
          ))}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="select-all-row" onClick={toggleSelectAll}>
          <div className={`select-all-checkbox${allSelectedInView ? " checked" : ""}`}>
            {allSelectedInView && (
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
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

          <span className="select-all-label">Hamısını seç</span>
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="image-grid">
          {filtered.map((img) => (
            <ImageItem key={img.id} img={img} />
          ))}
        </div>
      ) : (
        <p className="image-list-empty">Bu qrupda şəkil yoxdur</p>
      )}
    </div>
  );
});

export default ImageList;