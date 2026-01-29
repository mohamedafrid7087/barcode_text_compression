import React, { Fragment, SetStateAction, useContext, useEffect, useState } from 'react';
import { View, Text, Alert, Button, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import DocumentPicker, { DocumentPickerResponse } from 'react-native-document-picker';
import AppContext from '../AppContext';
import axios, { AxiosError } from 'axios';
import Config from 'react-native-config';
import FileCompressionStats from './file-compression-stats';

export type ListData = {
    header: string;
    row: number[] | string[];
}

type QrErrorCorrection = 'L' | 'M' | 'Q' | 'H';

const FileUploader = () => {
    const [file, setFile] = useState<DocumentPickerResponse | null>(null);
    const [data, setData] = useState<ListData[]>();
    const [isLoading, setLoading] = useState(false);
    const [isFileSelected, setIsFileSelected] = useState(false);
    const [qrErrorCorrection, setQRErrorCorrection] = useState<QrErrorCorrection>("M");

    const context = useContext(AppContext);
    if (!context) {
        throw new Error("FileUploader must be used within an AppContext Provider");
    }
    const { setQRCode } = context;

    const selectFile = async () => {
        try {
            const result = await DocumentPicker.pickSingle({
                type: [DocumentPicker.types.allFiles],
            }) as DocumentPickerResponse;

            setIsFileSelected(true);
            setQRCode('');
            setFile(result);
            uploadFile(result);
        } catch (error) {
            if (DocumentPicker.isCancel(error)) {
                console.log('User cancelled file picker');
            } else {
                console.error('FilePicker Error: ', error);
            }
        }
    };

    const uploadFile = async (response: DocumentPickerResponse) => {
        setLoading(true);
        const apiUrl = `${Config.BASE_URL}/upload`;
        const formData = new FormData();
        const fileName = response.name;

        formData.append('file', {
            name: fileName,
            type: response.type,
            uri: response.uri
        });

        // Sending the QR Error Correction Code
        formData.append("qrErrorCorrectionLevel", qrErrorCorrection);

        try {
            const result = await axios.post(apiUrl, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (result) {
                setQRCode(result.data.qrCode);
                setLoading(false);
                const responseData = [{
                    header: "FileName",
                    row: [fileName!]
                },
                {
                    header: "Size in bytes (before compression)",
                    row: [result.data.sizeBeforeCompression]
                },
                {
                    header: "Size in bytes (after compression)",
                    row: [result.data.sizeAfterCompression]
                },
                ] as unknown as SetStateAction<ListData[] | undefined>;

                setData(responseData)

            } else {
                Alert.alert('File upload failed!');
            }
        } catch (error) {
            setLoading(false);
            console.log('Error:', JSON.stringify(error, null, 2));
            const errorStatus = (error as AxiosError).response?.status;
            const errorMessage = ((error as AxiosError).response?.data as any)?.message || (error as Error)?.message;

            switch (errorStatus) {
                case 400:
                    Alert.alert(`Retry the operation/User Error: ${errorMessage}`)
                    break;
                case 404:
                    Alert.alert(`Check if local tunnel is running: ${errorMessage}`)
                    break;
                case 500:
                    Alert.alert(`${errorMessage}`)
                    break;
                default:
                    Alert.alert(`Error: ${errorMessage}`);
                    break;

            }
        }
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {!isFileSelected ?
                <>
                    <SafeAreaView style={styles.container}>
                        <Text style={styles.errorCorrectionHeader}>{`QR Code error correction level`} </Text>
                        <View style={styles.btnGroup}>
                            <TouchableOpacity style={[styles.btn, qrErrorCorrection === "L" ? { backgroundColor: "#007BFF" } : { backgroundColor: "#6B7280" }]} onPress={() => setQRErrorCorrection("L")}>
                                <Text style={[styles.btnText, qrErrorCorrection === "L" ? { color: "white" } : null]}>L</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, qrErrorCorrection === "M" ? { backgroundColor: "#007BFF" } : { backgroundColor: "#6B7280" }]} onPress={() => setQRErrorCorrection("M")}>
                                <Text style={[styles.btnText, qrErrorCorrection === "M" ? { color: "white" } : null]}>M</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, qrErrorCorrection === "Q" ? { backgroundColor: "#007BFF" } : { backgroundColor: "#6B7280" }]} onPress={() => setQRErrorCorrection("Q")}>
                                <Text style={[styles.btnText, qrErrorCorrection === "Q" ? { color: "white" } : null]}>Q</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, qrErrorCorrection === "H" ? { backgroundColor: "#007BFF" } : { backgroundColor: "#6B7280" }]} onPress={() => setQRErrorCorrection("H")}>
                                <Text style={[styles.btnText, qrErrorCorrection === 'H' ? { color: "white" } : null]}>H</Text>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>

                    <SafeAreaView style={styles.container}>
                        <Text style={styles.compressionHeader}>{`Select a file to compress`} </Text>

                        <TouchableOpacity
                            style={styles.button}
                            onPress={selectFile}
                        >
                            <Text style={styles.buttonText}>Select File</Text>
                        </TouchableOpacity>
                    </SafeAreaView>
                </> : null}
            {isLoading ?
                <>
                    <ActivityIndicator size="large" color="#33334b" />
                </> :
                <>
                    <FileCompressionStats data={data!} />
                </>

            }

        </View>

    );
};

interface choiceProps {
    text: string;
    onSelectingChoice: (choice: string) => {}
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
    },
    btnGroup: {
        flexDirection: 'row',
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: '#c5f1ff',
    },
    btn: {
        flex: 1,
        borderRightWidth: 0.25,
        borderLeftWidth: 0.25,
        borderColor: '#6B7280',
        width: 75,
        height: 35,
        borderRadius: 85,
    },
    btnText: {
        textAlign: 'center',
        fontSize: 14,
        color: 'black',
        fontWeight: '500',
        margin: 3,
        padding: 5
    },
    button: {
        width: 200,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#007BFF',
        borderRadius: 9,
        marginTop: 15,
        marginBottom: 70

    },
    buttonText: {
        color: 'white',
        fontSize: 18,
    },
    compressionHeader: {
        fontSize: 25,
        color: 'black',
        borderRadius: 5,
        paddingTop: 60,
        // margin: 25
    },
    errorCorrectionHeader: {
        fontSize: 23,
        color: 'black',
        borderRadius: 5,
        margin: 25
    }
});
export default FileUploader;
