const express = require("express") 
const route  = express.Router()
const {adduser,getAllUser} =  require("../controller/userController")

route.post("/", adduser)

route.get("/", getAllUser)

module.exports = route 