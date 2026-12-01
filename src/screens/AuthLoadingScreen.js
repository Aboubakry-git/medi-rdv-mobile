import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthLoadingScreen = ({ navigation }) => {
  useEffect(() => {
    const verifierConnexion = async () => {
      // On regarde si un token est stocké sur le téléphone
      const token = await AsyncStorage.getItem('token');
      
      // Si on a un token, on va à l'accueil, sinon à la connexion
      navigation.replace(token ? 'Accueil' : 'Connexion');
    };
    verifierConnexion();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#007BFF" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#F5F7FA' 
  },
});

export default AuthLoadingScreen;
