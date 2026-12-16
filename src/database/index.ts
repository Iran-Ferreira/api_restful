import { PostgresDataSource } from "./data-source";

export async function initializeDatabase(): Promise<void> {
    if (!PostgresDataSource.isInitialized) {
        await PostgresDataSource.initialize();
    }
}