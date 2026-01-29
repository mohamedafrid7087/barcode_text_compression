import React, { useContext, useEffect } from 'react';
import FileUploader from '../components/file-uploader';
import QRCodeViewer from '../components/qrcode-viewer';
import AppContext from '../AppContext';
import { StyleSheet, View } from 'react-native';

const UploadScreen: React.FC = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("FileUploader must be used within an AppContext Provider");
    }
    const { setQRCode } = context;

    useEffect(() => {
        setQRCode('');
    }, []);


    return (
        <View style={styles.container}>
            <QRCodeViewer />
            <FileUploader />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        padding: 5, // Adjust the padding as needed
    },
});

export default UploadScreen;