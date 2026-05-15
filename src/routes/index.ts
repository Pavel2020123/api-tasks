import { Router } from 'express';

import { taskRouter } from './task.routes';
import { authRouter } from './auth.routes';

export const apiRouter = Router();

// Auth

apiRouter.use('/auth', authRouter);

// Tasks

apiRouter.use('/tasks', taskRouter);