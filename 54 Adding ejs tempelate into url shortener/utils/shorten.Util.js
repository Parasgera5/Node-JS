import path from 'path';
import fs from 'fs/promises';

const folderPath = path.join(import.meta.dirname, '..', "data");
const filePath = path.join(folderPath, 'data.json')

// console.log(folderPath)
// console.log(filePath)

export const loadLinks = async() => {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return data.trim() ? JSON.parse(data) : [];
    } catch (error) {
        if(error.code === 'ENOENT') return [];
        throw error;
    }
}

export const saveData = async (url, shortCode) => {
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
