import React, { useState, useRef } from 'react';
import { Camera, CameraType, CameraApi, Orientation } from 'react-native-camera-kit';
import {
  StyleSheet,
  View,
  Vibration,
} from 'react-native';
import QRScanOutput from './qrcode-scan-output';

type QRCodeScannerProps = {
  onBack: () => void
}

const QRCodeScanner = ({ onBack }: QRCodeScannerProps) => {
  const cameraRef = useRef<CameraApi>(null);
  const [qrCode, setQRCode] = useState<string>('');

  return (
    <View>
      {qrCode === '' ?
        <View style={styles.screen}>
          <View style={styles.cameraContainer}>
            <Camera
              ref={cameraRef}
              style={styles.cameraPreview}
              cameraType={CameraType.Back}
              zoomMode="on"
              focusMode="on"
              onOrientationChange={(e: { nativeEvent: { orientation: any; }; }) => {
                switch (e.nativeEvent.orientation) {
                  case Orientation.LANDSCAPE_LEFT:
                    console.log('orientationChange', 'LANDSCAPE_LEFT');
                    break;
                  case Orientation.LANDSCAPE_RIGHT:
                    console.log('orientationChange', 'LANDSCAPE_RIGHT');
                    break;
                  case Orientation.PORTRAIT:
                    console.log('orientationChange', 'PORTRAIT');
                    break;
                  case Orientation.PORTRAIT_UPSIDE_DOWN:
                    console.log('orientationChange', 'PORTRAIT_UPSIDE_DOWN');
                    break;
                  default:
                    console.log('orientationChange', e.nativeEvent);
                    break;
                }
              }}
              laserColor="red"
              frameColor="white"
              scanBarcode
              showFrame
              onReadCode={(event: { nativeEvent: { codeStringValue: React.SetStateAction<string>; }; }) => {
                Vibration.vibrate(100);
                setQRCode(event.nativeEvent.codeStringValue);
                console.log('barcode', event.nativeEvent.codeStringValue);
              }}
            />
          </View>
        </View>
        :
        <QRScanOutput QRCode={qrCode} />
      }
    </View>
  );
};

export default QRCodeScanner;

const styles = StyleSheet.create({
  screen: {
    height: '100%',
    backgroundColor: 'black',
  },

  topButtons: {
    margin: 10,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topButton: {
    padding: 10,
  },

  cameraContainer: {
    justifyContent: 'center',
    flex: 1,
  },
  cameraPreview: {
    aspectRatio: 3 / 4,
    width: '100%',
  },
  bottomButtons: {
    margin: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtnContainer: {
    alignItems: 'flex-start',
  },
  captureButtonContainer: {
  },
  textNumberContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  barcodeContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  textStyle: {
    padding: 10,
    color: 'white',
    fontSize: 20,
  },
});