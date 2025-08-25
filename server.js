// server.js
import express from "express";
import bodyParser from "body-parser";
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database";

// Firebase client config (same as frontend)
const firebaseConfig = {
  apiKey: "AIzaSyC_xk2lEefiIx05yfb0XOh3yP-4vsVE2QE",
  authDomain: "sagar-fb414.firebaseapp.com",
  databaseURL: "https://sagar-fb414-default-rtdb.firebaseio.com",
  projectId: "sagar-fb414",
  storageBucket: "sagar-fb414.firebasestorage.app",
  messagingSenderId: "1032826277929",
  appId: "1:1032826277929:web:c9c400f88fdd3f4b3c8c38"
};

// Initialize Firebase client SDK
const appFirebase = initializeApp(firebaseConfig);
const auth = getAuth(appFirebase);
const db = getDatabase(appFirebase);

// Setup Express server
const app = express();
app.use(bodyParser.json());

// Register API
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // Store user basic info in Realtime Database
    await set(ref(db, "users/" + userCredential.user.uid), {
      email: email,
      createdAt: new Date().toISOString()
    });

    res.status(201).json({ message: "User registered successfully", uid: userCredential.user.uid });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    res.status(200).json({
      message: "Login successful",
      uid: userCredential.user.uid,
      email: userCredential.user.email
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
