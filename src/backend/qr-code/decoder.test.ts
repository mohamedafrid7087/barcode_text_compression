import decode, { CompressedFileObject } from './decoder';

describe('Fuction decode', () => {
  it('should decode a valid base64CompressedData correctly', () => {
    const mockData: CompressedFileObject = {
      compressedData: 'mockCompressedData',
      fileName: 'mockFileName',
    };
    
    // Convert object to base64 twice (as per your decode function logic)
    const bufferString = Buffer.from(JSON.stringify(mockData)).toString('base64');
    const base64CompressedData = Buffer.from(bufferString).toString('base64');
    
    const result = decode(base64CompressedData);

    expect(result).toEqual(mockData);
  });

  it('should throw an error for invalid base64CompressedData', () => {
    expect(() => decode('invalidData')).toThrow();
  });

  it('should return an object matching the CompressedFileObject interface', () => {
    const mockData: CompressedFileObject = {
      compressedData: 'mockCompressedData',
      fileName: 'mockFileName',
    };

    const bufferString = Buffer.from(JSON.stringify(mockData)).toString('base64');
    const base64CompressedData = Buffer.from(bufferString).toString('base64');

    const result = decode(base64CompressedData);
    
    expect(result).toHaveProperty('compressedData');
    expect(result).toHaveProperty('fileName');
  });
});
