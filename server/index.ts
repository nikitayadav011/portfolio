import 'dotenv/config';
import { createContactApp } from './contactApp.js';

const port = Number(process.env.PORT) || 3001;
const isProduction = process.env.NODE_ENV === 'production';

const app = createContactApp({ serveStatic: isProduction });

app.listen(port, () => {
  console.log(
    `[the-world-of-nikkss] backend listening on http://localhost:${port} (production=${isProduction})`
  );
});
