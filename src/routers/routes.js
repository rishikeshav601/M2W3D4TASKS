const express = require("express") ;
const { getPing, getWelcome, postDouble, getSquareRoot, capitalizeUsers, addToCart, getCart, getCartTotal, updateCartItem, deleteCartItem } = require("../controllers/controller");
const routes = express.Router();

routes.get('/ping' , getPing);

routes.get('/welcome/:name' , getWelcome);

routes.post('/double' , postDouble);

routes.get('/sqrt/:num' , getSquareRoot);

routes.get('/users/capitalized' , capitalizeUsers) ;

routes.post('/cards' , addToCart) ;

routes.get('/cards' , getCart) ;

routes.get('/cards/total' , getCartTotal);

routes.put('/cards/:id' , updateCartItem);

routes.delete('/cards/:id' , deleteCartItem);

module.exports = routes ;