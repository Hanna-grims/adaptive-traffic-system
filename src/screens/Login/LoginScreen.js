/**
 * Login Screen — email/password authentication for authorized traffic personnel.
 */

import { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Checkbox, TextInput } from '../../components';
import { theme } from '../../constants';
import { getSavedEmail, useAuth } from '../../context/AuthContext';
import { globalStyles } from '../../styles/global';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function LoginScreen({ navigation }) {
  const { signIn, authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getSavedEmail().then(setEmail);
  }, []);

  function validateForm() {
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleLogin() {
    if (!validateForm()) return;

    const { error } = await signIn(email, password, rememberMe);

    if (error) {
      Alert.alert('Login Failed', error.message ?? 'Invalid email or password.');
    }
  }

  return (
    <SafeAreaView style={globalStyles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.signalRow}>
              <View style={[styles.signalDot, { backgroundColor: theme.colors.red }]} />
              <View style={[styles.signalDot, { backgroundColor: theme.colors.yellow }]} />
              <View style={[styles.signalDot, { backgroundColor: theme.colors.green }]} />
            </View>
            <Text style={styles.title}>Traffic Control Login</Text>
            <Text style={styles.subtitle}>
              Sign in to monitor and manage adaptive traffic signals.
            </Text>
          </View>

          <Card>
            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="personnel@traffic.gov"
              keyboardType="email-address"
              error={errors.email}
            />

            <TextInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              error={errors.password}
            />

            <Checkbox
              label="Remember Me"
              checked={rememberMe}
              onToggle={() => setRememberMe((prev) => !prev)}
            />

            <Button
              title="Sign In"
              onPress={handleLogin}
              loading={authLoading}
              style={styles.signInButton}
            />

            <Pressable
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgotLink}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  signalRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  signalDot: {
    width: 16,
    height: 16,
    borderRadius: theme.borderRadius.full,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: theme.spacing.sm,
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  signInButton: {
    marginTop: theme.spacing.sm,
  },
  forgotLink: {
    alignSelf: 'center',
    marginTop: theme.spacing.md,
    padding: theme.spacing.xs,
  },
  forgotText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.info,
    fontWeight: '600',
  },
});
