import process from "node:process";

interface AppConfig {
  port: number;
  databaseUrl: string;
  nodeEnv: "devepment" | "test" | "production";
}

export function configApp(): AppConfig {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    console.error("data base url não encontrada");
    console.error("verifica a env para colocares a database url");

    process.exit(1);
  }

  const port = Number(process.env.PORT || 7000);

  const rawNodeEnv = process.env.NODE_ENV;
  const nodeEnv: AppConfig["nodeEnv"] =
    rawNodeEnv === "production" || rawNodeEnv == "test"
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
