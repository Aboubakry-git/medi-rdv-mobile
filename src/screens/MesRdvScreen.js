import React, { useState, useCallback } from 'react';
import { View, Text, SectionList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../api/config';
import InvitationConnexionScreen from './InvitationConnexionScreen';
import { getIconeSpecialite } from '../utils/specialites';

const MesRdvScreen = ({ navigation }) => {
  const [rendezVous, setRendezVous] = useState([]);
  const [historique, setHistorique] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [estConnecte, setEstConnecte] = useState(false);

  useFocusEffect(
    useCallback(() => {
      chargerDonnees();
    }, [])
  );

  const chargerDonnees = async () => {
    const token = await AsyncStorage.getItem('token');
    if (!token) {
      setEstConnecte(false);
      setChargement(false);
      return;
    }
    setEstConnecte(true);

    try {
      const [reponseRdv, reponseHisto] = await Promise.all([
        api.get('/rendezvous'),
        api.get('/rendezvous/historique')
      ]);
      setRendezVous(reponseRdv.data);
      setHistorique(reponseHisto.data);
    } catch (erreur) {
      console.log(erreur);
    } finally {
      setChargement(false);
    }
  };

  const gererAnnulation = (id) => {
    Alert.alert(
      'Annuler le rendez-vous',
      'Voulez-vous vraiment annuler ce rendez-vous ?',
      [
        { text: 'Non', style: 'cancel' },
        { 
          text: 'Oui, annuler', 
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/rendezvous/${id}`);
              Alert.alert('Succès', 'Rendez-vous annulé.');
              chargerDonnees();
            } catch (erreur) {
              Alert.alert('Erreur', 'Impossible d\'annuler le rendez-vous.');
            }
          }
        }
      ]
    );
  };

  const afficherRendezVous = ({ item }) => {
    const specialite = item.service.split(' - ')[0];
    const icone = getIconeSpecialite(specialite);

    return (
      <View style={styles.carte}>
        <View style={styles.carteEntete}>
          <View style={styles.serviceContainer}>
            <View style={styles.iconeContainer}>
              <Icon name={icone.nom} size={20} color="#007BFF" />
            </View>
            <Text style={styles.service}>{item.service}</Text>
          </View>
          <Text style={[styles.statut, item.statut === 'confirme' ? styles.statutConfirme : styles.statutAttente]}>{item.statut}</Text>
        </View>
        <View style={styles.dateHeureContainer}>
          <Icon name="calendar" size={16} color="#555" />
          <Text style={styles.dateHeure}>{item.date_rdv.split('T')[0]}</Text>
          <Icon name="clock-outline" size={16} color="#555" style={{ marginLeft: 15 }} />
          <Text style={styles.dateHeure}>{item.heure_rdv.substring(0, 5)}</Text>
        </View>
        
        <View style={styles.boutonsContainer}>
          <TouchableOpacity style={styles.boutonModifier} onPress={() => navigation.navigate('ModifierRendezVous', { rendezVous: item })}>
            <Text style={styles.texteBoutonModifier}>Modifier</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.boutonAnnuler} onPress={() => gererAnnulation(item.id)}>
            <Text style={styles.texteBoutonAnnuler}>Annuler</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const afficherHistorique = ({ item }) => {
    const specialite = item.service.split(' - ')[0];
    const icone = getIconeSpecialite(specialite);

    return (
      <View style={[styles.carte, styles.carteHistorique]}>
        <View style={styles.carteEntete}>
          <View style={styles.serviceContainer}>
            <View style={[styles.iconeContainer, { backgroundColor: '#F0F0F0' }]}>
              <Icon name={icone.nom} size={20} color="#999" />
            </View>
            <Text style={[styles.service, styles.texteBarre]}>{item.service}</Text>
          </View>
          <Text style={[styles.statut, item.statut === 'annule' ? styles.statutAnnule : styles.statutPasse]}>
            {item.statut === 'annule' ? 'ANNULÉ' : 'PASSÉ'}
          </Text>
        </View>
        <View style={styles.dateHeureContainer}>
          <Icon name="calendar" size={16} color="#555" />
          <Text style={styles.dateHeure}>{item.date_rdv.split('T')[0]}</Text>
          <Icon name="clock-outline" size={16} color="#555" style={{ marginLeft: 15 }} />
          <Text style={styles.dateHeure}>{item.heure_rdv.substring(0, 5)}</Text>
        </View>
      </View>
    );
  };

  if (chargement) return <View style={styles.center}><ActivityIndicator size="large" color="#007BFF" /></View>;

  if (!estConnecte) {
    return <InvitationConnexionScreen navigation={navigation} message="Connectez-vous pour voir vos rendez-vous médicaux." />;
  }

  const estVide = rendezVous.length === 0 && historique.length === 0;

  return (
    <View style={styles.conteneur}>
      <View style={styles.header}>
        <Text style={styles.titrePage}>Mes rendez-vous</Text>
        <TouchableOpacity style={styles.boutonAjout} onPress={() => navigation.navigate('Accueil')}>
          <Icon name="plus" size={24} color="#007BFF" />
        </TouchableOpacity>
      </View>

      {estVide ? (
        <View style={styles.emptyConteneur}>
          <Icon name="calendar-blank" size={80} color="#CCC" />
          <Text style={styles.emptyTitre}>Aucun rendez-vous</Text>
          <Text style={styles.emptyTexte}>Vous n'avez pas encore de rendez-vous.</Text>
        </View>
      ) : (
        <SectionList
          sections={[
            { title: 'À venir', data: rendezVous, renderItem: afficherRendezVous, vide: 'Aucun rendez-vous à venir.' },
            { title: 'Historique', data: historique, renderItem: afficherHistorique, vide: 'Aucun historique.' }
          ]}
          keyExtractor={(item) => item.id.toString()}
          renderSectionHeader={({ section: { title } }) => <Text style={styles.titreSection}>{title}</Text>}
          renderItem={({ item, section }) => section.renderItem({ item })}
          renderSectionFooter={({ section }) => section.data.length === 0 ? <Text style={styles.texteVideSection}>{section.vide}</Text> : null}
          contentContainerStyle={{ paddingBottom: 100 }}
          stickySectionHeadersEnabled={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#F8F9FB', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, marginBottom: 20 },
  titrePage: { fontSize: 28, fontWeight: 'bold', color: '#0D47A1' },
  boutonAjout: { backgroundColor: '#E3F2FD', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  emptyConteneur: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyTitre: { fontSize: 24, fontWeight: 'bold', color: '#333', marginTop: 20, marginBottom: 10 },
  emptyTexte: { fontSize: 16, color: '#666', textAlign: 'center' },
  titreSection: { fontSize: 20, fontWeight: 'bold', color: '#333', marginTop: 15, marginBottom: 10 },
  carte: { backgroundColor: '#FFF', padding: 15, borderRadius: 20, marginBottom: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  carteHistorique: { opacity: 0.7 },
  texteBarre: { textDecorationLine: 'line-through', color: '#999' },
  carteEntete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  serviceContainer: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconeContainer: { backgroundColor: '#E3F2FD', padding: 8, borderRadius: 10, marginRight: 10 },
  service: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1 },
  statut: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  statutConfirme: { backgroundColor: '#E8F5E9', color: '#2E7D32' },
  statutAttente: { backgroundColor: '#FFF3E0', color: '#E65100' },
  statutAnnule: { backgroundColor: '#FFEBEE', color: '#D32F2F' },
  statutPasse: { backgroundColor: '#E0E0E0', color: '#666' },
  dateHeureContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  dateHeure: { fontSize: 14, color: '#555', marginLeft: 5 },
  boutonsContainer: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F0F0F0', paddingTop: 15 },
  boutonModifier: { flex: 1, backgroundColor: '#E3F2FD', paddingVertical: 10, borderRadius: 10, alignItems: 'center', marginRight: 10 },
  texteBoutonModifier: { color: '#007BFF', fontWeight: 'bold' },
  boutonAnnuler: { flex: 1, borderWidth: 1, borderColor: '#E0E6ED', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  texteBoutonAnnuler: { color: '#555', fontWeight: 'bold' },
  texteVideSection: { fontSize: 14, color: '#999', fontStyle: 'italic', marginBottom: 15 },
});

export default MesRdvScreen;
