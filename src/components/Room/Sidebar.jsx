const Sidebar = ({ roomId, users, typing, language, onLanguageChange, onLeaveRoom }) => {
  return (
    <div className="sidebar">
      <div className="room-info">
        <h2>Room: {roomId}</h2>
      </div>

      <h3>Users in Room:</h3>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u.slice(0, 10)}</li>
        ))}
      </ul>

      {typing && <p className="typing-indicator">{typing}</p>}

      <select
        className="language-selector"
        value={language}
        onChange={onLanguageChange}
      >
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
        <option value="java">Java</option>
        <option value="cpp">C++</option>
      </select>

      <button className="leave-button" onClick={onLeaveRoom}>
        Leave Room
      </button>
    </div>
  );
};

export default Sidebar;
