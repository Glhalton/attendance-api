import fastify from "fastify";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import routes from "./routes";

const app = fastify();

app.register(swagger, {
  openapi: {
    info: {
      title: "Attendance API",
      description: "Documentação da API de controle de batida de ponto",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:8888",
      },
    ],
  },
});

app.register(swaggerUi, {
  routePrefix: "/docs",
});

app.register(routes);

app.listen({ port: 8888 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
