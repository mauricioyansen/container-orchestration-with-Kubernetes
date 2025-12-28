import { fastify } from "fastify";
import { fastifyCors } from "@fastify/cors";
import { uploadImageRoute } from "./routes/upload-image";
import { fastifyMultipart } from "@fastify/multipart";
import { healthCheckRoute } from "./routes/health-check";
import { log } from "./infra/logger";
import secret from "./infra/secret";

const server = fastify();

server.register(fastifyCors, {
  origin: "*",
});

server.register(fastifyMultipart);
server.register(uploadImageRoute);
server.register(healthCheckRoute);

server.listen({ port: 3333, host: "0.0.0.0" }).then(async () => {
  // const values = await secret.read("secret/data/widged-server-stg");
  // console.log("Vault values:", values.data.data);
  log.info("HTTP server running!!");
});
