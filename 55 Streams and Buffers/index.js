import { createReadStream, createWriteStream } from "fs";
import path from 'path';

const inputFilePath = path.join(process.cwd(), 'input.txt');
const outputFilePath = path.join(process.cwd(), 'output.txt');

const readableStream = createReadStream(inputFilePath, {
    encoding: 'utf8',
    highWaterMark: 16 * 1024 // 16kb
});

const writeableStream = createWriteStream(outputFilePath);

readableStream.pipe(writeableStream);

readableStream.on('data', (chunk) => {
    console.log(`Buffer (chunk): ${Buffer.from(chunk)}`);
    console.log(`Received chunk: ${chunk}.`);
    console.log(`Received ${chunk.length} bytes of data.`);
});
readableStream.on('end', () => {
    console.log('No more data to read.');
});
readableStream.on('error', (err) => {
    console.error('Error reading the file:', err);
});

writeableStream.on('finish', () => {
    console.log('Finished writing to the file.');
});
writeableStream.on('error', (err) => {
    console.error('Error writing to the file:', err);
});
writeableStream.on('close', () => {
    console.log('Write stream closed.');
});