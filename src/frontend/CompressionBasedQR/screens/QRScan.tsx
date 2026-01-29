import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import QRCodeScanner from '../components/qrcode-scanner';

const ScanScreen: React.FC = () => {
    return (
        <>
            <View style={styles.container}>
                <QRCodeScanner
                    onBack={function (): void {
                        console.log("Pressed the back button");
                    }}
                    // onScanningQRCode={function (): void {
                    //     console.log("!!!!!!! Scanned QR Code Successfully !!!!!!!");
                    //     navigation.navigate('QRScanOutput');
                    // }} 
                    
                    />
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ScanScreen;