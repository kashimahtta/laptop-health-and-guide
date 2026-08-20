import { postAIChat } from "./api";

export async function askGuardian(message) {
  const response = await postAIChat(message);
  return response.data.response;
}
