import { useState } from "react";
function App() {
  const [response, setResponse] = useState(
    "Backend not connected yet."
  );

  const [question, setQuestion] = useState("");
  const [recording, setRecording] = useState(false);

  const [isReading, setIsReading] = useState(false);


  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Left Panel */}

      <div
        style={{
          width: "360px",
          background: "#0f172a",
          color: "white",
          padding: "20px",
          borderRight: "1px solid #334155",
          boxSizing: "border-box",
        }}
      >
        <h2>Communication Mentor</h2>

        <p>AI Learning Companion</p>

        <hr />

        <h3>AI Tutor</h3>
        <p>🟢 Lesson Synced</p>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question..."
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            boxSizing: "border-box",
          }}
        />

          <button
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
          onClick={async () => {

            try {

              setIsReading(true);

              const response = await fetch(
                "http://localhost:8000/narrate"
              );

              const blob = await response.blob();

              const url =
                URL.createObjectURL(blob);

              const audio =
                new Audio(url);

              audio.onended = () => {
                setIsReading(false);
              };

              await audio.play();

            } catch {

              setResponse(
                "Narration failed."
              );

              setIsReading(false);
            }

          }}
        >
          {isReading
            ? "🔊 Playing..."
            : "🔊 Read Lesson"}
        </button>

        <button
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
          onClick={async () => {
            try {
              const result = await fetch(
                `http://localhost:8000/question?q=${encodeURIComponent(question)}`
              );

              const data = await result.json();

              setResponse(data.answer);

            } catch {
              setResponse("Question service failed.");
            }
          }}
        >

        <button
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
          onClick={async () => {

            try {

              const stream =
                await navigator.mediaDevices.getUserMedia({
                  audio: true
                });

              const recorder =
                new MediaRecorder(stream);

              const chunks: Blob[] = [];

              recorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                  chunks.push(event.data);
                }
              };

              recorder.onstop = async () => {

                const audioBlob =
                  new Blob(chunks, {
                    type: "audio/webm"
                  });

                const formData =
                  new FormData();

                formData.append(
                  "file",
                  audioBlob,
                  "question.webm"
                );

                const result =
                  await fetch(
                    "http://localhost:8000/dictate",
                    {
                      method: "POST",
                      body: formData
                    }
                  );

                const data =
                  await result.json();

                setQuestion(data.text);

                stream.getTracks()
                  .forEach(track => track.stop());

                setRecording(false);
              };

              recorder.start();

              setRecording(true);

              setTimeout(() => {
                recorder.stop();
              }, 5000);

            } catch {

              setResponse(
                "Microphone access failed."
              );

              setRecording(false);
            }
          }}
        >
          {recording
            ? "🎙 Recording..."
            : "🎤 Record Question"}
        </button>
        
          🎤 Ask Question
        </button>

        <button
          style={{
            width: "100%",
            padding: "10px",
          }}
          onClick={async () => {
            try {

              const result = await fetch(
                "http://localhost:8000/quiz"
              );

              const data = await result.json();

              setResponse(data.quiz);

            } catch {

              setResponse(
                "Quiz service failed."
              );

            }
          }}
        >
        
        <button
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
          onClick={async () => {
            try {

              const result = await fetch(
                "http://localhost:8000/expand"
              );

              const data = await result.json();

              setResponse(data.expansion);

            } catch {

              setResponse(
                "Lesson expansion failed."
              );

            }
          }}
        >
          📚 Expand Lesson
        </button>

          📝 Generate Quiz
        </button>

        <div
          style={{
          marginTop: "20px",
          padding: "10px",
          background: "#1e293b",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
          lineHeight: "1.4",
          }}
          >
          {response}
        </div>
      </div>

      {/* Right Panel */}

      <div
        style={{
          flex: 1,
          background: "#f8fafc",
          padding: "30px",
          overflowY: "auto",
        }}
      >
        <h1>Communication Excellence Academy</h1>

          <h2>Module 4: Active Listening Skills</h2>

          <h3>Lesson Overview</h3>

          <p>
            Active listening is one of the most important skills for effective
            communication. It involves fully concentrating on what another person
            is saying, understanding the message, responding appropriately, and
            confirming understanding.
          </p>

          <p>
            Strong active listeners reduce misunderstandings, improve
            relationships, and create more productive discussions.
          </p>

        <hr />
        <h3>Key Learning Points</h3>

          <ul>
            <li>Focus on the speaker</li>
            <li>Avoid interrupting</li>
            <li>Ask clarifying questions</li>
            <li>Confirm understanding</li>
            <li>Observe verbal and non-verbal cues</li>
          </ul>

<hr />

        <h3>Reflection Exercise</h3>

        <p>
          Describe a situation where active listening helped resolve a misunderstanding or improve an outcome.
        </p>

        <textarea
          rows={6}
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "10px",
          }}
          placeholder="Your answer will appear here..."
        />

        <br />

        <button
          style={{
            marginTop: "15px",
            padding: "10px 20px",
          }}
        >
          Submit Lesson
        </button>
      </div>
    </div>
  );
}

export default App;