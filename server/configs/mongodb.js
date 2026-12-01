import mongoose from "mongoose";


const connectDB = async()=>{
    try {
        mongoose.connection.on("connected", ()=>{
            console.log("Database Connected");
        })

        mongoose.connection.on("error", (error)=>{
            console.log("Database not Connected", error);
        })
        
        await mongoose.connect(`${process.env.MONGODB_URI}/bg-removal`)
    
    } catch (error) {
        console.log("Database Connection Error", error.message);
        process.exit(1);
    }
    
}


export default connectDB;