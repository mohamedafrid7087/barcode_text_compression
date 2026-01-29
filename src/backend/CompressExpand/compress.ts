import * as fs from 'fs';
import * as pako from 'pako';
import path from 'path';
import { CompressedFileObject } from '../qr-code/decoder';

export type CompressedFileWithStats = {
  fileName: string;
  sizeAfterCompression: number;
  base64String: string;
}

export async function compressFile(inputFile: string, compressedFile: string): Promise<CompressedFileWithStats> {
  // Get the file from absolute path
  const fileName = path.basename(inputFile);

  // Read the input file
  const buffer = fs.readFileSync(inputFile);

  // Compress the file content using pako
  const compressedData = pako.deflate(buffer);
  // Convert the compressed data to Base64
  const base64CompressedData = Buffer.from(compressedData).toString('base64');

  const compressedObject = {
    compressedData: base64CompressedData,
    fileName
  } as CompressedFileObject;

  const base64String = Buffer.from(JSON.stringify(compressedObject)).toString("base64");

  // Write the compressed data to a file
  fs.writeFileSync(compressedFile, base64String);

  return {
    fileName,
    sizeAfterCompression: compressedData.length,
    base64String
  }
}
