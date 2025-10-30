import express from 'express';
// Express is the web framework that handles:
// HTTP requests (GET, POST, etc.)
// Middleware
// Routing

import {sendOTP,verifyOTP,resetPassword} from '../controllers/forgotPassword.js';

const router = express.Router(); //so need to import express 

router.post('/forgot-password',sendOTP);
router.post('/verify-otp',verifyOTP);
router.post('/reset-password',resetPassword);

export default router;


//EXPORT VS EXPORT DEFAULT

//1. export (named export)
//You export multiple things by name from a module.
//When importing, you must use the same names inside {}
// E.g. export const add = (a, b) => a + b;
//export const subtract = (a, b) => a - b;
//import { add, subtract } from './utils.js';

//2. export default
// A module can have only one default export.
// When importing, you can give it any name.
//e.g
// authRoutes.js
//export default router;
// app.js
// import authRoutes from './routes/authRoutes.js'; // can name it anything
// app.use("/auth", authRoutes);

