import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🏠</Text>
      <Text style={styles.titulo}>¡Bienvenido!</Text>
      <Text style={styles.subtitulo}>Iniciaste sesión correctamente</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>¿Qué podés hacer acá?</Text>
        <Text style={styles.cardItem}>✅ Ver tu perfil</Text>
        <Text style={styles.cardItem}>✅ Explorar la app</Text>
        <Text style={styles.cardItem}>✅ Cerrar sesión</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 52,
    marginBottom: 12,
  },
  titulo: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 6,
  },
  subtitulo: {
    color: '#999',
    fontSize: 14,
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    padding: 20,
    width: '100%',
  },
  cardTitulo: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  cardItem: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 8,
  },
});