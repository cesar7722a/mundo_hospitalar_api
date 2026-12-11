import os from "node:os";
import process from "node:process";
export function getMetrics() {
    const nodeVersion = process.version;
    const platform = os.platform();
    const architecture = os.arch();
    const cpuCount = os.cpus().length;
    const freeMemoryMB = Math.round(os.freemem() / (1024 * 1024));
    const totalMemoryMB = Math.round(os.totalmem() / (1024 * 1024));
    const uptimeHours = Number((os.uptime() / 3600).toFixed(2));
    return {
        nodeVersion,
        platform,
        architecture,
        cpuCount,
        freeMemoryMB,
        totalMemoryMB,
        uptimeHours,
    };
}
const metrics = getMetrics();
console.log("metrics do sistem");
console.table(metrics);
