-- 创建数据库
CREATE DATABASE IF NOT EXISTS noir_agency DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE noir_agency;

-- 创建管理员表
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建商品表
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    image VARCHAR(500),
    category VARCHAR(100),
    stock INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active',
    story TEXT,
    material VARCHAR(255),
    illumination VARCHAR(255),
    weight VARCHAR(50),
    certification VARCHAR(255),
    benefits TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建新闻表
CREATE TABLE IF NOT EXISTS news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    image VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 创建活动表
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE,
    image VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入默认管理员账号 (密码: admin123)
-- 注意：实际项目中应该使用bcrypt哈希，这里先用明文便于演示
INSERT INTO admins (username, password) 
VALUES ('admin', 'admin123')
ON DUPLICATE KEY UPDATE username=username;

-- 插入示例商品数据
INSERT INTO products (name, description, price, category, stock, image, story, material, illumination, weight, certification, benefits) VALUES 
('新水晶', '先锋派数字艺术作品', 4250.00, '限量版', 10, 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
'新水晶在NOIR合成实验室的中心锻造，它不仅仅是一件雕塑——它是纯数字能量的结晶时刻。使用先进的亚原子沉积技术，我们在黑曜石玻璃上铺设了响应性霓虹导管，对环境动能做出反应。',
'反应性黑曜石', '粉色霓虹晶格', '1.4 kg', 'NFT真实性',
'拥有者将获得Neo-Noir生态系统未来发布的优先访问权，以及元宇宙集成的专属数字皮肤。'),
('黑色核心', '限量版可穿戴设备', 850.00, '可穿戴', 25, 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=1000&auto=format&fit=crop',
'黑色核心是我们首款可穿戴数字艺术品，将未来主义美学与尖端技术完美融合。',
'碳纤维复合材料', 'OLED边缘照明', '0.3 kg', '区块链认证',
'可穿戴设备支持与所有主要元宇宙平台集成。'),
('原始花瓶', '手工制作的极简主义花瓶', 1200.00, '实体', 15, 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1000&auto=format&fit=crop',
'原始花瓶系列探索了极简主义与粗野主义美学的交汇点，每一件都是独一无二的手工作品。',
'手工吹制玻璃', '内置LED底座', '2.1 kg', '艺术家签名证书',
'每个花瓶都配有定制展示底座和艺术家专访视频。'),
('创世纪钥匙', 'NOIR私人展厅的独家访问权', 9999.00, '数字', 5, 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop',
'创世纪钥匙是进入NOIR数字宇宙的终极通行证，只有少数人能够拥有。',
'数字加密资产', '动态NFT', '无', '创世NFT',
'终身访问所有NOIR展览、优先认购权、专属Discord社区、私人策展人服务。')
ON DUPLICATE KEY UPDATE name=name;

-- 插入示例新闻
INSERT INTO news (title, content, image) VALUES 
('NOIR 2024 数字艺术展', '我们很荣幸地宣布 NOIR 2024 数字艺术展览开幕！', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop'),
('新系列「虚空框架', '我们很高兴地宣布「虚空框架」系列发布！', 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=1000&auto=format&fit=crop')
ON DUPLICATE KEY UPDATE title=title;

-- 插入示例活动
INSERT INTO events (title, description, date, image) VALUES 
('NOIR 数字工作坊', '加入我们的独家数字艺术工作坊', '2024-12-20', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop'),
('年末庆典', '庆祝我们这一年的成就！', '2024-12-31', 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=1000&auto=format&fit=crop')
ON DUPLICATE KEY UPDATE title=title;

-- 创建项目档案表
CREATE TABLE IF NOT EXISTS portfolio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image VARCHAR(500),
    year INT,
    category VARCHAR(100),
    sort_order INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入示例项目档案
INSERT INTO portfolio (title, description, image, year, category, sort_order) VALUES 
('阴影档案 01', '高对比度夜间摄影与建筑形式的探索。', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop', 2026, '摄影', 1),
('黑曜石纺织品', '下一代高端面料的实验系列。', 'https://images.unsplash.com/photo-1558618047-fcd25c85cd64?q=80&w=800&auto=format&fit=crop', 2026, '时尚', 2),
('虚空建筑', '极简主义空间设计与光影交互。', 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=800&auto=format&fit=crop', 2025, '建筑', 3),
('数字物质性', '触觉界面与沉浸式环境的研究。', 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop', 2025, '交互', 4),
('霓虹黄昏', '城市夜生活与亚文化的视觉日记。', 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=800&auto=format&fit=crop', 2024, '艺术', 5),
('声音景观', '环境音景与空间音频设计。', 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop', 2024, '音频', 6)
ON DUPLICATE KEY UPDATE title = title;

-- 创建团队成员表
CREATE TABLE IF NOT EXISTS team (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    title VARCHAR(255),
    description TEXT,
    image VARCHAR(500),
    sort_order INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入示例团队成员
INSERT INTO team (name, title, description, image, sort_order) VALUES 
('ELIAS VANE', '创始人 / 总监', '一个由思想家、设计师和挑衅者组成的集体，在边缘地带运营。', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop', 1),
('SARAH NOIR', '首席设计师', '负责品牌视觉系统和设计语言的制定。', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop', 2),
('MARCUS K', '技术架构师', '数字系统和技术基础设施的设计者。', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop', 3)
ON DUPLICATE KEY UPDATE name=name;

-- 创建工作流程表
CREATE TABLE IF NOT EXISTS process (
    id INT AUTO_INCREMENT PRIMARY KEY,
    step INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    description TEXT,
    image VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入工作流程
INSERT INTO process (step, title, subtitle, description, image) VALUES 
(1, '概念构思', '第一阶段', '我们在黑暗中开始。创意被剥离到最原始的本质，通过临床级精度进行研究，并通过激进极简主义的镜头进行重构。', 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop'),
(2, '合成融合', '第二阶段', '将高级时装美学与技术狂野性融合。这是混沌被结构化的地方。每个像素和多边形都经过审查，以确定其在叙事中的角色。', 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'),
(3, '作品产出', '第三阶段', '最终产出。不只是产品，而是一个文化锚点。我们交付的物理和数字作品能够获得沉默并要求关注。', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop')
ON DUPLICATE KEY UPDATE title=title;

-- 创建网站配置表
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    `key` VARCHAR(100) NOT NULL UNIQUE,
    value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 插入默认配置
INSERT INTO settings (`key`, value, description) VALUES 
('site_title', 'NOIR', '网站标题'),
('site_description', '超越黑暗', '网站描述'),
('contact_email', 'contact@noir.com', '联系邮箱'),
('hero_image', 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1600&auto=format&fit=crop', '首页Hero图片')
ON DUPLICATE KEY UPDATE value=VALUES(value);
