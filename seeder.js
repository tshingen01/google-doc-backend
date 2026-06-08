require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

connectDB();

const seedUsers = async () => {
  try {
    await User.deleteMany();

    const users = [
      {
        name: 'John Doe',
        email: 'john@test.com',
        password: '123456',
      },
      {
        name: 'Jane Doe',
        email: 'jane@test.com',
        password: '123456',
      },
    ];

    await User.insertMany(users);
    console.log('Users Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();