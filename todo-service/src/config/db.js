import mongoose from 'mongoose';

const connectDB = async (uri, retries = 5) => {
    while (retries) {
        try {
            console.log("uri", uri);
            console.log(" Connecting to MongoDB...", uri);

            await mongoose.connect(uri, {
                serverSelectionTimeoutMS: 5000, // fast fail
            });

            console.log("MongoDB connected successfully");
            break; // exit loop if success

        } catch (error) {
            console.error("MongoDB connection failed:", error);

            retries--;

            if (retries === 0) {
                console.error(" All retries failed. Exiting...");
                process.exit(1);
            }

            console.log(`Retrying... (${retries} attempts left)`);
            await new Promise(res => setTimeout(res, 5000));
        }
    }
};

export default connectDB;