require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Note = require('../models/Note');
const Comment = require('../models/Comment');
const Favorite = require('../models/Favorite');

const run = async () => {
  try {
    await connectDB();

    console.log('Clearing all existing data from the database...');
    await Promise.all([
      User.deleteMany({}),
      Note.deleteMany({}),
      Comment.deleteMany({}),
      Favorite.deleteMany({}),
    ]);

    console.log('All data deleted successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error deleting data:', error);
    process.exit(1);
  }
};

run();
