
import mongoose, { Schema, Document } from 'mongoose';

export interface Student extends Document {
     name: string;
     email: string;
     age: number;
}

const studentSchema = new Schema<Student>({
     name: {
          type: String,
          required: true
     },

     email: {
          type: String,
          required: true,
          unique: true
     },

     age: {
          type: Number,
          required: true
     }
});

const StudentModel = mongoose.model<Student>(
    'Student',
    studentSchema
);

export default StudentModel;
