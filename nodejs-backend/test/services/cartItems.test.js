const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("cartItems service", async () => {
  let thisService;
  let cartItemCreated;
  let usersServiceResults;
  let users;

  const cartsCreated = await app.service("carts").Model.create({"cartId":"parentObjectId","userId":"parentObjectId","status":"new value"});
const categoriesCreated = await app.service("categories").Model.create({"cartId":`${cartsCreated._id}`,"userId":"parentObjectId","status":"new value","productId":"parentObjectId","name":"new value","sku":"new value","description":"new value","price":23,"salePrice":23,"categoryId":"parentObjectId","imageUrl":"new value","isActive":true});
const productsCreated = await app.service("products").Model.create({"cartId":`${cartsCreated._id}`,"userId":"parentObjectId","status":"new value","productId":"parentObjectId","name":"new value","sku":"new value","description":"new value","price":23,"salePrice":23,"categoryId":`${categoriesCreated._id}`,"imageUrl":"new value","isActive":true,"images":"new value","tags":"new value","stockQuantity":23});

  beforeEach(async () => {
    thisService = await app.service("cartItems");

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
    assert.ok(thisService, "Registered the service (cartItems)");
  });

  describe("#create", () => {
    const options = {"cartId":`${cartsCreated._id}`,"userId":"parentObjectId","status":"new value","productId":`${productsCreated._id}`,"name":"new value","sku":"new value","description":"new value","price":23,"salePrice":23,"categoryId":`${categoriesCreated._id}`,"imageUrl":"new value","isActive":true,"images":"new value","tags":"new value","stockQuantity":23,"quantity":23,"unitPrice":23};

    beforeEach(async () => {
      cartItemCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new cartItem", () => {
      assert.strictEqual(cartItemCreated.cartId.toString(), options.cartId.toString());
assert.strictEqual(cartItemCreated.productId.toString(), options.productId.toString());
assert.strictEqual(cartItemCreated.quantity, options.quantity);
assert.strictEqual(cartItemCreated.unitPrice, options.unitPrice);
    });
  });

  describe("#get", () => {
    it("should retrieve a cartItem by ID", async () => {
      const retrieved = await thisService.Model.findById(cartItemCreated._id);
      assert.strictEqual(retrieved._id.toString(), cartItemCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"cartId":`${cartsCreated._id}`,"productId":`${productsCreated._id}`,"quantity":100,"unitPrice":100};

    it("should update an existing cartItem ", async () => {
      const cartItemUpdated = await thisService.Model.findByIdAndUpdate(
        cartItemCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(cartItemUpdated.cartId.toString(), options.cartId.toString());
assert.strictEqual(cartItemUpdated.productId.toString(), options.productId.toString());
assert.strictEqual(cartItemUpdated.quantity, options.quantity);
assert.strictEqual(cartItemUpdated.unitPrice, options.unitPrice);
    });
  });

  describe("#delete", async () => {
    it("should delete a cartItem", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("carts").Model.findByIdAndDelete(cartsCreated._id);
await app.service("categories").Model.findByIdAndDelete(categoriesCreated._id);
await app.service("products").Model.findByIdAndDelete(productsCreated._id);;

      const cartItemDeleted = await thisService.Model.findByIdAndDelete(cartItemCreated._id);
      assert.strictEqual(cartItemDeleted._id.toString(), cartItemCreated._id.toString());
    });
  });
});