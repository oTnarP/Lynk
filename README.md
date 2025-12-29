# Lynk 📝

**Lynk** is a minimalist, distraction-free writing application that lives entirely in your browser. No accounts, no databases, no servers—just you and your thoughts.

It combines the simplicity of a notepad with the modern "paper-like" aesthetics of premium writing tools. Your notes are stored securely in the URL itself, making sharing as easy as copying a link.

---

## 🚀 Why Lynk?

We built Lynk to solve a simple problem: **Writing tools are often too complex or too temporary.**

- **Standard Notepads** (Notepad, TextEdit) are ugly and don't sync across devices easily.
- **Cloud Apps** (Google Docs, Notion) require logins, loading times, and internet access just to jot down a quick thought.
- **Pastebins** are often temporary, riddled with ads, or public by default.

**Lynk is different.** It is instant, private, and permanent. It treats the URL as your file system.

### Key Features

- **Zero friction:** Open the page and start typing. No "New Document" button.
- **URL-based Storage:** The entire content of your note is compressed and stored in the link. Share the link, share the note.
- **Privacy First:** Your data never touches our server. It lives in your browser and the links you create.
- **Distraction-Free:** A clean "paper sheet" interface that focuses entirely on your words.
- **Instant QR Sharing:** Generate a QR code instantly to move your note from desktop to mobile in seconds.

---

## 🎨 Design Philosophy

Lynk follows a **"Digital Paper"** aesthetic.

- **The Sheet:** We use a centered, shadow-lifted container that mimics a physical sheet of paper, providing a focused writing area.
- **Glassmorphism:** The toolbar uses a frosted glass effect (`backdrop-filter: blur`), keeping the interface modern and unobtrusive.
- **Smart Interactions:**
  - **Auto-Theme:** Respects your system's Dark/Light mode preference automatically but allows manual toggling.
  - **Instant Stats:** Character and word counts update in real-time without delay.
  - **Responsive:** The paper adapts fluidly from a wide desktop monitor to a narrow mobile screen.

---

## 🛠 Technology Stack

Lynk is built with pure **Vanilla Web Technologies**. We believe in the longevity of the web platform—this app will likely still work 10 years from now without updates.

- **HTML5 & CSS3:** For structure and the responsive, animated UI.
- **Vanilla JavaScript (ES6+):** No frameworks (React, Vue, etc.) were used. This keeps the app incredibly lightweight (~5KB).
- **CompressionStream API:** Used to compress text data using the `deflate-raw` algorithm before encoding it into the URL.
- **Base64URL Encoding:** Ensures the compressed data is safe to use in browser address bars.
- **QR Code Generation:** Uses a lightweight client-side library to generate QR codes instantly without server calls.

---

## 📖 How to Use

1.  **Write:** Just type. Your text is safe.
2.  **Save/Share:**
    - **Copy the URL:** Send the link to a friend. They will see exactly what you wrote.
    - **QR Code:** Click the "QR" button to scan and open the note on your phone immediately. You can even save the QR image to send it elsewhere.
    - **Download:** Click "Save" to download your note as a standard `.txt` file.
3.  **Collaborate:** Note that Lynk is a _transfer_ tool. If you send a link to a friend and they edit it, the URL changes, creating a _new_ version of the note (like "Forking" a project).

---

## 🤝 Open Source & License

**Lynk is completely free and unencumbered.**

This project is released under the **Unlicense** (Public Domain).
You can copy, modify, publish, use, compile, sell, or distribute this software, either in source code form or as a compiled binary, for any purpose, commercial or non-commercial, and by any means.

**Basically: Do whatever you want with it.**

---

_Made with ❤️ for writers who love simplicity._
