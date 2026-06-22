import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ExploreScreen() {
  const handleLogout = () => {
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      {/* Sección Avatar */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AD</Text>
          </View>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
          </View>
        </View>
        <Text style={styles.nombre}>Administrador General</Text>
        <Text style={styles.rolSub}>Cuenta de Control de Acceso</Text>
      </View>

      {/* Tarjeta de Información */}
      <View style={styles.card}>
        <View style={styles.fila}>
          <View style={styles.filaDetalle}>
            <Ionicons name="mail-outline" size={20} color="#7c809b" style={styles.filaIcono} />
            <Text style={styles.label}>Email</Text>
          </View>
          <Text style={styles.valor}>admin@gmail.com</Text>
        </View>
        <View style={styles.separador} />
        
        <View style={styles.fila}>
          <View style={styles.filaDetalle}>
            <Ionicons name="shield-outline" size={20} color="#7c809b" style={styles.filaIcono} />
            <Text style={styles.label}>Rol</Text>
          </View>
          <Text style={styles.valor}>Administrador</Text>
        </View>
        <View style={styles.separador} />
        
        <View style={styles.fila}>
          <View style={styles.filaDetalle}>
            <Ionicons name="options-outline" size={20} color="#7c809b" style={styles.filaIcono} />
            <Text style={styles.label}>Estado</Text>
          </View>
          <Text style={styles.activo}>● Activo</Text>
        </View>
      </View>

      {/* Botón de Cierre de Sesión */}
      <TouchableOpacity 
        style={styles.botonLogout} 
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <Ionicons name="log-out-outline" size={18} color="#ef4444" style={styles.logoutIcono} />
        <Text style={styles.botonTexto}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080711',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#5b59f3',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#0ea5e9',
    borderWidth: 2,
    shadowColor: '#5b59f3',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 1,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#080711',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10b981',
  },
  nombre: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  rolSub: {
    color: '#7c809b',
    fontSize: 14,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#111222',
    borderColor: '#1d1e33',
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    width: '100%',
    marginBottom: 36,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  filaDetalle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filaIcono: {
    marginRight: 10,
  },
  separador: {
    height: 1,
    backgroundColor: '#1d1e33',
  },
  label: {
    color: '#7c809b',
    fontSize: 14,
    fontWeight: '500',
  },
  valor: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  activo: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '600',
  },
  botonLogout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ef4444',
    borderWidth: 1.5,
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 40,
    width: '100%',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  logoutIcono: {
    marginRight: 8,
  },
  botonTexto: {
    color: '#ef4444',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.3,
  },
});