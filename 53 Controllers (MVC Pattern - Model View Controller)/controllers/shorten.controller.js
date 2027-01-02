import { loadLinks, saveData } from "../utils/shorten.Util.js";

export const shortenLinkController = async(req, res) => {
    const {url, shortCode} = req.body;
    const finalShortCode = shortCode ? shortCode.trim() : crypto.randomBytes(4).toString('hex');
    const links = await loadLinks();
    const exists = links.find((item) => finalShortCode === item.shortCode);
    if(exists) return res.status(400).send('Short code already exists try some different short code');
    await saveData(url, finalShortCode);
    res.redirect("/");
}

export const getLinksController = async (req, res) => {
    const links = await loadLinks();
    res.json(links);
}

export const loadShortenedLinkController = async(req, res) => {
    try {
        const shortCode = req.params.shortCode;
        const links = await loadLinks();

        const matchedLink = links.find((link) => {
            return link.shortCode === shortCode;
        });

        if(!matchedLink) return res.status(404).send('Short code not found');

        return res.redirect(matchedLink.url);
    } catch (error) {
        console.log('Redirect error: ', error)
        return res.status(500).send('Internal server error');
    }
}