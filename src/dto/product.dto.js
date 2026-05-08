const createProductDTO = (body) => {
  return {
    productName: body.productName,
    categoryId: body.categoryId,
    qty: body.qty || 0,
    price: body.price || 0,
    description: body.description || "",
    isActive: body.isActive ?? true,
  };
};
module.exports = { createProductDTO };
