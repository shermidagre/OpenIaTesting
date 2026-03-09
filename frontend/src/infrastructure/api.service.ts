import axios from 'axios';

const API_URL = "http://localhost:8002/api/v1/chat/ask";

export const askQuestion = (query: string) => {
  return axios.post(API_URL, { query, conversation_id: "default" });
};
