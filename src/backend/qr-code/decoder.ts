export interface CompressedFileObject {
    compressedData: string;
    fileName: string;
}
export interface DecompressedFile {
    fileName: string;
    content: Buffer;
}

const decode = (base64CompressedData: string): CompressedFileObject => {
    try {
    const compressedBufferString = Buffer.from(base64CompressedData, 'base64').toString();
    const decodedJsonObject = Buffer.from(compressedBufferString, 'base64').toString();
    const compressedFileObject: CompressedFileObject = JSON.parse(decodedJsonObject);
    return compressedFileObject;
    }
    catch (err) {
        throw new Error((err as Error).message);
    }
}

export default decode;
