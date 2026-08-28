
import { faker } from "@faker-js/faker";
export default (user,count,orderIdIds,productIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
orderId: orderIdIds[i % orderIdIds.length],
productId: productIdIds[i % productIdIds.length],
productName: faker.lorem.sentence(""),
quantity: faker.number.int(""),
unitPrice: faker.number.int(""),
totalPrice: faker.number.int(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
