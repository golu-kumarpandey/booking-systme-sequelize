const {DataTypes} = require("sequelize")
const { bookdb} = require("../utlities/busDatabase") 

const  Bus = bookdb.define("Bus", {
    bus_id: {
        type : DataTypes.INTEGER, 
        primaryKey: true, 
        allowNull : false, 
        autoIncrement:true
    }, 
    seats: DataTypes.STRING
},{
    tableName: "bus", 
    timestamps: false
})

module.exports = Bus
