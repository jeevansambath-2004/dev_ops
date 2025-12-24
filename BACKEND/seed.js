const mongoose = require('mongoose');
const Course = require('./models/course');
const courses = require('./courses.json');

const seedDatabase = async () => {
    try {
        const mongoUri = process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/courseconnect';
        console.log(`Connecting to MongoDB at: ${mongoUri}`);
        
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('Connected to MongoDB');
        
        // Clear existing courses
        await Course.deleteMany({});
        console.log('Cleared existing courses');
        
        // Insert courses
        const insertedCourses = await Course.insertMany(courses);
        console.log(`Successfully inserted ${insertedCourses.length} courses`);
        
        await mongoose.connection.close();
        console.log('Database seeding completed');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
