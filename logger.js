
import axios from "axios";

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";


export async function logRequest(level, message, data) {
  try {
    await axios.post(LOG_API_URL, {
      stack: "frontend",
      level,
      package: "url-shortener",
      message,
      data,
    });
  } catch (err) {
    console.error("Logging failed:", err.message);
  }
}
