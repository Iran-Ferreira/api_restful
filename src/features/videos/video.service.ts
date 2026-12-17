import { VideoEntity } from "./video.entity";
import { VideoRepository } from "./video.repository";

export class VideoService {
    constructor(private readonly videoRepository: VideoRepository) {}

    create(
        name: string,
        description: string,
        categoryId: string,
        duration: number
    ): Promise<VideoEntity> {
        return this.videoRepository.create(name, description, categoryId, duration);
    }

    findAll(): Promise<VideoEntity[]> {
        return this.videoRepository.find();
    }

    findById(id: string): Promise<VideoEntity | null> {
        return this.videoRepository.findById(id);
    }

    update(
        id: string,
        name: string,
        description: string,
        duration: number
    ): Promise<void> {
        return this.videoRepository.update(id, name, description, duration);
    }

    delete(id: string): Promise<void> {
        return this.videoRepository.delete(id);
    }
}
