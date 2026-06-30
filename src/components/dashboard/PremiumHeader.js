import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../constants";

export default function PremiumHeader({
  userName = "Operator",
  darkMode = false,
  onToggleTheme = () => {},
}) {
  return (
    <LinearGradient
      colors={["#f1660f", "#e1681d"]}
      style={styles.container}
    >
      <View style={styles.topRow}>

        <View style={styles.logoSection}>

          {/* Replace with your own logo later */}
          <Image
            source={require("../../../assets/icon.png")}
            style={styles.logo}
          />

          <View>

            <Text style={styles.title}>
              Adaptive Traffic
            </Text>

            <Text style={styles.subtitle}>
              Monitoring System
            </Text>

          </View>

        </View>

        <TouchableOpacity
          style={styles.themeButton}
          onPress={onToggleTheme}
        >
          <MaterialCommunityIcons
            name={darkMode ? "weather-night" : "white-balance-sunny"}
            size={24}
            color="white"
          />
        </TouchableOpacity>

      </View>

      <View style={styles.bottomRow}>

        <View>

          <Text style={styles.welcome}>
            Hello, {userName} 👋
          </Text>

          <Text style={styles.role}>
            Traffic Operator
          </Text>

        </View>

        <View style={styles.status}>

          <View style={styles.dot} />

          <Text style={styles.online}>
            System Online
          </Text>

        </View>

      </View>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({

container:{
borderRadius:25,
padding:20,
marginBottom:20,
},

topRow:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

logoSection:{
flexDirection:"row",
alignItems:"center",
},

logo:{
width:60,
height:60,
marginRight:15,
borderRadius:15,
},

title:{
fontSize:22,
fontWeight:"800",
color:"white",
},

subtitle:{
fontSize:15,
color:"#DCE8FF",
},

themeButton:{
backgroundColor:"rgba(255,255,255,0.15)",
padding:12,
borderRadius:30,
},

bottomRow:{
marginTop:25,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

welcome:{
fontSize:22,
fontWeight:"700",
color:"white",
},

role:{
marginTop:5,
fontSize:15,
color:"#DCE8FF",
},

status:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"rgba(255,255,255,0.15)",
paddingHorizontal:14,
paddingVertical:8,
borderRadius:30,
},

dot:{
width:10,
height:10,
borderRadius:20,
backgroundColor:"#22C55E",
marginRight:8,
},

online:{
color:"white",
fontWeight:"700",
},

});