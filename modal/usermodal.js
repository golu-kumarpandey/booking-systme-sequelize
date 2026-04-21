const {bookdb} = require("../utlities/busDatabase") 
const {DataTypes} = require("sequelize") 

const User =  bookdb.define("User",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey : true,  
        autoIncrement: true,
        allowNull : false
    }, 
    name: {
        type: DataTypes.STRING, 
        allowNull:false
    },
    email: {
        type:DataTypes.STRING, 
        allowNull:false,
    }, 
    
},{
    tableName: "users", 
    timestamps : false
})

module.exports = User