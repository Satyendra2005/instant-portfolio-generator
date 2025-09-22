const { db } = require("../config/firebase");

class User {
  static async create(userData) {
    const userRef = db.collection("users").doc();
    await userRef.set({
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { id: userRef.id, ...userData };
  }

  static async findByEmail(email) {
    const snapshot = await db
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() };
  }

  static async findById(id) {
    const doc = await db.collection("users").doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  }

  static async update(id, updates) {
    await db
      .collection("users")
      .doc(id)
      .update({
        ...updates,
        updatedAt: new Date(),
      });
  }
}

module.exports = User;
