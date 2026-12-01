import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SelecteurDateHeure = ({ date, setDate, heure, setHeure }) => {
  const [afficherDatePicker, setAfficherDatePicker] = useState(false);
  const [afficherHeurePicker, setAfficherHeurePicker] = useState(false);

  const onChangeDate = (event, selectedDate) => {
    setAfficherDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      const dateString = selectedDate.toISOString().split('T')[0];
      setDate(dateString);
    }
  };

  const onChangeHeure = (event, selectedTime) => {
    setAfficherHeurePicker(Platform.OS === 'ios');
    if (selectedTime) {
      const hours = String(selectedTime.getHours()).padStart(2, '0');
      const minutes = String(selectedTime.getMinutes()).padStart(2, '0');
      setHeure(`${hours}:${minutes}`);
    }
  };

  const dateValue = date ? new Date(date) : new Date();
  const heureValue = heure ? new Date(`2000-01-01T${heure}:00`) : new Date();

  return (
    <View>
      <Text style={styles.label}>Date du RDV</Text>
      <TouchableOpacity style={styles.inputFake} onPress={() => setAfficherDatePicker(true)}>
        <View style={styles.inputContent}>
          <Icon name="calendar" size={20} color="#555" style={styles.icon} />
          <Text style={date ? styles.texteValeur : styles.textePlaceholder}>
            {date ? date : 'Sélectionner une date'}
          </Text>
        </View>
        <Icon name="chevron-down" size={20} color="#999" />
      </TouchableOpacity>
      {afficherDatePicker && (
        <DateTimePicker
          value={dateValue}
          mode="date"
          display="default"
          onChange={onChangeDate}
          minimumDate={new Date()}
        />
      )}

      <Text style={styles.label}>Heure du RDV</Text>
      <TouchableOpacity style={styles.inputFake} onPress={() => setAfficherHeurePicker(true)}>
        <View style={styles.inputContent}>
          <Icon name="clock-outline" size={20} color="#555" style={styles.icon} />
          <Text style={heure ? styles.texteValeur : styles.textePlaceholder}>
            {heure ? heure : 'Sélectionner une heure'}
          </Text>
        </View>
        <Icon name="chevron-down" size={20} color="#999" />
      </TouchableOpacity>
      {afficherHeurePicker && (
        <DateTimePicker
          value={heureValue}
          mode="time"
          display="default"
          onChange={onChangeHeure}
          is24Hour={true}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: { fontSize: 16, color: '#666', marginBottom: 10, fontWeight: 'bold' },
  inputFake: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F5F5F5', padding: 15, borderRadius: 10, marginBottom: 20, borderWidth: 1, borderColor: '#DDD' },
  inputContent: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginRight: 10 },
  texteValeur: { fontSize: 16, color: '#333' },
  textePlaceholder: { fontSize: 16, color: '#999' },
});

export default SelecteurDateHeure;
