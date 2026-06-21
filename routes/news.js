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

// 获取所有动态
router.get('/', async (req, res) => {
    try {
        let news;
        if (dbStore) {
            news = await dbStore.news.getAll();
        } else {
            news = store.getNews();
        }
        res.json({
            success: true,
            data: news
        });
    } catch (error) {
        console.error('获取动态失败:', error);
        res.status(500).json({
            success: false,
            message: '获取动态失败'
        });
    }
});

// 获取单个动态
router.get('/:id', async (req, res) => {
    try {
        let newsItem;
        if (dbStore) {
            newsItem = await dbStore.news.getById(req.params.id);
        } else {
            newsItem = store.getNewsItem(req.params.id);
        }
        
        if (!newsItem) {
            return res.status(404).json({
                success: false,
                message: 'News not found'
            });
        }
        res.json({
            success: true,
            data: newsItem
        });
    } catch (error) {
        console.error('获取动态失败:', error);
        res.status(500).json({
            success: false,
            message: '获取动态失败'
        });
    }
});

// 添加动态
router.post('/', async (req, res) => {
    const { title, content, image } = req.body;
    
    if (!title || !content) {
        return res.status(400).json({
            success: false,
            message: 'Title and content are required'
        });
    }

    try {
        let newsItem;
        if (dbStore) {
            newsItem = await dbStore.news.add({
                title,
                content,
                image: image || '',
                status: 'active'
            });
        } else {
            newsItem = store.addNews({
                title,
                content,
                image: image || '',
                category: 'General',
                featured: false
            });
        }

        res.json({
            success: true,
            message: 'News added successfully',
            data: newsItem
        });
    } catch (error) {
        console.error('添加动态失败:', error);
        res.status(500).json({
            success: false,
            message: '添加动态失败'
        });
    }
});

// 更新动态
router.put('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.news.update(req.params.id, req.body);
        } else {
            success = store.updateNews(req.params.id, req.body);
        }
        
        if (!success) {
            return res.status(404).json({
                success: false,
                message: 'News not found'
            });
        }
        
        res.json({
            success: true,
            message: 'News updated successfully',
            data: req.body
        });
    } catch (error) {
        console.error('更新动态失败:', error);
        res.status(500).json({
            success: false,
            message: '更新动态失败'
        });
    }
});

// 删除动态
router.delete('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.news.delete(req.params.id);
        } else {
            success = store.deleteNews(req.params.id);
        }
        
        if (!success) {
            return res.status(404).json({
                success: false,
                message: 'News not found'
            });
        }
        res.json({
            success: true,
            message: 'News deleted successfully'
        });
    } catch (error) {
        console.error('删除动态失败:', error);
        res.status(500).json({
            success: false,
            message: '删除动态失败'
        });
    }
});

module.exports = router;
