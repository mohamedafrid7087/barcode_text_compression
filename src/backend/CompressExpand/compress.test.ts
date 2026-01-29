import * as fs from 'fs';
import * as path from 'path';
import * as pako from 'pako';
import { compressFile } from './compress';

// Mocking the dependencies
jest.mock('fs');
jest.mock('path');
jest.mock('pako');

describe('Function compressFile', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should compress the file and return compressed object', async () => {
    // Details of file to compress
    const fileToCompress = 'path/to/inputFile.txt';
    const fileContent = 'This is a test content';
    const compressedFile = 'path/to/compressedFile.txt';

    // Setup Mock buffers with the file content
    const mockBufferFromFileContent = Buffer.from(fileContent);
    const mockCompressedData = Buffer.from('mockCompressedData');

    // Expected test results
    const compressedDataInBase64String = "eyJjb21wcmVzc2VkRGF0YSI6ImJXOWphME52YlhCeVpYTnpaV1JFWVhSaCIsImZpbGVOYW1lIjoiaW5wdXRGaWxlLnR4dCJ9";
    const sizeAfterCompression = 18;
    const fileName = 'inputFile.txt';

    // Mock functions that read and compress content
    (path.basename as jest.Mock).mockReturnValue(fileName);
    (fs.readFileSync as jest.Mock).mockReturnValue(mockBufferFromFileContent);
    (pako.deflate as jest.Mock).mockReturnValue(mockCompressedData);

    // Invoke compression function
    const result = await compressFile(fileToCompress, compressedFile);

    // Assert to see if the function calls are made
    expect(fs.readFileSync).toHaveBeenCalledWith(fileToCompress);
    expect(pako.deflate).toHaveBeenCalledWith(mockBufferFromFileContent);
    expect(fs.writeFileSync).toHaveBeenCalledWith(compressedFile, expect.any(String));

    // Validate if the expected values came out of the compression function execution
    expect(result.fileName).toEqual(fileName);
    expect(result.sizeAfterCompression).toEqual(sizeAfterCompression);
    expect(result.base64String).toEqual(compressedDataInBase64String);
  });

});
