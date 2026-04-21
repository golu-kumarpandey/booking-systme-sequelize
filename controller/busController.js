const { request, response } = require("express")
const Bus  = require("../modal/busmodal") 
const {Op} = require("sequelize")

const addBuses = async (request,response) => {
     try{
        const {seats} = request.body 
        const bus  = await Bus.create({
            seats: seats
        }) 
        response.status(200).send({
            erroer:false, 
            sucess:true, 
            message:"buss added",
            data : bus
        })
        
     }catch(err){
        response.status(400).send({
            error: true, 
            sucess: false, 
            message: "buss not added"
        })
     }
}

const getBuses = async (request,response) => {
     try{ 
        const {seats} = request.params 
        const bus = await Bus.findAll({
            where : {
                seats: {
                    [Op.gte] : seats
                }
            }
        })

        response.status(200).send({
            error: false, 
            sucess:true,  
            message: "get all buss", 
            data: bus
        })
        
     }catch(err){
         response.status(400).send({
            error: true, 
            success:false,  
            message: "buss not found"
         })
     }
}


module.exports = {addBuses, getBuses}