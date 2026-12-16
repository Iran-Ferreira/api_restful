import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { CategoryEntity } from "../modules/category/entity/category.entity";
import { UserEntity } from "../modules/user/entity/user.entity";
import { VideoEntity } from "../modules/video/entity/video.entity";
import { CreateCategories1698863326807 } from "./migrations/1698863326807-CreateCategories";
import { CreateVideos1698963948649 } from "./migrations/1698963948649-CreateVideos";
import { CreateUsers1699361332321 } from "./migrations/1699361332321-CreateUsers";

function getRequiredEnvironmentVariable(name: string): string {
    const value = process.env[name]?.trim();

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

const port = Number(getRequiredEnvironmentVariable("DB_PORT"));

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("DB_PORT must be an integer between 1 and 65535");
}

export const PostgresDataSource = new DataSource({
    type: "postgres",
    host: getRequiredEnvironmentVariable("DB_HOST"),
    port,
    username: getRequiredEnvironmentVariable("DB_USERNAME"),
    password: getRequiredEnvironmentVariable("DB_PASSWORD"),
    database: getRequiredEnvironmentVariable("DB_DATABASE"),
    entities: [CategoryEntity, UserEntity, VideoEntity],
    migrations: [
        CreateCategories1698863326807,
        CreateVideos1698963948649,
        CreateUsers1699361332321
    ],
    synchronize: false,
    migrationsRun: false
});
