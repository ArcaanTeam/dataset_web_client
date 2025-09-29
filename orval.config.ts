require("dotenv").config();

module.exports = {
  base: {
    output: {
      mode: "tags-split",
      target: "./src/gen/api",
      schemas: "./src/gen/schemas",
      client: "react-query",
      mock: false,
    },
    input: {
      target: process.env.OPENAPI_JSON_URL,
    },
    hooks: {
      afterAllFilesWrite: ["prettier --write"],
    },
  },
  baseZod: {
    output: {
      client: "zod",
      mode: "single",
      target: "./src/gen/zod",
    },
    input: {
      target: process.env.OPENAPI_JSON_URL,
    },
    hooks: {
      afterAllFilesWrite: ["prettier --write"],
    },
  },
};
