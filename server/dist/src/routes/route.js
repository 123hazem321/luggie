import express from 'express';
import { checkUser, insertUser, searchUser } from '../controllers/userCon.js';
import { getCart } from '../controllers/CartCon.js';
import { getProducts, getProduct } from '../controllers/ProductCon.js';
const router = express.Router();
router.post('/login', (req, res) => {
    checkUser(req, res);
});
router.get('/profile', (req, res) => {
    searchUser(req, res);
});
router.post('/sign-up', (req, res) => {
    insertUser(req, res);
});
router.get('/cart', (req, res) => {
    getCart(req, res);
});
router.get('/products', (req, res) => {
    console.log('[routes] GET /products hit; query =', req.query.categories);
    getProducts(req, res);
});
router.get('/product', (req, res) => {
    console.log('[routes] GET /product hit;');
    getProduct(req, res);
});
export default router;
