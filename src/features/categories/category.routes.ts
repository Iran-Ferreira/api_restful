import { Router } from "express";
import { CategoryController } from "./category.controller";
import { CategoryService } from "./category.service";
import { TypeormCategoryRepository } from "./typeorm-category.repository";

const routes = Router();
const repository = new TypeormCategoryRepository();
const service = new CategoryService(repository);
const controller = new CategoryController(service);

routes.post("/categories", (request, response) => controller.create(request, response));
routes.get("/categories", (request, response) => controller.getAll(request, response));
routes.get("/categories/:id", (request, response) => controller.getOne(request, response));
routes.delete("/categories/:id", (request, response) => controller.delete(request, response));
routes.put("/categories/:id", (request, response) => controller.update(request, response));

export default routes;
