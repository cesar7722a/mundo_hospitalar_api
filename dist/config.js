import process from "node:process";
export function configApp() {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
        console.error("data base url não encontrada");
        console.error("verifica a env para colocares a database url");
        process.exit(1);
    }
    const port = Number(process.env.PORT || 7000);
    const rawNodeEnv = process.env.NODE_ENV;
    const nodeEnv = rawNodeEnv === "production" || rawNodeEnv == "test"
        ? rawNodeEnv
        : "devepment";
    return {
        databaseUrl,
        port,
        nodeEnv,
    };
}
const config = configApp();
console.log("config .env");
console.table(config);
