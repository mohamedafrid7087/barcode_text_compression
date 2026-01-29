// HomeComponent.tsx
import React from 'react';
import { Button, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// import { StackNavigationProp } from '@react-navigation/stack';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomHeader from '../components/header';


type RootStackParamList = {
  Home: undefined;
  Upload: undefined;
  Scan: undefined;
};

type HomeComponentNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeComponentNavigationProp>();

  return (
    <>
    <CustomHeader />
    <View style={styles.container}>
    <TouchableOpacity 
      style={styles.button} 
      onPress={() => navigation.navigate('Upload')}
    >
      <Text style={styles.buttonText}>Upload</Text>
    </TouchableOpacity>
    
    <TouchableOpacity 
      style={styles.button} 
      onPress={() => navigation.navigate('Scan')}
    >
      <Text style={styles.buttonText}>Scan</Text>
    </TouchableOpacity>
  </View>
  </>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 10,
    },
    button: {
      width: 200,
      height: 50,
      margin: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#007BFF',
      borderRadius: 5,
    },
    buttonText: {
      color: 'white',
      fontSize: 18,
    },
  });

export default HomeScreen;
