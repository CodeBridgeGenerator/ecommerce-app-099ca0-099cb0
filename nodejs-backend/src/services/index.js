const categories = require("./categories/categories.service.js");
const products = require("./products/products.service.js");
const carts = require("./carts/carts.service.js");
const cartItems = require("./cartItems/cartItems.service.js");
const wishlists = require("./wishlists/wishlists.service.js");
const orders = require("./orders/orders.service.js");
const orderItems = require("./orderItems/orderItems.service.js");
const coupons = require("./coupons/coupons.service.js");
const reviews = require("./reviews/reviews.service.js");
const inventory = require("./inventory/inventory.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(categories);
  app.configure(products);
  app.configure(carts);
  app.configure(cartItems);
  app.configure(wishlists);
  app.configure(orders);
  app.configure(orderItems);
  app.configure(coupons);
  app.configure(reviews);
  app.configure(inventory);
    // ~cb-add-configure-service-name~
};
