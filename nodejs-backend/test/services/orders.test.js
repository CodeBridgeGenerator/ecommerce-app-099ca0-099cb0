const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("orders service", async () => {
  let thisService;
  let orderCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("orders");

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
    assert.ok(thisService, "Registered the service (orders)");
  });

  describe("#create", () => {
    const options = {"orderNumber":"new value","userId":"parentObjectId","status":"new value","subtotal":23,"discountAmount":23,"shippingAmount":23,"totalAmount":23,"shippingAddress":{"key":"new value"},"paymentStatus":"new value","paymentMethod":"new value"};

    beforeEach(async () => {
      orderCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new order", () => {
      assert.strictEqual(orderCreated.orderNumber, options.orderNumber);
assert.strictEqual(orderCreated.userId.toString(), options.userId.toString());
assert.strictEqual(orderCreated.status, options.status);
assert.strictEqual(orderCreated.subtotal, options.subtotal);
assert.strictEqual(orderCreated.discountAmount, options.discountAmount);
assert.strictEqual(orderCreated.shippingAmount, options.shippingAmount);
assert.strictEqual(orderCreated.totalAmount, options.totalAmount);
assert.strictEqual(orderCreated.shippingAddress, options.shippingAddress);
assert.strictEqual(orderCreated.paymentStatus, options.paymentStatus);
assert.strictEqual(orderCreated.paymentMethod, options.paymentMethod);
    });
  });

  describe("#get", () => {
    it("should retrieve a order by ID", async () => {
      const retrieved = await thisService.Model.findById(orderCreated._id);
      assert.strictEqual(retrieved._id.toString(), orderCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderNumber":"updated value","userId":`${usersCreated._id}`,"status":"updated value","subtotal":100,"discountAmount":100,"shippingAmount":100,"totalAmount":100,"shippingAddress":{"key":"updated value"},"paymentStatus":"updated value","paymentMethod":"updated value"};

    it("should update an existing order ", async () => {
      const orderUpdated = await thisService.Model.findByIdAndUpdate(
        orderCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(orderUpdated.orderNumber, options.orderNumber);
assert.strictEqual(orderUpdated.userId.toString(), options.userId.toString());
assert.strictEqual(orderUpdated.status, options.status);
assert.strictEqual(orderUpdated.subtotal, options.subtotal);
assert.strictEqual(orderUpdated.discountAmount, options.discountAmount);
assert.strictEqual(orderUpdated.shippingAmount, options.shippingAmount);
assert.strictEqual(orderUpdated.totalAmount, options.totalAmount);
assert.strictEqual(orderUpdated.shippingAddress, options.shippingAddress);
assert.strictEqual(orderUpdated.paymentStatus, options.paymentStatus);
assert.strictEqual(orderUpdated.paymentMethod, options.paymentMethod);
    });
  });

  describe("#delete", async () => {
    it("should delete a order", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const orderDeleted = await thisService.Model.findByIdAndDelete(orderCreated._id);
      assert.strictEqual(orderDeleted._id.toString(), orderCreated._id.toString());
    });
  });
});