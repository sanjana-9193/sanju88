import express from 'express';
import { 
    home, 
    student_records, 
    add_student, 
    edit_student, 
    delete_student,
    get_student 
} from '../controllers/home.js';
const route = express.Router();

//route use//
route.get('/', home);
route.get('/new_record', student_records);
route.post('/add_student', add_student);
route.post('/edit_student/:id', edit_student);
route.get('/delete_student/:id', delete_student);
route.get('/get_student/:id', get_student);

// Auth routes
route.get('/login', (req, res) => {
    res.render('login');
});

route.get('/register', (req, res) => {
    res.render('register');
});

route.post('/login', async (req, res) => {
    const { email, password } = req.body;
    // Simple login check (you should add proper authentication)
    res.redirect('/');
});

route.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    // Simple registration (you should add proper user creation)
    res.redirect('/login');
});

export default route;
