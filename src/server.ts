
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import StudentModel from './models/student';

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI!);

        console.log('MongoDB Atlas Connected Successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('MongoDB Connection Failed:', error);
        process.exit(1);
    }
}

app.get('/', (req, res) => {
    console.log('GET request received');

    res.writeHead(200, {
        'Content-Type': 'text/plain',
        'Content-Length': '5'
    });

    res.end('HELLO');
});

// POST API
app.post('/students', async (req, res) => {
    try {
        const student = new StudentModel({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        });

        const savedStudent = await student.save();

        res.status(201).json({
            message: 'Student added successfully',
            data: savedStudent
        });

    } catch (error) {
        res.status(400).json({
            message: 'Error adding student',
            error: error instanceof Error ? error.message : error
        });
    }
});

startServer();
