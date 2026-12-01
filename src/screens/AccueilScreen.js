import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, TouchableOpacity, StyleSheet, 
  TextInput, ActivityIndicator, Image 
} from 'react-native';
import api from '../api/config';

const AccueilScreen = ({ navigation }) => {
  const [medecins, setMedecins] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    chargerMedecins();
  }, []);

  const chargerMedecins = async () => {
    try {
      const reponse = await api.get('/medecins');
      setMedecins(reponse.data);
    } catch (erreur) {
      console.log(erreur);
    } finally {
      setChargement(false);
    }
  };

  const medecinsFiltres = medecins.filter(m => 
    m.nom.toLowerCase().includes(recherche.toLowerCase()) || 
    m.specialite.toLowerCase().includes(recherche.toLowerCase())
  );

  if (chargement) {
    return (
      <View style={styles.chargementConteneur}>
        <ActivityIndicator size="large" color="#007BFF" />
      </View>
    );
  }

  return (
    <View style={styles.conteneur}>
      <View style={styles.header}>
        <Text style={styles.titre}>Trouvez votre médecin</Text>
        <TextInput
          style={styles.inputRecherche}
          placeholder="Rechercher par nom ou spécialité..."
          value={recherche}
          onChangeText={setRecherche}
        />
      </View>

      <FlatList
        data={medecinsFiltres}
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
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#F5F7FA', padding: 20 },
  chargementConteneur: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { marginBottom: 20, marginTop: 20 },
  titre: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  inputRecherche: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#E0E6ED', fontSize: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  carteMedecin: { flexDirection: 'row', backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 15, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  photoMedecin: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  infoMedecin: { flex: 1 },
  nomMedecin: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  specialiteMedecin: { fontSize: 14, color: '#007BFF', fontWeight: '600', marginTop: 2 },
  adresseMedecin: { fontSize: 12, color: '#888', marginTop: 5 },
});

export default AccueilScreen;
