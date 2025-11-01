import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import Login from './auth/login';
import MapScreen from './features/map/MapScreen';

export default function Index() {
  const { session, loading } = useAuth();

  // Viser “Laster...” mens auth sjekkes
  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Laster…</Text>
      </View>
    );
  }

  // Viser login-skjerm hvis ikke innlogget
  if (!session) {
    return <Login />;
  }

  // Når innlogget → vis kartet + LOGG UT-knapp
  return (
    <View style={{ flex: 1 }}>
      <MapScreen />

      {/* Overlay over kartet slik at LOGG UT alltid kan trykkes */}
      <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <Pressable
          onPress={() => supabase.auth.signOut()}
          style={({ pressed }) => [
            styles.fab,
            { opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={styles.fabText}>LOGG UT</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    elevation: 12,   // Android
    shadowColor: '#000', // iOS
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    zIndex: 9999,
  },
  fabText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
