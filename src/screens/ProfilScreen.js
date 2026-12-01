import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import InvitationConnexionScreen from './InvitationConnexionScreen';

const API_URL = 'http://localhost:5000/api';

const ProfilScreen = ({ navigation }) => {
  const [utilisateur, setUtilisateur] = useState(null);
  const [estConnecte, setEstConnecte] = useState(false);
  const [modeEdition, setModeEdition] = useState(false);
  const [nom, setNom] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [chargement, setChargement] = useState(false);
  const [uploadEnCours, setUploadEnCours] = useState(false);

  useFocusEffect(
    useCallback(() => {
      chargerProfil();
    }, [])
  );

  const chargerProfil = async () => {
    const token = await AsyncStorage.getItem('token');
    if (!token) {
      setEstConnecte(false);
      return;
    }
    setEstConnecte(true);
    const userStr = await AsyncStorage.getItem('utilisateur');
    if (userStr) {
      const user = JSON.parse(userStr);
      setUtilisateur(user);
      setNom(user.nom);
      setPhotoUrl(user.photo_profil || '');
    }
  };

  const choisirImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });

    if (result.didCancel) return;
    if (result.errorCode) {
      Alert.alert('Erreur', 'Impossible d\'ouvrir la galerie.');
      return;
    }

    const asset = result.assets[0];
    setUploadEnCours(true);

    try {
      // 👇 Utilisation de fetch au lieu d'Axios pour éviter les conflits de headers 👇
      const formData = new FormData();
      formData.append('image', {
        uri: asset.uri,
        type: asset.type || 'image/jpeg',
        name: asset.fileName || `photo_${Date.now()}.jpg`,
      });

      const reponse = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData,
        // 👇 On ne met PAS de Content-Type dans les headers. fetch le fera automatiquement. 👇
      });

      if (!reponse.ok) {
        const text = await reponse.text();
        console.log('Erreur serveur:', text);
        throw new Error('Erreur lors de l\'upload');
      }

      const data = await reponse.json();
      setPhotoUrl(data.imageUrl);
      
      const userMisAJour = { ...utilisateur, photo_profil: data.imageUrl };
      setUtilisateur(userMisAJour);

      Alert.alert('Succès', 'Photo téléchargée avec succès !');
    } catch (erreur) {
      console.log("Erreur complète:", erreur);
      Alert.alert('Erreur', 'Impossible de télécharger la photo.');
    } finally {
      setUploadEnCours(false);
    }
  };

  const gererMiseAJour = async () => {
    if (!nom.trim()) {
      Alert.alert('Erreur', 'Le nom ne peut pas être vide.');
      return;
    }
    setChargement(true);
    try {
      const userMisAJour = { ...utilisateur, nom: nom, photo_profil: photoUrl };
      await AsyncStorage.setItem('utilisateur', JSON.stringify(userMisAJour));
      setUtilisateur(userMisAJour);
      setModeEdition(false);
      Alert.alert('Succès', 'Profil mis à jour avec succès !');
    } catch (erreur) {
      Alert.alert('Erreur', 'Impossible de mettre à jour le profil.');
    } finally {
      setChargement(false);
    }
  };

  const gererDeconnexion = () => {
    Alert.alert('Déconnexion', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Oui, me déconnecter', style: 'destructive', onPress: async () => {
          await AsyncStorage.removeItem('token');
          await AsyncStorage.removeItem('utilisateur');
          navigation.replace('Accueil');
      }}
    ]);
  };

  if (!estConnecte) {
    return <InvitationConnexionScreen navigation={navigation} message="Connectez-vous pour accéder à votre profil." />;
  }

  if (!utilisateur) return null;

  return (
    <ScrollView style={styles.conteneur}>
      <View style={styles.entete}>
        {utilisateur.photo_profil ? (
          <Image source={{ uri: utilisateur.photo_profil }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.texteAvatar}>{utilisateur.nom.charAt(0).toUpperCase()}</Text>
          </View>
        )}
        <Text style={styles.nomAffiche}>{utilisateur.nom}</Text>
        <Text style={styles.email}>{utilisateur.email}</Text>
      </View>

      {!modeEdition ? (
        <View style={styles.sectionLecture}>
          <View style={styles.infoLigne}>
            <Icon name="account-outline" size={20} color="#666" />
            <Text style={styles.infoTexte}>{utilisateur.nom}</Text>
          </View>
          <View style={styles.infoLigne}>
            <Icon name="email-outline" size={20} color="#666" />
            <Text style={styles.infoTexte}>{utilisateur.email}</Text>
          </View>
          
          <TouchableOpacity style={styles.boutonModifier} onPress={() => setModeEdition(true)}>
            <Text style={styles.texteBoutonModifier}>Modifier mes informations</Text>
            <Icon name="pencil" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.sectionEdition}>
          <Text style={styles.sectionTitre}>Modifier mes informations</Text>

          <Text style={styles.label}>Nom complet</Text>
          <View style={styles.inputContainer}>
            <Icon name="account" size={20} color="#999" style={styles.inputIcone} />
            <TextInput style={styles.input} value={nom} onChangeText={setNom} placeholder="Votre nom" />
          </View>

          <Text style={styles.label}>Photo de profil</Text>
          <TouchableOpacity style={styles.boutonGalerieNeutre} onPress={choisirImage} disabled={uploadEnCours}>
            {uploadEnCours ? (
              <ActivityIndicator color="#007BFF" />
            ) : (
              <>
                <Icon name="image" size={24} color="#007BFF" />
                <Text style={styles.texteBoutonGalerieNeutre}>Choisir depuis la galerie</Text>
              </>
            )}
          </TouchableOpacity>

          <Text style={styles.label}>Adresse Email</Text>
          <View style={[styles.inputContainer, styles.inputDesactive]}>
            <Icon name="email" size={20} color="#999" style={styles.inputIcone} />
            <TextInput style={styles.input} value={utilisateur.email} editable={false} />
          </View>

          <View style={styles.boutonsEdition}>
            <TouchableOpacity style={styles.boutonAnnulerEdition} onPress={() => setModeEdition(false)}>
              <Text style={styles.texteAnnulerEdition}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.boutonSauvegarder} onPress={gererMiseAJour} disabled={chargement || uploadEnCours}>
              {chargement ? <ActivityIndicator color="#fff" /> : <Text style={styles.texteBoutonSauvegarder}>Enregistrer</Text>}
            </TouchableOpacity>
          </View>
        </View>
      )}

      <TouchableOpacity style={styles.boutonDeconnexion} onPress={gererDeconnexion}>
        <Text style={styles.texteDeconnexion}>Se déconnecter</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#F8F9FB' },
  entete: { alignItems: 'center', paddingVertical: 30, backgroundColor: '#FFF', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  avatar: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#007BFF', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 4, borderColor: '#E0E6ED' },
  avatarImage: { width: 110, height: 110, borderRadius: 55, marginBottom: 15, borderWidth: 4, borderColor: '#E0E6ED' },
  texteAvatar: { fontSize: 45, color: '#FFF', fontWeight: 'bold' },
  nomAffiche: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  email: { fontSize: 15, color: '#666', marginTop: 5 },
  sectionLecture: { padding: 20, backgroundColor: '#FFF', margin: 20, borderRadius: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  infoLigne: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', paddingBottom: 15 },
  infoTexte: { fontSize: 16, color: '#333', marginLeft: 15 },
  boutonModifier: { flexDirection: 'row', backgroundColor: '#007BFF', padding: 15, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  texteBoutonModifier: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginRight: 10 },
  sectionEdition: { padding: 20, backgroundColor: '#FFF', margin: 20, borderRadius: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  sectionTitre: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFC', paddingHorizontal: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#E0E6ED' },
  inputIcone: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#333' },
  inputDesactive: { backgroundColor: '#E0E6ED' },
  boutonGalerieNeutre: { flexDirection: 'row', backgroundColor: '#F9FAFC', padding: 15, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#E0E6ED' },
  texteBoutonGalerieNeutre: { color: '#007BFF', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  boutonsEdition: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  boutonAnnulerEdition: { flex: 1, backgroundColor: '#F0F0F0', padding: 15, borderRadius: 12, alignItems: 'center', marginRight: 10 },
  texteAnnulerEdition: { color: '#666', fontWeight: 'bold' },
  boutonSauvegarder: { flex: 1, backgroundColor: '#007BFF', padding: 15, borderRadius: 12, alignItems: 'center' },
  texteBoutonSauvegarder: { color: '#FFF', fontWeight: 'bold' },
  boutonDeconnexion: { marginHorizontal: 20, marginBottom: 40, padding: 15, borderRadius: 12, alignItems: 'center', backgroundColor: '#FFEBEE' },
  texteDeconnexion: { color: '#D32F2F', fontSize: 16, fontWeight: 'bold' },
});

export default ProfilScreen;
