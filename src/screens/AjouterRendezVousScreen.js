import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../api/config';
import SelecteurDateHeure from '../components/SelecteurDateHeure';
import { programmerRappel } from '../utils/notification';

const TYPES_CONSULTATION = [
  { id: 'Consultation', icone: 'stethoscope' },
  { id: 'Suivi', icone: 'folder-outline' },
  { id: 'Urgence', icone: 'ambulance' },
  { id: 'Examen', icone: 'clipboard-text-outline' },
];

const AjouterRendezVousScreen = ({ route, navigation }) => {
  const { medecin } = route.params;
  const [typeConsultation, setTypeConsultation] = useState('Consultation');
  const [date, setDate] = useState('');
  const [heure, setHeure] = useState('');
  const [chargement, setChargement] = useState(false);

  const gererAjout = async () => {
    if (!date || !heure) {
      Alert.alert('Erreur', 'Veuillez choisir une date et une heure.');
      return;
    }

    const token = await AsyncStorage.getItem('token');
    if (!token) {
      Alert.alert(
        'Connexion requise',
        'Vous devez être connecté pour confirmer votre rendez-vous.',
        [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Se connecter', onPress: () => navigation.navigate('Connexion') }
        ]
      );
      return;
    }

    const heureFormatee = heure.length === 5 ? `${heure}:00` : heure;
    const service = `${medecin.specialite} - ${typeConsultation}`;

    setChargement(true);
    try {
      await api.post('/rendezvous', { service, date_rdv: date, heure_rdv: heureFormatee });
      await programmerRappel(service, date, heureFormatee);
      Alert.alert('Succès', 'Votre rendez-vous a été enregistré avec succès !');
      navigation.navigate('Accueil');
    } catch (erreur) {
      Alert.alert('Erreur', 'Impossible de prendre le rendez-vous.');
    } finally {
      setChargement(false);
    }
  };

  return (
    <ScrollView style={styles.conteneur} contentContainerStyle={{ paddingBottom: 50 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.titreHeader}>Prendre rendez-vous</Text>
      </View>

      <Text style={styles.sousTitre}>Prendre RDV avec</Text>

      <View style={styles.carteMedecin}>
        <Image source={{ uri: medecin.photo }} style={styles.photoMedecin} />
        <View style={styles.infoMedecin}>
          <Text style={styles.nomMedecin}>{medecin.nom}</Text>
          <View style={styles.specialiteBadge}>
            <Text style={styles.specialiteTexte}>{medecin.specialite}</Text>
          </View>
        </View>
      </View>

      <View style={styles.carteFormulaire}>
        <Text style={styles.label}>Type de consultation</Text>
        <View style={styles.typesConteneur}>
          {TYPES_CONSULTATION.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.typeBouton,
                typeConsultation === type.id && styles.typeBoutonActif
              ]}
              onPress={() => setTypeConsultation(type.id)}
            >
              <View style={styles.typeIconeContainer}>
                <Icon name={type.icone} size={20} color={typeConsultation === type.id ? '#007BFF' : '#555'} />
              </View>
              <Text style={[
                styles.typeTexte,
                typeConsultation === type.id && styles.typeTexteActif
              ]}>
                {type.id}
              </Text>
              {typeConsultation === type.id && (
                <Icon name="check-circle" size={18} color="#007BFF" style={styles.checkIcone} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <SelecteurDateHeure date={date} setDate={setDate} heure={heure} setHeure={setHeure} />

        <TouchableOpacity style={styles.bouton} onPress={gererAjout} disabled={chargement}>
          {chargement ? <ActivityIndicator color="#fff" /> : <Text style={styles.texteBouton}>Confirmer le rendez-vous</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#E3F2FD', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 20 },
  titreHeader: { fontSize: 22, fontWeight: 'bold', color: '#0D47A1', marginLeft: 15 },
  sousTitre: { fontSize: 16, color: '#555', marginBottom: 10 },
  carteMedecin: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 20, alignItems: 'center', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  photoMedecin: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  infoMedecin: { flex: 1 },
  nomMedecin: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  specialiteBadge: { backgroundColor: '#E3F2FD', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginTop: 5 },
  specialiteTexte: { fontSize: 12, color: '#007BFF', fontWeight: 'bold' },
  carteFormulaire: { backgroundColor: '#FFF', padding: 20, borderRadius: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 8 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  typesConteneur: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  typeBouton: { width: '48%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E0E6ED', borderRadius: 12, padding: 12, marginBottom: 12, position: 'relative' },
  typeBoutonActif: { borderColor: '#007BFF', backgroundColor: '#F0F7FF', borderWidth: 2 },
  typeIconeContainer: { marginRight: 8 },
  typeTexte: { fontSize: 14, fontWeight: '600', color: '#555' },
  typeTexteActif: { color: '#007BFF' },
  checkIcone: { position: 'absolute', top: -8, right: -8 },
  bouton: { backgroundColor: '#007BFF', padding: 16, borderRadius: 30, alignItems: 'center', marginTop: 10, shadowColor: '#007BFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
  texteBouton: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});

export default AjouterRendezVousScreen;
