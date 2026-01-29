import { Router } from 'express';
import multer from 'multer';
import { compressFile } from '../../CompressExpand/compress';
import { encode } from '../../qr-code/encoder';
import path from 'path';

export const uploadRouter = Router();

const uploadsFolder = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsFolder);

    },
    filename: (req, file, cb) => {
        cb(null, `${file.originalname}`);
    },
});

const upload = multer({ storage });

uploadRouter.post('/', upload.single('file'), async (req, res) => {
    // Access the uploaded file via req.file
    const file = req.file;

    // Get the error correction level
    const qrErrorCorrectionLevel = req.body.qrErrorCorrectionLevel;

    if (!file) {
        return res.status(400).send('No file uploaded.');
    }

    if (file?.size > 2953) {
        console.error('The binary data is too large for a single QR code.');
        return res.status(400).send({
            errorMessage: 'The binary data is too large for a single QR code.',
            message: `${file.filename} file is too large for encoding to a QR code.`,
            success: true
        });
    }

    try {
        const compressedFile = `${uploadsFolder}/${file?.filename}.gz`;

        const { sizeAfterCompression } = await compressFile(`${uploadsFolder}/${file?.filename}`, compressedFile);

        const encodedQRCode = await encode(compressedFile, qrErrorCorrectionLevel);

        const output = {
            message: `File uploaded successfully: ${file.filename}`,
            qrCode: encodedQRCode,
            compressedFile: compressedFile,
            sizeBeforeCompression: file?.size,
            sizeAfterCompression,
            success: true
        }

        return res.status(200).send(output);
    } catch (error) {
        console.error(`Failed to compress/encode ${file?.filename}: ${(error as Error).message}`);
        return res.status(500).send({
            message: `Failed to compress/encode ${file?.filename}: ${(error as Error).message}`,
            errorMessage: `Failed to compress/encode ${file?.filename}: ${(error as Error).message}`,
            success: false
        });
    }
});
;