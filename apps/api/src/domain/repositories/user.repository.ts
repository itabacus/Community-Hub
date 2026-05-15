import { User } from "@prisma/client";

export interface IUserRepository {

    findByEmail(
        email: string
    ): Promise<User | null>;

    create(
        data: Partial<User>
    ): Promise<User>;
}