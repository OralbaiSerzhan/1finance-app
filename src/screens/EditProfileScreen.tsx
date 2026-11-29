import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Switch, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { colors } from '../components/FinanceUi';
import { GreenButton } from '../components/ProfileUi';
import { useFinance } from '../context/FinanceContext';

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { profile, updateProfile } = useFinance();

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [push, setPush] = useState(profile.pushNotifications);
  const [dark, setDark] = useState(profile.darkTheme);

  const handleUpdate = () => {
    updateProfile({
      name: name.trim() || profile.name,
      phone: phone.trim() || profile.phone,
      email: email.trim() || profile.email,
      pushNotifications: push,
      darkTheme: dark,
    });
    navigation.goBack();
  };

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <View style={s.topBar}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12} style={s.side}>
          <Text style={s.back}>←</Text>
        </Pressable>
        <Text style={s.title}>Edit My Profile</Text>
        <Pressable style={s.bell} onPress={() => navigation.navigate('Notification')} hitSlop={10}>
          <Text style={{ fontSize: 14 }}>🔔</Text>
        </Pressable>
      </View>

      <View style={s.avatarWrap}>
        <View style={s.avatar}>
          <Text style={{ fontSize: 48 }}>👤</Text>
        </View>
        <View style={s.camBadge}>
          <Text style={{ fontSize: 12 }}>📷</Text>
        </View>
      </View>

      <View style={s.sheet}>
        <Text style={s.name}>{name}</Text>
        <Text style={s.id}>ID: {profile.id}</Text>

        <Text style={s.section}>Account Settings</Text>

        <Text style={s.label}>Username</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} />

        <Text style={s.label}>Phone</Text>
        <TextInput style={s.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={s.label}>Email Address</Text>
        <TextInput
          style={s.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <View style={s.switchRow}>
          <Text style={s.switchLabel}>Push Notifications</Text>
          <Switch
            value={push}
            onValueChange={setPush}
            trackColor={{ false: colors.lightGreen, true: colors.green }}
            thumbColor="#fff"
          />
        </View>

        <View style={s.switchRow}>
          <Text style={s.switchLabel}>Turn Dark Theme</Text>
          <Switch
            value={dark}
            onValueChange={setDark}
            trackColor={{ false: colors.lightGreen, true: colors.green }}
            thumbColor="#fff"
          />
        </View>

        <GreenButton label="Update Profile" onPress={handleUpdate} style={{ marginTop: 14 }} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.green },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  side: { width: 32 },
  back: { fontSize: 24, color: '#fff' },
  title: { fontSize: 20, fontWeight: '700', color: colors.dark },
  bell: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarWrap: { alignItems: 'center', zIndex: 2, marginBottom: -50 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.lightGreen,
    borderWidth: 3,
    borderColor: colors.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  camBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    marginLeft: 66,
  },
  sheet: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 28,
    backgroundColor: colors.light,
    borderTopLeftRadius: 56,
    borderTopRightRadius: 56,
  },
  name: { fontSize: 18, fontWeight: '700', color: colors.dark, textAlign: 'center' },
  id: { fontSize: 12, color: colors.dark, textAlign: 'center', marginTop: 2 },
  section: { fontSize: 15, fontWeight: '700', color: colors.dark, marginTop: 16, marginBottom: 8 },
  label: { fontSize: 12, color: colors.dark, marginBottom: 4, marginTop: 8 },
  input: {
    backgroundColor: colors.lightGreen,
    borderRadius: 14,
    height: 40,
    paddingHorizontal: 14,
    fontSize: 13,
    color: colors.dark,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  switchLabel: { fontSize: 13, color: colors.dark },
});