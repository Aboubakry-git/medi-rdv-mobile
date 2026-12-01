import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import api from '../api/config';
import { getIconeSpecialite } from '../utils/specialites';

const ListeMedecinsScreen = ({ route, navigation }) => {
  const { specialite } = route.params;
  const [medecins, setMedecins] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    const chargerMedecins = async () => {
      try {
        const reponse = await api.get('/medecins');
        // On filtre les médecins par la spécialité passée en paramètre
        const filtres = reponse.data.filter(m => m.specialite === specialite);
        setMedecins(filtres);
      } catch (erreur) {
        console.log(erreur);
      } finally {
        setChargement(false);
      }
    };
    chargerMedecins();
  }, [specialite]);

  if (chargement) return <View style={styles.center}><ActivityIndicator size="large" color="#007BFF" /></View>;

  return (
    <View style={styles.conteneur}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.titreHeader}>Médecins en {specialite}</Text>
      </View>

      {medecins.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.aucunResultat}>Aucun médecin trouvé pour cette spécialité.</Text>
        </View>
      ) : (
        <FlatList
          data={medecins}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.carteMedecin}
              onPress={() => navigation.navigate('DetailMedecin', { medecin: item })}
            >
              <Image source={{ uri: item.photo }} style={styles.photoMedecin} />
              <View style={styles.infoMedecin}>
                <Text style={styles.nomMedecin}>{item.nom}</Text>
                <Text style={styles.specialiteMedecin}>{item.specialite}</Text>
                <Text style={styles.adresseMedecin}>📍 {item.adresse}</Text>
              </View>
              <TouchableOpacity 
                style={styles.boutonPrendreRdv}
                onPress={() => navigation.navigate('DetailMedecin', { medecin: item })}
              >
                <Text style={styles.texteBoutonRdv}>Prendre RDV</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#F8F9FB', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 20 },
  titreHeader: { fontSize: 22, fontWeight: 'bold', color: '#0D47A1', marginLeft: 15 },
  aucunResultat: { fontSize: 16, color: '#999', fontStyle: 'italic' },
  carteMedecin: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  photoMedecin: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  infoMedecin: { flex: 1 },
  nomMedecin: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  specialiteMedecin: { fontSize: 13, color: '#007BFF', fontWeight: '600', marginTop: 2 },
  adresseMedecin: { fontSize: 12, color: '#888', marginTop: 5 },
  boutonPrendreRdv: { backgroundColor: '#E3F2FD', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10 },
  texteBoutonRdv: { color: '#007BFF', fontWeight: 'bold', fontSize: 12 },
});

export default ListeMedecinsScreen;
