# 🔐 Firebase Google Authentication (Expo Web)

This project demonstrates a simple yet functional authentication system built with **React Native (Expo Router)** and **Firebase Authentication**.  
It supports:
- Email & password login  
- Google Sign-In (Web only)  
- Secure session handling  

---

## 🖼️ Demo

🔹 **Google Sign-In Flow**  
<img src="assets/google-signin.png" width="420"/>

🔹 **Firebase Users Console**  
<img src="assets/firebase-users.png" width="600"/>

---

## 🚀 Features

- ✅ User registration with validation  
- ✅ Login with email & password  
- ✅ Google Sign-In via `signInWithPopup` (works on **web only**)  
- ✅ Firebase session persistence  
- ✅ Error handling for invalid credentials  
- ✅ Clean and minimal UI built with React Native components  

---

## 🧠 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **Expo (React Native)** | Frontend & UI framework |
| **Expo Router** | Routing and screen navigation |
| **Firebase Authentication** | User auth and session management |
| **Ionicons** | UI icons |
| **JavaScript (ES6)** | App logic |

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/elejerlija/firebase-google-auth.git
cd firebase-google-auth
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create a Firebase project
- Go to [Firebase Console](https://console.firebase.google.com/)
- Create a new project  
- Enable **Email/Password** and **Google Sign-In** under **Authentication → Sign-in Method**  
- Copy your Firebase config and paste it into `firebase.js`

```js
// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
```

### 4. Run the app in web mode
```bash
npx expo start --web
```

---

## 📂 Folder Structure
```text
firebase-google-auth/
│
├── app/
│   ├── (auth)/
│   │   ├── login.jsx        # Email + Google login
│   │   ├── register.jsx     # User registration
│   ├── index.jsx            # Home screen
│   └── _layout.jsx          # Navigation setup
│
├── firebase.js              # Firebase config
├── package.json
└── README.md
```

---

## 👨‍💻 Author
**Elë Jerlija**
