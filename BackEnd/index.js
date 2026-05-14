const express = require ("express")
const cors = require ("cors")
const conexion = require ("./db")

const app = express ();

app.use (cors())
app.use (express.json())

const port = 3000

app.get("/", (req, res) => {
    res.send ("Api Romero labs Funcionando")
})

app.get('/clientes' , (req, res) => {
    const sql = "select * from clientes";
    conexion.query (sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error en la consulta",
                detalle: error
            });
        }

        res.status(200).json(resultados)
    })
})

app.post ('/clientes', (req, res) =>{
    const {nombre, telefono, equipo, problema,estado} = req.body;
    const sql = "insert into clientes (nombre, telefono, equipo, problema,estado) values (?,?,?,?,?)";
    
    conexion.query (
        sql, [nombre, telefono,equipo,problema,estado],
       (error, resultado) => {

            if (error) {
                return res.status(500).json(error);
            }
            res.json({
                mensaje: 'Cliente agregado'
            });
        }
    )

});

app.delete ('/clientes/:id', (req, res) => {
    const {id} = req.params

    const sql = 'delete from clientes where id = ?'
    conexion.query (sql, [id], (error, resultado) => {
        if (error){
            return res.status(500).json(error)
        }
        res.json({mensaje: 'Cliente Eliminado'})
    })
})

app.put ('/clientes/:id', (req, res) => {

    const {id} = req.params
    const {nombre, telefono, equipo, problema, estado} = req.body

    const sql = 'update clientes set nombre = ?, telefono = ?, equipo = ?, problema = ?, estado = ? where id = ?'

    conexion.query (sql, [nombre, telefono, equipo, problema, estado, id] , (error, resultado) =>{
        if (error) {
            return res.status(500).json(error) 
        }
        res.json({
            mensaje: 'Cliente actualizado'
        })
    })
})


app.listen(port, () => {
    console.log(`Servidor Corriendo en puerto ${port}`)
})
