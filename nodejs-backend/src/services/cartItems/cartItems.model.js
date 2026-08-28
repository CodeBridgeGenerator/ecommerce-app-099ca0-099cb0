
    module.exports = function (app) {
        const modelName = "cartItems";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            cartId: { type: Schema.Types.ObjectId, ref: "carts", comment: "Cart, dropdown, false, true, true, true, true, true, true, carts, carts, one-to-one, userId," },
productId: { type: Schema.Types.ObjectId, ref: "products", comment: "Product, dropdown, false, true, true, true, true, true, true, products, products, one-to-one, name," },
quantity: { type: Number, required: true, comment: "Quantity, inputNumber, false, true, true, true, true, true, true, , , , ," },
unitPrice: { type: Number, required: true, comment: "Unit Price, inputNumber, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };