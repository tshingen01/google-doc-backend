require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');
const bcrypt = require('bcryptjs');

connectDB();

// Seed initial users for testing or local development.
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

    for (let user of users) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }

    await User.insertMany(users);
    console.log('Users Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();