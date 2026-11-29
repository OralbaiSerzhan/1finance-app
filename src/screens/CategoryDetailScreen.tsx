import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { ScreenShell, BalanceSummary, TxRow, colors } from '../components/FinanceUi';
import { GreenButton } from '../components/ProfileUi';
import { useFinance } from '../context/FinanceContext';
import { formatMoney } from '../utils/format';

export default function CategoryDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'CategoryDetail'>>();
  const { categoryName } = route.params;
  const { transactions, totalBalance, totalExpense } = useFinance();

  const grouped = useMemo(() => {
    const items = transactions.filter(
      (t) => t.category.toLowerCase() === categoryName.toLowerCase(),
    );
    const months = ['April', 'March', 'February'];
    return months
      .map((m) => ({ month: m, items: items.filter((t) => t.month === m) }))
      .filter((g) => g.items.length > 0);
  }, [transactions, categoryName]);

  return (
    <ScreenShell
      title={categoryName}
      onBack={() => navigation.goBack()}
      header={
        <BalanceSummary
          balance={formatMoney(totalBalance)}
          expense={`-${formatMoney(totalExpense)}`}
        />
      }
    >
      {grouped.length === 0 ? (
        <Text style={s.empty}>No expenses in {categoryName} yet.</Text>
      ) : (
        grouped.map((g, idx) => (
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
                amount={`-${formatMoney(item.amount)}`}
                negative
              />
            ))}
          </View>
        ))
      )}

      <GreenButton
        label="Add Expenses"
        onPress={() => navigation.navigate('AddExpense', { defaultCategory: categoryName })}
        style={{ marginTop: 12 }}
      />
    </ScreenShell>
  );
}

const s = StyleSheet.create({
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
  empty: {
    textAlign: 'center',
    color: colors.dark,
    fontSize: 13,
    marginVertical: 24,
  },
});