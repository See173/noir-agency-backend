@echo off
echo ========================================
echo   NOIR Agency Backend 启动器
echo ========================================
echo.

cd /d "%~dp0"

echo [1/4] 检查 Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js 未安装！
    echo 请先安装 Node.js: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js 已安装
echo.

echo [2/4] 检查并关闭端口 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    echo 🔍 发现端口 3000 被进程 %%a 占用
    taskkill /F /PID %%a >nul 2>&1
    if errorlevel 1 (
        echo ⚠️  无法关闭端口 3000，尝试继续启动...
    ) else (
        echo ✅ 已关闭占用端口 3000 的进程
    )
)
echo.

echo [3/4] 安装依赖...
if not exist "node_modules" (
    npm install
) else (
    echo ✅ 依赖已安装
)
echo.

echo [4/4] 启动服务器...
echo.
echo 🌐 网站首页: http://localhost:3000
echo 🛍️ 商品展示: http://localhost:3000/shop.html
echo 🔐 管理后台: http://localhost:3000/admin
echo.
echo 默认管理员账号: admin / admin123
echo.

npm run dev

pause
