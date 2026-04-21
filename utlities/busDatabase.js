const {Sequelize} = require("sequelize")
const bookdb = new Sequelize("mydb","root","golu",{
    host: "localhost", 
    dialect : "mysql"
})

const bookConnection  =  async () => {
    try{
      await bookdb.authenticate()
      console.log("database connectted")
    }catch(err){
        console.log("database err",err.message)
    }
}

module.exports = {bookdb, bookConnection}