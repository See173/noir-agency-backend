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

// 获取所有商品
router.get('/', async (req, res) => {
    try {
        let products;
        if (dbStore) {
            products = await dbStore.products.getAll();
        } else {
            products = store.getProducts();
        }
        res.json({
            success: true,
            data: products
        });
    } catch (error) {
        console.error('获取商品失败:', error);
        res.status(500).json({
            success: false,
            message: '获取商品失败'
        });
    }
});

// 获取单个商品
router.get('/:id', async (req, res) => {
    try {
        let product;
        if (dbStore) {
            product = await dbStore.products.getById(req.params.id);
        } else {
            product = store.getProduct(req.params.id);
        }
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        console.error('获取商品失败:', error);
        res.status(500).json({
            success: false,
            message: '获取商品失败'
        });
    }
});

// 添加商品
router.post('/', async (req, res) => {
    const { name, description, price, image, category, stock } = req.body;
    
    if (!name || !price) {
        return res.status(400).json({
            success: false,
            message: 'Name and price are required'
        });
    }

    try {
        let product;
        if (dbStore) {
            product = await dbStore.products.add({
                name,
                description: description || '',
                price: parseFloat(price),
                image: image || '',
                category: category || 'General',
                stock: parseInt(stock) || 0,
                status: 'active'
            });
        } else {
            product = store.addProduct({
                name,
                description: description || '',
                price: parseFloat(price),
                image: image || '',
                category: category || 'General',
                stock: parseInt(stock) || 0,
                status: 'active'
            });
        }

        res.json({
            success: true,
            message: 'Product added successfully',
            data: product
        });
    } catch (error) {
        console.error('添加商品失败:', error);
        res.status(500).json({
            success: false,
            message: '添加商品失败'
        });
    }
});

// 更新商品
router.put('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.products.update(req.params.id, req.body);
        } else {
            success = store.updateProduct(req.params.id, req.body);
        }
        
        if (!success) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        
        res.json({
            success: true,
            message: 'Product updated successfully',
            data: req.body
        });
    } catch (error) {
        console.error('更新商品失败:', error);
        res.status(500).json({
            success: false,
            message: '更新商品失败'
        });
    }
});

// 删除商品
router.delete('/:id', async (req, res) => {
    try {
        let success = false;
        if (dbStore) {
            success = await dbStore.products.delete(req.params.id);
        } else {
            success = store.deleteProduct(req.params.id);
        }
        
        if (!success) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        console.error('删除商品失败:', error);
        res.status(500).json({
            success: false,
            message: '删除商品失败'
        });
    }
});

module.exports = router;
