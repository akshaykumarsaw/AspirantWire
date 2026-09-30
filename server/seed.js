/**
 * Database Seed Script for AspirantWire
 * Creates default test users and sample articles for local development
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Article = require('./models/Article');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aspirantwire';
    console.log(`Connecting to MongoDB at: ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB successfully.');

    // 1. Create or update Default Users
    console.log('Creating seed users...');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const readerPassword = await bcrypt.hash('reader123', 10);
    const instPassword = await bcrypt.hash('inst123', 10);

    const usersToSeed = [
      {
        username: 'admin',
        email: 'admin@aspirantwire.com',
        password: hashedPassword,
        role: 'Admin',
        emailVerified: true
      },
      {
        username: 'aspirant_reader',
        email: 'reader@aspirantwire.com',
        password: readerPassword,
        role: 'Reader',
        emailVerified: true
      },
      {
        username: 'apex_institute',
        email: 'institution@aspirantwire.com',
        password: instPassword,
        role: 'Institution',
        institutionName: 'Apex Institute of Technology',
        emailVerified: true
      }
    ];

    let adminUser = null;

    for (const u of usersToSeed) {
      let existing = await User.findOne({ email: u.email });
      if (!existing) {
        existing = await User.create(u);
        console.log(`  ➕ Created user: ${u.email} (${u.role})`);
      } else {
        console.log(`  ℹ️ User already exists: ${u.email}`);
      }
      if (existing.role === 'Admin') {
        adminUser = existing;
      }
    }

    // 2. Create sample articles if collection is empty
    const articleCount = await Article.countDocuments();
    if (articleCount === 0) {
      console.log('Seeding sample articles...');
      const sampleArticles = [
        {
          title: 'UPSC Civil Services 2026 Notification Released: Key Changes and Dates',
          summary: 'The Union Public Service Commission has officially announced the exam calendar and revised guidelines for 2026 aspirants.',
          content: '<p>The Union Public Service Commission (UPSC) has officially published the preliminary exam schedule and key eligibility updates for the Civil Services Examination 2026. Aspirants are advised to review the revised optional syllabus and biometric attendance rules before submitting their online applications.</p><p>Key highlights include streamlined document verification, extended submission windows for category certificates, and enhanced digital accessibility at test centers across the country.</p>',
          imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
          category: 'Exams',
          contentLanguage: 'en',
          source: 'UPSC Official',
          author: adminUser ? adminUser._id : undefined,
          viewCount: 142
        },
        {
          title: 'National Scholarship Portal 2026-27: Application Process Opened for Merit Students',
          summary: 'Higher Education Ministry opens single-window scholarship portal for postgraduate and undergraduate scholars.',
          content: '<p>Eligible students from recognized universities and colleges can now apply for central and state scholarship programs via the National Scholarship Portal (NSP). The unified platform allows students to track application validation directly through their Aadhaar-linked accounts.</p><p>Institutions are instructed to verify applicant records within 14 days of submission to ensure prompt disbursement of grants.</p>',
          imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
          category: 'Scholarships',
          contentLanguage: 'en',
          source: 'Ministry of Education',
          author: adminUser ? adminUser._id : undefined,
          viewCount: 98
        },
        {
          title: 'Top IITs and NITs Announce New Interdisciplinary Tech Programs for 2026',
          summary: 'New academic curriculums in Artificial Intelligence, Sustainable Energy, and Quantum Computing launched for upcoming academic year.',
          content: '<p>Leading technical institutes across India have revamped their academic curriculums to integrate practical industry immersion in machine learning, clean technology, and robotics. Admissions will follow JEE Advanced counseling with expanded seats for emerging specializations.</p>',
          imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
          category: 'Admissions',
          contentLanguage: 'en',
          source: 'AspirantWire Tech Desk',
          author: adminUser ? adminUser._id : undefined,
          viewCount: 215
        }
      ];

      await Article.insertMany(sampleArticles);
      console.log(`  ➕ Added ${sampleArticles.length} sample articles.`);
    } else {
      console.log(`  ℹ️ Articles collection already has ${articleCount} articles.`);
    }

    console.log('\n🎉 Seed process completed successfully!');
    console.log('--------------------------------------------------');
    console.log('Default test accounts ready:');
    console.log('  👑 Admin:       admin@aspirantwire.com       (password: admin123)');
    console.log('  📖 Reader:      reader@aspirantwire.com      (password: reader123)');
    console.log('  🏫 Institution: institution@aspirantwire.com (password: inst123)');
    console.log('--------------------------------------------------');
  } catch (err) {
    console.error('❌ Error during seeding:', err);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
    process.exit(0);
  }
};

seedData();
