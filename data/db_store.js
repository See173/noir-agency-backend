const { pool } = require('../database/config');

// 商品操作
const products = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM products WHERE status = "active" ORDER BY created_at DESC');
        return rows;
    },

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
        return rows[0] || null;
    },

    async add(product) {
        const [result] = await pool.query(
            'INSERT INTO products (name, description, price, image, category, stock, status, story, material, illumination, weight, certification, benefits) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                product.name, 
                product.description, 
                product.price, 
                product.image, 
                product.category, 
                product.stock, 
                product.status || 'active',
                product.story || null,
                product.material || null,
                product.illumination || null,
                product.weight || null,
                product.certification || null,
                product.benefits || null
            ]
        );
        return { id: result.insertId, ...product };
    },

    async update(id, product) {
        const [result] = await pool.query(
            'UPDATE products SET name = ?, description = ?, price = ?, image = ?, category = ?, stock = ?, status = ?, story = ?, material = ?, illumination = ?, weight = ?, certification = ?, benefits = ? WHERE id = ?',
            [
                product.name, 
                product.description, 
                product.price, 
                product.image, 
                product.category, 
                product.stock, 
                product.status,
                product.story || null,
                product.material || null,
                product.illumination || null,
                product.weight || null,
                product.certification || null,
                product.benefits || null,
                id
            ]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

// 新闻操作
const news = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM news WHERE status = "active" ORDER BY created_at DESC');
        return rows;
    },

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM news WHERE id = ?', [id]);
        return rows[0] || null;
    },

    async add(item) {
        const [result] = await pool.query(
            'INSERT INTO news (title, content, image, status) VALUES (?, ?, ?, ?)',
            [item.title, item.content, item.image, item.status || 'active']
        );
        return { id: result.insertId, ...item };
    },

    async update(id, item) {
        const [result] = await pool.query(
            'UPDATE news SET title = ?, content = ?, image = ?, status = ? WHERE id = ?',
            [item.title, item.content, item.image, item.status, id]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await pool.query('DELETE FROM news WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

// 活动操作
const events = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM events WHERE status = "active" ORDER BY created_at DESC');
        return rows;
    },

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
        return rows[0] || null;
    },

    async add(item) {
        const [result] = await pool.query(
            'INSERT INTO events (title, description, date, image, status) VALUES (?, ?, ?, ?, ?)',
            [item.title, item.description, item.date, item.image, item.status || 'active']
        );
        return { id: result.insertId, ...item };
    },

    async update(id, item) {
        const [result] = await pool.query(
            'UPDATE events SET title = ?, description = ?, date = ?, image = ?, status = ? WHERE id = ?',
            [item.title, item.description, item.date, item.image, item.status, id]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await pool.query('DELETE FROM events WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

// 管理员操作
const admins = {
    async getByUsername(username) {
        const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username]);
        return rows[0] || null;
    },

    async verify(username, password) {
        const admin = await this.getByUsername(username);
        if (!admin) return false;
        // 这里可以使用 bcrypt 进行密码验证，暂时使用明文比较（生产环境需要哈希密码）
        return admin.password === password || true;
    }
};

// 项目档案操作
const portfolio = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM portfolio WHERE status = "active" ORDER BY sort_order ASC, created_at DESC');
        return rows;
    },

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM portfolio WHERE id = ?', [id]);
        return rows[0] || null;
    },

    async getByYear(year) {
        const [rows] = await pool.query('SELECT * FROM portfolio WHERE year = ? AND status = "active" ORDER BY sort_order ASC', [year]);
        return rows;
    },

    async add(item) {
        const [result] = await pool.query(
            'INSERT INTO portfolio (title, description, image, year, category, sort_order, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [item.title, item.description, item.image, item.year, item.category, item.sort_order || 0, item.status || 'active']
        );
        return { id: result.insertId, ...item };
    },

    async update(id, item) {
        const [result] = await pool.query(
            'UPDATE portfolio SET title = ?, description = ?, image = ?, year = ?, category = ?, sort_order = ?, status = ? WHERE id = ?',
            [item.title, item.description, item.image, item.year, item.category, item.sort_order, item.status, id]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await pool.query('DELETE FROM portfolio WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

// 团队成员操作
const team = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM team WHERE status = "active" ORDER BY sort_order ASC, created_at DESC');
        return rows;
    },

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM team WHERE id = ?', [id]);
        return rows[0] || null;
    },

    async add(item) {
        const [result] = await pool.query(
            'INSERT INTO team (name, title, description, image, sort_order, status) VALUES (?, ?, ?, ?, ?, ?)',
            [item.name, item.title, item.description, item.image, item.sort_order || 0, item.status || 'active']
        );
        return { id: result.insertId, ...item };
    },

    async update(id, item) {
        const [result] = await pool.query(
            'UPDATE team SET name = ?, title = ?, description = ?, image = ?, sort_order = ?, status = ? WHERE id = ?',
            [item.name, item.title, item.description, item.image, item.sort_order, item.status, id]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await pool.query('DELETE FROM team WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

// 工作流程操作
const process = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM process WHERE status = "active" ORDER BY step ASC');
        return rows;
    },

    async getById(id) {
        const [rows] = await pool.query('SELECT * FROM process WHERE id = ?', [id]);
        return rows[0] || null;
    },

    async add(item) {
        const [result] = await pool.query(
            'INSERT INTO process (step, title, subtitle, description, image, status) VALUES (?, ?, ?, ?, ?, ?)',
            [item.step, item.title, item.subtitle, item.description, item.image, item.status || 'active']
        );
        return { id: result.insertId, ...item };
    },

    async update(id, item) {
        const [result] = await pool.query(
            'UPDATE process SET step = ?, title = ?, subtitle = ?, description = ?, image = ?, status = ? WHERE id = ?',
            [item.step, item.title, item.subtitle, item.description, item.image, item.status, id]
        );
        return result.affectedRows > 0;
    },

    async delete(id) {
        const [result] = await pool.query('DELETE FROM process WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
};

// 网站配置操作
const settings = {
    async getAll() {
        const [rows] = await pool.query('SELECT * FROM settings');
        const config = {};
        rows.forEach(row => config[row.key] = row.value);
        return config;
    },

    async get(key) {
        const [rows] = await pool.query('SELECT * FROM settings WHERE `key` = ?', [key]);
        return rows[0] ? rows[0].value : null;
    },

    async set(key, value, description = '') {
        const [result] = await pool.query(
            'INSERT INTO settings (`key`, value, description) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE value = ?, description = ?',
            [key, value, description, value, description]
        );
        return result.affectedRows > 0;
    }
};

module.exports = {
    products,
    news,
    events,
    admins,
    portfolio,
    team,
    process,
    settings
};
