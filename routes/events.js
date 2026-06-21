const express = require('express');
const router = express.Router();
const store = require('../data/store');

// 尝试加载MySQL存储
let dbStore;
try {
    dbStore = require('../data/db_store');
} catch (e) {
    console.log('MySQL存储模块未加载');
}

// 获取所有活动
router.get('/', async (req, res) => {
    try {
        let events;
        if (dbStore) {
            events = await dbStore.events.getAll();
        } else {
            events = store.getEvents();
        }
        res.json({
            success: true,
            data: events
        });
    } catch (error) {
        console.error('获取活动失败:', error);
        res.status(500).json({
            success: false,
            message: '获取活动失败'
        });
    }
});

// 获取单个活动
router.get('/:id', async (req, res) => {
    try {
        let eventItem;
        if (dbStore) {
            eventItem = await dbStore.events.getById(req.params.id);
        } else {
            eventItem = store.getEvent(req.params.id);
        }
        
        if (!eventItem) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }
        res.json({
            success: true,
            data: eventItem
        });
    } catch (error) {
        console.error('获取活动失败:', error);
        res.status(500).json({
            success: false,
            message: '获取活动失败'
        });
    }
});

// 添加活动
router.post('/', async (req, res) => {
    const { title, description, date, image } = req.body;
    
    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: 'Title and description are required'
        });
    }

    try {
        let eventItem;
        if (dbStore) {
            eventItem = await dbStore.events.add({
                title,
                description,
                date,
                image: image || '',
                status: 'active'
            });
        } else {
            eventItem = store.addEvent({
                title,
                description,
                date,
                image: image || '',
                category: 'General'
            });
        }

        res.json({
            success: true,
            message: 'Event added successfully',
            data: eventItem
        });
    } catch (error) {
        console.error('添加活动失败:', error);
        res.status(500).json({
            success: false,
            message: '添加活动失败'
        });
    }
});

// 更新活动
router.put('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.events.update(req.params.id, req.body);
        } else {
            success = store.updateEvent(req.params.id, req.body);
        }
        
        if (!success) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }
        
        res.json({
            success: true,
            message: 'Event updated successfully',
            data: req.body
        });
    } catch (error) {
        console.error('更新活动失败:', error);
        res.status(500).json({
            success: false,
            message: '更新活动失败'
        });
    }
});

// 删除活动
router.delete('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.events.delete(req.params.id);
        } else {
            success = store.deleteEvent(req.params.id);
        }
        
        if (!success) {
            return res.status(404).json({
                success: false,
                message: 'Event not found'
            });
        }
        res.json({
            success: true,
            message: 'Event deleted successfully'
        });
    } catch (error) {
        console.error('删除活动失败:', error);
        res.status(500).json({
            success: false,
            message: '删除活动失败'
        });
    }
});

module.exports = router;
