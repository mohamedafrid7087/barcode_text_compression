import request from 'supertest';
import path from 'path';
import app from './app';

describe('API POST /upload API endpoint', () => {
  let response: request.Response;

  // These are the details of file to be uploaded through /upload API
  const fileName = 'sample-algo.txt';
  const fileToUpload = path.join(__dirname, 'test-data', fileName);
  const fileUploadAPIResponse = {
    qrCode: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAl0AAAJdCAAAAAAt6Z33AAATzklEQVR42u3b0XLbOBqE0Xn/l969n9pRvgboEV17cKXEtkQCh67q9J+//mNZP7X+sgUWXRZdlkWXRZdFl2XRZdFl0WVZdFl0WXRZFl0WXRZdlkWXRZdFl2XRZf1OXX/9ef3tm//2Kn/6n3/iHz+y/uzni/zbF/72zv945//rw//Xj31+53+8oM83+I9vX+88XN/nzfksgi666KKLLrrooouu9+jaz+zz+dQ7DAamtwq3Fc4xCKlM6uaEZ7fuy/59hyLooosuuuiiiy666HqjrmlTwwFPMWs6gc+xMhz/LiR85JSMQwKsz/jnWwgPzR6t6aKLLrrooosuuuj6zbqm+z/85nqOVVc1dVMq1QYlJLawdbWa2u3RRRdddNFFF1100fV/o6t2H2GL6gkcFjRTTpuOvz5NtaTa9+Bm1mzfK7rooosuuuiiiy66fouu6ZPqtNbhxNB+yvt+Ttd8mFrrEFV90zqiVi+tdlH/yvQgXXTRRRdddNFFF113umpk8er/5dVeYdHlFV1e0eUVXXR59UVdh2sqVD5PJdUv7HNbU+ydMuPUmu39Wc2M0yBeHW87FUEXXXTRRRdddNFF1xt0TVZqW3I93zXNLB3ezJSWp/GnaSquPo61t5v6pL0xoosuuuiiiy666KLrPbpqeMljPn++6HpmYW7rMN7dRKqb4woPwySkPlz72NoUhemiiy666KKLLrro+rauKQzVuFM3YSI7Rbmp4Zn+7lBh/cL1I1WbpXAom1u66KKLLrrooosuur6sa3rXGtG2xDGPRIWvTjimoqm2L3UTb+a2qq7azE3nRhdddNFFF1100UXXL9C1J8XpXabwt09m1f0MpqagvD8M4a3C9U29zv6vA3TRRRdddNFFF110/RZdIZnU46qV05RL6wWFlqteVU28zxx/vfCD41/ucgqddNFFF1100UUXXXR9W9e+0Z+DXr3ym+qiNhShUNlnm6bPffqAa+9UH5Cbaoouuuiiiy666KKLrjfq2vPcYVcx/d1UQ+0lS7jVQOzBJihQnAbJDn+ZHDyOdNFFF1100UUXXXS9S9fhLYV7mEaxdo81Cz7T8FQ/18/LdDw1+06ISuNGF1100UUXXXTRRdf3dE0FyGGirPc6RdJpOGrqPmoUDmdbe6Kw488Ua/VBoosuuuiiiy666KLrV+mqNcB+PtPd1CuYouY0xlUF10C4x8D6hZvcdzjfVTomuuiiiy666KKLLrq+rKueQB0gqmNXlXv949R47P1KyM1THp5KuZ3JfvsTJ7rooosuuuiiiy663qNrClJ1puomQ33e3lJJxGapXukkfZpdqxXMVMrVm96T+33PSBdddNFFF1100UXXD+kKqaFu24OtymGcfaaC+ZwPH0xsh0F0b33qXN5+GXTRRRdddNFFF110vUdXPdsQ5SqxEPn+uliHVvZHZZ97mx69WsodHl79iav5Lrrooosuuuiiiy66/h1dextRc0ZNHFNIrHkzfF/NVYdROECo+mtqnbq86vah6UG66KKLLrrooosuun5IV2hVpg18pkCqMeYwf9U9DhdeQ2K93Fp67RF3vxm66KKLLrrooosuun6Lrhon9uO6ObjDePd00Juia6hMam4+nL26fjCn0E4XXXTRRRdddNFF18t0TUfz9JUfTmtdv7qpTA7VhH35kdxXD2Xae7rooosuuuiiiy66XqZrD1e1pqhNUB1XqrNIPzcwNT2Y1wFznwPbI30484f+RYIuuuiiiy666KKLrh/SNbURdSAp7OxNsts7nF16PYZaL908BwFM2Jwp8O/jfHTRRRdddNFFF110fVtXzYxTbVSPcBq7mpztOxvS2bSJ1xtbfwPUyaz9FPLb00UXXXTRRRdddNH1ZV03h7RPQ13LPIw7U5y9iYb1pqc92Ce4aoyenmK66KKLLrrooosuul6rq8aTz93MdFJ7WJsSUQ16dTxr93MYU595tTdQ++XSRRdddNFFF1100fUyXVOIuE57ez1S25JQWBzOSh0SC8XV1L5MmXZ3u2dpuuiiiy666KKLLrpeoetzsDicCAs58jD91JAzXekzDUo4s32MK+ThGrInWPs/L9BFF1100UUXXXTR9Qpd14FwykF12/bBpTqFVTXsJCrASf9hHRQKvZuASRdddNFFF1100UXXK3QdpprJ2dQTTY3M5LaewF5rHb7BTnEKf3tZtI/V0UUXXXTRRRdddNH1Rl37iNXULdzUKHuqmQaw9rmowPgmKNdebH+eHxwGo4suuuiiiy666KLrFbrqJRxe6s180tQxTcmp1i3T0NM0YrU/Ofu82N4EfX7M/oCSLrrooosuuuiii6636vrcw4TEcbgnIYmFAunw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/3CldNFFF1100UUXXXR9T9fUI9TPrHez064xZjq9GjX3yaybEm0fPZto1+2sB08XXXTRRRdddNFF1xd1TQmhVgiHKJ9JP/X6JoUThNoiTTmtVkSHW7LvAV100UUXXXTRRRddv0BXxVGzYDV6CHr6lpqMb451+r7rh+bzUUxV0l450UUXXXTRRRdddNH1bl21KagjVntAmk6lPgxTD1M11Avfc+ThoU8N2c0QGl100UUXXXTRRRdd39Y15Yxao+ziJsHh+3ajN6NTE8rpBuvt37z9/i100UUXXXTRRRdddL1M1+FcTz3WPU1NnH6kMqnH9WCls8fUCutz3ry+SLrooosuuuiiiy66XqGr5qUpOE7HVV99/mO4tJrsbh6G6U3rnNWucEd+cwV00UUXXXTRRRdddL1CV0iKewibtE7nXXf2epyqGp0+ck+t15wOKzu66KKLLrrooosuun6frmmCaz/vz5twPWI1/V2dn5oYH0bD6QoOdyhUP9Np0UUXXXTRRRdddNH163WFy7opSmpWfebMrgEeNmmHI2C175oewuvRLrrooosuuuiiiy66fouuOu61D0c9XTTVU66w9l6saj3MvqHN2e98eljpoosuuuiiiy666HqtrmfGkOrlH57F1CeFUbG9S9mftcN2aCJbH4abV1eZkS666KKLLrrooouuH9d1M1h1XdVMbkNMPQxhU+raa55pLOyZGa16ZDfc6aKLLrrooosuuuh6hS7LemTRZdFl0WVZdFl0WXRZFl0WXRZdlkWXRZdFl2XRZdFl0WVZdFl0WXRZFl3W+9d/ASmLlOeq9UPsAAAAAElFTkSuQmCC",
    sizeBeforeCompression: 230,
    sizeAfterCompression: 162,
    message: `File uploaded successfully: ${fileName}`,
    success: true
  }

  beforeAll(async () => {
    response = await request(app)
      .post('/upload')
      .attach('file', fileToUpload)
      .expect(200);
  });

  it("should upload a file and return a success (true) message", () => {
    // Ensure has API has returned successfully
    expect(response.body.success).toBe(true);
  });

  it("should upload a file and return a qrCode in the form of a base64 encoded image", () => {
    // Check to ensure that we have indeed receieved the expected QRCode
    expect(response.body.qrCode).toEqual(fileUploadAPIResponse.qrCode);
  });


  it("should upload a file and return compression size details", () => {
    // Check to ensure that we have indeed receieved the expected QRCode
    expect(response.body.sizeBeforeCompression).toEqual(fileUploadAPIResponse.sizeBeforeCompression);
    expect(response.body.sizeAfterCompression).toEqual(fileUploadAPIResponse.sizeAfterCompression);
  });
});

describe('API POST /scan API endpoint', () => {
  let response: request.Response;

  const scannedQRBase64 = "ZXlKamIyMXdjbVZ6YzJWa1JHRjBZU0k2SW1WS2VHUnFOM05QWjJ0QlZWSklkU3RaYW05aVVUQjBkRWx6V1ZsUGNXNXpURzVDYUdJNWQwZ3lWakJySzFCVmRWSkpNbmh1V25wTmJXRnJWbEV3ZG1wNVV6aFpObVUwVVVaVldFMTJVRTlOUzFsblpEQkVkVkF4Y0c1U1kzZHFhVXhOYURJMlVHY3phMWxEUjJkeVUyczVVVXBEWkhGRlNGaFdjM1paTkZOWlZXSk9hRWQ1YlhWd1QzUlVVQ3RQV21wQ09YSnFkbTkyVTFZMFQwY3pZM05VT1Zkb1RIQkhVa2h3ZVZoeFRYZGxjelZLVjNKWlRXRnpWeXR6ZFdoVlJuWnpaekk0UkhveGRsTkhZblZETlRsNVJpOWlhMFpNVUNJc0ltWnBiR1ZPWVcxbElqb2ljMkZ0Y0d4bExXRnNaMjh1ZEhoMEluMD0=";

  const originalFile = {
    fileName: "sample-algo.txt",
    fileContent: "The library pako that we're using for compression and decompression is basically a \nJavaScript implementation of the zlib library. The zlib library uses the DEFLATE \nalgorithm, which combines the LZ77 algorithm and Huffman coding."
  }

  beforeAll(async () => {
    const payload = {
      scannedData: scannedQRBase64,
    };

    response = await request(app)
      .post('/scan')
      .send(payload)
      .expect(200)
      .expect('content-type', 'application/octet-stream');
  });

  it('should return the original filename in the response header', async () => {
    const fileNameInHeaderFromAPIResponse = response.headers['content-disposition'];

    // Checking our filename in the response header & it should be as original filename
    expect(fileNameInHeaderFromAPIResponse).toEqual(`attachment; filename=${originalFile.fileName}`);
  });

  it('should return the original file content', async () => {
    const fileContentFromAPIResponse = response.body.toString('utf-8');

    // Checking the file content & it should be as original uncompressed content
    expect(fileContentFromAPIResponse).toEqual(originalFile.fileContent);
  });
});
