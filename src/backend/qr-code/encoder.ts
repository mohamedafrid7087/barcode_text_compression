import * as fs from 'fs';
import * as qr from 'qr-image';
import { promisify } from 'util';

const readFileAsync = promisify(fs.readFile);

export type ec_level = 'L' | 'M' | 'Q' | 'H';

export async function encode(filename: string, qrErrorCorrectionLevel: ec_level = "H"): Promise<string> {
    try {
        const data = await readFileAsync(filename);
        const dataString = data.toString('base64');
        const qrPng = qr.imageSync(dataString, { type: 'png', ec_level: qrErrorCorrectionLevel });
        const qrCodeBase64 = Buffer.from(qrPng).toString('base64');

        return `data:image/png;base64,${qrCodeBase64}`;
    } catch (err) {
        throw new Error((err as Error).message);
    }
}
