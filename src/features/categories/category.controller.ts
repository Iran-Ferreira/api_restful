import { Request, Response } from "express";
import { CategoryService } from "./category.service";

export class CategoryController {
    constructor(private readonly categoryService: CategoryService) {}

    async create(request: Request, response: Response): Promise<Response> {
        const { name, description } = request.body;
        await this.categoryService.create(name, description);
        return response.json({ message: "Categoria criada com sucesso" });
    }

    async getAll(_request: Request, response: Response): Promise<Response> {
        const categories = await this.categoryService.findAll();
        return response.json(categories);
    }

    async getOne(request: Request, response: Response): Promise<Response> {
        const category = await this.categoryService.findById(String(request.params.id));
        return response.json(category);
    }

    async update(request: Request, response: Response): Promise<Response> {
        const { name, description } = request.body;
        await this.categoryService.update(String(request.params.id), name, description);
        return response.json({ message: "Categoria atualizada" });
    }

    async delete(request: Request, response: Response): Promise<Response> {
        await this.categoryService.delete(String(request.params.id));
        return response.json({ message: "Categoria removida" });
    }
}
