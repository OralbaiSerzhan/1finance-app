import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell, TxRow, colors } from '../components/FinanceUi';
import { GreenButton } from '../components/ProfileUi';
import { useFinance } from '../context/FinanceContext';
import { Transaction } from '../types';
import { formatMoney } from '../utils/format';

export default function SearchScreen() {
  const navigation = useNavigation();
  const { transactions, categories } = useFinance();

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [showCats, setShowCats] = useState(false);
  const [dateStr, setDateStr] = useState('30 /APR/2023');
  const [reportType, setReportType] = useState<'income' | 'expense'>('expense');
  const [results, setResults] = useState<Transaction[] | null>(null);

  const runSearch = () => {
    const q = query.trim().toLowerCase();
    const filtered = transactions.filter((t) => {
      if (t.type !== reportType) return false;
      if (selectedCat && t.category.toLowerCase() !== selectedCat.toLowerCase()) return false;
      if (q && !t.title.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    setResults(filtered);
  };

  return (
    <ScreenShell
      title="Search"
      onBack={() => navigation.goBack()}
      header={
        <View style={s.searchWrap}>
          <TextInput
            style={s.searchInput}
            placeholder="Search..."
            placeholderTextColor="#8FB59B"
            value={query}
            onChangeText={setQuery}
          />
        </View>
      }
    >
      <Text style={s.label}>Categories</Text>
      <Pressable style={s.fieldBox} onPress={() => setShowCats((v) => !v)}>
        <Text style={s.fieldText}>{selectedCat || 'Select the category'}</Text>
        <Text style={s.chev}>⌄</Text>
      </Pressable>

      {showCats && (
        <View style={s.dropdown}>
          <Pressable
            style={s.dropItem}
            onPress={() => {
              setSelectedCat('');
              setShowCats(false);
            }}
          >
            <Text style={s.dropText}>All Categories</Text>
          </Pressable>
          {categories.map((c) => (
            <Pressable
              key={c.id}
              style={s.dropItem}
              onPress={() => {
                setSelectedCat(c.name);
                setShowCats(false);
              }}
            >
              <Text style={s.dropText}>{c.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={s.label}>Date</Text>
      <View style={s.fieldBox}>
        <TextInput style={s.fieldText} value={dateStr} onChangeText={setDateStr} />
        <View style={s.calBadge}>
          <Text style={{ fontSize: 12 }}>📅</Text>
        </View>
      </View>

      <Text style={s.label}>Report</Text>
      <View style={s.radioRow}>
        {(['income', 'expense'] as const).map((type) => {
          const active = reportType === type;
          return (
            <Pressable key={type} style={s.radioItem} onPress={() => setReportType(type)}>
              <View style={[s.radioOuter, active && s.radioOuterActive]}>
                {active && <View style={s.radioInner} />}
              </View>
              <Text style={s.radioLabel}>{type === 'income' ? 'Income' : 'Expense'}</Text>
            </Pressable>
          );
        })}
      </View>

      <GreenButton label="Search" onPress={runSearch} style={{ marginTop: 18, marginBottom: 24 }} />

      {results && (
        <View>
          {results.length === 0 ? (
            <Text style={s.empty}>No matching transactions found</Text>
          ) : (
            results.map((item) => (
              <TxRow
                key={item.id}
                title={item.title}
                time={`${item.time} - ${item.date}`}
                category={item.subCategory}
                amount={`${item.type === 'expense' ? '-' : ''}${formatMoney(item.amount)}`}
                negative={item.type === 'expense'}
                tone="light"
              />
            ))
          )}
        </View>
      )}
    </ScreenShell>
  );
}

const s = StyleSheet.create({
  searchWrap: { paddingHorizontal: 24 },
  searchInput: {
    backgroundColor: colors.light,
    borderRadius: 16,
    height: 40,
    paddingHorizontal: 16,
    color: colors.dark,
    fontSize: 13,
  },
  label: { fontSize: 13, fontWeight: '600', color: colors.dark, marginBottom: 6, marginTop: 12 },
  fieldBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGreen,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 44,
  },
  fieldText: { flex: 1, fontSize: 13, color: colors.dark },
  chev: { fontSize: 16, color: colors.green, fontWeight: '700' },
  calBadge: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdown: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 6,
    marginTop: 4,
    borderWidth: 1,
    borderColor: colors.lightGreen,
  },
  dropItem: { paddingVertical: 8, paddingHorizontal: 10 },
  dropText: { fontSize: 13, color: colors.dark },
  radioRow: { flexDirection: 'row', gap: 32, marginTop: 6 },
  radioItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: { borderColor: colors.green },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.green },
  radioLabel: { fontSize: 13, color: colors.dark },
  empty: { textAlign: 'center', color: colors.dark, fontSize: 13 },
});