import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AccueilPublicScreen from '../screens/AccueilPublicScreen';
import MesRdvScreen from '../screens/MesRdvScreen';
import ProfilScreen from '../screens/ProfilScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: { height: 65, paddingBottom: 10, paddingTop: 10, borderTopWidth: 0, elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.05, shadowRadius: 5 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tab.Screen 
        name="Accueil" 
        component={AccueilPublicScreen} 
        options={{ 
          tabBarIcon: ({ color }) => <Icon name="home" size={24} color={color} /> 
        }}
      />
      <Tab.Screen 
        name="Mes RDV" 
        component={MesRdvScreen} 
        options={{ 
          tabBarIcon: ({ color }) => <Icon name="calendar-month" size={24} color={color} /> 
        }}
      />
      <Tab.Screen 
        name="Profil" 
        component={ProfilScreen} 
        options={{ 
          tabBarIcon: ({ color }) => <Icon name="account" size={24} color={color} /> 
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
