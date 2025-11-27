import { StyleSheet, Text, TouchableOpacity } from "react-native";

export function SkillCard() {
  return(
          <TouchableOpacity style={styles.buttonSkill}>
        <Text style={styles.buttonText}>Skill nova</Text>
        </TouchableOpacity>
  )
}

export const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#121015',
    paddingHorizontal:20, 
    paddingVertical:50
  },
  buttonText: {
  color: '#fff',
  fontSize: 16
},
  buttonSkill:{
 backgroundColor:'#1f1e25',
    color: '#fff',
    fontSize:18,
    marginTop: 12,
    alignItems: 'center',
    borderRadius: 7

  },
})

