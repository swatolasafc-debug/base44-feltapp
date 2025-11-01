import { useEffect, useMemo, useState } from 'react';
import { ActionSheetIOS, Alert, Platform, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { supabase } from '../../lib/supabase';

type Row = {
  house_id: string;
  address: string | null;
  latitude: number;
  longitude: number;
  status: 'ja' | 'nei' | 'kanskje' | 'ikke_hjemme' | null;
};

const COLOR: Record<string, string> = {
  ja: 'green',
  nei: 'red',
  kanskje: 'orange',
  ikke_hjemme: 'dodgerblue',
  default: 'gray',
};

export default function MapScreen() {
  const [rows, setRows] = useState<Row[]>([]);
  const [canEdit, setCanEdit] = useState(false);

  async function load() {
    const { data, error } = await supabase
      .from('house_latest_status')
      .select('house_id, address, latitude, longitude, status')
      .order('house_id', { ascending: true });
    if (error) Alert.alert('Feil', error.message);
    else setRows(data as Row[]);
  }

  useEffect(() => { load(); }, []);

  useEffect(() => {
    (async () => {
      const user = (await supabase.auth.getUser()).data.user;
      if (!user) return;
      const { data } = await supabase
        .from('user_roles')
        .select('roles:role_id ( slug )')
        .eq('user_id', user.id);
      const ok = (data ?? []).some((r: any) =>
        r.roles?.slug === 'manager' || r.roles?.slug === 'admin'
      );
      setCanEdit(ok);
    })();
  }, []);

  async function setStatus(house_id: string, status: NonNullable<Row['status']>) {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return Alert.alert('Ikke innlogget', 'Logg inn først');
    const { error } = await supabase.from('house_visits').insert({ house_id, user_id: user.id, status });
    if (error) Alert.alert('Feil', error.message);
    else await load();
  }

  function openStatusPicker(house_id: string) {
    const statuses: NonNullable<Row['status']>[] = ['ja','nei','kanskje','ikke_hjemme'];
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { options: [...statuses, 'Avbryt'], cancelButtonIndex: 4, title: 'Sett status' },
        idx => { if (idx !== undefined && idx < 4) setStatus(house_id, statuses[idx]); }
      );
    } else {
      Alert.alert('Sett status', '', [
        { text: 'ja', onPress: () => setStatus(house_id, 'ja') },
        { text: 'nei', onPress: () => setStatus(house_id, 'nei') },
        { text: 'kanskje', onPress: () => setStatus(house_id, 'kanskje') },
        { text: 'ikke hjemme', onPress: () => setStatus(house_id, 'ikke_hjemme') },
        { text: 'Avbryt', style: 'cancel' },
      ]);
    }
  }

  async function updateHousePosition(house_id: string, lat: number, lng: number) {
    const { error } = await supabase.from('houses')
      .update({ latitude: lat, longitude: lng })
      .eq('id', house_id);
    if (error) Alert.alert('Feil ved flytting', error.message);
    else await load();
  }

  const initial = useMemo(() => ({
    latitude: rows[0]?.latitude ?? 58.85,
    longitude: rows[0]?.longitude ?? 5.73,
    latitudeDelta: 0.2,
    longitudeDelta: 0.2,
  }), [rows]);

  return (
    <View style={{ flex: 1 }}>
      <MapView style={{ flex: 1 }} initialRegion={initial}>
        {rows.map(r => (
          <Marker
            key={r.house_id}
            coordinate={{ latitude: r.latitude, longitude: r.longitude }}
            pinColor={COLOR[r.status ?? 'default']}
            title={r.address ?? 'Hus'}
            description={r.status ?? 'ingen status'}
            onCalloutPress={() => openStatusPicker(r.house_id)}
            draggable={canEdit}
            onDragEnd={(e) => {
              const { latitude, longitude } = e.nativeEvent.coordinate;
              updateHousePosition(r.house_id, latitude, longitude);
            }}
          />
        ))}
      </MapView>
    </View>
  );
}
