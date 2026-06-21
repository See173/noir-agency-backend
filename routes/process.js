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
        let process = dbStore ? await dbStore.process.getAll() : [];
        res.json({ success: true, data: process });
    } catch (error) {
        console.error('获取流程失败:', error);
        res.status(500).json({ success: false, message: '获取流程失败' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        let item = dbStore ? await dbStore.process.getById(req.params.id) : null;
        if (!item) return res.status(404).json({ success: false, message: '流程不存在' });
        res.json({ success: true, data: item });
    } catch (error) {
        console.error('获取流程失败:', error);
        res.status(500).json({ success: false, message: '获取流程失败' });
    }
});

router.post('/', async (req, res) => {
    const { step, title, subtitle, description, image } = req.body;
    if (!step || !title) return res.status(400).json({ success: false, message: '步骤和标题为必填项' });
    try {
        let item = dbStore ? await dbStore.process.add({
            step: parseInt(step), title, subtitle, description, image,
            status: 'active'
        }) : null;
        res.json({ success: true, message: '流程添加成功', data: item });
    } catch (error) {
        console.error('添加流程失败:', error);
        res.status(500).json({ success: false, message: '添加流程失败' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        let success = dbStore ? await dbStore.process.update(req.params.id, req.body) : false;
        if (!success) return res.status(404).json({ success: false, message: '流程不存在' });
        res.json({ success: true, message: '流程更新成功', data: req.body });
    } catch (error) {
        console.error('更新流程失败:', error);
        res.status(500).json({ success: false, message: '更新流程失败' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        let success = dbStore ? await dbStore.process.delete(req.params.id) : false;
        if (!success) return res.status(404).json({ success: false, message: '流程不存在' });
        res.json({ success: true, message: '流程删除成功' });
    } catch (error) {
        console.error('删除流程失败:', error);
        res.status(500).json({ success: false, message: '删除流程失败' });
    }
});

module.exports = router;