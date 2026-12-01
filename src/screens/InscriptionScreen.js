import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/Feather';
import api from '../api/config';

const InscriptionScreen = ({ navigation }) => {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [chargement, setChargement] = useState(false);
  const [voirMotDePasse, setVoirMotDePasse] = useState(false);

  const gererInscription = async () => {
    if (!nom || !email || !motDePasse) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    setChargement(true);
    try {
      const reponse = await api.post('/auth/inscription', {
        nom,
        email,
        mot_de_passe: motDePasse,
      });

      await AsyncStorage.setItem('token', reponse.data.token);
      await AsyncStorage.setItem('utilisateur', JSON.stringify(reponse.data.utilisateur));

      navigation.replace('Accueil');
    } catch (erreur) {
      const message = erreur.response?.data?.message || 'Erreur lors de l\'inscription.';
      Alert.alert('Erreur', message);
    } finally {
      setChargement(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.conteneur}>
        
        <Animatable.View animation="fadeInDown" duration={1000} style={styles.header}>
          <Image source={require('../assets/logo.png')} style={styles.logoImage} />
          {/* 👇 Texte ajouté ici 👇 */}
          <Text style={styles.logoSousTexte}>Votre santé, simplifiée.</Text>
        </Animatable.View>

        <Animatable.View animation="fadeInUp" duration={1200} style={styles.carteFormulaire}>
          <Text style={styles.titreFormulaire}>Créer un compte</Text>
          <Text style={styles.sousTitreFormulaire}>Rejoignez-nous pour gérer vos rendez-vous.</Text>

          <Text style={styles.label}>Nom complet</Text>
          <View style={styles.inputContainer}>
            <Icon name="user" size={20} color="#999" style={styles.icone} />
            <TextInput
              style={styles.input}
              placeholder="ex: Aboubakry Kane"
              placeholderTextColor="#999"
              value={nom}
              onChangeText={setNom}
            />
          </View>

          <Text style={styles.label}>Adresse Email</Text>
          <View style={styles.inputContainer}>
            <Icon name="mail" size={20} color="#999" style={styles.icone} />
            <TextInput
              style={styles.input}
              placeholder="ex: abou@test.com"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <Text style={styles.label}>Mot de passe</Text>
          <View style={styles.inputContainer}>
            <Icon name="lock" size={20} color="#999" style={styles.icone} />
            <TextInput
              style={styles.input}
              placeholder="Créez un mot de passe sécurisé"
              placeholderTextColor="#999"
              value={motDePasse}
              onChangeText={setMotDePasse}
              secureTextEntry={!voirMotDePasse}
            />
            <TouchableOpacity onPress={() => setVoirMotDePasse(!voirMotDePasse)}>
              <Icon name={voirMotDePasse ? "eye" : "eye-off"} size={20} color="#999" style={styles.iconeDroite} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.bouton} onPress={gererInscription} disabled={chargement}>
            {chargement ? <ActivityIndicator color="#fff" /> : <Text style={styles.texteBouton}>S'inscrire</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.lienConteneur}>
            <Text style={styles.texteLien}>Déjà un compte ? <Text style={styles.texteLienGras}>Se connecter</Text></Text>
          </TouchableOpacity>
        </Animatable.View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flexGrow: 1, backgroundColor: '#E3F2FD', justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 20 },
  logoImage: { width: 100, height: 100, resizeMode: 'contain', marginBottom: 5 },
  // 👇 Style ajouté pour le sous-texte 👇
  logoSousTexte: { fontSize: 16, color: '#1565C0', marginTop: 5, fontWeight: '500' },
  carteFormulaire: { backgroundColor: '#FFF', borderRadius: 25, padding: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 8 },
  titreFormulaire: { fontSize: 24, fontWeight: 'bold', color: '#0D47A1', textAlign: 'center', marginBottom: 5 },
  sousTitreFormulaire: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 25 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8, marginLeft: 4 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 12, marginBottom: 20, paddingHorizontal: 15, borderWidth: 1, borderColor: '#E0E6ED' },
  icone: { marginRight: 10 },
  iconeDroite: { marginLeft: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#333' },
  bouton: { backgroundColor: '#28A745', padding: 16, borderRadius: 30, alignItems: 'center', shadowColor: '#28A745', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5, marginTop: 10 },
  texteBouton: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  lienConteneur: { marginTop: 25, alignItems: 'center' },
  texteLien: { color: '#666', fontSize: 15 },
  texteLienGras: { color: '#28A745', fontWeight: 'bold' },
});

export default InscriptionScreen;
