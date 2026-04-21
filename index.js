const express  = require("express") 
const app =  express() 
const {bookConnection} = require("./utlities/busDatabase")
const userRouter = require("./route/userRoute")
const busRouter = require("./route/busRoute")

app.use(express.json())
app.use("/bookuser", userRouter)
app.use("/bookBus", busRouter)

const initilization  = async () => {
     try{
        await bookConnection()

        app.listen(3001, () => {
            console.log("bus booking server started")
        })
     }catch(err){
        console.log("initilization errr",err.message)
        
     }
}
initilization()