import express from 'express';

import { login } from '../controllers/authController.js';
import { signup1 } from '../controllers/authController.js';
import { signup2 } from '../controllers/authController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const router = express.Router();

router.post("/signup", signup1);
router.post("/signup2", verifyToken, signup2); //The request must pass
//  through verifyToken first (middleware).
//Only if the token is valid, signup2 runs.
router.post("/login", login);

export default router;