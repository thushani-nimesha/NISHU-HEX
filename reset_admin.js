const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');
const path = require('path');

// 1. Path to your downloaded service account key JSON file from Firebase Console
const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');

try {
  const serviceAccount = require(serviceAccountPath);
  initializeApp({
    credential: cert(serviceAccount)
  });
} catch (error) {
  console.error('❌ Error: Could not load serviceAccountKey.json.');
  console.error('Actual Error:', error.message);
  console.error('Please download your service account key from the Firebase Console:');
  console.error('Project Settings -> Service Accounts -> Generate new private key');
  console.error(`And save it as "serviceAccountKey.json" in: ${__dirname}\n`);
  process.exit(1);
}

const targetEmail = 'nishuhexowner@gmail.com';
const targetPassword = 'nishu@nethu@hex';

async function setupAdminAccount() {
  const auth = getAuth();
  const db = getFirestore();

  try {
    let userRecord;
    try {
      // Check if user already exists
      userRecord = await auth.getUserByEmail(targetEmail);
      console.log(`ℹ️ User already exists with UID: ${userRecord.uid}. Updating password...`);
      userRecord = await auth.updateUser(userRecord.uid, {
        password: targetPassword,
        emailVerified: true
      });
    } catch (authError) {
      if (authError.code === 'auth/user-not-found') {
        // Create user if they don't exist
        console.log(`ℹ️ User does not exist. Creating new account for ${targetEmail}...`);
        userRecord = await auth.createUser({
          email: targetEmail,
          password: targetPassword,
          emailVerified: true
        });
      } else {
        throw authError;
      }
    }

    console.log(`✅ Firebase Auth user ready (UID: ${userRecord.uid})`);

    // Write to Firestore admins collection
    console.log('ℹ️ Adding user to Firestore "admins" collection...');
    await db.collection('admins').doc(userRecord.uid).set({
      role: 'superadmin'
    });

    console.log(`\n🎉 SUCCESS! Admin account is set up.`);
    console.log(`Email: ${targetEmail}`);
    console.log(`Password: ${targetPassword}`);
    console.log('You can now log in using these details on your web panel.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during setup:', error.message);
    process.exit(1);
  }
}

setupAdminAccount();
