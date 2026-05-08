const categoryDTO = (body) => {
  return {
    categoryName: body.categoryName,
    isActive: body.isActive ?? true,
  };
};
module.exports = { categoryDTO };
