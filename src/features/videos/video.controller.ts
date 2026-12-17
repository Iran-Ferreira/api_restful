import { Request, Response } from "express";
import { VideoService } from "./video.service";

export class VideoController {
    constructor(private readonly videoService: VideoService) {}

    async create(request: Request, response: Response): Promise<Response> {
        const { name, description, category_id, duration } = request.body;
        await this.videoService.create(name, description, category_id, duration);
        return response.json({ message: "Video criado com sucesso" });
    }

    async getAll(_request: Request, response: Response): Promise<Response> {
        const videos = await this.videoService.findAll();
        return response.json(videos);
    }

    async getOne(request: Request, response: Response): Promise<Response> {
        const video = await this.videoService.findById(String(request.params.id));
        return response.json(video);
    }

    async update(request: Request, response: Response): Promise<Response> {
        const { name, description, duration } = request.body;
        await this.videoService.update(
            String(request.params.id),
            name,
            description,
            duration
        );
        return response.json({ message: "Video atualizado com sucesso" });
    }

    async delete(request: Request, response: Response): Promise<Response> {
        await this.videoService.delete(String(request.params.id));
        return response.json({ message: "Video deletado com sucesso" });
    }
}
