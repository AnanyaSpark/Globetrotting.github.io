import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import morgan from 'morgan';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js';
import courseRoutes from './routes/courses.js';
import { connectDb } from './models/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'views', 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'changeme',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 8 }
}));

app.use((req, res, next) => {
  res.locals.userId = req.session.userId;
  next();
});

app.get('/', (req, res) => res.redirect('/courses'));
app.use('/', authRoutes);
app.use('/courses', courseRoutes);

app.use((req, res) => res.status(404).render('404'));

connectDb().then(() => {
  app.listen(PORT, () => console.log(`Server running on :${PORT}`));
}).catch((err) => {
  console.error('Failed to connect DB', err);
  process.exit(1);
});
