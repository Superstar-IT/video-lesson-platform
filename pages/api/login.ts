import type { NextApiRequest, NextApiResponse } from 'next';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
}

// Valid credentials (in production, this would be stored in a database with hashed passwords)
const VALID_EMAIL = 'student@example.com';
const VALID_PASSWORD = 'password'; // In production, this would be hashed

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<LoginResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      success: false, 
      message: 'Method not allowed' 
    });
  }

  try {
    const { email, password }: LoginRequest = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    // Validate credentials
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      // Generate a simple token (in production, use JWT)
      const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        token,
      });
    } else {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
}

