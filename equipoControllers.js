const Equipo = require('../models/Equipos');

//read
exports.index = (req, res) => {
    Equipo.getAll((err, equipos)=>{
        if (err) return res.status(500).send('error al obtener los equipos');
        res.render('equipos/index', {equipos});
    });
};
//Create
exports.nuevo = (req, res) => {
    res.render('equipos/form', { equipo: null, accion: 'crear' });
}
exports.crear = (req,res) => {
    const {tipo_equipo, marca, numero_serie, estado_operativo}=req.body;
    Equipo.create({ tipo_equipo, marca, numero_serie, estado_operativo} , (err)=>{
        if(err){
            return res.status(500).send('error al crear equipo');
        }
        res.redirect('/equipos');
    }) 
}
//editar
exports.editar = (req,res)=>{
    Equipo.getById(req.params.id,(err,rows)=>{
        if (err || rows.length === 0) {
            return res.status(500).send('equipo no encontrado');
        }
        res.render('equipos/form',{equipo: rows[0], accion: 'editar'});
    })
}
//
exports.actualizar = (req, res)=>{
    const {tipo_equipo, marca, numero_serie, estado_operativo}=req.body;
    Equipo.update(req.params.id, { tipo_equipo, marca, numero_serie, estado_operativo} , (err)=>{
        if(err){
            return res.status(500).send('error al actualizar producto');
        }
        res.redirect('/equipos');
    }) 
}
//eliminar
exports.eliminar = (req,res) =>{
    Equipo.delete(req.params.id, (err)=>{
        if (err) {
            return res.status(500).send('error al eliminar equipo');
        }
        res.redirect('/equipos');
    })
}