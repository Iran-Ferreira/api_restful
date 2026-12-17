import { CategoryEntity } from "./category.entity";

export interface CategoryRepository {
    create(name: string, description: string): Promise<CategoryEntity>
    findById(id: string): Promise<CategoryEntity | null>
    find(): Promise<CategoryEntity[]>
    update(id: string, name: string, description: string): Promise<void>
    delete(id: string): Promise<void>
}