
import { faker } from "@faker-js/faker";
export default (user,count,categoryIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
name: faker.lorem.sentence(""),
sku: faker.lorem.sentence(""),
description: faker.lorem.sentence(""),
price: faker.number.int(""),
salePrice: faker.number.int(""),
categoryId: categoryIdIds[i % categoryIdIds.length],
images: faker.lorem.sentence(""),
tags: faker.lorem.sentence(""),
stockQuantity: faker.number.int(""),
status: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
