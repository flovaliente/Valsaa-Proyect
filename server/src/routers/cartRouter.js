import { Router } from 'express';

import passport from 'passport';
import { passportCall } from '../utils/authUtil.js';
import cartController from '../controllers/cartController.js';
import { authorization, ownCart } from '../middlewares/auth.js';

const router = Router();
// Login obligatorio (token JWT de la cookie)
const auth = passport.authenticate("jwt", { session: false });

// -Create carts
router.post('/', auth, authorization(['Admin']), cartController.createCart);

// -Get carts
router.get('/', auth, authorization(['Admin']), cartController.getCarts);

// -Get cart by id
router.get('/:cid', auth, ownCart, cartController.getCartById);

// -Actualizar el quantity
router.put('/:cid/product/:pid', auth, ownCart, cartController.updateQuantityCart);

// -Add product to cart
router.post('/:cid/product/:pid', passport.authenticate("jwt", { session: false }), authorization(['User', 'Premium']), ownCart, cartController.addToCart);

// -Replace all products in the cart (sync from client)
router.put('/:cid', passport.authenticate("jwt", { session: false }), cartController.replaceCartProducts);

// -Delete cart
router.delete('/:cid', auth, ownCart, cartController.deleteCart);

// Delete product from cart
router.delete('/:cid/product/:pid', auth, ownCart, cartController.deleteProdFromCart);

// Purchase cart
router.post('/:cid/purchase', passport.authenticate("jwt", { session: false }), cartController.purchaseCart);

export default router;