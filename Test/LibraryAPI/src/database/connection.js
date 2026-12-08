import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient  } from "../../generated/prisma/client.ts";

const adapter = new PrismaMariaDb({
    host: 'localhost',
    port: 3308,
    user: 'root',
    password: 'root',
    database: 'library',
    allowPublicKeyRetrieval: true,
})

export const prisma = new PrismaClient({ adapter })
