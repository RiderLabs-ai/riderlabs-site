"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;

const config = {
  schema: "../api/internal/graph/schema/*.graphql",
  documents: "src/api/operations/**/*.graphql",
  generates: {
    "src/api/generated/": {
      preset: "client",
      plugins: [],
      config: {
        scalars: {
          UUID: "string",
          DateTime: "string",
          Decimal: "string",
          CurrencyCode: "string",
          JSON: "Record<string, unknown>"
        }
      }
    }
  },
  ignoreNoDocuments: true
};var _default = exports.default =

config; /* v9-768b9a8be9c7fe08 */
