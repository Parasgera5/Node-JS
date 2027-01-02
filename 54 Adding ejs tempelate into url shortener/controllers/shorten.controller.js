import crypto from 'node:crypto';
import { loadLinks, saveData } from "../utils/shorten.Util.js";

export const getHomePageController = async (req, res) => {
    try {
        const links = await loadLinks();
        return res.render('index', { 
            links, 
            host: req.get('host'),
            error: null
        });
    } catch (error) {
        console.error('Error loading links:', error);
        return res.status(500).send('Internal server error');
    }
};

export const shortenLinkController = async (req, res) => {
    const { url, shortCode } = req.body;
    const finalShortCode = shortCode ? shortCode.trim() : crypto.randomBytes(4).toString('hex');
    const links = await loadLinks();
    
    const exists = links.find((item) => finalShortCode === item.shortCode);
    if (exists) {
        return res.status(400).render('index', {
            links,
            host: req.get('host'),
            error: 'Short code already exists. Please try a different one.'
        });
    }

    await saveData(url, finalShortCode);
    return res.redirect('/');
};

export const loadShortenedLinkController = async (req, res) => {
    try {
        const shortCode = req.params.shortCode;
        const links = await loadLinks();

        const matchedLink = links.find((link) => link.shortCode === shortCode);
        if (!matchedLink) return res.status(404).send('Short code not found');

        return res.redirect(matchedLink.url);
    } catch (error) {
        console.log('Redirect error: ', error);
        return res.status(500).send('Internal server error');
    }
};
