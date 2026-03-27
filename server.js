// 🏋️‍♀️ SABRIGYM - Servidor Principal
// Sistema de Gestión de Clases de Gimnasio

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2/promise');
const crypto = require('crypto');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static('public'));

// Configuración de la base de datos
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sabrigym_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Pool de conexiones a MySQL
const pool = mysql.createPool(dbConfig);

// Función helper para ejecutar queries
async function query(sql, params = []) {
    const [results] = await pool.execute(sql, params);
    return results;
}

// 🏁 Ruta principal - redirige al login
app.get('/', (req, res) => {
    res.redirect('/login.html');
});

// 🔐 Autenticación
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Temporal: Comparar password directo sin hash para debug
        const users = await query(
            'SELECT * FROM usuarios WHERE username = ? AND password = ? AND activo = TRUE',
            [username, password]
        );
        
        if (users.length === 0) {
            return res.status(401).json({ error: 'Credenciales incorrectas' });
        }
        
        const user = users[0];
        
        // Generar token simple (en producción usar JWT)
        const token = crypto.randomBytes(32).toString('hex');
        
        // Guardar sesión (simplificado)
        await query(
            'UPDATE usuarios SET last_login = NOW() WHERE id = ?',
            [user.id]
        );
        
        res.json({
            message: 'Login exitoso',
            user: {
                id: user.id,
                username: user.username,
                nombre: user.nombre,
                rol: user.rol
            },
            token
        });
        
    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ error: 'Error del servidor' });
    }
});

// 👥 Alumnos
app.get('/api/alumnos', async (req, res) => {
    try {
        const alumnos = await query('SELECT * FROM alumnos ORDER BY nombre, apellido');
        res.json(alumnos);
    } catch (error) {
        console.error('Error obteniendo alumnos:', error);
        res.status(500).json({ error: 'Error al obtener alumnos' });
    }
});

app.post('/api/alumnos', async (req, res) => {
    try {
        const { nombre, apellido, telefono, email, fecha_nacimiento, direccion, observaciones } = req.body;
        
        const result = await query(
            'INSERT INTO alumnos (nombre, apellido, telefono, email, fecha_nacimiento, direccion, observaciones) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nombre, apellido, telefono, email, fecha_nacimiento, direccion, observaciones]
        );
        
        res.json({ 
            message: 'Alumno creado exitosamente',
            id: result.insertId
        });
    } catch (error) {
        console.error('Error creando alumno:', error);
        res.status(500).json({ error: 'Error al crear alumno' });
    }
});

app.put('/api/alumnos/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { nombre, apellido, telefono, email, fecha_nacimiento, direccion, estado, observaciones } = req.body;
        
        await query(
            'UPDATE alumnos SET nombre = ?, apellido = ?, telefono = ?, email = ?, fecha_nacimiento = ?, direccion = ?, estado = ?, observaciones = ? WHERE id = ?',
            [nombre, apellido, telefono, email, fecha_nacimiento, direccion, estado, observaciones, id]
        );
        
        res.json({ message: 'Alumno actualizado exitosamente' });
    } catch (error) {
        console.error('Error actualizando alumno:', error);
        res.status(500).json({ error: 'Error al actualizar alumno' });
    }
});

app.delete('/api/alumnos/:id', async (req, res) => {
    try {
        const id = req.params.id;
        
        await query('DELETE FROM alumnos WHERE id = ?', [id]);
        
        res.json({ message: 'Alumno eliminado exitosamente' });
    } catch (error) {
        console.error('Error eliminando alumno:', error);
        res.status(500).json({ error: 'Error al eliminar alumno' });
    }
});

// 🏃‍♀️ Clases
app.get('/api/clases', async (req, res) => {
    try {
        const clases = await query('SELECT * FROM clases ORDER BY horario');
        
        // Agregar información de cupos
        for (let clase of clases) {
            const cupoInfo = await query(
                'SELECT COUNT(*) as alumnos_actuales FROM alumno_clase WHERE id_clase = ? AND estado = "activo"',
                [clase.id]
            );
            clase.alumnos_actuales = cupoInfo[0].alumnos_actuales;
            clase.cupos_disponibles = clase.cupo_maximo - clase.alumnos_actuales;
        }
        
        res.json(clases);
    } catch (error) {
        console.error('Error obteniendo clases:', error);
        res.status(500).json({ error: 'Error al obtener clases' });
    }
});

app.post('/api/clases', async (req, res) => {
    try {
        const { nombre, descripcion, horario, dias, cupo_maximo, instructor } = req.body;
        
        const result = await query(
            'INSERT INTO clases (nombre, descripcion, horario, dias, cupo_maximo, instructor) VALUES (?, ?, ?, ?, ?, ?)',
            [nombre, descripcion, horario, dias, cupo_maximo, instructor]
        );
        
        res.json({ 
            message: 'Clase creada exitosamente',
            id: result.insertId
        });
    } catch (error) {
        console.error('Error creando clase:', error);
        res.status(500).json({ error: 'Error al crear clase' });
    }
});

app.put('/api/clases/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { nombre, descripcion, horario, dias, cupo_maximo, instructor, estado } = req.body;
        
        await query(
            'UPDATE clases SET nombre = ?, descripcion = ?, horario = ?, dias = ?, cupo_maximo = ?, instructor = ?, estado = ? WHERE id = ?',
            [nombre, descripcion, horario, dias, cupo_maximo, instructor, estado, id]
        );
        
        res.json({ message: 'Clase actualizada exitosamente' });
    } catch (error) {
        console.error('Error actualizando clase:', error);
        res.status(500).json({ error: 'Error al actualizar clase' });
    }
});

app.delete('/api/clases/:id', async (req, res) => {
    try {
        const id = req.params.id;
        
        await query('DELETE FROM clases WHERE id = ?', [id]);
        
        res.json({ message: 'Clase eliminada exitosamente' });
    } catch (error) {
        console.error('Error eliminando clase:', error);
        res.status(500).json({ error: 'Error al eliminar clase' });
    }
});

// 🔗 Vinculación Alumno-Clase
app.get('/api/alumno-clase', async (req, res) => {
    try {
        const asignaciones = await query(`
            SELECT ac.*, a.nombre, a.apellido, c.nombre as nombre_clase, c.horario
            FROM alumno_clase ac
            JOIN alumnos a ON ac.id_alumno = a.id
            JOIN clases c ON ac.id_clase = c.id
            ORDER BY a.nombre, c.horario
        `);
        res.json(asignaciones);
    } catch (error) {
        console.error('Error obteniendo asignaciones:', error);
        res.status(500).json({ error: 'Error al obtener asignaciones' });
    }
});

app.post('/api/alumno-clase', async (req, res) => {
    try {
        const { id_alumno, id_clase } = req.body;
        
        // Verificar cupo disponible
        const cupoInfo = await query(
            'SELECT cupo_maximo FROM clases WHERE id = ?',
            [id_clase]
        );
        
        if (cupoInfo.length === 0) {
            return res.status(404).json({ error: 'Clase no encontrada' });
        }
        
        const cupoMaximo = cupoInfo[0].cupo_maximo;
        
        const alumnosActuales = await query(
            'SELECT COUNT(*) as count FROM alumno_clase WHERE id_clase = ? AND estado = "activo"',
            [id_clase]
        );
        
        if (alumnosActuales[0].count >= cupoMaximo) {
            return res.status(400).json({ error: 'Cupo completo en esta clase' });
        }
        
        // Verificar si ya está asignado
        const existe = await query(
            'SELECT * FROM alumno_clase WHERE id_alumno = ? AND id_clase = ?',
            [id_alumno, id_clase]
        );
        
        if (existe.length > 0) {
            // Reactivar si estaba inactivo
            await query(
                'UPDATE alumno_clase SET estado = "activo", fecha_asignacion = CURDATE() WHERE id_alumno = ? AND id_clase = ?',
                [id_alumno, id_clase]
            );
        } else {
            // Nueva asignación
            await query(
                'INSERT INTO alumno_clase (id_alumno, id_clase) VALUES (?, ?)',
                [id_alumno, id_clase]
            );
        }
        
        res.json({ message: 'Alumno asignado a clase exitosamente' });
    } catch (error) {
        console.error('Error asignando alumno a clase:', error);
        res.status(500).json({ error: 'Error al asignar alumno a clase' });
    }
});

app.delete('/api/alumno-clase/:id', async (req, res) => {
    try {
        const id = req.params.id;
        
        await query('UPDATE alumno_clase SET estado = "inactivo" WHERE id = ?', [id]);
        
        res.json({ message: 'Asignación eliminada exitosamente' });
    } catch (error) {
        console.error('Error eliminando asignación:', error);
        res.status(500).json({ error: 'Error al eliminar asignación' });
    }
});

// 💰 Pagos
app.get('/api/pagos', async (req, res) => {
    try {
        const { mes, anio } = req.query;
        
        let sql = `
            SELECT p.*, a.nombre, a.apellido 
            FROM pagos p 
            JOIN alumnos a ON p.id_alumno = a.id
        `;
        let params = [];
        
        if (mes && anio) {
            sql += ' WHERE p.mes = ? AND p.anio = ?';
            params = [mes, anio];
        }
        
        sql += ' ORDER BY a.nombre, p.anio DESC, p.mes DESC';
        
        const pagos = await query(sql, params);
        res.json(pagos);
    } catch (error) {
        console.error('Error obteniendo pagos:', error);
        res.status(500).json({ error: 'Error al obtener pagos' });
    }
});

app.post('/api/pagos', async (req, res) => {
    try {
        const { id_alumno, mes, anio, monto, fecha_pago, metodo_pago, observaciones } = req.body;
        
        // Verificar si ya existe
        const existe = await query(
            'SELECT * FROM pagos WHERE id_alumno = ? AND mes = ? AND anio = ?',
            [id_alumno, mes, anio]
        );
        
        if (existe.length > 0) {
            return res.status(400).json({ error: 'Ya existe un pago para este alumno en este período' });
        }
        
        const result = await query(
            'INSERT INTO pagos (id_alumno, mes, anio, monto, fecha_pago, metodo_pago, observaciones, estado, fecha_vencimiento) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id_alumno, mes, anio, monto, fecha_pago, metodo_pago, observaciones, fecha_pago ? 'pagado' : 'pendiente', fecha_pago || new Date().toISOString().split('T')[0]]
        );
        
        res.json({ 
            message: 'Pago registrado exitosamente',
            id: result.insertId
        });
    } catch (error) {
        console.error('Error creando pago:', error);
        res.status(500).json({ error: 'Error al crear pago' });
    }
});

// 📊 Estadísticas del Dashboard
app.get('/api/stats', async (req, res) => {
    try {
        const stats = {};
        
        // Total alumnos
        const totalAlumnos = await query('SELECT COUNT(*) as total FROM alumnos WHERE estado = "activo"');
        stats.total_alumnos = totalAlumnos[0].total;
        
        // Total clases
        const totalClases = await query('SELECT COUNT(*) as total FROM clases WHERE estado = "activa"');
        stats.total_clases = totalClases[0].total;
        
        // Pagos del mes actual
        const mesActual = new Date().toLocaleString('es-ES', { month: 'long' });
        const anioActual = new Date().getFullYear();
        
        const pagosMes = await query(
            'SELECT COUNT(*) as total, SUM(monto) as suma FROM pagos WHERE mes = ? AND anio = ? AND estado = "pagado"',
            [mesActual, anioActual]
        );
        stats.pagos_mes = {
            cantidad: pagosMes[0].total || 0,
            total: pagosMes[0].suma || 0
        };
        
        // Alumnos con pagos pendientes
        const pendientes = await query(
            'SELECT COUNT(DISTINCT id_alumno) as total FROM pagos WHERE estado = "pendiente" OR estado = "atrasado"'
        );
        stats.pagos_pendientes = pendientes[0].total;
        
        res.json(stats);
    } catch (error) {
        console.error('Error obteniendo estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🏋️‍♀️ SABRIGYM Server corriendo en http://localhost:${PORT}`);
    console.log(`🔐 Login disponible en http://localhost:${PORT}/login.html`);
    console.log(`📊 API disponible en http://localhost:${PORT}/api/`);
});

// Manejo de errores
process.on('unhandledRejection', (error) => {
    console.error('Error no manejado:', error);
});

process.on('uncaughtException', (error) => {
    console.error('Excepción no capturada:', error);
    process.exit(1);
});
