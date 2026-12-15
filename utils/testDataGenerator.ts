export class testDataGenerator{
static generateEmail():string{
    const uniqueId = Date.now();
    console.log(uniqueId);
    return `student${uniqueId}@example.com`;
}
}