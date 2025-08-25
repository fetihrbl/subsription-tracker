import express, { urlencoded } from 'express';
import cookieParser from 'cookie-parser';

import { PORT } from './config/env.js';

import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRoutes from './routes/subscription.routes.js';
import connectToDatabase from './DATABASE/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import arcjetMiddleware from './middlewares/arcject.middleware.js';



const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use(arcjetMiddleware);

//Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions', subscriptionRoutes);

app.use(errorMiddleware)


app.get('/', (req, res) => {
    res.send('Hello world');
})

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`); 
    await connectToDatabase();
})

export default app;

