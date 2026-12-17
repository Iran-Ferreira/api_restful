import { Request, Response } from "express";
import { UserService } from "./user.service";

export class UserController {
    constructor(private readonly userService: UserService) {}

    async create(request: Request, response: Response): Promise<Response> {
        const { email, password } = request.body;
        await this.userService.create(email, password);
        return response.json({ message: "Usuário criado com sucesso" });
    }

    async getAll(_request: Request, response: Response): Promise<Response> {
        const users = await this.userService.findAll();
        return response.json(users);
    }

    async getOne(request: Request, response: Response): Promise<Response> {
        const user = await this.userService.findById(String(request.params.id));
        return response.json(user);
    }

    async update(request: Request, response: Response): Promise<Response> {
        const { email, password } = request.body;
        await this.userService.update(String(request.params.id), email, password);
        return response.json({ message: "Usuário atualizado" });
    }

    async delete(request: Request, response: Response): Promise<Response> {
        await this.userService.delete(String(request.params.id));
        return response.json({ message: "Usuário removido" });
    }

    async login(request: Request, response: Response): Promise<Response> {
        const { email, password } = request.body;
        const token = await this.userService.login(email, password);
        return response.json(token);
    }
}
