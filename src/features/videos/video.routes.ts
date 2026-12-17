import { Router } from "express";
import { VideoController } from "./video.controller";
import { VideoService } from "./video.service";
import { TypeormVideoRepository } from "./typeorm-video.repository";

const routes = Router();
const repository = new TypeormVideoRepository();
const service = new VideoService(repository);
const controller = new VideoController(service);

routes.post("/videos", (request, response) => controller.create(request, response));
routes.get("/videos", (request, response) => controller.getAll(request, response));
routes.get("/videos/:id", (request, response) => controller.getOne(request, response));
routes.delete("/videos/:id", (request, response) => controller.delete(request, response));
routes.put("/videos/:id", (request, response) => controller.update(request, response));

export default routes;
