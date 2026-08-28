const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("orderItems service", async () => {
  let thisService;
  let orderItemCreated;
  let usersServiceResults;
  let users;

  const ordersCreated = await app.service("orders").Model.create({"orderId":"parentObjectId","orderNumber":"new value","userId":"parentObjectId","status":"new value","subtotal":23,"discountAmount":23,"shippingAmount":23,"totalAmount":23,"shippingAddress":{"key":"new value"},"paymentStatus":"new value","paymentMethod":"new value"});
const categoriesCreated = await app.service("categories").Model.create({"orderId":`${ordersCreated._id}`,"orderNumber":"new value","userId":"parentObjectId","status":"new value","subtotal":23,"discountAmount":23,"shippingAmount":23,"totalAmount":23,"shippingAddress":{"key":"new value"},"paymentStatus":"new value","paymentMethod":"new value","productId":"parentObjectId","name":"new value","sku":"new value","description":"new value","price":23,"salePrice":23,"categoryId":"parentObjectId","imageUrl":"new value","isActive":true});
const productsCreated = await app.service("products").Model.create({"orderId":`${ordersCreated._id}`,"orderNumber":"new value","userId":"parentObjectId","status":"new value","subtotal":23,"discountAmount":23,"shippingAmount":23,"totalAmount":23,"shippingAddress":{"key":"new value"},"paymentStatus":"new value","paymentMethod":"new value","productId":"parentObjectId","name":"new value","sku":"new value","description":"new value","price":23,"salePrice":23,"categoryId":`${categoriesCreated._id}`,"imageUrl":"new value","isActive":true,"images":"new value","tags":"new value","stockQuantity":23});

  beforeEach(async () => {
    thisService = await app.service("orderItems");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (orderItems)");
  });

  describe("#create", () => {
    const options = {"orderId":`${ordersCreated._id}`,"orderNumber":"new value","userId":"parentObjectId","status":"new value","subtotal":23,"discountAmount":23,"shippingAmount":23,"totalAmount":23,"shippingAddress":{"key":"new value"},"paymentStatus":"new value","paymentMethod":"new value","productId":`${productsCreated._id}`,"name":"new value","sku":"new value","description":"new value","price":23,"salePrice":23,"categoryId":`${categoriesCreated._id}`,"imageUrl":"new value","isActive":true,"images":"new value","tags":"new value","stockQuantity":23,"productName":"new value","quantity":23,"unitPrice":23,"totalPrice":23};

    beforeEach(async () => {
      orderItemCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new orderItem", () => {
      assert.strictEqual(orderItemCreated.orderId.toString(), options.orderId.toString());
assert.strictEqual(orderItemCreated.productId.toString(), options.productId.toString());
assert.strictEqual(orderItemCreated.productName, options.productName);
assert.strictEqual(orderItemCreated.quantity, options.quantity);
assert.strictEqual(orderItemCreated.unitPrice, options.unitPrice);
assert.strictEqual(orderItemCreated.totalPrice, options.totalPrice);
    });
  });

  describe("#get", () => {
    it("should retrieve a orderItem by ID", async () => {
      const retrieved = await thisService.Model.findById(orderItemCreated._id);
      assert.strictEqual(retrieved._id.toString(), orderItemCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderId":`${ordersCreated._id}`,"productId":`${productsCreated._id}`,"productName":"updated value","quantity":100,"unitPrice":100,"totalPrice":100};

    it("should update an existing orderItem ", async () => {
      const orderItemUpdated = await thisService.Model.findByIdAndUpdate(
        orderItemCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(orderItemUpdated.orderId.toString(), options.orderId.toString());
assert.strictEqual(orderItemUpdated.productId.toString(), options.productId.toString());
assert.strictEqual(orderItemUpdated.productName, options.productName);
assert.strictEqual(orderItemUpdated.quantity, options.quantity);
assert.strictEqual(orderItemUpdated.unitPrice, options.unitPrice);
assert.strictEqual(orderItemUpdated.totalPrice, options.totalPrice);
    });
  });

  describe("#delete", async () => {
    it("should delete a orderItem", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("orders").Model.findByIdAndDelete(ordersCreated._id);
await app.service("categories").Model.findByIdAndDelete(categoriesCreated._id);
await app.service("products").Model.findByIdAndDelete(productsCreated._id);;

      const orderItemDeleted = await thisService.Model.findByIdAndDelete(orderItemCreated._id);
      assert.strictEqual(orderItemDeleted._id.toString(), orderItemCreated._id.toString());
    });
  });
});