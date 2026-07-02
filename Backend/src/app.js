const express=require('express')
const cookieParser=require('cookie-parser')
const cors=require('cors')

const authrouter=require("./routers/auth.routers")
const userroute=require("./routers/user.router")
const productroute=require("./routers/product.route")
const cartroute=require("./routers/cart.route")
const orderroute=require("./routers/order.route")
const addressroute=require("./routers/address.route")
const paymentroute=require("./routers/payment.route")
const adminroute=require("./routers/admin.route")
const app=express();

app.use(cors())
app.use(express.json());
app.use(cookieParser())

app.use('/api/auth',authrouter)
app.use("/api/user",userroute)
app.use("/api/product",productroute)
app.use("/api/cart",cartroute)
app.use("/api/orders",orderroute)
app.use("/api/address",addressroute)
app.use("/api/payment",paymentroute)
app.use("/api/admin",adminroute)

module.exports=app;