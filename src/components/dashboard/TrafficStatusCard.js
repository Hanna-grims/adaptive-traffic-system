import { View, Text, StyleSheet } from 'react-native';
import Card from '../Card';
import { theme } from '../../constants';

export default function TrafficStatusCard({
  title,
  color,
  countdown,
}) {
  const isGreen = color === 'GREEN';

  return (
    <Card style={styles.card}>

      <Text style={styles.title}>
        🚦 {title}
      </Text>

      <View style={styles.center}>

        <View
          style={[
            styles.light,
            {
              backgroundColor: isGreen ? '#22C55E' : '#EF4444',
            },
          ]}
        />

        <Text
          style={[
            styles.status,
            {
              color: isGreen ? '#16A34A' : '#DC2626',
            },
          ]}
        >
          {color}
        </Text>

        <Text style={styles.time}>
          {countdown}s Remaining
        </Text>

      </View>

    </Card>
  );
}

const styles = StyleSheet.create({

card:{
flex:1,
marginHorizontal:5,
marginBottom:20
},

title:{
fontSize:18,
fontWeight:'700',
marginBottom:20,
color:theme.colors.textPrimary
},

center:{
alignItems:'center'
},

light:{
width:90,
height:90,
borderRadius:45,
marginBottom:20
},

status:{
fontSize:26,
fontWeight:'800'
},

time:{
marginTop:10,
fontSize:16,
color:theme.colors.textSecondary
}

});