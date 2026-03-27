@echo off
echo Importando base de datos SABRIGYM...
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root --password= < database.sql
echo Base de datos importada exitosamente!
pause
