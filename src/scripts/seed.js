require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Note = require('../models/Note');
const Comment = require('../models/Comment');
const Favorite = require('../models/Favorite');

const firstNames = ['James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa', 'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley', 'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle', 'Kenneth', 'Dorothy', 'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa', 'Edward', 'Deborah', 'Ronald', 'Stephanie', 'Timothy', 'Rebecca', 'Jason', 'Sharon', 'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy', 'Nicholas', 'Angela', 'Eric', 'Shirley', 'Jonathan', 'Anna', 'Stephen', 'Brenda', 'Larry', 'Pamela', 'Justin', 'Nicole', 'Scott', 'Emma', 'Brandon', 'Helen', 'Benjamin', 'Samantha', 'Samuel', 'Katherine', 'Gregory', 'Christine', 'Alexander', 'Debra', 'Frank', 'Rachel', 'Patrick', 'Carolyn', 'Raymond', 'Janet', 'Jack', 'Catherine', 'Dennis', 'Maria', 'Jerry', 'Heather'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];

const subjects = [
  'Mathematics', 'Computer Science', 'Physics', 'Biology', 
  'Chemistry', 'Engineering', 'History', 'Literature',
  'DBMS', 'Python', 'Java', 'Networks', 'AI', 'Economics',
  'Psychology', 'Sociology', 'Political Science', 'Art History'
];

const notes_titles = [
  'Advanced Data Structures', 'Quantum Physics 101', 'Modern Literature Review',
  'Operating Systems Design', 'Organic Chemistry Basics', 'Calculus II Summary',
  'Introduction to AI', 'Database Management Systems', 'Python for Beginners',
  'Java Programming Guide', 'Computer Networks Fundamentals', 'Microeconomics Notes',
  'Discrete Mathematics', 'Theory of Computation', 'Software Engineering Principles',
  'Machine Learning Roadmap', 'Deep Learning Concepts', 'Cyber Security Basics',
  'Web Development with React', 'Mobile App Development with Flutter',
  'Macroeconomics Essentials', 'Thermodynamics Overview', 'World War II Summary',
  'Shakespearean Tragedy Analysis', 'Linear Algebra Cheat Sheet'
];

const run = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Note.deleteMany({}),
      Comment.deleteMany({}),
      Favorite.deleteMany({}),
    ]);

    const passwordHash = await bcrypt.hash('password123', 10);

    console.log('Generating 90 users...');
    const userData = [];
    // Ensure the main test user is always present
    userData.push({ 
      name: 'Sarah Jenkins', 
      email: 'sarah@studyshare.edu', 
      password: passwordHash, 
      points: 1500,
      college: 'StudyShare Central',
      branch: 'Computer Science',
      semester: 5
    });

    // Add Devang
    const devangPasswordHash = await bcrypt.hash('123456', 10);
    userData.push({ 
      name: 'Devang', 
      email: 'devang@gmail.com', 
      password: devangPasswordHash, 
      points: 2500,
      college: 'StudyShare Global',
      branch: 'Engineering',
      semester: 6
    });

    for (let i = 0; i < 89; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const name = `${firstName} ${lastName}`;
      const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@studyshare.edu`;
      
      userData.push({
        name: name,
        email: email,
        password: passwordHash,
        points: Math.floor(Math.random() * 2000),
        college: 'University of Knowledge',
        branch: subjects[Math.floor(Math.random() * subjects.length)],
        semester: Math.floor(Math.random() * 8) + 1
      });
    }
    const users = await User.insertMany(userData);
    console.log(`Successfully inserted ${users.length} users.`);

    console.log('Generating 150 notes...');
    const noteData = [];
    for (let i = 0; i < 150; i++) {
      const userIndex = Math.floor(Math.random() * users.length);
      const subjectIndex = Math.floor(Math.random() * subjects.length);
      const titleIndex = Math.floor(Math.random() * notes_titles.length);
      
      noteData.push({
        title: `${notes_titles[titleIndex]} - Part ${Math.floor(i/10) + 1}`,
        description: `Deep dive into ${subjects[subjectIndex]} concepts. Highly recommended for semester exams and quick revision. Covers all major topics from the latest curriculum.`,
        subject: subjects[subjectIndex],
        semester: (Math.floor(Math.random() * 8) + 1).toString(),
        collegeName: 'StudyShare Global University',
        fileUrl: '/uploads/1773068099149-953233336.pdf',
        uploadedBy: users[userIndex]._id,
        downloads: Math.floor(Math.random() * 500),
        rating: (Math.random() * 2 + 3).toFixed(1),
        numRatings: Math.floor(Math.random() * 50) + 10
      });
    }
    const notes = await Note.insertMany(noteData);
    console.log(`Successfully inserted ${notes.length} notes.`);

    console.log('Generating 200 comments...');
    const commentData = [];
    for (let i = 0; i < 200; i++) {
      const noteIndex = Math.floor(Math.random() * notes.length);
      const userIndex = Math.floor(Math.random() * users.length);
      const reviews = [
        'Excellent material, very clear!',
        'Helpful for my exams.',
        'Could you add more examples for chapter 3?',
        'Best notes I have found so far.',
        'Thanks for sharing this!',
        'Very well organized and easy to follow.',
        'Saved me so much time during finals.'
      ];
      commentData.push({
        noteId: notes[noteIndex]._id,
        userId: users[userIndex]._id,
        comment: reviews[Math.floor(Math.random() * reviews.length)]
      });
    }
    await Comment.insertMany(commentData);
    console.log('Successfully inserted 200 comments.');

    console.log('Generating 100 favorites...');
    const favoriteData = [];
    const favoritePairs = new Set();
    while (favoriteData.length < 100) {
      const noteIndex = Math.floor(Math.random() * notes.length);
      const userIndex = Math.floor(Math.random() * users.length);
      const pair = `${userIndex}-${noteIndex}`;
      if (!favoritePairs.has(pair)) {
        favoritePairs.add(pair);
        favoriteData.push({ userId: users[userIndex]._id, noteId: notes[noteIndex]._id });
      }
    }
    await Favorite.insertMany(favoriteData);
    console.log('Successfully inserted 100 favorites.');

    console.log('\n--- Seeding Summary ---');
    console.log(`Users: ${users.length}`);
    console.log(`Notes: ${notes.length}`);
    console.log(`Comments: ${commentData.length}`);
    console.log(`Favorites: ${favoriteData.length}`);
    console.log('Test login user 1: sarah@studyshare.edu / password123');
    console.log('Test login user 2: devang@gmail.com / 123456');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

run();
