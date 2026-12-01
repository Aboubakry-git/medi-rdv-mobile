import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/Feather'; // 👈 Import des icônes
import api from '../api/config';

const ConnexionScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [chargement, setChargement] = useState(false);
  const [voirMotDePasse, setVoirMotDePasse] = useState(false);

  const gererConnexion = async () => {
    if (!email || !motDePasse) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    setChargement(true);
    try {
      const reponse = await api.post('/auth/connexion', {
        email: email,
        mot_de_passe: motDePasse,
      });

      await AsyncStorage.setItem('token', reponse.data.token);
      await AsyncStorage.setItem('utilisateur', JSON.stringify(reponse.data.utilisateur));

      navigation.replace('Accueil');
    } catch (erreur) {
      const message = erreur.response?.data?.message || 'Erreur de connexion au serveur.';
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
          {/* 👇 Le texte "MediRDV" a été retiré ici 👇 */}
          <Text style={styles.logoSousTexte}>Votre santé, simplifiée.</Text>
        </Animatable.View>

        <Animatable.View animation="fadeInUp" duration={1200} style={styles.carteFormulaire}>
          <Text style={styles.titreFormulaire}>Connexion</Text>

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
              placeholder="Saisissez votre mot de passe"
              placeholderTextColor="#999"
              value={motDePasse}
              onChangeText={setMotDePasse}
              secureTextEntry={!voirMotDePasse}
            />
            <TouchableOpacity onPress={() => setVoirMotDePasse(!voirMotDePasse)}>
              <Icon name={voirMotDePasse ? "eye" : "eye-off"} size={20} color="#999" style={styles.iconeDroite} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.motDePasseOublie}>
            <Text style={styles.texteOublie}>Mot de passe oublié ?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bouton} onPress={gererConnexion} disabled={chargement}>
            {chargement ? <ActivityIndicator color="#fff" /> : <Text style={styles.texteBouton}>Se connecter</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Inscription')} style={styles.lienConteneur}>
            <Text style={styles.texteLien}>Pas encore de compte ? <Text style={styles.texteLienGras}>S'inscrire</Text></Text>
          </TouchableOpacity>
        </Animatable.View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flexGrow: 1, backgroundColor: '#E3F2FD', justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 30 },
  logoImage: { width: 120, height: 120, resizeMode: 'contain', marginBottom: 5 },
  logoSousTexte: { fontSize: 16, color: '#1565C0', marginTop: 5, fontWeight: '500' },
  carteFormulaire: { backgroundColor: '#FFF', borderRadius: 25, padding: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 8 },
  titreFormulaire: { fontSize: 24, fontWeight: 'bold', color: '#0D47A1', textAlign: 'center', marginBottom: 25 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8, marginLeft: 4 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 12, marginBottom: 20, paddingHorizontal: 15, borderWidth: 1, borderColor: '#E0E6ED' },
  icone: { marginRight: 10 },
  iconeDroite: { marginLeft: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#333' },
  motDePasseOublie: { alignSelf: 'flex-end', marginBottom: 20 },
  texteOublie: { color: '#007BFF', fontSize: 14, fontWeight: '600' },
  bouton: { backgroundColor: '#007BFF', padding: 16, borderRadius: 30, alignItems: 'center', shadowColor: '#007BFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
  texteBouton: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  lienConteneur: { marginTop: 25, alignItems: 'center' },
  texteLien: { color: '#666', fontSize: 15 },
  texteLienGras: { color: '#007BFF', fontWeight: 'bold' },
});

export default ConnexionScreen;
