
const User = require("../modal/usermodal")

const adduser = async (request,response) => { 
     try{
        const {name, email} = request.body 
        const user = await User.create({
            name:name, 
            email: email
        })
        
        response.status(200).send({
            error : false, 
            success: true, 
            message : "user added",
            data : user
        })
        
        
     }catch(err){
            response.status(400).send({
                errr: true, 
                message: "user not aadded", 
                success:false
            })
        
     }
}

const getAllUser = async (request, response) => { 
    // console.log("get all user")
     try{
        const users = await User.findAll()
       response.status(200).send({
         error: false,  
         success: true, 
         message: "get all user",  
         data : users
       })
       
     }catch(err){
         response.status(400).send({
            error:true, 
            sucess:false, 
             message: "user not found"
         })
     }
}

module.exports = { 
    adduser, getAllUser
}