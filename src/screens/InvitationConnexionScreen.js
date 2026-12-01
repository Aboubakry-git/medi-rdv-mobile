import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const InvitationConnexionScreen = ({ navigation, message }) => {
  return (
    <View style={styles.conteneur}>
      <Text style={styles.icone}>🔒</Text>
      <Text style={styles.titre}>Accès restreint</Text>
      <Text style={styles.message}>{message}</Text>
      <TouchableOpacity style={styles.bouton} onPress={() => navigation.navigate('Connexion')}>
        <Text style={styles.texteBouton}>Se connecter</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Inscription')}>
        <Text style={styles.lien}>Pas de compte ? S'inscrire</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  conteneur: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8F9FB', padding: 20 },
  icone: { fontSize: 80, marginBottom: 20 },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  message: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30, lineHeight: 24 },
  bouton: { backgroundColor: '#007BFF', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 12, marginBottom: 15 },
  texteBouton: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  lien: { color: '#007BFF', fontSize: 16, fontWeight: 'bold' },
});

export default InvitationConnexionScreen;
