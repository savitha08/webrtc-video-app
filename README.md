# WebRTC Video Calling App

A full-stack real-time video calling application built using WebRTC, WebSocket, React, Node.js, and Socket.io.

This project supports:

* 1-to-1 video calling
* Real-time chat
* Screen sharing
* Camera and microphone streaming
* WebRTC peer connection
* WebSocket signaling using Socket.io

---

# Features

## Video Calling

* Real-time peer-to-peer video communication
* Camera and microphone sharing
* Low latency communication

## Chat System

* Real-time messaging
* Instant communication during calls

## Screen Sharing

* Share entire screen or application window
* Live screen stream to remote user

## WebRTC Features

* Peer-to-peer communication
* ICE candidate exchange
* STUN server integration

## WebSocket Features

* Signaling server
* Offer/Answer exchange
* ICE candidate transfer

---

# Tech Stack

## Frontend

* React.js
* Vite
* Socket.io-client
* WebRTC APIs

## Backend

* Node.js
* Express.js
* Socket.io
* CORS

---

# Project Architecture

```text
Frontend User A
       |
       | WebSocket Signaling
       |
Node.js + Socket.io Server
       |
       | WebSocket Signaling
       |
Frontend User B

After signaling:

User A  <------ WebRTC P2P ------>  User B
```

---

# Folder Structure

```text
project/
│
├── backend/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoCall.jsx
│   │   │   └── ChatBox.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
│   │
│   ├── package.json
│   └── vite.config.js
```

---

# Installation

## Clone Repository

```bash
git clone <your-github-repo-link>
```

---

# Backend Setup

## Navigate to backend

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Start backend server

```bash
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Start frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# How to Test

## Step 1

Run backend server.

## Step 2

Run frontend server.

## Step 3

Open application in TWO browser tabs or TWO different browsers.

Example:

```text
Tab 1:
http://localhost:5173

Tab 2:
http://localhost:5173
```

## Step 4

Allow:

* Camera permission
* Microphone permission

## Step 5

Click:

* Start Call
* Share Screen
* Send Messages

---

# WebRTC Flow

```text
1. User joins room
        ↓
2. Socket.io signaling starts
        ↓
3. Offer created
        ↓
4. Offer sent to remote user
        ↓
5. Remote user creates answer
        ↓
6. ICE candidates exchanged
        ↓
7. Peer-to-peer connection established
        ↓
8. Audio/video streams transferred
```

---

# WebSocket Signaling Flow

```text
User A creates offer
        ↓
Offer sent via Socket.io
        ↓
Server forwards offer
        ↓
User B receives offer
        ↓
User B creates answer
        ↓
Answer sent via Socket.io
        ↓
Connection established
```

---

# STUN Server

This project uses Google's public STUN server:

```text
stun:stun.l.google.com:19302
```

Purpose:

* Finds public IP address
* Helps NAT traversal
* Enables peer connection

---

# Important Concepts

## WebRTC

Used for:

* Audio streaming
* Video streaming
* Screen sharing
* Peer-to-peer communication

## WebSocket

Used for:

* Signaling
* Offer/Answer exchange
* ICE candidate exchange
* Real-time events

## ICE Candidates

Network connection information exchanged between peers to establish connection.

## NAT Traversal

Allows users behind routers/firewalls to connect.

---



## Difference Between WebRTC and WebSocket?

| WebRTC                | WebSocket             |
| --------------------- | --------------------- |
| Peer-to-peer          | Client-server         |
| Audio/video streaming | Messaging/signaling   |
| Low latency media     | Real-time text/events |
| Uses RTP/UDP          | Uses TCP              |

---

# Future Improvements

* Group video calling
* SFU integration
* TURN server support
* Authentication system
* Call recording
* Multiple rooms
* User profiles
* Message persistence

---

