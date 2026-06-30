/**
 * Forgot Password Screen — sends a reset link to the user's email via Supabase Auth.
 */

import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, TextInput } from '../../components';
import { theme } from '../../constants';
import { sendPasswordResetEmail } from '../../services/supabase';
import { globalStyles } from '../../styles/global';

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleResetRequest() {
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!isValidEmail(email)) {
      setError('Enter a valid email address');
      return;
    }

    setError('');
    setLoading(true);

    const { error: resetError } = await sendPasswordResetEmail(email);
    setLoading(false);

    if (resetError) {
      Alert.alert('Reset Failed', resetError.message);
      return;
    }

    Alert.alert(
      'Check Your Email',
      'If an account exists for this email, a password reset link has been sent.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  }

  return (
    <SafeAreaView style={globalStyles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>
            Enter your registered email and we will send you a reset link.
          </Text>

          <Card>
            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="personnel@traffic.gov"
              keyboardType="email-address"
              error={error}
            />

            <Button
              title="Send Reset Link"
              onPress={handleResetRequest}
              loading={loading}
            />

            <Pressable onPress={() => navigation.goBack()} style={styles.backLink}>
              <Text style={styles.backText}>Back to Login</Text>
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
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: '800',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
    lineHeight: 22,
  },
  backLink: {
    alignSelf: 'center',
    marginTop: theme.spacing.md,
    padding: theme.spacing.xs,
  },
  backText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.info,
    fontWeight: '600',
  },
});
