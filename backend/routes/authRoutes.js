import express from 'express';
import { register, login } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Example of a protected route using the middleware
router.get('/profile', protect, (req, res) => {
    res.json({ message: "This is a protected profile route", user: req.user });
});

export default router;