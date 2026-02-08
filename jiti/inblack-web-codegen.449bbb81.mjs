"use strict";Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;

const config = {
  schema: "../inblack-api/internal/graph/schema/*.graphql",
  documents: "src/**/*.graphql",
  ignoreNoDocuments: true,
  generates: {
    "src/gql/": {
      preset: "client",
      config: {
        scalars: {
          UUID: "string",
          DateTime: "string",
          Decimal: "string",
          JSON: "Record<string, unknown>",
          CurrencyCode: "string"
        },
        skipTypename: false,
        enumsAsTypes: true
      }
    }
  }
};var _default = exports.default =

config; /* v9-4fea279a8042a15b */
