import mongoose from 'mongoose';

const connectDB = async (DATABASE_URL) => {
    try {
        const dbOptions = {
            dbName: 'srm_db'
        }
       const response = await mongoose.connect(DATABASE_URL,dbOptions);
       if(response){
        console.log("Connected to database successfully");
       }else{
           console.log("Failed to connect to database");
       }                
    }catch (error) {
        console.log("Error while connecting to database", error);
    }
}

export default connectDB;