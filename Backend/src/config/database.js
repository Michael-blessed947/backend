import mongoose from "mongoose"
   // try{
   //  const connectionInstance = await mongoose.connect
   //  (process.env.MONGODB_URI)
   //  console.log(`\n mongoDB connected !!!
   //      ${connectionInstance.connect.host}`);

   // } catch(error){
   //  console.log("MongoDB connection failed", error);
   //  process.exit(1)

   // }
   console.log(process.env.MONGODB_URI)
   const connectDB = mongoose.connect(process.env.MONGODB_URI)
      .then(
         console.log("App connected to DB")
      )
      .catch((error) => {
         console.error(error)
      })


export default connectDB