import { config } from "./config.js";
import { createApp } from "./app.js";
import { getClient, subscribeAll } from "./lib/mqtt.js";
import { TOPICS } from "./lib/topics.js";

const app = createApp();

app.listen(config.port, () => {
  console.log(`PinYeah API running on http://localhost:${config.port}`);
  console.log(`Health check: http://localhost:${config.port}/api/health`);

  // MQTT — connect and subscribe to all data topics
  getClient();
  subscribeAll(TOPICS);
});
