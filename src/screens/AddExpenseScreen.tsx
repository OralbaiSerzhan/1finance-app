import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { ScreenShell, colors } from '../components/FinanceUi';
import { GreenButton } from '../components/ProfileUi';
import { useFinance } from '../context/FinanceContext';

export default function AddExpenseScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'AddExpense'>>();
  const { categories, addTransaction } = useFinance();

  const [date, setDate] = useState('April 30, 2024');
  const [category, setCategory] = useState(route.params?.defaultCategory || 'Food');
  const [showPicker, setShowPicker] = useState(false);
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  const handleSave = () => {
    const parsed = parseFloat(amount.replace(/[^0-9.]/g, ''));
    if (!parsed || parsed <= 0) {
      return Alert.alert('Expense', 'Enter a valid amount');
    }
    const cleanTitle = title.trim() || category;
    addTransaction({
      title: cleanTitle,
      category,
      subCategory: category,
      amount: parsed,
      type: 'expense',
      time: new Date().toTimeString().slice(0, 5),
      date: 'April 30',
      month: 'April',
      day: 30,
      note: note.trim(),
    });
    navigation.goBack();
  };

  return (
    <ScreenShell title="Add Expenses" onBack={() => navigation.goBack()}>
      <Text style={s.label}>Date</Text>
      <View style={s.box}>
        <TextInput style={s.input} value={date} onChangeText={setDate} />
        <View style={s.badge}>
          <Text style={{ fontSize: 12 }}>📅</Text>
        </View>
      </View>

      <Text style={s.label}>Category</Text>
      <Pressable style={s.box} onPress={() => setShowPicker((v) => !v)}>
        <Text style={s.selectText}>{category || 'Select the category'}</Text>
        <Text style={s.chev}>⌄</Text>
      </Pressable>

      {showPicker && (
        <View style={s.dropdown}>
          {categories.map((c) => (
            <Pressable
              key={c.id}
              style={s.dropItem}
              onPress={() => {
                setCategory(c.name);
                setShowPicker(false);
              }}
            >
              <Text style={s.dropText}>{c.icon}  {c.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={s.label}>Amount</Text>
      <View style={s.box}>
        <TextInput
          style={s.input}
          value={amount}
          onChangeText={setAmount}
          placeholder="$26.00"
          placeholderTextColor="#8FB59B"
          keyboardType="decimal-pad"
        />
      </View>

      <Text style={s.label}>Expense Title</Text>
      <View style={s.box}>
        <TextInput
          style={s.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Dinner"
          placeholderTextColor="#8FB59B"
        />
      </View>

      <Text style={s.label}>Enter Message</Text>
      <TextInput
        style={s.textArea}
        value={note}
        onChangeText={setNote}
        placeholder="Enter Message"
        placeholderTextColor="#57B894"
        multiline
      />

      <GreenButton label="Save" onPress={handleSave} style={{ marginTop: 18 }} />
    </ScreenShell>
  );
}

const s = StyleSheet.create({
  label: { fontSize: 13, fontWeight: '600', color: colors.dark, marginBottom: 6, marginTop: 10 },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 44,
  },
  input: { flex: 1, color: colors.dark, fontSize: 13 },
  selectText: { flex: 1, color: colors.dark, fontSize: 13 },
  chev: { fontSize: 16, color: colors.green, fontWeight: '700' },
  badge: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 8,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.lightGreen,
  },
  dropItem: { paddingVertical: 8, paddingHorizontal: 10 },
  dropText: { fontSize: 13, color: colors.dark },
  textArea: {
    backgroundColor: colors.lightGreen,
    borderRadius: 16,
    padding: 14,
    height: 110,
    textAlignVertical: 'top',
    color: colors.dark,
    fontSize: 13,
  },
});