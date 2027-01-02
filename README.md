<h1 align="center">🤖 InterviewIQ.AI</h1>

<p align="center"><b>AI-Powered Mock Interview Platform</b><br>
Practice HR and technical interviews with voice interaction and instant AI feedback.</p>

<p align="center">
<img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" alt="MongoDB">
<img src="https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase&logoColor=black" alt="Firebase">
</p>

![Home page](screenshots/home.png)

## 📑 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Screenshots](#-screenshots)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

## 📌 About the Project

InterviewIQ.AI is a full-stack web application that helps students and job seekers practise interviews in a realistic setting. Many candidates know their subject but find it hard to explain it under pressure. This platform lets them rehearse at any time and receive feedback without needing another person.

The candidate chooses a job role, experience level and interview type, and can upload a resume. An AI model then prepares questions for that profile, reads them aloud, evaluates each answer and builds a performance report.

**Goals of the project**

- Make interview practice available at any time
- Ask questions that match the candidate's own role and resume
- Give clear feedback on confidence, communication and correctness
- Help users track their progress over time

## ✨ Features

### 🔐 Secure Sign-In
Users log in with their Google account through Firebase Authentication. The backend keeps the session with a JWT cookie.

### 📄 Resume Analysis
Upload a PDF resume (optional). The server reads its text, and the AI picks out the role, experience, projects and skills. The uploaded file is deleted after processing.

### 🎯 Personalised Questions
Each interview has **5 questions** based on your role, experience, mode, projects and skills.

| Question | Difficulty | Time Limit |
|---|---|---|
| 1 and 2 | Easy | 60 seconds |
| 3 and 4 | Medium | 90 seconds |
| 5 | Hard | 120 seconds |

### 🗣️ Voice Interview
Questions are read aloud by an on-screen AI interviewer. You can answer by speaking or typing.

### 🧠 AI Evaluation
Each answer is scored from 0 to 10 in three areas:

| Area | What it checks |
|---|---|
| Confidence | Is the answer clear and well presented? |
| Communication | Is the language simple and easy to understand? |
| Correctness | Is the answer accurate, relevant and complete? |

The question score is the average of the three, and short written feedback is given. Empty or late answers score zero.

### 📊 Performance Report
The report shows the final score, the three skill averages, a score chart and question-wise feedback. It can be downloaded as a PDF.

### 🕘 Interview History
Past interviews are saved with their role, mode, date and score.

### 💳 Credit System
New users get **100 free credits**, and each interview costs **50**.

| Plan | Price | Credits |
|---|---|---|
| Free | ₹0 | 100 |
| Starter Pack | ₹100 | 150 |
| Pro Pack | ₹500 | 650 |

## 🔄 How It Works

```mermaid
flowchart TD
    A[Sign in with Google] --> B[Enter role, experience and mode]
    B --> C[Upload resume - optional]
    C --> D[AI creates 5 questions]
    D --> E[Answer by voice or text]
    E --> F[AI scores each answer]
    F --> G[View report and download PDF]
    G --> H[Saved in history]
```

1. **Sign in** with Google.
2. Click **Start Interview**.
3. Enter your **role** and **experience**, and choose **Technical** or **HR**.
4. Upload your **resume** if you want resume-based questions.
5. **Answer** each question before the timer ends.
6. **Finish** to see your report and download the PDF.
7. Open **Interview History** from the profile menu to review past results.

## 📸 Screenshots

### Home Page
The starting point, where you can begin an interview or view your history.

![Home page](screenshots/home.png)

### Sign In
One-click login with Google.

![Sign in](screenshots/login.png)

### AI Capabilities
The three interview steps and the main AI features.

![Capabilities](screenshots/features.png)

### Interview Modes
HR mode, Technical mode and the credit system.

![Interview modes](screenshots/modes.png)

### Payment
Credits are bought through the Razorpay checkout.

![Payment](screenshots/payment.png)

## 🛠️ Tech Stack

| Part | Technology | Used for |
|---|---|---|
| Frontend | React 19, Vite | User interface |
| Styling | Tailwind CSS, Motion | Design and animation |
| State and routing | Redux Toolkit, React Router | User data and pages |
| Charts and reports | Recharts, jsPDF | Score graphs and PDF |
| Backend | Node.js, Express 5 | REST API |
| Database | MongoDB, Mongoose | Users, interviews, payments |
| File handling | Multer, PDF.js | Resume upload and reading |
| Authentication | Firebase, JWT | Login and sessions |
| AI | OpenRouter (GPT-4o mini) | Questions and evaluation |
| Voice | Web Speech API | Speaking and listening |
| Payments | Razorpay | Buying credits |

## 🚀 Getting Started

### Requirements

- Node.js 20.19+ or 22.13+
- MongoDB (local or Atlas)
- Your own Firebase, OpenRouter and Razorpay keys
- Google Chrome or Edge for voice input

### 1. Clone the project

```bash
git clone https://github.com/Kararsubhojit26/Interview-AI---Ai-Powered-Mock-interview-Platfrom.git
cd Interview-AI---Ai-Powered-Mock-interview-Platfrom
```

### 2. Add your keys

Create a private `.env` file in both the `server` and `client` folders with your own keys. These files are not included in the repository.

### 3. Start the backend

```bash
cd server
npm install
npm run dev
```

### 4. Start the frontend

Open a second terminal in the project folder:

```bash
cd client
npm install
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Deploy to Render

1. In Render, create a Blueprint from this repository and apply the root `render.yaml`.
   It configures the client as a static site and the API as a Node web service.
2. Enter the prompted environment values: `VITE_FIREBASE_APIKEY`, `VITE_RAZORPAY_KEY_ID`,
   `MONGODB_URL`, `OPENROUTER_API_KEY`, `RAZORPAY_KEY_ID`, and `RAZORPAY_KEY_SECRET`.
   Render generates `JWT_SECRET`; the Blueprint connects the client and API URLs.
3. Add the deployed client’s `onrender.com` domain to Firebase Authentication’s
   authorized domains so Google sign-in can complete.

The static site publishes the Vite `dist` build and rewrites client routes to
`index.html`. The API’s `/health` endpoint is used for Render health checks.

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/google` | Sign in |
| GET | `/api/auth/logout` | Sign out |
| GET | `/api/user/current-user` | Get logged-in user |
| POST | `/api/interview/resume` | Analyse resume |
| POST | `/api/interview/generate-questions` | Start an interview |
| POST | `/api/interview/submit-answer` | Evaluate an answer |
| POST | `/api/interview/finish` | Finish an interview |
| GET | `/api/interview/get-interview` | Interview history |
| GET | `/api/interview/report/:id` | Interview report |
| POST | `/api/payment/order` | Create payment order |
| POST | `/api/payment/verify` | Verify payment |

## 📁 Project Structure

```
├── client
│   └── src
│       ├── assets/        # Images and videos
│       ├── components/    # Interview steps, navbar, timer
│       ├── pages/         # Home, pricing, history, report
│       ├── redux/         # User state
│       └── utils/         # Firebase setup
└── server
    ├── config/            # Database and token
    ├── controllers/       # Request logic
    ├── middlewares/       # Login check and file upload
    ├── models/            # User, interview, payment
    ├── routes/            # API routes
    └── services/          # OpenRouter and Razorpay
```

## 🔮 Future Improvements

- Follow-up questions based on previous answers
- More interview types and languages
- Better voice and tone analysis
- Online deployment

## 👤 Author

**Subhojit Karar** · [GitHub](https://github.com/Kararsubhojit26) · [LinkedIn](https://linkedin.com/in/subhojit-karar-299033247)
