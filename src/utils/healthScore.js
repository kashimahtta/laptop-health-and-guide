export function getHealthStatus(score) {
  if (score <= 40) return "Critical";
  if (score <= 60) return "Needs Attention";
  if (score <= 80) return "Good";
  return "Excellent";
}

export function calculateHealthScore({
  batteryHealth,
  cpu,
  ram,
  storage,
  temperature,
}) {
  const performance = Math.max(0, 100 - cpu);
  const memory = Math.max(0, 100 - ram);
  const availableStorage = Math.max(0, 100 - storage);
  const thermalHeadroom = Math.max(0, 100 - temperature);
  return Math.round(
    batteryHealth * 0.2 +
      performance * 0.25 +
      memory * 0.15 +
      availableStorage * 0.2 +
      thermalHeadroom * 0.2,
  );
}
