import { Text, Touchable, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { StyleSheet } from "react-native";
interface ButtonProps extends TouchableOpacityProps {
  title: string
}

export function Button({onPress}: ButtonProps)
 {
return (

    <TouchableOpacity style=      {styles.button} 
    activeOpacity={0.5} 
    // onPress={handleAddNewSkill}
    >
      <Text style={styles.buttonText}>
        Add
      </Text>
    </TouchableOpacity>
    )}

const styles = StyleSheet.create({
  button: {
    backgroundColor:'#a370f7',
    padding:15,
    borderRadius:7,
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
  },
})

