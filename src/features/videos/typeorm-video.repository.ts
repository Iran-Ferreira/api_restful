import { PostgresDataSource } from "../../database/data-source";
import { VideoEntity } from "./video.entity";
import { VideoRepository } from "./video.repository";

export class TypeormVideoRepository implements VideoRepository {
    private get repo() {
        return PostgresDataSource.getRepository(VideoEntity);
    }

    async create(name: string, description: string, category_id: string, duration: number): Promise<VideoEntity> {
        try {
            const video = this.repo.create({ name, description, category_id, duration })
            return await this.repo.save(video)
        } catch (error) {
            console.log(error);
            if(error.code === "23502"){
                throw new Error("null value in column name of relation videos violates not-null constraint")
            }
        }
    }

    async find(): Promise<VideoEntity[]> {
        try {
            const videos = await this.repo.find({ relations: { category: true } })
            return videos 
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao encontrar todos os videos")
        }
    }

    async findById(id: string): Promise<VideoEntity | null> {
        try {
            const video = await this.repo.findOneBy({ id: id })
            return video
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao encontrar um video")
        }
    }

    async delete(id: string): Promise<void> {
        try {
            await this.repo.delete(id)
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao deletar video")
        }
    }

    async update(id: string, name: string, description: string, duration: number): Promise<void> {
        try {
            const video = await this.repo.findOne({ where: { id } })
            if (!video) {
                throw new Error("Video não encontrado");
            }

            video.name = name ?? video.name
            video.description = description ?? video.description
            video.duration = duration ?? video.duration

            await this.repo.save(video)
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao atualizar video")
        }
    }

}