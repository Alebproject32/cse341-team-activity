const swaggerAutogen = require("swagger-autogen")();

const doc = {
  info: {
    title: "Temples API",
    description: "API for team activity in week 2",
  },
  host: "localhost:8080",
  schemes: ["http"],
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["./routes/index.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);
