import express from 'express';
import fs from 'fs/promises';
import crypto from 'crypto';
import path from 'path';

// import { Router } from 'express';
// const router = Router();

const router = express.Router();

const loadLinks = async() => {
    const filePath = path.join(import.meta.dirname, 'data', 'data.json');
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
        if(error.code === 'ENOENT') return [];
        throw error;
    }
}

const saveData = async (url, shortCode) => {
    const folderPath = path.join(import.meta.dirname, 'data');
    const filePath = path.join(folderPath, 'data.json')

    try {
        await fs.mkdir(folderPath, { recursive: true });

        let existingData = [];
        try{
            const getData = await fs.readFile(filePath, 'utf-8');
            existingData = JSON.parse(getData);
        } catch(error){
            if(error.code !== 'ENOENT') throw error;   
        }

        existingData.push({ url: url, shortCode: shortCode })
        const finalData = JSON.stringify(existingData, )
        await fs.writeFile(filePath, finalData, 'utf-8');

    } catch (error) {
        console.log(error)
    }
}

router.post("/", async(req, res) => {
    const {url, shortCode} = req.body;
    const finalShortCode = shortCode ? shortCode.trim() : crypto.randomBytes(4).toString('hex');
    const links = await loadLinks();
    const exists = links.find((item) => finalShortCode === item.shortCode);
    if(exists) return res.status(400).send('Short code already exists try some different short code');
    await saveData(url, finalShortCode);
    res.redirect("/");
})

router.get('/links', async (req, res) => {
    const links = await loadLinks();
    res.json(links);
});
  
router.get("/:shortCode", async(req, res) => {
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
})

// default export
// export default router;

// Named export
export const shortenedRoutes = router;