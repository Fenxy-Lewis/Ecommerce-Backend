const corsOptions = {
  origin: function (origin, callback) {
    const whiteList = [
      "http://localhost:3000",
      "http://localhost:5000",
      "http://localhost:5173",
    ];

    if (whiteList.includes(origin) || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
};
module.exports = corsOptions;
