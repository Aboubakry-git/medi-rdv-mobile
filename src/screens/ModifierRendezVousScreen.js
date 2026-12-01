import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../api/config';
import SelecteurDateHeure from '../components/SelecteurDateHeure';
import { getIconeSpecialite } from '../utils/specialites';

const ModifierRendezVousScreen = ({ route, navigation }) => {
  const { rendezVous } = route.params;

  const specialiteInitiale = rendezVous.service.split(' - ')[0];
  const typeConsultation = rendezVous.service.split(' - ')[1] || 'Consultation';
  
  const [date, setDate] = useState(rendezVous.date_rdv.split('T')[0]);
  const [heure, setHeure] = useState(rendezVous.heure_rdv.substring(0, 5));
  const [chargement, setChargement] = useState(false);

  const iconeSpecialite = getIconeSpecialite(specialiteInitiale);

  const gererModification = async () => {
    if (!date || !heure) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    const heureFormatee = heure.length === 5 ? `${heure}:00` : heure;
    const nouveauService = `${specialiteInitiale} - ${typeConsultation}`;

    setChargement(true);
    try {
      await api.put(`/rendezvous/${rendezVous.id}`, {
        service: nouveauService,
        date_rdv: date,
        heure_rdv: heureFormatee,
        statut: rendezVous.statut
      });

      Alert.alert('Succès', 'Rendez-vous modifié !');
      navigation.goBack();
    } catch (erreur) {
      const message = erreur.response?.data?.message || 'Erreur lors de la modification.';
      Alert.alert('Erreur', message);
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
        <Text style={styles.titreHeader}>Modifier le RDV</Text>
      </View>

      <View style={styles.carteFormulaire}>
        <Text style={styles.label}>Spécialité médicale</Text>
        <View style={styles.inputLectureSeule}>
          <View style={styles.iconeSpecialiteContainer}>
            <Icon name={iconeSpecialite.nom} size={20} color="#007BFF" />
          </View>
          <Text style={styles.texteSpecialite}>{specialiteInitiale}</Text>
        </View>

        <SelecteurDateHeure date={date} setDate={setDate} heure={heure} setHeure={setHeure} />

        <TouchableOpacity style={styles.boutonEnregistrer} onPress={gererModification} disabled={chargement}>
          {chargement ? <ActivityIndicator color="#fff" /> : <Text style={styles.texteBouton}>Enregistrer les modifications</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.retour}>Retour</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#E3F2FD', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 20 },
  titreHeader: { fontSize: 22, fontWeight: 'bold', color: '#0D47A1', marginLeft: 15 },
  carteFormulaire: { backgroundColor: '#FFF', padding: 20, borderRadius: 25, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 15, elevation: 8 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  inputLectureSeule: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 12, marginBottom: 20, padding: 15, borderWidth: 1, borderColor: '#E0E6ED' },
  iconeSpecialiteContainer: { backgroundColor: '#E3F2FD', padding: 8, borderRadius: 10, marginRight: 10 },
  texteSpecialite: { fontSize: 16, color: '#333', fontWeight: '500' },
  boutonEnregistrer: { backgroundColor: '#007BFF', padding: 16, borderRadius: 30, alignItems: 'center', marginTop: 10, shadowColor: '#007BFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
  texteBouton: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  retour: { color: '#666', textAlign: 'center', marginTop: 20, fontSize: 16, fontWeight: '600' },
});

export default ModifierRendezVousScreen;
