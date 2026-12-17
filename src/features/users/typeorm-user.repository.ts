import { PostgresDataSource } from "../../database/data-source";
import { UserEntity } from "./user.entity";
import { UserRepository } from "./user.repository";

export class TypeormUserRepository implements UserRepository {
    private get repo() {
        return PostgresDataSource.getRepository(UserEntity);
    }

    async create(email: string, passwordHash: string): Promise<UserEntity> {
        try {
            const user = this.repo.create({ email, password: passwordHash })
            return await this.repo.save(user)
        } catch (error) {
            console.log(error)
            throw new Error("Erro em criar usuário")
        }
    }

    async find(): Promise<UserEntity[]> {
        try {
            // Retorna todos os user 
            const users = await this.repo.find()
            return users 

        } catch (error) {
            console.log(error)
            throw new Error("Erro ao encontrar todos os usuários")
        }
    }

    async findById(id: string): Promise<UserEntity | null> {
        try {
            const user = await this.repo.findOneBy({id: id})
            return user
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao encontrar um usuário")
        }
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        return this.repo.findOneBy({ email });
    }

    async delete(id: string): Promise<void> {
        try {
            await this.repo.delete(id)
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao deletar um usuário")
        }
    }

    async update(id: string, email: string, passwordHash?: string): Promise<void> {
        try {
            const user = await this.repo.findOne({ where: { id }})

            if (!user) {
                throw new Error("Usuário não encontrado");
            }

            if (passwordHash) {
                user.password = passwordHash;
            }
    
            user.email = email ?? user.email
        
            await this.repo.save(user)
        } catch (error) {
            console.log(error)
            throw new Error("Erro ao atualizar um usuário")
        }
    }

}