import { useRef, useEffect } from "react";
import ChatBubble from "./ChatBubble";

const ChatPanel = ({
  isOpen,
  onClose,
  chatMessages,
  userName,
  chatInput,
  setChatInput,
  onSendChat,
  deleteTargetId,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}) => {
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  if (!isOpen) return null;

  return (
    <div className="chat-panel open">
      <div className="chat-panel__header">
        <h3>Room Chat</h3>
        <button className="chat-panel__close" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="chat-panel__messages">
        {chatMessages.map((m) => (
          <ChatBubble
            key={m.id}
            message={m}
            currentUser={userName}
            onRequestDelete={onRequestDelete}
            showDeleteBtn={deleteTargetId === m.id}
          />
        ))}
        <div ref={chatEndRef} />
      </div>

      {deleteTargetId && (
        <div className="delete-confirm-overlay">
          <div className="delete-confirm">
            <p>Are you sure you want to delete this message?</p>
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

      <form
        className="chat-panel__composer"
        onSubmit={(e) => {
          e.preventDefault();
          onSendChat();
        }}
      >
        <textarea
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSendChat();
            }
          }}
          placeholder="Type here message"
          rows={2}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatPanel;
