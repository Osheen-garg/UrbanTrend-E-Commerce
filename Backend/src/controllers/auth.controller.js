const userModel=require("../models/user.model")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

async function userRegister(req,res) {
try{
    const {name,email,password}=req.body;


    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
        }

    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
        }


    const userAlreadyExist=await userModel.findOne({email:email})

    if(userAlreadyExist){
        return res.status(409).json({
            message: 'User Already exists'
        })
    }
    const hashPassword=await bcrypt.hash(password,10);

    const userData= await userModel.create({
        name,
        email,
        password:hashPassword
    })
  

    res.status(201).json({
        message:"User Registered Successfully",
       user: {
            id:userData._id,
            name:userData.name,
            email:userData.email,
        }
        
    })
}
    catch(err){
        res.status(500).json({message:"Server Error"})
    }
}

async function userLogin(req,res){
    const {email,password}=req.body;

    const user=await userModel.findOne({email:email})
    if(!user){
        return res.status(400).json({
            message:"Invalid Email"
        })
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid Password"
        })
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"User logged Successfully",
       user: {
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
        },
        token
        
    })


}

async function adminLogin(req,res){
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        if (user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin only."
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );
       
          res.cookie("token",token)

        return res.status(200).json({
            success: true,
            message: "Admin login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports={
    userRegister,
    userLogin,
    adminLogin
}