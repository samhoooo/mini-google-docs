# Mini Google Docs

A real-time collaborative text editor that syncs across browser windows using Yjs and WebRTC.

## Features

- Real-time sync between multiple browser windows
- Uses Yjs (CRDT) for conflict-free collaborative editing
- WebRTC for peer-to-peer synchronization
- Incremental text updates using diff-based operations
- Minimal, clean React + TypeScript implementation

## Getting Started

```bash
npm install
npm run dev
```

Run the signaling server Open a new terminal window (keep your React app running) and run this command:

```bash
npx y-webrtc-signaling
```

Open the app in multiple browser windows, and start typing. Changes sync in real-time across all connected clients.

## How It Works

Uses Yjs, a CRDT (Conflict-free Replicated Data Type), with WebRTC for peer-to-peer synchronization. Each text change is computed using character-level diffs, and incremental insert/delete operations are applied via Yjs transactions. This ensures changes merge correctly across peers without conflicts.

## Architecture

- **Yjs Y.Doc**: Shared document state
- **WebRTC Provider**: Establishes peer connections for real-time sync
- **Diff-based Updates**: Computes minimal text changes and applies them incrementally
- **Transactions**: Atomic updates to the shared state
