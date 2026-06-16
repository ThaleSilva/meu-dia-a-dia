import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { AppProvider, useApp } from './src/context/AppContext';
import { Nav }        from './src/components/Nav';
import type { TabName } from './src/components/Nav';

import { Home }       from './src/screens/Home';
import { Dieta }      from './src/screens/Dieta';
import { Treino }     from './src/screens/Treino';
import { Notas }      from './src/screens/Notas';
import { Gastos }     from './src/screens/Gastos';
import { Calendario } from './src/screens/Calendario';
import { Perfil }     from './src/screens/Perfil';

import { C } from './src/constants/colors';

// ── Inner: usa o contexto já disponível ──────────────────────────────────────
function AppInner() {
  const { isLoaded } = useApp();
  const [tab, setTab] = useState<TabName>('home');
  const [dia, setDia] = useState<string>('A');

  if (!isLoaded) {
    return (
      <View style={s.loading}>
        <ActivityIndicator color={C.purple} size="large" />
      </View>
    );
  }

  const renderScreen = () => {
    switch (tab) {
      case 'home':       return <Home setTab={setTab} dia={dia} />;
      case 'dieta':      return <Dieta />;
      case 'treino':     return <Treino dia={dia} setDia={setDia} />;
      case 'notas':      return <Notas />;
      case 'gastos':     return <Gastos />;
      case 'calendario': return <Calendario />;
      case 'perfil':     return <Perfil />;
      default:           return <Home setTab={setTab} dia={dia} />;
    }
  };

  return (
    <View style={s.root}>
      <StatusBar style="light" backgroundColor={C.surface} />
      <View style={s.content}>
        {renderScreen()}
      </View>
      <Nav tab={tab} setTab={setTab} />
    </View>
  );
}

// ── Root: providers ───────────────────────────────────────────────────────────
export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppInner />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.bg,
  },
  content: {
    flex: 1,
  },
  loading: {
    flex: 1,
    backgroundColor: C.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
