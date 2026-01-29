import { encode } from './encoder';
import * as fs from 'fs';
import * as qr from 'qr-image';
const mockedFsReadFile = fs.readFile as jest.MockedFunction<typeof fs.readFile>;
const mockedQrImageSync = qr.imageSync as jest.MockedFunction<typeof qr.imageSync>;

jest.mock('fs', () => ({
    readFile: jest.fn()
}));

jest.mock('qr-image', () => ({
    imageSync: jest.fn()
}));

describe('Function encode', () => {
    it('should return base64 QR code for a valid filename', async () => {
        // Mocking the fs.readFile function
        mockedFsReadFile.mockImplementationOnce((filename, cb) => cb(null, Buffer.from('file-content')));

        // Mocking the qr.imageSync function
        mockedQrImageSync.mockReturnValueOnce(Buffer.from('qr-code'));

        const result = await encode('valid-file.png');
        const expected = 'data:image/png;base64,cXItY29kZQ=='; // This is the base64 encoding of 'qr-code'
        expect(result).toBe(expected);
    });
});
