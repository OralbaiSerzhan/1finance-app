import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { ScreenShell, BalanceSummary, colors } from '../components/FinanceUi';
import { useFinance } from '../context/FinanceContext';
import { Period } from '../types';
import { formatMoney } from '../utils/format';

const PERIODS: Period[] = ['Daily', 'Weekly', 'Monthly', 'Year'];

const SERIES: Record<Period, { labels: string[]; income: number[]; expense: number[]; incSum: string; expSum: string }> = {
  Daily: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    income: [0.35, 0.25, 0.65, 0.2, 0.8, 0.3, 0.25],
    expense: [0.65, 0.3, 0.35, 0.55, 0.7, 0.15, 0.5],
    incSum: '$4,120.00',
    expSum: '$1,187.40',
  },
  Weekly: {
    labels: ['1st W', '2nd W', '3rd W', '4th W'],
    income: [0.4, 0.5, 0.6, 0.85],
    expense: [0.55, 0.7, 0.8, 0.45],
    incSum: '$4,120.00',
    expSum: '$1,187.40',
  },
  Monthly: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    income: [0.6, 0.5, 0.75, 0.8, 0.65, 0.7],
    expense: [0.4, 0.45, 0.55, 0.35, 0.5, 0.4],
    incSum: '$24,500.00',
    expSum: '$7,420.00',
  },
  Year: {
    labels: ['2019', '2020', '2021', '2022', '2023'],
    income: [0.45, 0.7, 0.9, 0.4, 0.65],
    expense: [0.6, 0.35, 0.45, 0.75, 0.3],
    incSum: '$430,880.00',
    expSum: '$142,300.00',
  },
};

export default function StatsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { totalBalance, totalExpense } = useFinance();
  const [period, setPeriod] = useState<Period>('Daily');
  const current = SERIES[period];

  return (
    <ScreenShell
      title="Analysis"
      onBack={() => navigation.goBack()}
      header={
        <BalanceSummary
          balance={formatMoney(totalBalance)}
          expense={`-${formatMoney(totalExpense)}`}
        />
      }
    >
      <View style={s.toggle}>
        {PERIODS.map((p) => (
          <Pressable
            key={p}
            onPress={() => setPeriod(p)}
            style={[s.toggleBtn, period === p && s.toggleBtnActive]}
          >
            <Text style={[s.toggleText, period === p && s.toggleTextActive]}>{p}</Text>
          </Pressable>
        ))}
      </View>

      <View style={s.chartCard}>
        <View style={s.chartTop}>
          <Text style={s.chartTitle}>Income & Expenses</Text>
          <View style={s.actions}>
            <Pressable style={s.actionBtn} onPress={() => navigation.navigate('Search')}>
              <Text style={{ fontSize: 13 }}>🔍</Text>
            </Pressable>
            <Pressable style={s.actionBtn} onPress={() => navigation.navigate('Calendar')}>
              <Text style={{ fontSize: 13 }}>📅</Text>
            </Pressable>
          </View>
        </View>

        <View style={s.chartBody}>
          <View style={s.yCol}>
            {['15k', '10k', '5k', '1k'].map((y) => (
              <Text key={y} style={s.yText}>{y}</Text>
            ))}
          </View>
          <View style={s.barsRow}>
            {current.labels.map((lbl, idx) => (
              <View key={lbl} style={s.barGroup}>
                <View style={s.pair}>
                  <View style={[s.bar, { height: 100 * current.income[idx], backgroundColor: colors.green }]} />
                  <View style={[s.bar, { height: 100 * current.expense[idx], backgroundColor: colors.blue }]} />
                </View>
                <Text style={s.xText}>{lbl}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={s.totalsRow}>
        <View style={s.totalItem}>
          <Text style={[s.arrow, { color: colors.green }]}>↗</Text>
          <Text style={s.totalLabel}>Income</Text>
          <Text style={s.totalVal}>{current.incSum}</Text>
        </View>
        <View style={s.totalItem}>
          <Text style={[s.arrow, { color: colors.blue }]}>↘</Text>
          <Text style={s.totalLabel}>Expense</Text>
          <Text style={[s.totalVal, { color: colors.blue }]}>{current.expSum}</Text>
        </View>
      </View>

      <Text style={s.targetsTitle}>My Targets</Text>
      <View style={s.targetsRow}>
        <View style={s.targetCard}>
          <View style={s.circle}>
            <Text style={s.circlePct}>30%</Text>
          </View>
          <Text style={s.targetName}>Travel</Text>
        </View>
        <View style={s.targetCard}>
          <View style={s.circle}>
            <Text style={s.circlePct}>50%</Text>
          </View>
          <Text style={s.targetName}>Car</Text>
        </View>
      </View>
    </ScreenShell>
  );
}

const s = StyleSheet.create({
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.lightGreen,
    borderRadius: 16,
    padding: 4,
    marginBottom: 16,
  },
  toggleBtn: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12 },
  toggleBtnActive: { backgroundColor: colors.green },
  toggleText: { fontSize: 12, color: colors.dark },
  toggleTextActive: { fontWeight: '700' },
  chartCard: {
    backgroundColor: colors.lightGreen,
    borderRadius: 24,
    padding: 16,
  },
  chartTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  chartTitle: { fontSize: 14, fontWeight: '700', color: colors.dark },
  actions: { flexDirection: 'row', gap: 8 },
  actionBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chartBody: { flexDirection: 'row', height: 130 },
  yCol: { justifyContent: 'space-between', paddingBottom: 18, marginRight: 8 },
  yText: { fontSize: 9, color: colors.midBlue },
  barsRow: { flex: 1, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end' },
  barGroup: { alignItems: 'center' },
  pair: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 105 },
  bar: { width: 5, borderRadius: 3 },
  xText: { fontSize: 9, color: colors.dark, marginTop: 6 },
  totalsRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 },
  totalItem: { alignItems: 'center' },
  arrow: { fontSize: 18, fontWeight: '700' },
  totalLabel: { fontSize: 12, color: colors.dark, marginTop: 2 },
  totalVal: { fontSize: 16, fontWeight: '700', color: colors.dark, marginTop: 2 },
  targetsTitle: { fontSize: 14, fontWeight: '700', color: colors.dark, marginBottom: 12 },
  targetsRow: { flexDirection: 'row', gap: 16 },
  targetCard: {
    flex: 1,
    backgroundColor: colors.lightBlue,
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: 'center',
  },
  circle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circlePct: { color: '#fff', fontSize: 14, fontWeight: '700' },
  targetName: { color: '#fff', fontSize: 13, fontWeight: '600', marginTop: 8 },
});