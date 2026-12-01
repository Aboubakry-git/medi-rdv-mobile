import React, { useState, useCallback, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../api/config';

const SPECIALITES = [
  { nom: 'Cardiologie', icone: 'heart-pulse' },
  { nom: 'Médecine Générale', icone: 'stethoscope' },
  { nom: 'Pneumologie', icone: 'lungs' },
  { nom: 'Dentisterie', icone: 'tooth' },
  { nom: 'Pédiatrie', icone: 'baby-face' },
  { nom: 'Gynécologie', icone: 'human-pregnant' },
  { nom: 'Ophtalmologie', icone: 'eye' },
  { nom: 'Dermatologie', icone: 'face-woman' },
];

const normaliserTexte = (texte) => {
  if (!texte) return '';
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

const AccueilPublicScreen = ({ navigation }) => {
  const [medecins, setMedecins] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [prochainRdv, setProchainRdv] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [afficherToutesSpecialites, setAfficherToutesSpecialites] = useState(false);
  const searchInputRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      const chargerDonnees = async () => {
        try {
          const reponseMedecins = await api.get('/medecins');
          setMedecins(reponseMedecins.data);

          const token = await AsyncStorage.getItem('token');
          if (token) {
            const reponseRdv = await api.get('/rendezvous');
            setProchainRdv(reponseRdv.data.length > 0 ? reponseRdv.data[0] : null);
          } else {
            setProchainRdv(null);
          }
        } catch (erreur) {
          console.log(erreur);
        } finally {
          setChargement(false);
        }
      };
      chargerDonnees();
    }, [])
  );

  const medecinsFiltres = medecins.filter(m => {
    const rechercheNettoyee = normaliserTexte(recherche.trim());
    const nom = normaliserTexte(m.nom);
    const specialite = normaliserTexte(m.specialite);
    return nom.includes(rechercheNettoyee) || specialite.includes(rechercheNettoyee);
  });

  const focusRecherche = () => {
    if (searchInputRef.current) searchInputRef.current.focus();
  };

  if (chargement) return <View style={styles.center}><ActivityIndicator size="large" color="#007BFF" /></View>;

  const afficherRecherche = recherche.trim().length > 0;
  const specialitesAAfficher = afficherToutesSpecialites ? SPECIALITES : SPECIALITES.slice(0, 4);

  return (
    <ScrollView style={styles.conteneur} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
      
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoSmall} />
        <View>
          <Text style={styles.logoTexte}>MediRDV</Text>
          <Text style={styles.logoSousTexte}>Votre santé, simplifiée.</Text>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#999" style={styles.searchIcone} />
        <TextInput
          ref={searchInputRef}
          style={styles.searchInput}
          placeholder="Rechercher un médecin par nom ou spécialité..."
          placeholderTextColor="#999"
          value={recherche}
          onChangeText={setRecherche}
        />
        {recherche.length > 0 && (
          <TouchableOpacity onPress={() => setRecherche('')}>
            <Icon name="close" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.banniere}>
        <View style={styles.banniereContent}>
          <Text style={styles.banniereTitre}>Bonjour !</Text>
          <Text style={styles.banniereTexte}>Prenez facilement vos rendez-vous médicaux.</Text>
          <TouchableOpacity style={styles.banniereBouton} onPress={focusRecherche}>
            <Text style={styles.banniereBoutonTexte}>Rechercher →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.stethoContainer}>
          <Icon name="stethoscope" size={90} color="#007BFF" />
        </View>
      </View>

      {afficherRecherche ? (
        <View style={{ marginBottom: 30 }}>
          <Text style={styles.titreSection}>Résultats pour « {recherche} » ({medecinsFiltres.length} médecins trouvés)</Text>
          {medecinsFiltres.length === 0 ? (
            <Text style={styles.aucunResultat}>Aucun médecin trouvé.</Text>
          ) : (
            medecinsFiltres.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.carteMedecin}
                onPress={() => navigation.navigate('DetailMedecin', { medecin: item })}
              >
                <Image source={{ uri: item.photo }} style={styles.photoMedecin} />
                <View style={styles.infoMedecin}>
                  <Text style={styles.nomMedecin}>{item.nom}</Text>
                  <Text style={styles.specialiteMedecin}>{item.specialite}</Text>
                  <View style={styles.adresseContainer}>
                    <Icon name="map-marker" size={14} color="#888" />
                    <Text style={styles.adresseMedecin}>{item.adresse}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.boutonPrendreRdv} onPress={() => navigation.navigate('DetailMedecin', { medecin: item })}>
                  <Text style={styles.texteBoutonRdv}>Prendre RDV</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
        </View>
      ) : (
        <>
          {prochainRdv && (
            <View style={styles.sectionProchainRdv}>
              <View style={styles.prochainRdvHeader}>
                <Text style={styles.titreSection}>Prochain rendez-vous</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Mes RDV')}>
                  <Text style={styles.voirTout}>Voir tout →</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.carteRdv}>
                <Text style={styles.rdvService}>{prochainRdv.service}</Text>
                <View style={styles.rdvDateContainer}>
                  <Icon name="calendar" size={16} color="#555" />
                  <Text style={styles.rdvDate}>{prochainRdv.date_rdv.split('T')[0]} à {prochainRdv.heure_rdv.substring(0, 5)}</Text>
                </View>
              </View>
            </View>
          )}

          <View style={styles.sectionHeader}>
            {/* 👇 SECTION CORRIGÉE POUR L'ÉTOILE 👇 */}
            <View style={styles.titreAvecIcone}>
              <Icon name="star" size={18} color="#FFC107" style={{ marginRight: 5 }} />
              <Text style={styles.titreSectionSansMargin}>Spécialités populaires</Text>
            </View>
            {/* 👆 FIN DE LA CORRECTION 👆 */}
            <TouchableOpacity onPress={() => setAfficherToutesSpecialites(!afficherToutesSpecialites)}>
              <Text style={styles.voirTout}>{afficherToutesSpecialites ? 'Voir moins' : 'Voir tout →'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.specialitesContainer}>
            {specialitesAAfficher.map((item) => (
              <TouchableOpacity 
                key={item.nom} 
                style={styles.specialiteItem} 
                onPress={() => navigation.navigate('ListeMedecins', { specialite: item.nom })}
              >
                <View style={styles.specialiteIconeContainer}>
                  <Icon name={item.icone} size={30} color="#007BFF" />
                </View>
                <Text style={styles.specialiteTexte}>{item.nom}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#F8F9FB', paddingHorizontal: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 40, marginBottom: 20 },
  logoSmall: { width: 40, height: 40, resizeMode: 'contain', marginRight: 10 },
  logoTexte: { fontSize: 22, fontWeight: 'bold', color: '#007BFF' },
  logoSousTexte: { fontSize: 12, color: '#666' },
  searchContainer: { backgroundColor: '#FFF', borderRadius: 25, paddingHorizontal: 15, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  searchIcone: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 15, color: '#333' },
  banniere: { backgroundColor: '#E3F2FD', borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 25, justifyContent: 'space-between' },
  banniereContent: { flex: 1, paddingRight: 10 },
  banniereTitre: { fontSize: 24, fontWeight: 'bold', color: '#0D47A1', marginBottom: 5 },
  banniereTexte: { fontSize: 14, color: '#1565C0', marginBottom: 15 },
  banniereBouton: { backgroundColor: '#007BFF', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, alignSelf: 'flex-start' },
  banniereBoutonTexte: { color: '#FFF', fontWeight: 'bold' },
  stethoContainer: { width: 90, height: 90, justifyContent: 'center', alignItems: 'center' },
  sectionProchainRdv: { marginBottom: 25 },
  prochainRdvHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  
  // 👇 STYLES DE L'ÉTOILE ET DU TITRE CORRIGÉS 👇
  titreAvecIcone: { flexDirection: 'row', alignItems: 'center' },
  titreSectionSansMargin: { fontSize: 18, fontWeight: 'bold', color: '#333' }, 
  
  voirTout: { color: '#007BFF', fontWeight: 'bold', fontSize: 14 },
  carteRdv: { backgroundColor: '#FFF', borderRadius: 15, padding: 15, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  rdvService: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  rdvDateContainer: { flexDirection: 'row', alignItems: 'center' },
  rdvDate: { fontSize: 14, color: '#555', marginLeft: 5 },
  titreSection: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  specialitesContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 },
  specialiteItem: { alignItems: 'center', width: '23%', marginBottom: 15 },
  specialiteIconeContainer: { backgroundColor: '#E3F2FD', width: 60, height: 60, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  specialiteTexte: { fontSize: 11, textAlign: 'center', color: '#555', fontWeight: '500' },
  aucunResultat: { fontSize: 14, color: '#999', fontStyle: 'italic', textAlign: 'center', marginTop: 10 },
  carteMedecin: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  photoMedecin: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  infoMedecin: { flex: 1 },
  nomMedecin: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  specialiteMedecin: { fontSize: 13, color: '#007BFF', fontWeight: '600', marginTop: 2 },
  adresseContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  adresseMedecin: { fontSize: 12, color: '#888', marginLeft: 4 },
  boutonPrendreRdv: { backgroundColor: '#E3F2FD', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10 },
  texteBoutonRdv: { color: '#007BFF', fontWeight: 'bold', fontSize: 12 },
});

export default AccueilPublicScreen;
