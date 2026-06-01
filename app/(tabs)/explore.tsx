import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function ExploreScreen() {
  const handleLogout = () => {
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>👤</Text>
      <Text style={styles.titulo}>Mi Perfil</Text>

      <View style={styles.card}>
        <View style={styles.fila}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.valor}>admin@gmail.com</Text>
        </View>
        <View style={styles.separador} />
        <View style={styles.fila}>
          <Text style={styles.label}>Rol</Text>
          <Text style={styles.valor}>Administrador</Text>
        </View>
        <View style={styles.separador} />
        <View style={styles.fila}>
          <Text style={styles.label}>Estado</Text>
          <Text style={styles.activo}>● Activo</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.botonLogout} onPress={handleLogout}>
        <Text style={styles.botonTexto}>Cerrar sesión</Text>
      </TouchableOpacity>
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
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#2a2a3e',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    marginBottom: 32,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  separador: {
    height: 1,
    backgroundColor: '#3a3a4e',
  },
  label: {
    color: '#999',
    fontSize: 14,
  },
  valor: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  activo: {
    color: '#4caf50',
    fontSize: 14,
    fontWeight: '500',
  },
  botonLogout: {
    borderWidth: 1,
    borderColor: '#6c63ff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  botonTexto: {
    color: '#6c63ff',
    fontWeight: '600',
    fontSize: 15,
  },
});