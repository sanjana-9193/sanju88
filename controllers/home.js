import Student from '../models/studentschema.js';

const home = async (req, res) => {
    try {
        const records = await Student.find({});
        res.render("index", { records, error: null, success: null });
    } catch (error) {
        console.log('Error fetching records:', error);
        res.render("index", { records: [], error: 'Error fetching records', success: null });
    }
};

const student_records = async (req, res) => {
    try {
        const records = await Student.find({});
        res.render('index', { records, error: null, success: null });
    } catch (error) {
        console.log('Error fetching records:', error);
        res.render('index', { records: [], error: 'Error fetching records', success: null });
    }
};

const add_student = async (req, res) => {
    try {
        const { name, city, email, phone } = req.body;
        
        // Check if student with email already exists
        const existing = await Student.findOne({ email });
        if (existing) {
            const records = await Student.find({});
            return res.render('index', { 
                records, 
                error: 'Student with this email already exists', 
                success: null 
            });
        }

        // Create new student
        const student = new Student({
            name,
            city,
            email,
            phone: Number(phone)
        });

        await student.save();
        const records = await Student.find({});
        res.render('index', { 
            records, 
            error: null, 
            success: 'Student added successfully' 
        });
    } catch (error) {
        console.log('Error adding student:', error);
        const records = await Student.find({});
        res.render('index', { 
            records, 
            error: 'Error adding student', 
            success: null 
        });
    }
};

const edit_student = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, city, email, phone } = req.body;

        // Check if another student has the same email
        const existing = await Student.findOne({ email, _id: { $ne: id } });
        if (existing) {
            const records = await Student.find({});
            return res.render('index', { 
                records, 
                error: 'Another student with this email already exists', 
                success: null 
            });
        }

        const student = await Student.findByIdAndUpdate(
            id, 
            { name, city, email, phone: Number(phone) },
            { new: true }
        );

        if (!student) {
            const records = await Student.find({});
            return res.render('index', { 
                records, 
                error: 'Student not found', 
                success: null 
            });
        }

        const records = await Student.find({});
        res.render('index', { 
            records, 
            error: null, 
            success: 'Student updated successfully' 
        });
    } catch (error) {
        console.log('Error updating student:', error);
        const records = await Student.find({});
        res.render('index', { 
            records, 
            error: 'Error updating student', 
            success: null 
        });
    }
};

const delete_student = async (req, res) => {
    try {
        const { id } = req.params;
        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            const records = await Student.find({});
            return res.render('index', { 
                records, 
                error: 'Student not found', 
                success: null 
            });
        }

        const records = await Student.find({});
        res.render('index', { 
            records, 
            error: null, 
            success: 'Student deleted successfully' 
        });
    } catch (error) {
        console.log('Error deleting student:', error);
        const records = await Student.find({});
        res.render('index', { 
            records, 
            error: 'Error deleting student', 
            success: null 
        });
    }
};

const get_student = async (req, res) => {
    try {
        const { id } = req.params;
        const student = await Student.findById(id);
        res.json(student);
    } catch (error) {
        console.log('Error fetching student:', error);
        res.status(500).json({ error: 'Error fetching student' });
    }
};

export { 
    home, 
    student_records, 
    add_student, 
    edit_student, 
    delete_student, 
    get_student 
};
