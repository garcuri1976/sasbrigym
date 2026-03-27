-- 🏋️‍♀️ SABRIGYM - Base de Datos
-- Sistema de Gestión de Clases de Gimnasio

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS sabrigym_db;
USE sabrigym_db;

-- 📋 Tabla de Usuarios (Login)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(64) NOT NULL, -- SHA-256 hash
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    rol ENUM('admin', 'instructor') DEFAULT 'instructor',
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 👥 Tabla de Alumnos
CREATE TABLE alumnos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(100),
    fecha_nacimiento DATE,
    direccion TEXT,
    estado ENUM('activo', 'inactivo', 'suspendido') DEFAULT 'activo',
    fecha_alta DATE DEFAULT CURRENT_DATE,
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 🏃‍♀️ Tabla de Clases (Turnos)
CREATE TABLE clases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    horario TIME NOT NULL,
    dias VARCHAR(100), -- Ej: "Lunes, Miércoles, Viernes"
    cupo_maximo INT NOT NULL DEFAULT 15,
    instructor VARCHAR(100),
    estado ENUM('activa', 'inactiva') DEFAULT 'activa',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 🔗 Tabla de Vinculación Alumno-Clase (Muchos a Muchos)
CREATE TABLE alumno_clase (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_alumno INT NOT NULL,
    id_clase INT NOT NULL,
    fecha_asignacion DATE DEFAULT CURRENT_DATE,
    estado ENUM('activo', 'inactivo') DEFAULT 'activo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_alumno) REFERENCES alumnos(id) ON DELETE CASCADE,
    FOREIGN KEY (id_clase) REFERENCES clases(id) ON DELETE CASCADE,
    UNIQUE KEY unique_alumno_clase (id_alumno, id_clase)
);

-- 💰 Tabla de Pagos
CREATE TABLE pagos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_alumno INT NOT NULL,
    mes VARCHAR(20) NOT NULL, -- Ej: "Marzo 2024"
    anio INT NOT NULL,
    monto DECIMAL(10,2) NOT NULL DEFAULT 2000.00,
    fecha_pago DATE,
    fecha_vencimiento DATE NOT NULL,
    estado ENUM('pagado', 'pendiente', 'atrasado') DEFAULT 'pendiente',
    metodo_pago ENUM('efectivo', 'transferencia', 'otro') DEFAULT 'efectivo',
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_alumno) REFERENCES alumnos(id) ON DELETE CASCADE,
    UNIQUE KEY unique_alumno_mes_anio (id_alumno, mes, anio)
);

-- 📊 Tabla de Asistencias (Opcional para futuro)
CREATE TABLE asistencias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_alumno INT NOT NULL,
    id_clase INT NOT NULL,
    fecha DATE NOT NULL,
    asistio BOOLEAN DEFAULT TRUE,
    hora_ingreso TIME,
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_alumno) REFERENCES alumnos(id) ON DELETE CASCADE,
    FOREIGN KEY (id_clase) REFERENCES clases(id) ON DELETE CASCADE,
    UNIQUE KEY unique_asistencia (id_alumno, id_clase, fecha)
);

-- 🔐 Insertar usuario administrador por defecto
INSERT INTO usuarios (username, password, nombre, email, rol) VALUES 
('admin', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'Administradora SabriGym', 'admin@sabrigym.com', 'admin');

-- 🏃‍♀️ Insertar clases iniciales (2 turnos)
INSERT INTO clases (nombre, descripcion, horario, dias, cupo_maximo, instructor) VALUES 
('Turno Mañana', 'Clase matutina de ejercicios cardio y fuerza', '07:00:00', 'Lunes, Miércoles, Viernes', 15, 'Sabri'),
('Turno Tarde', 'Clase vespertina de tonificación y flexibilidad', '18:00:00', 'Lunes, Miércoles, Viernes', 15, 'Sabri');

-- 👥 Insertar algunos alumnos de ejemplo
INSERT INTO alumnos (nombre, apellido, telefono, email, fecha_nacimiento, direccion) VALUES 
('Ana', 'Pérez', '3511234567', 'ana.perez@email.com', '1990-05-15', 'Calle 123'),
('Juan', 'Díaz', '3517890123', 'juan.diaz@email.com', '1985-08-22', 'Avenida 456'),
('María', 'Luz', '3513456789', 'maria.luz@email.com', '1992-12-10', 'Boulevard 789'),
('Carlos', 'Gómez', '3512345678', 'carlos.gomez@email.com', '1988-03-25', 'Pasaje 321'),
('Laura', 'Sánchez', '3518765432', 'laura.sanchez@email.com', '1991-07-18', 'Callejón 654');

-- 🔗 Vincular algunos alumnos a clases (ejemplo)
INSERT INTO alumno_clase (id_alumno, id_clase) VALUES 
(1, 1), (2, 1), (3, 2), (4, 1), (5, 2);

-- 💰 Insertar algunos pagos de ejemplo
INSERT INTO pagos (id_alumno, mes, anio, fecha_pago, estado, metodo_pago) VALUES 
(1, 'Marzo', 2024, '2024-03-01', 'pagado', 'efectivo'),
(2, 'Marzo', 2024, '2024-03-05', 'pagado', 'transferencia'),
(3, 'Marzo', 2024, NULL, 'pendiente', 'efectivo');

-- 📊 Índices para mejor rendimiento
CREATE INDEX idx_alumnos_estado ON alumnos(estado);
CREATE INDEX idx_clases_estado ON clases(estado);
CREATE INDEX idx_pagos_estado ON pagos(estado);
CREATE INDEX idx_alumno_clase_estado ON alumno_clase(estado);
CREATE INDEX idx_pagos_alumno_fecha ON pagos(id_alumno, mes, anio);

-- 🎯 Vistas útiles para consultas
CREATE VIEW vista_alumnos_activos AS
SELECT a.*, COUNT(ac.id_clase) as cantidad_clases
FROM alumnos a
LEFT JOIN alumno_clase ac ON a.id = ac.id_alumno AND ac.estado = 'activo'
WHERE a.estado = 'activo'
GROUP BY a.id;

CREATE VIEW vista_clases_con_cupo AS
SELECT 
    c.*, 
    COUNT(ac.id_alumno) as alumnos_actuales,
    (c.cupo_maximo - COUNT(ac.id_alumno)) as cupos_disponibles
FROM clases c
LEFT JOIN alumno_clase ac ON c.id = ac.id_clase AND ac.estado = 'activo'
WHERE c.estado = 'activa'
GROUP BY c.id;

CREATE VIEW vista_pagos_mes AS
SELECT 
    p.*,
    CONCAT(a.nombre, ' ', a.apellido) as nombre_alumno,
    a.telefono
FROM pagos p
JOIN alumnos a ON p.id_alumno = a.id
ORDER BY p.anio DESC, p.mes DESC, a.nombre;

SELECT '✅ Base de datos SABRIGYM creada exitosamente' as mensaje;
