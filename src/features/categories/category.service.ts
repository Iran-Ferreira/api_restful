import { CategoryEntity } from "./category.entity";
import { CategoryRepository } from "./category.repository";

export class CategoryService {
    constructor(private readonly categoryRepository: CategoryRepository) {}

    create(name: string, description: string): Promise<CategoryEntity> {
        return this.categoryRepository.create(name, description);
    }

    findAll(): Promise<CategoryEntity[]> {
        return this.categoryRepository.find();
    }

    findById(id: string): Promise<CategoryEntity | null> {
        return this.categoryRepository.findById(id);
    }

    update(id: string, name: string, description: string): Promise<void> {
        return this.categoryRepository.update(id, name, description);
    }

    delete(id: string): Promise<void> {
        return this.categoryRepository.delete(id);
    }
}
