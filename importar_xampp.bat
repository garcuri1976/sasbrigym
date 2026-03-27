@echo off
echo 🏋️‍♀️ Importando base de datos SABRIGYM con XAMPP...
echo.
C:\xampp\mysql\bin\mysql.exe -u root --password= < crear_db.sql
echo.
echo ✅ Base de datos importada exitosamente!
echo 🎯 Usuario: admin / admin123
echo 🌐 URL: http://localhost:3000/login.html
echo.
pause
