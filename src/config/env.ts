import "dotenv/config";
import process from "node:process";

interface AppConfig {
  port: number;
  databaseUrl: string;
  nodeEnv: "development" | "test" | "production";
}

export function configApp(): AppConfig {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error("data base url não encontrada");
    console.error("verifica a env para colocares a database url");

    process.exit(1);
  }

  const port = Number(process.env.POSTGRES_PORT || 7010);

  const rawNodeEnv = process.env.NODE_ENV;
  const nodeEnv: AppConfig["nodeEnv"] =
    rawNodeEnv === "production" || rawNodeEnv == "test"
      ? rawNodeEnv
      : "development";

  return {
    databaseUrl,
    port,
    nodeEnv,
  };
}
