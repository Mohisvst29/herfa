import mongoose from "mongoose";

const uri = "mongodb+srv://eilliastudio_db_user:YmumfW4AfJKfRNud@cluster0.si6cmhx.mongodb.net/herfa_store?retryWrites=true&w=majority&appName=Cluster0";

async function testConnection() {
  console.log("Connecting to MongoDB Atlas...");
  try {
    await mongoose.connect(uri);
    console.log("SUCCESS! Connected to MongoDB Atlas cluster0.si6cmhx.mongodb.net database 'herfa_store'");
    
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log("Collections in herfa_store:", collections.map(c => c.name));
    
    await mongoose.disconnect();
    console.log("Disconnected cleanly.");
  } catch (err) {
    console.error("MongoDB Connection Error:", err.message);
  }
}

testConnection();
