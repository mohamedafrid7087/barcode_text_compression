import React, { FC } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import axios, { AxiosResponse } from 'axios';
import Config from 'react-native-config';
import CustomHeader from './header';
import base64 from 'base-64';

interface QRScanOutputProps {
    QRCode: string | null;
}

const QRScanOutput: FC<QRScanOutputProps> = ({ QRCode }): JSX.Element => {

    const handleDownloadFile = async () => {
        try {
            const apiUrl = `${Config.BASE_URL}/scan`;
            const payload = {
                "scannedData": QRCode
            };

            const response = await axios.post(apiUrl, payload, {
                headers: {
                    'Content-Type': 'application/json',
                },
                responseType: 'arraybuffer'
            });

            if (response.data) {
                const fileName = extractFilename(response);
                const path = `${RNFS.DownloadDirectoryPath}/${fileName}`;

                const base64Data = arrayBufferToBase64(response.data);

                // Use base64 encoding for writing
                await RNFS.writeFile(path, base64Data, 'base64');

                // Share the file, user decides to store wherever they want
                const shareOptions = {
                    title: 'Share file',
                    url: `file://${path}`,
                };

                Share.open(shareOptions);
            }
        } catch (error) {
            console.log("Error downloading file:", error);
            Alert.alert(`Not a valid compressed QR Code`);
        }
    }


    return (
        <>
            <CustomHeader />
            <View style={styles.container}>
                {QRCode ? <Text style={styles.text}>QR Code scanned successfully</Text> : null}
                <Button title="Download File" onPress={handleDownloadFile} />
            </View>
        </>
    );
};

function arrayBufferToBase64(buffer: ArrayBuffer): string {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return base64.encode(binary);
}


function extractFilename(response: AxiosResponse): string | null {
    const contentDisposition = response.headers['content-disposition'];
    if (!contentDisposition) {
        return null;
    }

    // Use a regex to find filename=xxxx
    const match = /filename=([^;]+)/.exec(contentDisposition);
    return match ? match[1] : null;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'

    },
    text: {
        fontSize: 30,
        fontWeight: '500',
        textAlign: 'center',
    },
}
);

export default QRScanOutput;
