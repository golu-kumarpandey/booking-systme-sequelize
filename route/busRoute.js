const express = require("express") 
const route = express.Router() 
const {addBuses,getBuses} = require("../controller/busController")


route.post('/',addBuses)  
route.get("/available/:seats", getBuses)


module.exports = route 