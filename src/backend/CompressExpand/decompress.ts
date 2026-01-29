import * as pako from 'pako';
import { CompressedFileObject, DecompressedFile } from '../qr-code/decoder'

export function decompressFile(compressedFileObject: CompressedFileObject): DecompressedFile {
  try {
    const data = Buffer.from(compressedFileObject.compressedData, 'base64');

    // Decompress the data using pako and convert it to a Buffer
    const decompressedData = Buffer.from(pako.inflate(data));

    return { fileName: compressedFileObject.fileName, content: decompressedData };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(`Failed to decompress the file. Reason: ${err.message}`);
    } else {
      throw new Error('Failed to decompress the file.');
    }
  }
}
