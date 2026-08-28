
import { faker } from "@faker-js/faker";
export default (user,count,productIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
productId: productIdIds[i % productIdIds.length],
quantityAvailable: faker.number.int(""),
reorderLevel: faker.number.int(""),
status: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
