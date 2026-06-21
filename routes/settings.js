const express = require('express');
const router = express.Router();

let dbStore;
try {
    dbStore = require('../data/db_store');
} catch (e) {
    console.log('MySQL存储模块未加载');
}

router.get('/', async (req, res) => {
    try {
        let settings = dbStore ? await dbStore.settings.getAll() : {};
        res.json({ success: true, data: settings });
    } catch (error) {
        console.error('获取配置失败:', error);
        res.status(500).json({ success: false, message: '获取配置失败' });
    }
});

router.get('/:key', async (req, res) => {
    try {
        let value = dbStore ? await dbStore.settings.get(req.params.key) : null;
        res.json({ success: true, data: { key: req.params.key, value } });
    } catch (error) {
        console.error('获取配置失败:', error);
        res.status(500).json({ success: false, message: '获取配置失败' });
    }
});

router.post('/', async (req, res) => {
    const { key, value, description } = req.body;
    if (!key) return res.status(400).json({ success: false, message: '键为必填项' });
    try {
        let success = dbStore ? await dbStore.settings.set(key, value, description || '') : false;
        res.json({ success: true, message: success ? '配置保存成功' : '配置未保存' });
    } catch (error) {
        console.error('保存配置失败:', error);
        res.status(500).json({ success: false, message: '保存配置失败' });
    }
});

module.exports = router;