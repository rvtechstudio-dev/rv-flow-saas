import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';
import moduleRoutes from './routes/module.routes.js';
import errorHandler from './middlewares/error.middleware.js';

const app = express();

const allowedOrigins = [
  'https://rv-flow-saas.vercel.app',
  'http://localhost:5173',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'RV Flow SaaS API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/records', moduleRoutes);

app.use(errorHandler);

export default app;