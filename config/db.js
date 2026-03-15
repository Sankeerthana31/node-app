//goal :to connect backend to mangodb
//async because of MONGO_URI
import mongoose from "mongoose"; 
const dbConnect=async()=>{
    await mongoose.connect(process.env.MONGO_URI)
}
export default dbConnect
