import { configApp } from "./config/env.js";
import { getMetrics } from "./sytem-info.js";
import express from "express";

const app = express();

app.use(express.json());

const config = configApp();

app.listen(config.port);

bootStrap();

async function bootStrap(): Promise<void> {
  const config = configApp();
  const metrics = getMetrics();

  console.log("════════════════════════════════════════════════════════");
  console.log(`Servidor a escutar na porta : ${config.port}`);
  console.log(`Ambiente de Execução        : ${config.nodeEnv.toUpperCase()}`);
  console.log(
    `Runtime                     : Node.js ${metrics.nodeVersion} (${metrics.platform} - ${metrics.architecture})`,
  );
  console.log(
    `Memória Disponível          : ${metrics.freeMemoryMB} MB / ${metrics.totalMemoryMB} MB`,
  );
  console.log(`Núcleos de CPU              : ${metrics.cpuCount}`);
  console.log("════════════════════════════════════════════════════════\n");
  console.log("Aplicação Backend pronta para operar!");
}
