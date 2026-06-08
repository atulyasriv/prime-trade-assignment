const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Prime Trade Assignment API",
      version: "1.0.0",
      description: "Backend Developer Internship Assignment",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: [],
};

module.exports = swaggerJsdoc(options);
