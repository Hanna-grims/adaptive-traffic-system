import { View, Text, StyleSheet } from "react-native";
import Card from "../Card";
import { theme } from "../../constants";

export default function CameraFeedCard() {
  return (
    <Card style={styles.card}>

      <View style={styles.header}>

        <Text style={styles.title}>
          📹 Live Camera Feed
        </Text>

        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>
            LIVE
          </Text>
        </View>

      </View>

      <View style={styles.cameraContainer}>

        <Text style={styles.cameraIcon}>
          📷
        </Text>

        <Text style={styles.cameraText}>
          Raspberry Pi Camera
        </Text>

        <Text style={styles.loading}>
          Waiting for stream...
        </Text>

      </View>

      <View style={styles.footer}>

        <View style={styles.dot} />

        <Text style={styles.connected}>
          Connected
        </Text>

      </View>

    </Card>
  );
}

const styles = StyleSheet.create({

card:{
marginBottom:20
},

header:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:15
},

title:{
fontSize:18,
fontWeight:"700",
color:theme.colors.textPrimary
},

liveBadge:{
backgroundColor:"#ff3b30",
paddingHorizontal:12,
paddingVertical:5,
borderRadius:30
},

liveText:{
color:"white",
fontWeight:"700",
fontSize:12
},

cameraContainer:{
height:250,
backgroundColor:"#202938",
borderRadius:15,
justifyContent:"center",
alignItems:"center"
},

cameraIcon:{
fontSize:60,
marginBottom:15
},

cameraText:{
fontSize:20,
fontWeight:"700",
color:"white"
},

loading:{
marginTop:10,
fontSize:15,
color:"#B8C2CC"
},

footer:{
marginTop:15,
flexDirection:"row",
alignItems:"center"
},

dot:{
width:10,
height:10,
borderRadius:20,
backgroundColor:"#1DD75B",
marginRight:8
},

connected:{
fontWeight:"600",
fontSize:15
}

});