import { useState, useEffect, useRef } from "react";
import { FaMicrophone } from "react-icons/fa";
import "./App.css";

function App() {
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState("Click 'Start Listening' to begin");
  const [history, setHistory] = useState([]);
  const recognitionRef = useRef(null);

  // Setup browser speech recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true; // keep listening
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const lastResult = event.results[event.results.length - 1];
      const spokenText = lastResult[0].transcript.trim();
      const lower = spokenText.toLowerCase();

      // Highlight the wake word if it appears
      const formattedText = lower.includes("hey thworks")
        ? spokenText.replace(
            /(hey thworks)/gi,
            "<span class='highlight'>$1</span>"
          )
        : spokenText;

      // Save the formatted version to history
      setHistory((prev) => [...prev, formattedText]);

      if (lower.includes("hey thworks")) {
        setStatus("Wake word detected!");
      } else {
        setStatus(`Heard: "${spokenText}"`);
      }
    };

    recognition.onerror = (err) => {
      console.error("Speech recognition error:", err);
      setStatus("Error: Could not process speech.");
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
      setIsListening(true);
      setStatus("Listening... Say 'Hey Thworks'");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setStatus("Stopped listening");
    }
  };

  return (
    <div className="container">
      <div className="mic">
        <FaMicrophone />
      </div>

      <div className="status">{status}</div>

      <div className="history">
        <h3>Voice History</h3>
        {history.length === 0 ? (
          <div className="empty">No speech yet...</div>
        ) : (
          <ul>
            {history.map((item, index) => (
              <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ul>
        )}
      </div>

      {isListening ? (
        <button className="btn stop" onClick={stopListening}>
          Stop Listening
        </button>
      ) : (
        <button className="btn start" onClick={startListening}>
          Start Listening
        </button>
      )}
    </div>
  );
}

export default App;
