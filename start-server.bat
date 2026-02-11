@echo off
echo ===== SkillSwap Server Startup =====
echo.

echo Step 1: Testing MongoDB connection...
cd backend
node test-db.js
if %errorlevel% neq 0 (
    echo.
    echo MongoDB connection failed! Please make sure MongoDB is installed and running.
    echo You can start MongoDB by running 'mongod' in a separate terminal.
    echo.
    pause
    exit /b
)

echo.
echo Step 2: Seeding the database with initial data...
node seeder.js -i
if %errorlevel% neq 0 (
    echo.
    echo Database seeding failed! Please check the error message above.
    echo.
    pause
    exit /b
)

echo.
echo Step 3: Starting the server...
echo.
echo The server will start now. You can access the application at:
echo - Frontend: http://localhost:5000
echo - API Test Page: http://localhost:5000/api-test.html
echo.
echo Press Ctrl+C to stop the server.
echo.
npm run dev