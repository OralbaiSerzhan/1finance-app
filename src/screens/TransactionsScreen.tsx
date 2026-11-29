import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { ScreenShell, TxRow, colors } from '../components/FinanceUi';
import { useFinance } from '../context/FinanceContext';
import { formatMoney } from '../utils/format';

export default function TransactionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { transactions, totalBalance, totalIncome, totalExpense } = useFinance();
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const toggleFilter = (target: 'income' | 'expense') => {
    setFilter((prev) => (prev === target ? 'all' : target));
  };

  const grouped = useMemo(() => {
    const list = filter === 'all' ? transactions : transactions.filter((t) => t.type === filter);
    const months = ['April', 'March', 'February'];
    return months
      .map((m) => ({ month: m, items: list.filter((t) => t.month === m) }))
      .filter((g) => g.items.length > 0);
  }, [transactions, filter]);

  return (
    <ScreenShell
      title="Transaction"
      onBack={() => navigation.goBack()}
      header={
        <View style={s.header}>
          <View style={s.balanceCard}>
            <Text style={s.balanceLabel}>Total Balance</Text>
            <Text style={s.balanceValue}>{formatMoney(totalBalance)}</Text>
          </View>

          <View style={s.row}>
            <Pressable
              onPress={() => toggleFilter('income')}
              style={[s.statCard, filter === 'income' && s.statCardActive]}
            >
              <Text style={[s.statIcon, { color: filter === 'income' ? '#fff' : colors.green }]}>↗</Text>
              <Text style={[s.statLabel, filter === 'income' && { color: '#fff' }]}>Income</Text>
              <Text style={[s.statVal, filter === 'income' && { color: '#fff' }]}>
                {formatMoney(totalIncome)}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => toggleFilter('expense')}
              style={[s.statCard, filter === 'expense' && s.statCardActive]}
            >
              <Text style={[s.statIcon, { color: filter === 'expense' ? '#fff' : colors.blue }]}>↘</Text>
              <Text style={[s.statLabel, filter === 'expense' && { color: '#fff' }]}>Expense</Text>
              <Text style={[s.statVal, { color: filter === 'expense' ? '#fff' : colors.blue }]}>
                {formatMoney(totalExpense)}
              </Text>
            </Pressable>
          </View>
        </View>
      }
    >
      {grouped.map((g, idx) => (
        <View key={g.month} style={{ marginBottom: 14 }}>
          <View style={s.monthHead}>
            <Text style={s.monthTitle}>{g.month}</Text>
            {idx === 0 && (
              <Pressable style={s.calBtn} onPress={() => navigation.navigate('Calendar')}>
                <Text style={{ fontSize: 13 }}>📅</Text>
              </Pressable>
            )}
          </View>

          {g.items.map((item) => (
            <TxRow
              key={item.id}
              title={item.title}
              time={`${item.time} - ${item.date}`}
              category={item.subCategory}
              amount={`${item.type === 'expense' ? '-' : ''}${formatMoney(item.amount)}`}
              negative={item.type === 'expense'}
              tone={item.type === 'income' ? 'light' : 'mid'}
            />
          ))}
        </View>
      ))}
    </ScreenShell>
  );
}

const s = StyleSheet.create({
  header: { paddingHorizontal: 24 },
  balanceCard: {
    backgroundColor: colors.light,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  balanceLabel: { fontSize: 12, color: colors.dark },
  balanceValue: { fontSize: 22, fontWeight: '700', color: colors.dark, marginTop: 2 },
  row: { flexDirection: 'row', gap: 14, marginTop: 12 },
  statCard: {
    flex: 1,
    backgroundColor: colors.light,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  statCardActive: { backgroundColor: colors.blue },
  statIcon: { fontSize: 16, fontWeight: '700' },
  statLabel: { fontSize: 12, color: colors.dark, marginTop: 4 },
  statVal: { fontSize: 16, fontWeight: '700', color: colors.dark, marginTop: 2 },
  monthHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  monthTitle: { fontSize: 14, fontWeight: '700', color: colors.dark },
  calBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
});