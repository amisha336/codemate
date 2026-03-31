import http from "http";
import { createApp } from "./app.js";
import { connectDB } from "./utils/connectDB.js";

const PORT = process.env.PORT || 5000;

async function main() {
  await connectDB();
  const app = createApp();
  const server = http.createServer(app);
  server.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Backend listening on port ${PORT}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Fatal startup error:", err);
  process.exit(1);
});

