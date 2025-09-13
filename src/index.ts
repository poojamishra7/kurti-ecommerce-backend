import { app } from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import fs from "fs";

async function bootstrap() {
  // Ensure upload dir exists
  if (!fs.existsSync(env.UPLOAD_DIR)) fs.mkdirSync(env.UPLOAD_DIR, { recursive: true });

  await connectDB();
  app.listen(env.PORT, () => {
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
}

bootstrap();
