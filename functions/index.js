const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();

// Callable function to promote a user to admin
// Caller must be authenticated and already an admin (admin check in 'admins' collection)
exports.promoteToAdmin = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Request has no valid auth token.');
  }

  const callerUid = context.auth.uid;
  // Check if caller is admin
  const callerDoc = await db.collection('admins').doc(callerUid).get();
  if (!callerDoc.exists) {
    throw new functions.https.HttpsError('permission-denied', 'Only admins can promote users.');
  }

  const targetUid = data.uid;
  if (!targetUid) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing target UID');
  }

  try {
    // Set user role in Firestore users collection
    await db.collection('users').doc(targetUid).set({ role: 'admin' }, { merge: true });
    // Also mark in admins collection
    await db.collection('admins').doc(targetUid).set({ promoted_at: admin.firestore.FieldValue.serverTimestamp() });
    return { success: true };
  } catch (err) {
    console.error('promoteToAdmin error', err);
    throw new functions.https.HttpsError('internal', 'Failed to promote user');
  }
});
