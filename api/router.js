import express from 'express';
import {categories, presentRequest, validateRequest} from './domain.js';

export function requestRouter(db) {
  const router = express.Router();
  router.use(express.json({limit: '8kb'}));
  const include = {_count: {select: {quotes: true}}};
  router.get('/', async (req, res) => {
    const {category} = req.query;
    if (category !== undefined && !categories.includes(category)) {
      return res.status(400).json({message: 'Choose a listed category.'});
    }
    const rows = await db.request.findMany({
      where: {category}, include, orderBy: [{createdAt: 'desc'}, {id: 'desc'}]
    });
    res.set('Cache-Control', 'no-store').json(rows.map(presentRequest));
  });
  router.post('/', async (req, res) => {
    const {data, errors} = validateRequest(req.body);
    if (Object.keys(errors).length) {
      return res.status(422).json({message: 'Check the highlighted fields.', errors});
    }
    const row = await db.request.create({data, include});
    res.status(201).json(presentRequest(row));
  });
  router.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({message: 'Send valid JSON.'});
    if (err.type === 'entity.too.large') return res.status(413).json({message: 'Request body is too large.'});
    console.error(err);
    res.status(500).json({message: 'The request service is unavailable. Please try again.'});
  });
  return router;
}
