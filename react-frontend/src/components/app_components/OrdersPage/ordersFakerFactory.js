
import { faker } from "@faker-js/faker";
export default (user,count,userIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
orderNumber: faker.lorem.sentence(""),
userId: userIdIds[i % userIdIds.length],
status: faker.lorem.sentence(""),
subtotal: faker.number.int(""),
discountAmount: faker.number.int(""),
shippingAmount: faker.number.int(""),
totalAmount: faker.number.int(""),
shippingAddress: faker.lorem.sentence(""),
paymentStatus: faker.lorem.sentence(""),
paymentMethod: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
