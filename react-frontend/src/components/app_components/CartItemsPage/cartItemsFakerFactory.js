
import { faker } from "@faker-js/faker";
export default (user,count,cartIdIds,productIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
cartId: cartIdIds[i % cartIdIds.length],
productId: productIdIds[i % productIdIds.length],
quantity: faker.number.int(""),
unitPrice: faker.number.int(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
