import { User } from "@prisma/client";

import { prisma } from "../database/prisma";

import { IUserRepository } from "../../domain/repositories/user.repository";


export class PrismaUserRepository
implements IUserRepository {

    async findByEmail(
        email: string
    ): Promise<User | null> {

        return prisma.user.findUnique({
            where: { email },
        });
    }

    async create(
        data: Partial<User>
    ): Promise<User> {

        return prisma.user.create({
            data: data as User,
        });
    }
}