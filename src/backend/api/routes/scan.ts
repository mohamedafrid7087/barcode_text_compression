import { Router } from 'express';
import { decompressFile } from '../../CompressExpand/decompress';
import decode, { CompressedFileObject, DecompressedFile } from '../../qr-code/decoder';

export const scanRouter = Router();

scanRouter.get('/', (req, res) => {
  res.status(200).send('Scanning process initiated.');
});

scanRouter.post('/', async (req, res) => {
  const base64Content = req.body.scannedData;

  try {
    // Decode the scanned QR code
    const decodedCompressedObject = decode(base64Content) as CompressedFileObject;

    // Extract the file and the content after decompression
    const { fileName, content } = decompressFile(decodedCompressedObject) as DecompressedFile;

    // Check for valid content
    if (!content) {
      return res.status(400).send("Error processing the content.");
    }

    // Set headers to signal file download
    res.setHeader('Content-disposition', `attachment; filename=${fileName}`);
    res.setHeader('Content-type', 'application/octet-stream');

    // Return the content as a downloadable response
    res.send(content);
  }
  catch (error) {
    console.error(`Scan failed : ${(error as Error).message}`);
    return res.status(500).send({
      message: `Scan failed : ${(error as Error).message}`,
      errorMessage: `Scan failed : ${(error as Error).message}`,
      success: false
    });
  }

}


)