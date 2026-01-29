import mongoose from "mongoose";
//MONGO_URI=mongodb+srv://smaglijaroslav4_db_user:Ixd6jXm4nubWM15D@cluster0.j59iw3x.mongodb.net/ecommerce_db?appName=Cluster0
export const connectDB = async () => {
	try {
		const conn = await mongoose.connect(process.env.MONGO_URI);
		console.log(`MongoDB connected: ${conn.connection.host}`);
	} catch (error) {
		console.log("Error connecting to MONGODB", error.message);
		process.exit(1);
	}
};
