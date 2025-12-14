import { useState } from "react";
import CodeMateLogo from "./CodeMateLogo";

const JoinRoom = ({ onJoin }) => {
  const [roomId, setRoomId] = useState("");
  const [userName, setUserName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (roomId.trim() && userName.trim()) {
      onJoin(roomId, userName);
    }
  };

  return (
    <div className="join-container">
      <form className="join-form" onSubmit={handleSubmit}>
        <div className="logo-container">
          <CodeMateLogo size={70} />
          <h2 className="brand-name">Code Mate</h2>
          <p className="tagline">Let's Code Together</p>
        </div>
        <h1>Join Code Room</h1>
        <input
          type="text"
          placeholder="Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />
        <input
          type="text"
          placeholder="Your Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <button type="submit">Join Room</button>
      </form>
    </div>
  );
};

export default JoinRoom;
