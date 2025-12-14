import { useEffect, useState } from "react";
import "./App.css";
import { socket } from "./utils/socketConfig";
import JoinRoom from "./components/Room/JoinRoom";
import Sidebar from "./components/Room/Sidebar";
import ChatPanel from "./components/Chat/ChatPanel";
import NotesPanel from "./components/Notes/NotesPanel";
import AIPanel from "./components/AI/AIPanel";
import CodeEditor from "./components/Editor/CodeEditor";
import OutputConsole from "./components/Editor/OutputConsole";

const App = () => {
  const [joined, setJoined] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [userName, setUserName] = useState("");
  const [users, setUsers] = useState([]);
  const [typing, setTyping] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [notesText, setNotesText] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [notesDeleteRange, setNotesDeleteRange] = useState(null);
  const [showNotesDeleteConfirm, setShowNotesDeleteConfirm] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState(null);

  // -------------------- RESTORE SESSION ON LOAD --------------------
  useEffect(() => {
    const savedJoined = sessionStorage.getItem("joined");
    const savedRoomId = sessionStorage.getItem("roomId");
    const savedUserName = sessionStorage.getItem("userName");

    if (savedJoined === "true" && savedRoomId && savedUserName) {
      setRoomId(savedRoomId);
      setUserName(savedUserName);
      setJoined(true);
      socket.emit("join", { roomId: savedRoomId, userName: savedUserName });
      // Load saved notes
      socket.emit("loadNote", { roomId: savedRoomId, userName: savedUserName });
    }
  }, []);

  // -------------------- SOCKET LISTENERS --------------------
  useEffect(() => {
    socket.on("userJoined", (list) => {
      console.log("Users updated:", list);
      setUsers(list);
    });

    socket.on("codeUpdate", (newCode) => {
      setCode(newCode);
    });

    socket.on("userTyping", (user) => {
      setTyping(`${user} is typing...`);
      
      // Clear any existing timeout
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
      
      // Set new timeout for 4 seconds
      const newTimeout = setTimeout(() => {
        setTyping("");
        setTypingTimeout(null);
      }, 4000);
      
      setTypingTimeout(newTimeout);
    });

    socket.on("languageUpdate", (newLang) => setLanguage(newLang));

    socket.on("codeResponse", (res) => {
      console.log("Code response received:", res);
      setOutput(res.run?.output || res.output || "");
    });

    socket.on("chatMessage", (msg) => {
      setChatMessages((prev) => [...prev, msg]);
    });

    socket.on("previousMessages", (messages) => {
      setChatMessages(messages);
    });

    socket.on("loadPreviousCode", (savedCode) => {
      setCode(savedCode);
    });

    socket.on("messageDeleted", ({ id }) => {
      setChatMessages((prev) => prev.filter((m) => m.id !== id));
    });

    socket.on("loadNote", (content) => {
      setNotesText(content);
    });

    return () => {
      socket.off("userJoined");
      socket.off("codeUpdate");
      socket.off("userTyping");
      socket.off("languageUpdate");
      socket.off("codeResponse");
      socket.off("chatMessage");
      socket.off("previousMessages");
      socket.off("loadPreviousCode");
      socket.off("messageDeleted");
      socket.off("loadNote");
      
      // Clear typing timeout on cleanup
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    };
  }, []);

  // -------------------- JOIN ROOM --------------------
  const handleJoinRoom = (roomId, userName) => {
    setRoomId(roomId);
    setUserName(userName);
    socket.emit("join", { roomId, userName });
    setJoined(true);
    
    sessionStorage.setItem("joined", "true");
    sessionStorage.setItem("roomId", roomId);
    sessionStorage.setItem("userName", userName);
    
    // Load saved notes
    socket.emit("loadNote", { roomId, userName });
  };

  // -------------------- LEAVE ROOM --------------------
  const leaveRoom = () => {
    socket.emit("leaveRoom");
    sessionStorage.removeItem("joined");
    sessionStorage.removeItem("roomId");
    sessionStorage.removeItem("userName");
    window.location.reload();
  };

  // -------------------- CODE CHANGE --------------------
  const handleCodeChange = (newCode) => {
    setCode(newCode);
    socket.emit("codeChange", { roomId, code: newCode });
    socket.emit("typing", { roomId, userName });
  };

  // -------------------- LANGUAGE CHANGE --------------------
  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    socket.emit("languageChange", { roomId, language: lang });
  };

  // -------------------- EXECUTE CODE --------------------
  const runCode = () => {
    if (!code.trim()) {
      setOutput("No code to execute");
      return;
    }
    
    setOutput("Executing...");
    console.log("Executing code:", { code, roomId, language });
    socket.emit("compileCode", { code, roomId, language, version: "*" });
  };

  // -------------------- SEND CHAT --------------------
  const sendChat = () => {
    if (!chatInput.trim()) return;

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    socket.emit("chatMessage", {
      roomId,
      userName,
      content: chatInput,
      id,
    });

    setChatInput("");
  };

  // -------------------- DELETE MESSAGE --------------------
  const handleRequestDelete = (id) => {
    setDeleteTargetId(id);
  };

  const handleConfirmDelete = () => {
    if (!deleteTargetId) return;
    setChatMessages((prev) => prev.filter((m) => m.id !== deleteTargetId));
    socket.emit("deleteMessage", { roomId, id: deleteTargetId });
    setDeleteTargetId(null);
  };

  const handleCancelDelete = () => {
    setDeleteTargetId(null);
  };

  // -------------------- NOTES --------------------
  const handleNotesChange = (newText) => {
    setNotesText(newText);
    // Save to database
    socket.emit("saveNote", { roomId, userName, content: newText });
  };

  const handleNotesDoubleClick = ({ start, end }) => {
    setNotesDeleteRange({ start, end });
    setShowNotesDeleteConfirm(true);
  };

  const handleConfirmNotesDelete = () => {
    if (!notesDeleteRange) return;

    const { start, end } = notesDeleteRange;
    const newText = notesText.slice(0, start) + notesText.slice(end);
    setNotesText(newText);
    // Save to database
    socket.emit("saveNote", { roomId, userName, content: newText });
    setShowNotesDeleteConfirm(false);
    setNotesDeleteRange(null);
  };

  const handleCancelNotesDelete = () => {
    setShowNotesDeleteConfirm(false);
    setNotesDeleteRange(null);
  };

  // -------------------- RENDER --------------------
  if (!joined) {
    return <JoinRoom onJoin={handleJoinRoom} />;
  }

  return (
    <div className="editor-container">
      <Sidebar
        roomId={roomId}
        users={users}
        typing={typing}
        language={language}
        onLanguageChange={handleLanguageChange}
        onLeaveRoom={leaveRoom}
      />

      <div className="editor-wrapper">
        {!isChatOpen && !isNotesOpen && !isAIOpen && (
          <>
            <button
              className="chat-toggle-btn"
              onClick={() => setIsChatOpen(true)}
              title="Chat"
            >
              💬
            </button>

            <button
              className="chat-toggle-btn notes-toggle-btn"
              onClick={() => setIsNotesOpen(true)}
              title="Notes"
            >
              📝
            </button>

            <button
              className="chat-toggle-btn ai-toggle-btn"
              onClick={() => setIsAIOpen(true)}
              title="AI Assistant"
            >
              🤖
            </button>
          </>
        )}

        <ChatPanel
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          chatMessages={chatMessages}
          userName={userName}
          chatInput={chatInput}
          setChatInput={setChatInput}
          onSendChat={sendChat}
          deleteTargetId={deleteTargetId}
          onRequestDelete={handleRequestDelete}
          onConfirmDelete={handleConfirmDelete}
          onCancelDelete={handleCancelDelete}
        />

        <NotesPanel
          isOpen={isNotesOpen}
          onClose={() => setIsNotesOpen(false)}
          notesText={notesText}
          setNotesText={handleNotesChange}
          showDeleteConfirm={showNotesDeleteConfirm}
          onConfirmDelete={handleConfirmNotesDelete}
          onCancelDelete={handleCancelNotesDelete}
          onDoubleClick={handleNotesDoubleClick}
        />

        <AIPanel
          isOpen={isAIOpen}
          onClose={() => setIsAIOpen(false)}
          socket={socket}
          roomId={roomId}
        />

        <div className="editor-main">
          <CodeEditor
            language={language}
            code={code}
            onChange={handleCodeChange}
          />

          <button className="run-btn" onClick={runCode}>
            Execute
          </button>

          <OutputConsole
            output={output}
            onClear={() => setOutput("")}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
