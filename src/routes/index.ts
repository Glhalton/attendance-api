import type { FastifyInstance } from "fastify";
import routesV1 from "./v1.js";

export default async function (app: FastifyInstance) {
  app.register(routesV1, { prefix: "/v1" });
}
