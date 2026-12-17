import { PostgresDataSource } from "../../database/data-source";
import { CategoryEntity } from "./category.entity";
import { CategoryRepository } from "./category.repository";

export class TypeormCategoryRepository implements CategoryRepository {
    private get repo() {
        return PostgresDataSource.getRepository(CategoryEntity);
    }

    async create(name: string, description: string): Promise<CategoryEntity> {
        try {
            const category = this.repo.create({ name, description })
            return await this.repo.save(category)
        } catch (error) {
            console.log(error)
            throw new Error("Erro em criar categoria")
        }
    }

    async find(): Promise<CategoryEntity[]> {
        try {
            const categorys = await this.repo.find()
            return categorys 
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao encontrar todas as categorias")
        }
    }

    async findById(id: string): Promise<CategoryEntity | null> {
        try {
            const category  = await this.repo.findOneBy({ id: id })
            return category
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao encontrar uma categoria")
        }
    }

    async delete(id: string): Promise<void> {
        try {
            await this.repo.delete(id)
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao deletar categoria")
        }
    }

    async update(id: string, name: string, description: string): Promise<void> {
        try {
            const category = await this.repo.findOne({ where: { id }  })

            if (!category) {
                throw new Error("Categoria não encontrada");
            }

            category.name = name ?? category.name 
            category.description = description ?? category.description

            await this.repo.save(category)
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao atualizar uma categoria")
        }
    }

}