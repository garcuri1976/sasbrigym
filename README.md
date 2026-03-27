# 🏋️‍♀️ SABRIGYM - Sistema de Gestión de Clases

Sistema de gestión completo para clases de gimnasio con control de alumnos, turnos, asignaciones y pagos.

## ✨ Características Principales

### 🔐 Sistema de Autenticación
- **Login seguro** con hash SHA-256
- **Sesiones protegidas** con tokens
- **Acceso denegado** sin autenticación

### 👥 Gestión de Alumnos
- **CRUD completo**: Crear, editar, eliminar alumnos
- **Información personal**: Nombre, contacto, datos demográficos
- **Control de estado**: Activo, inactivo, suspendido
- **Historial**: Observaciones y seguimiento

### 🏃‍♀️ Gestión de Clases (Turnos)
- **CRUD completo**: Crear, editar, eliminar clases
- **Horarios flexibles**: Definir días y horas
- **Control de cupos**: Límite de alumnos por clase
- **Estado de clases**: Activa o inactiva

### 🔗 Vinculación Alumno-Clase
- **Asignación manual**: Vincular alumnos a clases específicas
- **Control de cupos**: Validación automática de disponibilidad
- **Historial de asignaciones**: Fechas y estados
- **Gestión de estados**: Activar/inactivar asignaciones

### 💰 Control de Pagos
- **Registro de cuotas**: Mensuales por alumno
- **Múltiples métodos**: Efectivo, transferencia, otros
- **Estados de pago**: Pagado, pendiente, atrasado
- **Control de duplicados**: Validación automática

### 📊 Dashboard Administrativo
- **Estadísticas en tiempo real**: Total alumnos, clases activas
- **Control de pagos**: Del mes y pendientes
- **Acciones rápidas**: Creación directa de elementos
- **Vista general**: Estado del sistema

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5 + CSS3 + JavaScript Vanilla
- **Base de Datos**: MySQL con relaciones
- **Autenticación**: SHA-256 + Tokens
- **Estilos**: Diseño moderno con gradientes
- **Arquitectura**: REST API + SPA

## 🚀 Instalación y Configuración

### 1. Requisitos Previos
- Node.js 14+
- MySQL 5.7+
- Git

### 2. Clonar el Repositorio
```bash
git clone https://github.com/garcuri1976/sabrigym.git
cd sabrigym
```

### 3. Instalar Dependencias
```bash
npm install
```

### 4. Configurar Base de Datos
```bash
# Crear base de datos y tablas
mysql -u root -p < database.sql
```

### 5. Configurar Conexión MySQL
Editar `server.js` con tus credenciales:
```javascript
const dbConfig = {
    host: 'localhost',
    user: 'tu_usuario',
    password: 'tu_password',
    database: 'sabrigym_db'
};
```

### 6. Iniciar el Servidor
```bash
npm start
# o para desarrollo
node server.js
```

### 7. Acceder al Sistema
- **URL**: http://localhost:3000
- **Login**: http://localhost:3000/login.html
- **Dashboard**: http://localhost:3000/index.html
- **Credenciales**: `test` / `test` (o `admin` / `admin123`)

### 🎨 **Dark Mode Professional**
SABRIGYM utiliza exclusivamente un diseño Dark Mode profesional con:
- **Fondo oscuro** con gradientes profundos (#0f172a → #1e293b → #334155)
- **Acentos verdes energéticos** (#10b981) para elementos interactivos
- **Partículas flotantes** animadas para ambiente dinámico
- **Glassmorphism** con efectos backdrop-filter
- **Animaciones suaves** y microinteracciones elegantes
- **Tipografía moderna** (SF Pro Display)
- **Cards con bordes sutiles** y sombras profundas
- **Botones con efectos hover** brillantes
- **Tablas oscuras** con filas interactivas
- **Modales elegantes** con blur

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión

### Alumnos
- `GET /api/alumnos` - Listar alumnos
- `POST /api/alumnos` - Crear alumno
- `PUT /api/alumnos/:id` - Actualizar alumno
- `DELETE /api/alumnos/:id` - Eliminar alumno

### Clases
- `GET /api/clases` - Listar clases (con cupos)
- `POST /api/clases` - Crear clase
- `PUT /api/clases/:id` - Actualizar clase
- `DELETE /api/clases/:id` - Eliminar clase

### Vinculación Alumno-Clase
- `GET /api/alumno-clase` - Listar asignaciones
- `POST /api/alumno-clase` - Asignar alumno a clase
- `DELETE /api/alumno-clase/:id` - Eliminar asignación

### Pagos
- `GET /api/pagos` - Listar pagos
- `POST /api/pagos` - Registrar pago

### Estadísticas
- `GET /api/stats` - Obtener estadísticas del dashboard

## 🗂️ Estructura del Proyecto

```
sabrigym/
├── 📄 package.json              # Dependencias y configuración
├── 🗄️ server.js                 # Servidor Express con API REST
├── 🗄️ database.sql              # Estructura de base de datos
├── 📁 public/                   # Archivos estáticos
│   ├── 🏠 index.html             # Dashboard principal
│   ├── 🔐 login.html             # Página de autenticación
│   └── 🎨 estilos                # CSS y JavaScript integrados
└── 📖 README.md                 # Documentación
```

## 🗄️ Estructura de Base de Datos

### Tablas Principales
- **usuarios**: Login y autenticación
- **alumnos**: Datos personales de los alumnos
- **clases**: Definición de turnos/horarios
- **alumno_clase**: Vinculación muchos-a-muchos
- **pagos**: Historial de cuotas mensuales

### Vistas Útiles
- **vista_alumnos_activos**: Alumnos con sus asignaciones
- **vista_clases_con_cupo**: Clases con disponibilidad real
- **vista_pagos_mes**: Pagos con información de alumnos

## 🎨 Diseño y Experiencia de Usuario

### Tema Visual
- **Colores principales**: Azul (#2563eb) + Naranja (#ea580c)
- **Gradientes modernos** y efectos glassmorphism
- **Iconos descriptivos** y consistentes
- **Animaciones suaves** y microinteracciones

### Responsive Design
- **Mobile-first** approach
- **Flexbox + Grid** layouts
- **Breakpoints adaptativos**
- **Touch-friendly** interfaces

## 🔐 Seguridad

- **Hash SHA-256** para contraseñas
- **Tokens de sesión** simples
- **Validación de inputs** en frontend y backend
- **Protección de rutas** sin autenticación
- **SQL injection prevention** con prepared statements

## 📱 Características Técnicas

- **Single Page Application** (SPA)
- **RESTful API** con Express.js
- **Validaciones** en cliente y servidor
- **Manejo de errores** centralizado
- **Logging** de actividades
- **Session management** básico

## 🎯 Flujo de Trabajo Típico

1. **Alta de alumnos**: Registrar nuevos miembros
2. **Creación de clases**: Definir turnos y horarios
3. **Asignación**: Vincular alumnos a clases disponibles
4. **Control de pagos**: Registrar cuotas mensuales
5. **Seguimiento**: Monitorear asistencias y pagos

## 🔄 Próximas Mejoras

- [ ] 📊 Reportes PDF y Excel
- [ ] 📱 Aplicación móvil (React Native)
- [ ] 🔔 Notificaciones automáticas
- [ ] 📷 Sistema de fotos de progreso
- [ ] 🎯 Metas y objetivos personales
- [ ] 📈 Análisis avanzado de asistencia
- [ ] 🌐 Multi-sucursal
- [ ] 📧 Email marketing
- [ ] 🎫 Promociones y descuentos

## 🤝 Contribuir

1. **Fork** el proyecto
2. **Crear** una rama (`git checkout -b feature/AmazingFeature`)
3. **Commit** los cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abrir** un Pull Request

## 📄 Licencia

MIT License - Libre para uso comercial y educativo.

---

## 🎯 Datos de Prueba Iniciales

### Usuario Administrador
- **Username**: `admin`
- **Password**: `admin123`

### Clases Predefinidas
- **Turno Mañana**: 7:00 AM (Lun, Mie, Vie)
- **Turno Tarde**: 6:00 PM (Lun, Mie, Vie)

### Alumnos de Ejemplo
- Ana Pérez, Juan Díaz, María Luz, Carlos Gómez, Laura Sánchez

---

**🏋️‍♀️ Desarrollado con ❤️ para instructores de gimnasio**

**⚡ Tecnologías: Node.js | Express | MySQL | Vanilla JS**

---

### 📞 Soporte

- **Issues**: GitHub Issues
- **Email**: [tu-email@ejemplo.com]
- **Documentación**: Wiki del proyecto
