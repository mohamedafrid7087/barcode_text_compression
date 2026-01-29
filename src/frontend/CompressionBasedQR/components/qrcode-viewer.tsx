import React, { useContext, useEffect, useState } from 'react';
import { View, StyleSheet, Image, ActivityIndicator } from 'react-native';
import AppContext from '../AppContext';

const QRCodeViewer: React.FC = () => {
    const [isLoading, setLoading] = useState(false);
    const context = useContext(AppContext);

    if (!context) {
        throw new Error("QRCodeViewer must be used within an AppContext Provider");
    }

    const { qrCode } = context;
    useEffect(() => {
        if (qrCode || qrCode !== '') {
            setLoading(true);
            setTimeout(() => {
                setLoading(false);
            }, 500);
        }
    }, [qrCode]);
    return (
        qrCode ?
            <View style={styles.container} >
                {
                    isLoading ?
                        <ActivityIndicator size="large" color="#33334b" /> :
                        < Image
                            style={styles.qrCode}
                            source={{
                                uri: qrCode,
                            }
                            } />
                }

            </View >
            :
            <View style={styles.container} >
                <Image
                    style={styles.zipImg}
                    source={require('../img/compress-27103_640.png')}
                />
            </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
    QRCodeContainer: {
        paddingTop: 10,
    },
    qrCode: {
        margin: 10,
        width: 355,
        height: 355,
    },
    zipImg: {
        width: 175,
        height: 175,
    }
});

export default QRCodeViewer;