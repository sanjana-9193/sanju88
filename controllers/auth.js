import User from '../models/User.js';
import bcrypt from 'bcrypt';

// Render login page
export const getLogin = (req, res) => {
    res.render('login', { error: null });
};

// Render register page
export const getRegister = (req, res) => {
    res.render('register', { error: null });
};

// Handle login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        // Check password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        // Set session
        req.session.userId = user._id;
        req.session.userName = user.name;
        
        // Redirect to dashboard
        res.redirect('/');
    } catch (error) {
        console.error('Login error:', error);
        res.render('login', { error: 'An error occurred during login' });
    }
};

// Handle registration
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render('register', { error: 'Email already registered' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword
        });
        await user.save();

        // Set session
        req.session.userId = user._id;
        req.session.userName = user.name;
        
        // Redirect to dashboard
        res.redirect('/');
    } catch (error) {
        console.error('Registration error:', error);
        res.render('register', { error: 'An error occurred during registration' });
    }
};

// Handle logout
export const logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Logout error:', err);
        }
        res.redirect('/login');
    });
};
