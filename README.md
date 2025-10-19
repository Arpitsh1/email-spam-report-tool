# Email Spam Report Tool (ESR)

[![Node.js](https://img.shields.io/badge/Node.js-v18.17.1-brightgreen)](https://nodejs.org/) 
[![React](https://img.shields.io/badge/React-v18-blue)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-v6.0.6-green)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

A polished web app to test email deliverability. Users can send emails to multiple test inboxes (Gmail, Outlook, Yahoo, etc.) and view if emails landed in Inbox, Spam, or Promotions.

---

## Features

- Display multiple **test inboxes** for email testing  
- Generate a **unique test code** for each email  
- Detect if email was **received** and in which **folder**  
- **Generate shareable report** with delivery results and score  
- **SendGrid integration** for email sending  

---

## Live Demo

*(Add your deployed app URL here if available)*

--- 


## Project Structure 


email-spam-report-tool/
│
├── backend/ # Node.js / Express API
│ ├── src/
│ │ ├── config/db.js # MongoDB connection
│ │ ├── models/ # Mongoose models
│ │ ├── routes/ # API routes
│ │ └── index.js # Main server
│ └── .env # Environment variables (not committed)
│
├── frontend/ # React + Vite frontend
│ ├── src/
│ ├── index.html
│ └── package.json
│
└── README.md


---

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/email-spam-report-tool.git
cd email-spam-report-tool

2. Backend Setup
cd backend
npm install
copy .env.example .env
# Edit .env with your credentials:
# MONGODB_URI, SENDGRID_API_KEY, FROM_EMAIL
npm run dev

3. Frontend Setup
cd ../frontend
npm install
npm run dev


Open your browser at http://localhost:5173

Environment Variables (backend/.env)
MONGODB_URI=your_mongodb_connection_string
PORT=4000
SENDGRID_API_KEY=your_sendgrid_api_key
FROM_EMAIL=your_verified_sendgrid_email
FRONTEND_BUILD_DIR=frontend/dist



