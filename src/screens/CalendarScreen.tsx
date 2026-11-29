import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenShell, TxRow, colors } from '../components/FinanceUi';
import { useFinance } from '../context/FinanceContext';
import { formatMoney } from '../utils/format';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS = Array.from({ length: 30 }, (_, i) => i + 1);

export default function CalendarScreen() {
  const navigation = useNavigation();
  const { transactions } = useFinance();
  const [selectedDay, setSelectedDay] = useState(24);
  const [tab, setTab] = useState<'spends' | 'categories'>('spends');

  const aprilExpenses = transactions.filter((t) => t.month === 'April' && t.type === 'expense');

  return (
    <ScreenShell title="Calender" onBack={() => navigation.goBack()}>
      <View style={s.monthBar}>
        <Text style={s.monthText}>April ⌄</Text>
        <Text style={s.monthText}>2023 ⌄</Text>
      </View>

      <View style={s.weekRow}>
        {WEEK_DAYS.map((d) => (
          <Text key={d} style={s.weekLabel}>{d}</Text>
        ))}
      </View>

      <View style={s.daysGrid}>
        <View style={s.dayCell} />
        <View style={s.dayCell} />
        <View style={s.dayCell} />
        <View style={s.dayCell} />
        <View style={s.dayCell} />
        {DAYS.map((day) => {
          const active = day === selectedDay;
          return (
            <Pressable
              key={day}
              style={s.dayCell}
              onPress={() => setSelectedDay(day)}
            >
              <View style={[s.dayCircle, active && s.dayCircleActive]}>
                <Text style={[s.dayNum, active && s.dayNumActive]}>{day}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={s.segRow}>
        <Pressable
          style={[s.segBtn, tab === 'spends' && s.segBtnActive]}
          onPress={() => setTab('spends')}
        >
          <Text style={[s.segText, tab === 'spends' && s.segTextActive]}>Spends</Text>
        </Pressable>
        <Pressable
          style={[s.segBtn, tab === 'categories' && s.segBtnActive]}
          onPress={() => setTab('categories')}
        >
          <Text style={[s.segText, tab === 'categories' && s.segTextActive]}>Categories</Text>
        </Pressable>
      </View>

      {tab === 'spends' ? (
        <View style={{ marginTop: 16 }}>
          {aprilExpenses.slice(0, 4).map((item) => (
            <TxRow
              key={item.id}
              title={item.title}
              time={`${item.time} - ${item.date}`}
              category={item.subCategory}
              amount={`-${formatMoney(item.amount)}`}
              negative
            />
          ))}
        </View>
      ) : (
        <View style={s.pieWrap}>
          <View style={s.pieCircle}>
            <View style={[s.slice, { backgroundColor: colors.lightBlue, top: 18, left: 26 }]}>
              <Text style={s.sliceText}>11%</Text>
            </View>
            <View style={[s.slice, { backgroundColor: colors.blue, bottom: 26, left: 16 }]}>
              <Text style={s.sliceText}>10%</Text>
            </View>
            <View style={[s.slice, { backgroundColor: colors.midBlue, right: 20, top: 58 }]}>
              <Text style={s.sliceText}>79%</Text>
            </View>
          </View>

          <View style={s.legend}>
            <View style={s.legItem}>
              <View style={[s.dot, { backgroundColor: colors.blue }]} />
              <Text style={s.legText}>Groceries</Text>
            </View>
            <View style={s.legItem}>
              <View style={[s.dot, { backgroundColor: colors.midBlue }]} />
              <Text style={s.legText}>Others</Text>
            </View>
          </View>
        </View>
      )}
    </ScreenShell>
  );
}

const s = StyleSheet.create({
  monthBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  monthText: { fontSize: 13, fontWeight: '700', color: colors.green },
  weekRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 8 },
  weekLabel: { width: '14%', textAlign: 'center', fontSize: 11, color: colors.blue, fontWeight: '600' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', height: 34, alignItems: 'center', justifyContent: 'center' },
  dayCircle: { width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  dayCircleActive: { backgroundColor: colors.green },
  dayNum: { fontSize: 12, color: colors.dark },
  dayNumActive: { color: '#fff', fontWeight: '700' },
  segRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  segBtn: {
    flex: 1,
    backgroundColor: colors.lightGreen,
    borderRadius: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  segBtnActive: { backgroundColor: colors.green },
  segText: { fontSize: 13, fontWeight: '600', color: colors.dark },
  segTextActive: { color: colors.dark },
  pieWrap: { alignItems: 'center', marginTop: 20 },
  pieCircle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: colors.midBlue,
    borderWidth: 3,
    borderColor: '#fff',
    position: 'relative',
    overflow: 'hidden',
  },
  slice: {
    position: 'absolute',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  sliceText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  legend: { flexDirection: 'row', gap: 24, marginTop: 16 },
  legItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legText: { fontSize: 12, color: colors.dark, fontWeight: '600' },
});