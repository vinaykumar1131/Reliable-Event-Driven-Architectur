
import { registerUser } from '../services/authService.js';

export async function register(req, res) {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        userId: user[0]?._id
      }
    });

  } catch (err) {
    console.log("error", err);
    res.status(500).json({
      success: false,
      message: 'User registration failed',
      error: err.message
    });
  }
}