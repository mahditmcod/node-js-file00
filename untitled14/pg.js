const {Pool}=require("pg");

const pool=new pool({
    user:"postgres",
    host:"localhost",
    database:"client library",
    password:"12345678",
    port:5432

});
 module.exports=pool;