const mysql = require ("mysql2")

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "romero_labs",
    port: 3306
})

conexion.connect ((error) => {
    if (error) {
        console.log("Error de Conexión de MySql");
        return 

    }

    console.log ("MySql Conectado")
})

module.exports = conexion 
