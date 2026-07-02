// const mongoose=require("mongoose")
// const bcrypt=require("bcryptjs")
// const dotenv=require("dotenv")
// const userModel=require("../models/user.model")
// dotenv.config();

// const createAdmin = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);

//     const hashedPassword = await bcrypt.hash("admin123password", 10);

//     await userModel.create({
//       name: "Admin",
//       email: "admin@gmail.com",
//       password: hashedPassword,
//       role: "admin",
//     });

//     console.log("Admin Created Successfully");

//     process.exit();
//   } catch (error) {
//     console.log(error);
//     process.exit(1);
//   }
// };

// createAdmin();