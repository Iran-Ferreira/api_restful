import { Router } from "express";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { TypeormUserRepository } from "./typeorm-user.repository";

const routes = Router();
const repository = new TypeormUserRepository();
const service = new UserService(repository);
const controller = new UserController(service);

routes.post("/users", (request, response) => controller.create(request, response));
routes.get("/users", (request, response) => controller.getAll(request, response));
routes.get("/users/:id", (request, response) => controller.getOne(request, response));
routes.delete("/users/:id", (request, response) => controller.delete(request, response));
routes.put("/users/:id", (request, response) => controller.update(request, response));
routes.post("/login/:id", (request, response) => controller.login(request, response));

export default routes;
