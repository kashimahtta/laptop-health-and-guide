import { systemMetrics } from "../data/mockMetrics";

const mockResponse = (data) => Promise.resolve({ data, source: "mock" });

// Replace these adapters with fetch calls to the documented FastAPI endpoints.
export const getSystemMetrics = () => mockResponse(systemMetrics);
export const getBatteryHealth = () =>
  mockResponse({
    health: systemMetrics.batteryHealth,
    charge: systemMetrics.battery,
    cycles: 246,
  });
export const getStorageData = () =>
  mockResponse({ total: 512, used: 348, free: 164 });
export const getTemperature = () =>
  mockResponse({ cpu: systemMetrics.temperature, gpu: 55, status: "Normal" });
export const getHealthScore = () =>
  mockResponse({ score: 87, status: "Excellent" });
export const getAIInsights = () =>
  mockResponse({
    summary:
      "Your laptop is currently healthy. RAM usage is slightly elevated.",
  });
export const postAIChat = (message) =>
  mockResponse({
    message,
    response: "Close unused background applications to reduce memory pressure.",
  });
