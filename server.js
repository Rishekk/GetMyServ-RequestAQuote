import next from 'next';
import express from 'express';
import {PrismaClient} from '@prisma/client';
import {requestRouter} from './api/router.js';

const web = next({dev: process.env.NODE_ENV !== 'production'});
await web.prepare();
const app = express();
app.disable('x-powered-by');
app.use('/api/requests', requestRouter(new PrismaClient()));
app.use(web.getRequestHandler());
app.listen(Number(process.env.PORT || 3000), '0.0.0.0');
