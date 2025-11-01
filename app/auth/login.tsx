import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [registerMode, setRegisterMode] = useState(false);

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) Alert.alert('Innlogging feilet', error.message);
  }
  async function signUp() {
    const { error } = await supabase.auth.signUp({ email, password: pw });
    if (error) Alert.alert('Registrering feilet', error.message);
  }

  return (
    <View style={s.wrap}>
      <Text style={s.title}>{registerMode ? 'Registrer' : 'Logg inn'}</Text>
      <TextInput style={s.input} placeholder="E-post" autoCapitalize="none"
                 keyboardType="email-address" value={email} onChangeText={setEmail}/>
      <TextInput style={s.input} placeholder="Passord" secureTextEntry
                 value={pw} onChangeText={setPw}/>
      <Pressable style={s.btn} onPress={registerMode ? signUp : signIn}>
        <Text style={s.btnTxt}>{registerMode ? 'Registrer' : 'Logg inn'}</Text>
      </Pressable>
      <Pressable onPress={() => setRegisterMode(v => !v)} style={{ marginTop: 10 }}>
        <Text style={{ color:'#1976D2' }}>
          {registerMode ? 'Har konto? Logg inn' : 'Ingen konto? Registrer her'}
        </Text>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  wrap:{ flex:1, justifyContent:'center', padding:16, gap:12 },
  title:{ fontSize:22, fontWeight:'700', marginBottom:8 },
  input:{ borderWidth:1, borderColor:'#ddd', borderRadius:10, padding:12 },
  btn:{ backgroundColor:'#1976D2', padding:12, borderRadius:10, alignItems:'center' },
  btnTxt:{ color:'#fff', fontWeight:'700' },
});

