const db=require("mysql2")
const pool=db.createPool({
    user:"root",
    database:"15Aug",
    password:"manager",
    host:"localhost",
    port:"3306"
})
module.exports=pool