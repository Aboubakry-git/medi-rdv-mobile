import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListeMedecinsScreen from '../screens/ListeMedecinsScreen';
import TabNavigator from './TabNavigator';
import ConnexionScreen from '../screens/ConnexionScreen';
import InscriptionScreen from '../screens/InscriptionScreen';
import DetailMedecinScreen from '../screens/DetailMedecinScreen';
import AjouterRendezVousScreen from '../screens/AjouterRendezVousScreen';
import ModifierRendezVousScreen from '../screens/ModifierRendezVousScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Accueil" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Accueil" component={TabNavigator} />
        <Stack.Screen name="Connexion" component={ConnexionScreen} />
        <Stack.Screen name="Inscription" component={InscriptionScreen} />
        <Stack.Screen name="DetailMedecin" component={DetailMedecinScreen} />
        <Stack.Screen name="AjouterRendezVous" component={AjouterRendezVousScreen} />
        <Stack.Screen name="ModifierRendezVous" component={ModifierRendezVousScreen} />
        <Stack.Screen name="ListeMedecins" component={ListeMedecinsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
