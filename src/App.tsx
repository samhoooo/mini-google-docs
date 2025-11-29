import { useRef, useEffect, useState } from "react";
import * as Y from "yjs";
import { WebrtcProvider } from "y-webrtc";
import * as Diff from "diff";

import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const ydocRef = useRef<Y.Doc | null>(null);
  const providerRef = useRef<WebrtcProvider | null>(null);

  useEffect(() => {
    // Create Docs
    const ydoc = new Y.Doc();
    ydocRef.current = ydoc;

    // Connect to peers
    const provider = new WebrtcProvider("doc-room", ydoc, {
      signaling: ["ws://localhost:4444"],
    });
    providerRef.current = provider;

    // Define the shared type
    const ytext = ydoc.getText("shared-text");

    // Observe changes from other users
    ytext.observe(() => {
      setText(ytext.toString());
      setLastUpdated(new Date());
    });

    return () => provider.destroy();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const yText = ydocRef.current?.getText("shared-text");

    console.log({ yText });

    if (!yText) return;

    const currentText = yText.toString();

    // Calculate the difference between current Yjs text and user input
    const diffs = Diff.diffChars(currentText, newValue);

    console.log(diffs);

    let index = 0;

    ydocRef.current?.transact(() => {
      diffs.forEach((part) => {
        if (part.added) {
          yText.insert(index, part.value);
          index += part.value.length;
        } else if (part.removed) {
          yText.delete(index, part.value.length);
        } else {
          // No change, just move the index forward
          index += part.value.length;
        }
      });
    });

    setText(newValue);
  };

  return (
    <>
      <h1>Real time Editor</h1>
      <div>
        <span>
          {lastUpdated
            ? `Last sync received: ${lastUpdated.toLocaleTimeString()}`
            : "No sync events received yet"}
        </span>
      </div>
      <div className="card">
        <textarea
          className="editor"
          value={text}
          onChange={handleChange}
          placeholder="Start typing here.."
          spellCheck={false}
        />
      </div>
    </>
  );
}

export default App;
