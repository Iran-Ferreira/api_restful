import { compare, hash } from "bcryptjs";
import { UserEntity } from "./user.entity";
import { UserRepository } from "./user.repository";
import { JWTService } from "./jwt.service";

export class UserService {
    constructor(private readonly userRepository: UserRepository) {}

    async create(email: string, password: string): Promise<UserEntity> {
        const passwordHash = await hash(password, 10);
        return this.userRepository.create(email, passwordHash);
    }

    findAll(): Promise<UserEntity[]> {
        return this.userRepository.find();
    }

    findById(id: string): Promise<UserEntity | null> {
        return this.userRepository.findById(id);
    }

    async update(id: string, email: string, password: string): Promise<void> {
        const passwordHash = password ? await hash(password, 10) : undefined;
        return this.userRepository.update(id, email, passwordHash);
    }

    delete(id: string): Promise<void> {
        return this.userRepository.delete(id);
    }

    async login(email: string, password: string): Promise<string> {
        const user = await this.userRepository.findByEmail(email);

        if (!user || !(await compare(password, user.password))) {
            throw new Error("Credenciais inválidas");
        }

        return JWTService.sign({ id: user.id });
    }
}
