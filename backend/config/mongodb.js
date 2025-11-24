import mongoose from "mongoose";

export default async function connectDB() {
    await mongoose.connect('mongodb://127.0.0.1:27017/MyDatabase');
    console.log("DB Connected");
}

// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.
mongoose.connect('mongodb://127.0.0.1:27017/MyDatabase')