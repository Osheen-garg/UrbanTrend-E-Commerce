// const mongoose=require("mongoose")
// const bcrypt=require("bcryptjs")
// const dotenv=require("dotenv")
// const userModel=require("../models/user.model")
// dotenv.config();

// const createAdmin = async () => {
//   try {
//     await mongoose.connect("mongodb+srv://osheengarg40_db_user:root1234@learnone.kwf74dd.mongodb.net/Ekart");

//     const hashedPassword = await bcrypt.hash("admin123", 10);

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