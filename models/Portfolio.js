const { db } = require("../config/firebase");

class Portfolio {
  static async create(portfolioData) {
    const portfolioRef = db.collection("portfolios").doc();
    await portfolioRef.set({
      ...portfolioData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { id: portfolioRef.id, ...portfolioData };
  }

  static async findByUserId(userId) {
    const snapshot = await db
      .collection("portfolios")
      .where("userId", "==", userId)
      .get();

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  static async findById(id) {
    const doc = await db.collection("portfolios").doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  }

  static async update(id, updates) {
    await db
      .collection("portfolios")
      .doc(id)
      .update({
        ...updates,
        updatedAt: new Date(),
      });
  }

  static async delete(id) {
    await db.collection("portfolios").doc(id).delete();
  }

  static async findPublic() {
    const snapshot = await db
      .collection("portfolios")
      .where("isPublished", "==", true)
      .get();

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
}

module.exports = Portfolio;
