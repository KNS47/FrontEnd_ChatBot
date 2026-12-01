# Sila Municipality Chatbot · Frontend

Static web client for the Sila Municipality chatbot. Live: https://front-end-chat-bot-sigma.vercel.app · Backend: [BackEnd_ChatBot](https://github.com/KNS47/BackEnd_ChatBot)

| Page | What it does |
|---|---|
| `index.html` | chat for residents, quick actions and a complaint form |
| `login.html` | staff sign-in |
| `admin.html` | upload and manage the PDF documents the bot answers from |
| `stats.html` | usage stats, top questions, category breakdown |

The pages call the API under `/backend` (`config.js`). `build.mjs` copies the files into Vercel's build output and proxies `/backend` to the API origin set in `BACKEND_ORIGIN` (HTTPS).
