import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => ({ message: "Hello from Elysia, Drizzle, and MySQL!" }))
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
