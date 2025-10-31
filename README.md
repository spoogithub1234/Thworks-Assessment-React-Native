# 🎤 Voice Wake-Up & Command Web App

A simple and interactive React-based web app that listens continuously for a wake phrase (“Hey Thworks”) and displays your spoken commands in real-time.  
The app demonstrates **speech recognition**, **wake-word detection**, and a clean user interface using the **Web Speech API**.

---

## 🚀 Features

- 🎙️ Continuous speech input using the browser’s microphone  
- 🗣️ Wake word detection: **“Hey Thworks”**  
- 🧠 Displays all recognized phrases in a scrollable history box  
- 🌈 Modern, responsive UI with clear status feedback  
- 🧩 Works directly on **Google Chrome (Desktop)** — no installation needed

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **Speech Recognition:** Web Speech API (built-in browser feature)
- **Styling:** CSS3 + Poppins Font
- **Icons:** `react-icons`

---

## 📋 Project Structure


---

## 🧩 How It Works

1. When you click **“Start Listening”**, the browser begins continuous speech recognition.  
2. The app listens for the phrase **“Hey Thworks”** (case-insensitive).  
3. When detected, the wake word is highlighted in yellow, and the app shows a message: **“Wake word detected!”**  
4. All recognized speech (including commands) is stored in a **Voice History** panel.  
5. Click **Stop Listening** to end the session.

---

## ⚙️ Installation and Setup

1️⃣ **Create the project (if starting from scratch):**
```bash
npm create vite@latest voice-wakeup --template react
cd voice-wakeup
