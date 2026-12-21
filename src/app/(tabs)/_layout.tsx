import { store } from '@/redux/store';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import { GoogleOneTapSignIn, } from 'react-native-nitro-google-signin';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {

  useEffect(() => {
    GoogleOneTapSignIn.configure({
      webClientId: '195770122304-8120mg84899af1l5me4vf2fgjne6d6co.apps.googleusercontent.com',
      offlineAccess: false,
    })
  })

  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

        <StatusBar style="light" />
        <AnimatedSplashOverlay />
        <AppTabs />
        {/* <View
        pointerEvents="none"
        style={[styles.statusBarBackground, { height: insets.top }]}
      /> */}
      </ThemeProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  statusBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#000',
    zIndex: 1,
  },
});
