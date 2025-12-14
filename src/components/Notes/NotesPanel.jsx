import { useRef } from "react";

const NotesPanel = ({
  isOpen,
  onClose,
  notesText,
  setNotesText,
  showDeleteConfirm,
  onConfirmDelete,
  onCancelDelete,
  onDoubleClick,
}) => {
  const notesTextareaRef = useRef(null);

  const handleDoubleClick = () => {
    const textarea = notesTextareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    if (start !== end) {
      onDoubleClick({ start, end });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="notes-panel open">
      <div className="notes-panel__header">
        <h3>Notes</h3>
        <button className="notes-panel__close" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="notes-panel__body">
        <textarea
          ref={notesTextareaRef}
          value={notesText}
          onChange={(e) => setNotesText(e.target.value)}
          onDoubleClick={handleDoubleClick}
          placeholder="Write the notes here"
        />
      </div>

      {showDeleteConfirm && (
        <div className="delete-confirm-overlay">
          <div className="delete-confirm">
            <p>Are you sure you want to delete the selected text?</p>
            <div className="delete-confirm__actions">
              <button type="button" onClick={onCancelDelete}>
                Cancel
              </button>
              <button type="button" onClick={onConfirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesPanel;
