import express from 'express';
import { getHomePageController, loadShortenedLinkController, shortenLinkController } from '../controllers/shorten.controller.js';

const router = express.Router();

router.get('/', getHomePageController);

router.post("/short", shortenLinkController)

router.get("/:shortCode", loadShortenedLinkController)

export const shortenedRoutes = router;