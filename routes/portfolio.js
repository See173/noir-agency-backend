const express = require('express');
const router = express.Router();

// 尝试加载MySQL存储
let dbStore;
try {
    dbStore = require('../data/db_store');
} catch (e) {
    console.log('MySQL存储模块未加载');
}

// 获取所有项目
router.get('/', async (req, res) => {
    try {
        let portfolio;
        if (dbStore) {
            if (req.query.year) {
                portfolio = await dbStore.portfolio.getByYear(parseInt(req.query.year));
            } else {
                portfolio = await dbStore.portfolio.getAll();
            }
        } else {
            portfolio = [];
        }
        res.json({
            success: true,
            data: portfolio
        });
    } catch (error) {
        console.error('获取项目失败:', error);
        res.status(500).json({
            success: false,
            message: '获取项目失败'
        });
    }
});

// 获取单个项目
router.get('/:id', async (req, res) => {
    try {
        let item;
        if (dbStore) {
            item = await dbStore.portfolio.getById(req.params.id);
        }
        if (!item) {
            return res.status(404).json({
                success: false,
                message: '项目不存在'
            });
        }
        res.json({
            success: true,
            data: item
        });
    } catch (error) {
        console.error('获取项目失败:', error);
        res.status(500).json({
            success: false,
            message: '获取项目失败'
        });
    }
});

// 添加项目
router.post('/', async (req, res) => {
    const { title, description, image, year, category, sort_order } = req.body;
    if (!title) {
        return res.status(400).json({
            success: false,
            message: '标题为必填项'
        });
    }
    try {
        let item;
        if (dbStore) {
            item = await dbStore.portfolio.add({
                title, description, image,
                year: year ? parseInt(year) : null,
                category, sort_order: sort_order ? parseInt(sort_order) : 0,
                status: 'active'
            });
        }
        res.json({
            success: true,
            message: '项目添加成功',
            data: item
        });
    } catch (error) {
        console.error('添加项目失败:', error);
        res.status(500).json({
            success: false,
            message: '添加项目失败'
        });
    }
});

// 更新项目
router.put('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.portfolio.update(req.params.id, req.body);
        }
        if (!success) {
            return res.status(404).json({
                success: false,
                message: '项目不存在'
            });
        }
        res.json({
            success: true,
            message: '项目更新成功',
            data: req.body
        });
    } catch (error) {
        console.error('更新项目失败:', error);
        res.status(500).json({
            success: false,
            message: '更新项目失败'
        });
    }
});

// 删除项目
router.delete('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.portfolio.delete(req.params.id);
        }
        if (!success) {
            return res.status(404).json({
                success: false,
                message: '项目不存在'
            });
        }
        res.json({
            success: true,
            message: '项目删除成功'
        });
    } catch (error) {
        console.error('删除项目失败:', error);
        res.status(500).json({
            success: false,
            message: '删除项目失败'
        });
    }
});

module.exports = router;