const db = require('../config/database');

class Equipo {
    static getAll(callback){
        db.query('SELECT * FROM equipos', callback);
    }
    static getById(id, callback){
        db.query('SELECT * FROM equipos WHERE id = ?',[id], callback);
    }
    static create(data, callback){
        const sql = 'INSERT INTO EQUIPOS (tipo_equipo, marca, numero_serie, estado_operativo) VALUES (?,?,?,?)';
        db.query(sql, [data.tipo_equipo, data.marca, data.numero_serie, data.estado_operativo], callback);
    }
    static update(id, data, callback){
        const sql= 'UPDATE equipos SET tipo_equipo=?, marca=?, numero_serie=?, estado_operativo=? WHERE id=?';
        db.query(sql, [data.tipo_equipo, data.marca, data.numero_serie, data.estado_operativo, id], callback);
    }
    static delete(id, callback){
        db.query('DELETE FROM equipos WHERE id = ?', [id], callback);
    }
}
module.exports = Equipo;