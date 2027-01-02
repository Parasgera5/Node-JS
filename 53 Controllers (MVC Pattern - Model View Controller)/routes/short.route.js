import express from 'express';
import { getLinksController, loadShortenedLinkController, shortenLinkController } from '../controllers/shorten.controller.js';

const router = express.Router();

router.post("/", shortenLinkController)

router.get('/links', getLinksController);

router.get("/:shortCode", loadShortenedLinkController)

export const shortenedRoutes = router;