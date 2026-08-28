
    module.exports = function (app) {
        const modelName = "orderItems";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            orderId: { type: Schema.Types.ObjectId, ref: "orders", comment: "Order, dropdown, false, true, true, true, true, true, true, orders, orders, one-to-one, orderNumber," },
productId: { type: Schema.Types.ObjectId, ref: "products", comment: "Product, dropdown, false, true, true, true, true, true, true, products, products, one-to-one, name," },
productName: { type:  String , required: true, trim: true, comment: "Product Name, p, false, true, true, true, true, true, true, , , , ," },
quantity: { type: Number, required: true, comment: "Quantity, inputNumber, false, true, true, true, true, true, true, , , , ," },
unitPrice: { type: Number, required: true, comment: "Unit Price, inputNumber, false, true, true, true, true, true, true, , , , ," },
totalPrice: { type: Number, required: true, comment: "Total Price, inputNumber, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };