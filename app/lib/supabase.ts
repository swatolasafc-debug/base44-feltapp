import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';
import 'react-native-url-polyfill/auto';

type Extra = {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as Extra;

if (!extra.supabaseUrl) {
  throw new Error('supabaseUrl is required');
}
if (!extra.supabaseAnonKey) {
  throw new Error('supabaseAnonKey is required');
}

export const supabase = createClient(extra.supabaseUrl, extra.supabaseAnonKey);
