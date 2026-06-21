const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
require('dotenv').config();

// 尝试加载MySQL数据库配置，如果失败则使用JSON存储
let store;
let dbStore;
let useMySQL = false;

try {
    const { testConnection } = require('./database/config');
    // 尝试连接数据库
    testConnection().then(connected => {
        if (connected) {
            useMySQL = true;
            console.log('📊 使用MySQL数据库');
            dbStore = require('./data/db_store');
        } else {
            console.log('📄 使用JSON文件存储');
            store = require('./data/store');
        }
    }).catch(() => {
        console.log('📄 使用JSON文件存储');
        store = require('./data/store');
    });
} catch (e) {
    console.log('📄 使用JSON文件存储');
    store = require('./data/store');
}

// 导入路由
const portfolioRoutes = require('./routes/portfolio');
const teamRoutes = require('./routes/team');
const processRoutes = require('./routes/process');
const settingsRoutes = require('./routes/settings');
const contactRoutes = require('./routes/contact');
const productsRoutes = require('./routes/products');
const newsRoutes = require('./routes/news');
const eventsRoutes = require('./routes/events');

const app = express();
let PORT = parseInt(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 简单的认证中间件 - 先定义！
const authenticate = (req, res, next) => {
    const token = req.headers.authorization;
    if (token === 'Bearer admin-token') {
        next();
    } else {
        res.status(401).json({
            success: false,
            message: 'Unauthorized'
        });
    }
};

// 配置multer文件上传
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, 'image-' + uniqueSuffix + ext);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB限制
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error('只允许上传图片文件'));
        }
    }
});

// 图片上传API
app.post('/api/upload', authenticate, upload.single('image'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: '没有上传文件'
            });
        }

        const protocol = req.protocol;
        const host = req.get('host');
        const imageUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

        res.json({
            success: true,
            url: imageUrl,
            filename: req.file.filename
        });
    } catch (error) {
        console.error('上传错误:', error);
        res.status(500).json({
            success: false,
            message: '上传失败'
        });
    }
});

// 注册路由
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/team', teamRoutes);
app.use('/api/process', processRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/events', eventsRoutes);

// 管理员登录
app.post('/api/admin/login', async (req, res) => {
    const { username, password } = req.body;
    let isValid = false;
    
    if (useMySQL && dbStore) {
        isValid = await dbStore.admins.verify(username, password);
    } else if (store) {
        isValid = store.verifyAdmin(username, password);
    } else {
        // 默认验证
        isValid = username === 'admin' && password === 'admin123';
    }
    
    if (isValid) {
        res.json({
            success: true,
            token: 'admin-token',
            message: 'Login successful'
        });
    } else {
        res.status(401).json({
            success: false,
            message: 'Invalid credentials'
        });
    }
});

// 管理员验证
app.get('/api/admin/verify', authenticate, (req, res) => {
    res.json({
        success: true,
        message: 'Valid token'
    });
});

// 获取首页数据
app.get('/api/home', async (req, res) => {
    let products = [];
    let news = [];
    let events = [];
    
    try {
        if (useMySQL && dbStore) {
            products = await dbStore.products.getAll();
            news = await dbStore.news.getAll();
            events = await dbStore.events.getAll();
        } else if (store) {
            products = store.getProducts().slice(0, 4);
            news = store.getNews().slice(0, 3);
            events = store.getEvents().slice(0, 2);
        }
    } catch (e) {
        console.error('获取首页数据失败:', e);
    }
    
    res.json({
        success: true,
        data: {
            products: products.slice(0, 4),
            news: news.slice(0, 3),
            events: events.slice(0, 2)
        }
    });
});

// 首页和管理后台
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('/shop.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'shop.html'));
});

app.get('/product.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'product.html'));
});

app.get('/工作室.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', '工作室.html'));
});

app.get('/关于.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', '关于.html'));
});

app.get('/新闻.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', '新闻.html'));
});

app.get('/档案.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', '档案.html'));
});

// 智能启动：尝试端口，失败时自动递增
function startServer(port) {
    const server = app.listen(port, () => {
        console.log(`🚀 服务器已启动: http://localhost:${port}`);
        console.log(`📦 管理后台: http://localhost:${port}/admin`);
        console.log(`🛒 商店页面: http://localhost:${port}/shop.html`);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.log(`⚠️  端口 ${port} 已被占用`);
            if (port < 3010) {
                PORT = port + 1;
                console.log(`🔄 尝试端口 ${PORT}...`);
                startServer(PORT);
            } else {
                console.error('❌ 无法找到可用端口，请手动关闭占用端口的程序');
                process.exit(1);
            }
        } else {
            console.error('❌ 服务器启动错误:', err);
            process.exit(1);
        }
    });
}

startServer(PORT);
