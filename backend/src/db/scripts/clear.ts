import mongoose from "mongoose";

// this path needs to be in exactly this form to run the script separately from the app
// ignore the warning when commiting
import {getDatabase} from "@/utils";

const DATABASE = getDatabase();

async function clear() {
  await mongoose.connect(DATABASE);

  if (!mongoose.connection.db) {
    console.error("MongoDB connection failed, try again");
    process.exit(1);
  }

  const collections = await mongoose.connection.db.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
    console.log(`Cleared ${collection.collectionName}`);
  }

  await mongoose.connection.db.dropDatabase();

  await mongoose.disconnect();
  console.log("DB cleared!");
}

clear().catch(console.error);
