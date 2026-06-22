import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, KeyboardAvoidingView, Platform,
  ActivityIndicator
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const USUARIO = 'admin@gmail.com';
const PASSWORD = '1234';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Completá todos los campos');
      return;
    }
    if (email !== USUARIO || password !== PASSWORD) {
      Alert.alert('Error', 'Email o contraseña incorrectos');
      return;
    }

    setLoading(true);
    // Simular un pequeño retardo de carga para una experiencia UX premium
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)');
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.card}>
        <View style={styles.headerContainer}>
          <View style={styles.logoBadge}>
            <Ionicons name="lock-open-outline" size={32} color="#0ea5e9" />
          </View>
          <Text style={styles.titulo}>Bienvenido 👋</Text>
          <Text style={styles.subtitulo}>Ingresá tus datos para continuar</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>Correo electrónico</Text>
          <View style={[
            styles.inputContainer,
            emailFocused && styles.inputContainerFocused
          ]}>
            <Ionicons
              name="mail-outline"
              size={20}
              color={emailFocused ? '#0ea5e9' : '#7c809b'}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="nombre@correo.com"
              placeholderTextColor="#5a5d7a"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              editable={!loading}
            />
          </View>

          <Text style={styles.inputLabel}>Contraseña</Text>
          <View style={[
            styles.inputContainer,
            passwordFocused && styles.inputContainerFocused
          ]}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={passwordFocused ? '#0ea5e9' : '#7c809b'}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.inputField}
              placeholder="••••••••"
              placeholderTextColor="#5a5d7a"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              editable={!loading}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIconContainer}
              disabled={loading}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#7c809b"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.boton, loading && styles.botonDeshabilitado]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.botonTexto}>Iniciar Sesión</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080711',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#111222',
    borderColor: '#1d1e33',
    borderWidth: 1,
    borderRadius: 24,
    padding: 28,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderColor: 'rgba(14, 165, 233, 0.25)',
    borderWidth: 1,
  },
  titulo: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitulo: {
    color: '#7c809b',
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  formContainer: {
    width: '100%',
  },
  inputLabel: {
    color: '#a1a5c4',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16172a',
    borderColor: '#22253d',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 20,
    height: 54,
  },
  inputContainerFocused: {
    borderColor: '#0ea5e9',
    backgroundColor: '#181a33',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: 15,
    height: '100%',
  },
  inputField: {
    flex: 1,
    color: '#ffffff',
    fontSize: 15,
    height: '100%',
  },
  eyeIconContainer: {
    padding: 6,
  },
  boton: {
    backgroundColor: '#5b59f3',
    borderRadius: 14,
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#5b59f3',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  botonDeshabilitado: {
    backgroundColor: '#3b3a7a',
    shadowOpacity: 0,
    elevation: 0,
  },
  botonTexto: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});