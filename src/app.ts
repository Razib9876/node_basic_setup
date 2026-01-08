import express, {
  type Application,
  type Request,
  type Response,
} from 'express';
import cors from 'cors';

const app: Application = express();

app.use(express.json());
app.use(cors());

// Routes
app.get('/', (req: Request, res: Response) => {
  const a = 10;
  res.send(a);
});

export default app;
