

import { useState } from "react";

function ChatBox({ sendMessage, messages }) {

  const [message, setMessage] = useState("");

  const handleSend = () => {

    if (!message.trim()) return;

    sendMessage(message);

    setMessage("");

  };

  return (

    <div className="chat-box">

      <h3>Chat</h3>

      <div className="messages">

        {messages.map((msg, index) => (

          <div key={index}>
            {msg}
          </div>

        ))}

      </div>

      <input
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        placeholder="Enter message"
      />

      <button onClick={handleSend}>
        Send
      </button>

    </div>

  );

}

export default ChatBox;