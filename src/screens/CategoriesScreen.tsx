import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { ScreenShell, BalanceSummary, colors } from '../components/FinanceUi';
import { GreenButton } from '../components/ProfileUi';
import { useFinance } from '../context/FinanceContext';
import { formatMoney } from '../utils/format';

export default function CategoriesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { categories, addCategory, totalBalance, totalExpense } = useFinance();
  const [modalVisible, setModalVisible] = useState(false);
  const [newName, setNewName] = useState('');

  const handleSave = () => {
    if (!newName.trim()) return;
    addCategory(newName);
    setNewName('');
    setModalVisible(false);
  };

  return (
    <ScreenShell
      title="Categories"
      onBack={() => navigation.goBack()}
      header={
        <BalanceSummary
          balance={formatMoney(totalBalance)}
          expense={`-${formatMoney(totalExpense)}`}
        />
      }
    >
      <View style={s.grid}>
        {categories.map((cat) => (
          <Pressable
            key={cat.id}
            style={s.cell}
            onPress={() => navigation.navigate('CategoryDetail', { categoryName: cat.name })}
          >
            <View style={[s.tile, cat.isPrimary && s.tilePrimary]}>
              <Text style={s.tileIcon}>{cat.icon}</Text>
            </View>
            <Text style={s.tileLabel}>{cat.name}</Text>
          </Pressable>
        ))}

        <Pressable style={s.cell} onPress={() => setModalVisible(true)}>
          <View style={s.tile}>
            <Text style={[s.tileIcon, { color: '#fff', fontSize: 32 }]}>+</Text>
          </View>
          <Text style={s.tileLabel}>More</Text>
        </Pressable>
      </View>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={s.backdrop}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>New Category</Text>
            <TextInput
              style={s.modalInput}
              placeholder="Write..."
              placeholderTextColor="#8FB59B"
              value={newName}
              onChangeText={setNewName}
            />
            <GreenButton label="Save" onPress={handleSave} style={{ alignSelf: 'stretch' }} />
            <GreenButton
              label="Cancel"
              soft
              onPress={() => setModalVisible(false)}
              style={{ alignSelf: 'stretch', marginTop: 10 }}
            />
          </View>
        </View>
      </Modal>
    </ScreenShell>
  );
}

const s = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  cell: {
    width: '30%',
    alignItems: 'center',
  },
  tile: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: colors.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tilePrimary: {
    backgroundColor: colors.blue,
  },
  tileIcon: {
    fontSize: 30,
  },
  tileLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.dark,
    marginTop: 8,
    textAlign: 'center',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 22,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.dark,
    textAlign: 'center',
    marginBottom: 14,
  },
  modalInput: {
    backgroundColor: colors.lightGreen,
    borderRadius: 14,
    height: 44,
    paddingHorizontal: 14,
    color: colors.dark,
    marginBottom: 16,
  },
});