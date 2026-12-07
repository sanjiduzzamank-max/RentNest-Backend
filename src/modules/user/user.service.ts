import { prisma } from "../../lib/prisma";
import { UpdateProfilePayload } from "./user.interface";

const getMyProfileFromDB = async (userId: string) => {
    const user = await prisma.user.findUniqueOrThrow({
        where: { id: userId },
        omit: { password: true },
        include: { profile: true }
    });

    return user;
};

const updateMyProfileInDB = async (
    userId: string,
    payload: UpdateProfilePayload
) => {
    const { name, email, profilePhoto, bio } = payload;

    if (email) {
        const existingUser = await prisma.user.findFirst({
            where: {
                email,
                NOT: { id: userId }
            }
        });

        if (existingUser) {
            throw new Error("User with this email already exists");
        }
    }

    return await prisma.user.update({
        where: { id: userId },
        data: {
            name,
            email,
            profile: {
                upsert: {
                    update: { profilePhoto, bio },
                    create: { profilePhoto, bio }
                }
            }
        },
        omit: { password: true },
        include: { profile: true }
    });
};

const getMyProfileStatsFromDB = async (userId: string) => {
    const user = await prisma.user.findUniqueOrThrow({
        where: { id: userId },
        select: {
            _count: {
                select: {
                    properties: true,
                    rentalRequests: true,
                    payments: true,
                    reviews: true
                }
            }
        }
    });

    return user._count;
};

export const userService = {
    getMyProfileFromDB,
    updateMyProfileInDB,
    getMyProfileStatsFromDB
};