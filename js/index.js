// index.js

// Import config dari file lokal yang diignore oleh Git
import { firebaseConfig } from './firebase-config.js';

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);