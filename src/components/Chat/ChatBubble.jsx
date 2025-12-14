const ChatBubble = ({ message, currentUser, onRequestDelete, showDeleteBtn }) => {
  const isSelf = message.userName === currentUser;

  return (
    <div
      className={`chat-bubble ${
        isSelf ? "chat-bubble--self" : "chat-bubble--other"
      } ${message.optimistic ? "chat-bubble--pending" : ""}`}
      onDoubleClick={() => isSelf && onRequestDelete(message.id)}
    >
      <p>
        <strong>{message.userName}:</strong> {message.content}
      </p>
      <span className="chat-bubble__meta">
        {message.optimistic
          ? "sending..."
          : new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
      </span>
      {isSelf && showDeleteBtn && (
        <button
          className="chat-bubble__delete-btn"
          onClick={() => onRequestDelete(message.id)}
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default ChatBubble;
