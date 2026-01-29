import { decompressFile } from './decompress';
import * as pako from 'pako';

describe('Function decompressFile', () => {

  it('should decompress a valid compressed file object', () => {
    const compressedData = Buffer.from(pako.deflate('hello world')).toString('base64');
    const result = decompressFile({ fileName: 'test.txt', compressedData });
    
    expect(result.fileName).toBe('test.txt');
    expect(result.content.toString()).toBe('hello world');
  });

  it('should throw an error for invalid compressed data', () => {
    expect(() => {
      decompressFile({ fileName: 'test.txt', compressedData: 'invalidbase64==' });
    }).toThrowError('Failed to decompress the file.');
  });

});
