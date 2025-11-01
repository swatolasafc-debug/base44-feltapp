import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { supabase } from './lib/supabase';
import { useAuth } from './hooks/useAuth';
import MapScreen from './features/map/MapScreen';
import Login from './auth/login';

export default function Index() {
  const { session, loading } = useAuth();

  if (loading) {
    return <View style={styles.center}><Text>Laster…</Text></View>;
  }

  if (!session) {
    return <Login />;
  }

  return (
    <View style={{ flex: 1 }}>
      <MapScreen />
      {/* Overlay over kartet, så knappen alltid kan trykkes */}
      <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <Pressable
          onPress={() => supabase.auth.signOut()}
          style={({ pressed }) => [styles.fab, { opacity: pressed ? 0.85 : 1 }]}
        >
          <Text style={styles.fabText}>LOGG UT</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fab: {
    position: 'absolute',
    top: 60,
    right: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#1976D2',
    borderRadius: 12,
    zIndex: 9999,          // iOS
    elevation: 12,         // Android
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  fabText: { color: 'white', fontWeight: '700', letterSpacing: 0.5 },
});


  // 🔹 Startposisjon – samme som du hadde
  const stavanger = { latitude: 58.969975, longitude: 5.733107 };

  return (
    <View style={styles.container}>
      {/* Kartet */}
      <MapView
        style={StyleSheet.absoluteFill}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          ...stavanger,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      >
        <Marker
          coordinate={stavanger}
          title="Startpunkt"
          description="Stavanger"
        />
      </MapView>

      {/* Flytende "Logg ut"-knapp */}
      <View style={styles.fab}>
        <Button title="Logg ut" onPress={handleLogout} />
      </View>
    </View>
  );
}

// 🔹 Stiler
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  fab: {
    position: 'absolute',
    top: 60,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    padding: 6,
    elevation: 3, // Skygge (Android)
    shadowColor: '#000', // Skygge (iOS)
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
});

