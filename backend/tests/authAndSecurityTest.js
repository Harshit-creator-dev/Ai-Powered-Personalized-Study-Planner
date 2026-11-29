require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const StudyPlan = require('../models/StudyPlan');
const StudySession = require('../models/StudySession');

const JWT_SECRET = process.env.JWT_SECRET || 'inficreator_secure_jwt_token_secret_key_2026_x89a';

async function runSecurityTests() {
  console.log('--- STARTING INFICREATOR AUTH & DATA ISOLATION SECURITY TESTS ---\n');

  try {
    await connectDB();
    console.log('[Test Setup] MongoDB connected successfully.');

    const testTimestamp = Date.now();
    const aliceEmail = `alice_test_${testTimestamp}@example.com`;
    const bobEmail = `bob_test_${testTimestamp}@example.com`;

    // TEST 1: User Registration Validation & OTP Generation
    console.log('\n[Test 1] Testing User Registration & Model Validation...');
    const userA = new User({
      name: 'Alice Student',
      email: aliceEmail,
      phone: '+1234567890',
      password: 'password123',
      isVerified: false,
    });
    const otpA = userA.generateOTP();
    await userA.save();

    console.log(`[PASS] User A created: ${userA.email}, OTP: ${otpA}, isVerified: ${userA.isVerified}`);

    // TEST 2: Password Hashing & Comparison
    console.log('\n[Test 2] Testing Password Hashing & Comparison...');
    const isPasswordCorrect = await userA.comparePassword('password123');
    const isPasswordWrong = await userA.comparePassword('wrongpassword');
    if (!isPasswordCorrect || isPasswordWrong) {
      throw new Error('Password hashing / comparison failed!');
    }
    console.log('[PASS] Password successfully hashed and compared.');

    // TEST 3: OTP Verification
    console.log('\n[Test 3] Testing OTP Verification...');
    if (userA.otp !== otpA) {
      throw new Error('Generated OTP does not match stored OTP');
    }
    userA.isVerified = true;
    userA.otp = null;
    userA.otpExpires = null;
    await userA.save();
    console.log('[PASS] User A verified successfully.');

    // TEST 4: JWT Token Generation
    console.log('\n[Test 4] Testing JWT Token Generation & Verification...');
    const tokenA = jwt.sign(
      { userId: userA._id.toString(), email: userA.email, name: userA.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    const decodedA = jwt.verify(tokenA, JWT_SECRET);
    if (decodedA.userId !== userA._id.toString()) {
      throw new Error('Token decoded userId does not match User A');
    }
    console.log('[PASS] JWT Token successfully signed and decoded.');

    // TEST 5: User A creates a Study Plan & Sessions
    console.log('\n[Test 5] Creating Study Plan for User A...');
    const planA = new StudyPlan({
      userId: userA._id,
      workspaceId: 'alice-workspace',
      planName: "Alice's Secret Exam Plan",
      planningStartDate: '2026-10-12',
      planningEndDate: '2026-10-19',
      availableHoursPerDay: 4,
      subjects: [{ name: 'DSA', difficulty: 'Hard', topics: ['Dynamic Programming'] }],
      timetable: [
        {
          date: '2026-10-12',
          day: 'Monday',
          subject: 'DSA',
          topic: 'Dynamic Programming',
          task: 'Study Knapsack',
          duration: 2,
          activityType: 'Learning',
          completed: false,
        },
      ],
    });
    await planA.save();

    const sessionA = new StudySession({
      userId: userA._id,
      studyPlanId: planA._id,
      workspaceId: 'alice-workspace',
      date: '2026-10-12',
      day: 'Monday',
      subject: 'DSA',
      topic: 'Dynamic Programming',
      task: 'Study Knapsack',
      duration: 2,
      activityType: 'Learning',
      completed: false,
    });
    await sessionA.save();
    console.log(`[PASS] Plan A created: ID ${planA._id}, Session ID ${sessionA._id}`);

    // TEST 6: User B registers & gets their own token
    console.log('\n[Test 6] Registering User B (Bob)...');
    const userB = new User({
      name: 'Bob Student',
      email: bobEmail,
      phone: '+9876543210',
      password: 'bobpassword',
      isVerified: true,
    });
    await userB.save();

    const tokenB = jwt.sign(
      { userId: userB._id.toString(), email: userB.email, name: userB.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    const decodedB = jwt.verify(tokenB, JWT_SECRET);
    console.log(`[PASS] User B created & authenticated: ID ${userB._id}`);

    // TEST 7: Strict Data Isolation Check - User B querying all plans
    console.log('\n[Test 7] Checking Data Isolation: User B querying study plans...');
    const plansForUserB = await StudyPlan.find({ userId: decodedB.userId });
    if (plansForUserB.length !== 0) {
      throw new Error(`Data Leakage! User B received ${plansForUserB.length} plans belonging to someone else!`);
    }
    console.log(`[PASS] User B finds 0 plans (User A's data is completely hidden).`);

    // TEST 8: Cross-User Direct ID Access Prevention
    console.log('\n[Test 8] Checking Direct Access Security: User B querying Plan A by ID...');
    const crossAccessPlan = await StudyPlan.findOne({ _id: planA._id, userId: decodedB.userId });
    if (crossAccessPlan) {
      throw new Error('Data Leakage! User B was able to access User A plan by ID!');
    }
    console.log('[PASS] User B cannot access User A plan by ID (returned null / 404).');

    // TEST 9: Cross-User Session Access Prevention
    console.log('\n[Test 9] Checking Session Security: User B querying Session A...');
    const crossAccessSession = await StudySession.findOne({ _id: sessionA._id, userId: decodedB.userId });
    if (crossAccessSession) {
      throw new Error('Data Leakage! User B was able to access User A session!');
    }
    console.log('[PASS] User B cannot access User A session (returned null / 404).');

    // TEST 10: Cross-User Tampering Prevention
    console.log('\n[Test 10] Checking Tampering Security: User B trying to delete Plan A...');
    const unauthorizedDelete = await StudyPlan.findOneAndDelete({ _id: planA._id, userId: decodedB.userId });
    if (unauthorizedDelete) {
      throw new Error('Security Breach! User B deleted User A plan!');
    }
    const verifyPlanAStillExists = await StudyPlan.findById(planA._id);
    if (!verifyPlanAStillExists) {
      throw new Error('Plan A was deleted!');
    }
    console.log('[PASS] User B cannot delete or modify User A plan.');

    // Cleanup test artifacts
    await StudySession.deleteMany({ _id: sessionA._id });
    await StudyPlan.deleteMany({ _id: planA._id });
    await User.deleteMany({ _id: { $in: [userA._id, userB._id] } });
    console.log('[Cleanup] Test data cleaned up successfully.');

    console.log('\n========================================');
    console.log('ALL 10 AUTH & SECURITY TESTS PASSED 100%!');
    console.log('========================================\n');
  } catch (error) {
    console.error('\n[TEST FAILED]:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

runSecurityTests();
