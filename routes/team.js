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
        let team = dbStore ? await dbStore.team.getAll() : [];
        res.json({ success: true, data: team });
    } catch (error) {
        console.error('获取团队失败:', error);
        res.status(500).json({ success: false, message: '获取团队失败' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        let item = dbStore ? await dbStore.team.getById(req.params.id) : null;
        if (!item) return res.status(404).json({ success: false, message: '成员不存在' });
        res.json({ success: true, data: item });
    } catch (error) {
        console.error('获取成员失败:', error);
        res.status(500).json({ success: false, message: '获取成员失败' });
    }
});

router.post('/', async (req, res) => {
    const { name, title, description, image, sort_order } = req.body;
    if (!name) return res.status(400).json({ success: false, message: '姓名为必填项' });
    try {
        let item = dbStore ? await dbStore.team.add({
            name, title, description, image,
            sort_order: sort_order ? parseInt(sort_order) : 0,
            status: 'active'
        }) : null;
        res.json({ success: true, message: '成员添加成功', data: item });
    } catch (error) {
        console.error('添加成员失败:', error);
        res.status(500).json({ success: false, message: '添加成员失败' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        let success = dbStore ? await dbStore.team.update(req.params.id, req.body) : false;
        if (!success) return res.status(404).json({ success: false, message: '成员不存在' });
        res.json({ success: true, message: '成员更新成功', data: req.body });
    } catch (error) {
        console.error('更新成员失败:', error);
        res.status(500).json({ success: false, message: '更新成员失败' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        let success = dbStore ? await dbStore.team.delete(req.params.id) : false;
        if (!success) return res.status(404).json({ success: false, message: '成员不存在' });
        res.json({ success: true, message: '成员删除成功' });
    } catch (error) {
        console.error('删除成员失败:', error);
        res.status(500).json({ success: false, message: '删除成员失败' });
    }
});

module.exports = router;