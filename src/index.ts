import { Elysia, t } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => ({
    status: "ok",
    message: "Elysia + Drizzle + PostgreSQL is running!"
  }))
  .group("/users", (app) =>
    app
      .get("/", async () => {
        try {
          return await db.query.users.findMany();
        } catch (error) {
          return { error: "Failed to fetch users", details: String(error) };
        }
      })
      .post(
        "/",
        async ({ body }) => {
          try {
            const [newUser] = await db
              .insert(users)
              .values({
                name: body.name,
                email: body.email,
              })
              .returning();
            return newUser;
          } catch (error) {
            return { error: "Failed to create user", details: String(error) };
          }
        },
        {
          body: t.Object({
            name: t.String(),
            email: t.String(),
          }),
        }
      )
  )
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
