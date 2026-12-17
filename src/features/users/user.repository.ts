import { UserEntity } from "./user.entity";

export interface UserRepository {
    create(email: string, passwordHash: string): Promise<UserEntity>
    findById(id: string): Promise<UserEntity | null>
    findByEmail(email: string): Promise<UserEntity | null>
    find(): Promise<UserEntity[]>
    update(id: string, email: string, passwordHash?: string): Promise<void>
    delete(id: string): Promise<void>
}