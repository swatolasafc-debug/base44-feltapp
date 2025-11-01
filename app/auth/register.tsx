import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { supabase } from '../lib/supabase';

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    // NB: Hvis "Confirm email" er på i Supabase → brukeren må bekrefte epost før innlogging
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        // grei plass å legge enkel profilinfo i metadata (kan hente senere)
        data: { name, role: 'selger' },
      },
    });

    if (error) {
      Alert.alert('Registrering feilet', error.message);
      return;
    }

    Alert.alert(
      'Registrert!',
      'Sjekk e-posten din for å bekrefte kontoen (om epostbekreftelse er på).'
    );

    // Send brukeren til login
    router.replace('/auth/login');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
        Registrer ny konto
      </Text>

      <TextInput
        placeholder="Navn"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="E-post"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="Passord"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      <Button title="Registrer" onPress={handleRegister} />

      <View style={{ marginTop: 10 }}>
        <Link href="/auth/login">Har du konto? Logg inn</Link>
      </View>
    </View>
  );
}

