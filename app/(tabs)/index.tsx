import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} style={styles.container}>
      {/* Cabecera del Panel */}
      <View style={styles.header}>
        <View>
          <Text style={styles.saludo}>¡Hola, Administrador! 👋</Text>
          <Text style={styles.subsaludo}>Bienvenido de vuelta a tu panel</Text>
        </View>
        <View style={styles.notificacionIcono}>
          <Ionicons name="notifications-outline" size={24} color="#a1a5c4" />
          <View style={styles.notificacionPunto} />
        </View>
      </View>

      {/* Grid de Estado Métrica */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <View style={[styles.iconWrapper, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
            <Ionicons name="ellipse" size={12} color="#10b981" />
          </View>
          <Text style={styles.metricLabel}>Estado</Text>
          <Text style={styles.metricValue}>Activo</Text>
        </View>

        <View style={styles.metricCard}>
          <View style={[styles.iconWrapper, { backgroundColor: 'rgba(14, 165, 233, 0.1)' }]}>
            <Ionicons name="shield-checkmark" size={16} color="#0ea5e9" />
          </View>
          <Text style={styles.metricLabel}>Seguridad</Text>
          <Text style={styles.metricValue}>Alta</Text>
        </View>

        <View style={styles.metricCard}>
          <View style={[styles.iconWrapper, { backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}>
            <Ionicons name="server-outline" size={16} color="#6366f1" />
          </View>
          <Text style={styles.metricLabel}>Servidor</Text>
          <Text style={styles.metricValue}>99.9%</Text>
        </View>
      </View>

      {/* Tarjeta de Acciones */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Acciones disponibles</Text>
        <Text style={styles.cardSubtitulo}>¿Qué podés hacer en esta sección?</Text>

        <View style={styles.cardList}>
          <View style={styles.cardItem}>
            <View style={styles.checkIconWrapper}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            </View>
            <View style={styles.cardItemTextContainer}>
              <Text style={styles.cardItemTitle}>Gestionar Perfil</Text>
              <Text style={styles.cardItemDesc}>Modifica tus datos de administrador</Text>
            </View>
          </View>

          <View style={styles.cardItem}>
            <View style={styles.checkIconWrapper}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            </View>
            <View style={styles.cardItemTextContainer}>
              <Text style={styles.cardItemTitle}>Explorar Funciones</Text>
              <Text style={styles.cardItemDesc}>Navega por las distintas pantallas</Text>
            </View>
          </View>

          <View style={styles.cardItem}>
            <View style={styles.checkIconWrapper}>
              <Ionicons name="checkmark-circle" size={20} color="#10b981" />
            </View>
            <View style={styles.cardItemTextContainer}>
              <Text style={styles.cardItemTitle}>Cerrar Sesión de Seguro</Text>
              <Text style={styles.cardItemDesc}>Salir de la cuenta de forma segura</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080711',
  },
  scrollContainer: {
    padding: 24,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 100, // Espacio para la barra flotante
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  saludo: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  subsaludo: {
    color: '#7c809b',
    fontSize: 14,
    marginTop: 4,
  },
  notificacionIcono: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#111222',
    borderColor: '#1d1e33',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificacionPunto: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  metricCard: {
    backgroundColor: '#111222',
    borderColor: '#1d1e33',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    width: '30%',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  metricLabel: {
    color: '#7c809b',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  metricValue: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#111222',
    borderColor: '#1d1e33',
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  cardTitulo: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  cardSubtitulo: {
    color: '#7c809b',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 20,
  },
  cardList: {
    gap: 16,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16172a',
    borderColor: '#22253d',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
  },
  checkIconWrapper: {
    marginRight: 14,
  },
  cardItemTextContainer: {
    flex: 1,
  },
  cardItemTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  cardItemDesc: {
    color: '#7c809b',
    fontSize: 12,
    marginTop: 2,
  },
});