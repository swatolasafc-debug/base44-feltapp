import { Session } from '@supabase/supabase-js';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { supabase } from './lib/supabase';

export default function RootLayout() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hent nåværende sesjon
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setLoading(false);
    });

    // Lytt på inn-/utlogging
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  // Hvis innlogget → vis Home (index)
  // Hvis ikke innlogget → vis auth-sider
  return (
    <Stack screenOptions={{ headerShown: true }}>
      {session ? (
        <>
          <Stack.Screen name="index" options={{ title: 'Home' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="auth/login" options={{ title: 'Logg inn' }} />
          <Stack.Screen name="auth/register" options={{ title: 'Registrer' }} />
        </>
      )}
    </Stack>
  );
}
