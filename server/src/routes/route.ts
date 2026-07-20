import express from 'express';
import { checkUser, insertUser, searchUser } from '../controllers/userCon.js';
import { getCart, addCart, addCartQuantity, subtractCartQuantity, deleteCartItem, checkout } from '../controllers/CartCon.js';
import { getProducts, getProduct, getRelatedProducts } from '../controllers/ProductCon.js'
import { getOrders } from '../controllers/OrdersCon.js';
const router = express.Router();

router.post('/login', (req: any, res: any) => {
    checkUser(req, res);
})

router.get('/profile', (req: any, res: any) => {
    searchUser(req, res)
})

router.post('/sign-up', (req: any, res: any) => {
    insertUser(req, res)
})

router.get('/products', (req: any, res: any) => {
    getProducts(req, res);
})

router.get('/product', (req: any, res: any) => {
    getProduct(req, res);
})

router.get('/related', (req: any, res: any) => {
    getRelatedProducts(req, res);
})

router.get('/cart', (req: any, res: any) => {
    getCart(req, res);
})

router.post('/addToCart', (req: any, res: any) => {
    addCart(req, res);
})

router.patch('/cart-add-quantity', (req: any, res: any) => {
    addCartQuantity(req, res);
})

router.patch('/cart-sub-quantity', (req: any, res: any) => {
    subtractCartQuantity(req, res);
})

router.delete('/delete-cartItem/:id', (req: any, res: any) => {
    deleteCartItem(req, res);
})

router.post('/cart-checkout', (req: any, res: any) => {
    checkout(req, res);
})

router.get('/orders', (req: any, res: any) => {
    getOrders(req, res);
})


export default router;