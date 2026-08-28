
    module.exports = function (app) {
        const modelName = "orders";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            orderNumber: { type:  String , required: true, unique: true, index: true, trim: true, comment: "Order Number, inputText, false, true, true, true, true, true, true, , , , ," },
userId: { type: Schema.Types.ObjectId, ref: "users", comment: "Customer, dropdown, false, true, true, true, true, true, true, users, users, one-to-one, email," },
status: { type:  String , required: true, index: true, trim: true, comment: "Order Status, dropdown, false, true, true, true, true, true, true, , , , ," },
subtotal: { type: Number, required: true, comment: "Subtotal, inputNumber, false, true, true, true, true, true, true, , , , ," },
discountAmount: { type: Number, required: true, comment: "Discount Amount, inputNumber, false, true, true, true, true, true, true, , , , ," },
shippingAmount: { type: Number, required: true, comment: "Shipping Amount, inputNumber, false, true, true, true, true, true, true, , , , ," },
totalAmount: { type: Number, required: true, comment: "Total Amount, inputNumber, false, true, true, true, true, true, true, , , , ," },
shippingAddress: { type: Schema.Types.Mixed, required: true, comment: "Shipping Address, p, false, true, true, true, true, true, true, , , , ," },
paymentStatus: { type:  String , required: true, index: true, trim: true, comment: "Payment Status, dropdown, false, true, true, true, true, true, true, , , , ," },
paymentMethod: { type:  String , required: true, trim: true, comment: "Payment Method, dropdown, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };