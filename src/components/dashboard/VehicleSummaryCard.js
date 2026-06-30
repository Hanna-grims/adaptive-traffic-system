import { View, Text, StyleSheet } from 'react-native';
import Card from '../Card';
import { theme } from '../../constants';

export default function VehicleSummaryCard({
  cars = 18,
  motorcycles = 9,
  buses = 2,
  trucks = 1,
}) {
  const Item = ({ icon, label, value }) => (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>

      <Text style={styles.value}>{value}</Text>
    </View>
  );

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>🚗 Vehicle Detection</Text>

      <Item icon="🚗" label="Cars" value={cars} />
      <Item icon="🏍" label="Motorcycles" value={motorcycles} />
      <Item icon="🚌" label="Buses" value={buses} />
      <Item icon="🚚" label="Trucks" value={trucks} />
    </Card>
  );

  <VehicleSummaryCard
  cars={18}
  motorcycles={9}
  buses={2}
  trucks={1}
/>

}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
    color: theme.colors.textPrimary,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  icon: {
    fontSize: 20,
    marginRight: 10,
  },

  label: {
    fontSize: 16,
    color: theme.colors.textPrimary,
  },

  value: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.primary,
  },
});