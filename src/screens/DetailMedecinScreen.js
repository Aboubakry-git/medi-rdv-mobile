import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import * as Animatable from 'react-native-animatable';

const DetailMedecinScreen = ({ route, navigation }) => {
  const { medecin } = route.params;

  return (
    <ScrollView style={styles.conteneur}>
      {/* 👇 Header animé avec un zoom 👇 */}
      <Animatable.View animation="zoomIn" duration={800} style={styles.header}>
        <Image source={{ uri: medecin.photo }} style={styles.photo} />
        <Text style={styles.nom}>{medecin.nom}</Text>
        <Text style={styles.specialite}>{medecin.specialite}</Text>
        <Text style={styles.adresse}>📍 {medecin.adresse}</Text>
      </Animatable.View>

      {/* 👇 Section "À propos" qui glisse depuis la droite 👇 */}
      <Animatable.View animation="fadeInRight" duration={800} delay={300} style={styles.section}>
        <Text style={styles.titreSection}>À propos</Text>
        <Text style={styles.texte}>
          Le Dr. {medecin.nom.split(' ')[1]} est un spécialiste en {medecin.specialite} avec plusieurs années d'expérience. Il/Elle consulte à {medecin.adresse}.
        </Text>
      </Animatable.View>

      {/* 👇 Bouton qui rebondit 👇 */}
      <Animatable.View animation="fadeInUp" duration={800} delay={600}>
        <TouchableOpacity 
          style={styles.bouton} 
          onPress={() => navigation.navigate('AjouterRendezVous', { medecin: medecin })}
        >
          <Text style={styles.texteBouton}>Prendre rendez-vous</Text>
        </TouchableOpacity>
      </Animatable.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: '#F8F9FB' },
  header: { alignItems: 'center', padding: 30, backgroundColor: '#FFF', borderBottomLeftRadius: 30, borderBottomRightRadius: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  photo: { width: 120, height: 120, borderRadius: 60, marginBottom: 15 },
  nom: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  specialite: { fontSize: 16, color: '#007BFF', fontWeight: 'bold', marginTop: 5 },
  adresse: { fontSize: 14, color: '#666', marginTop: 10 },
  section: { padding: 20, backgroundColor: '#FFF', margin: 20, borderRadius: 15 },
  titreSection: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  texte: { fontSize: 14, color: '#555', lineHeight: 22 },
  bouton: { backgroundColor: '#007BFF', marginHorizontal: 20, padding: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#007BFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5, marginBottom: 30 },
  texteBouton: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});

export default DetailMedecinScreen;
