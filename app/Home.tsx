import { Background } from "@react-navigation/elements";
import { useState } from "react";
import { Button, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface SkillData {
  id:number
  name: string
}

export  function Home() {
  const [newSkill, setNewSkill] = useState('') 
  const [mySkills, newMySkills] = useState <SkillData[]>([])

  function handleAddNewSkill () {
    const data = {
      id: new Date().getTime(),
      name: newSkill
    }

   // ['programa', 'react native', 'proximo item']
   // setMySkills(oldState => [...oldState, data]) 
   setMySkills ([...mySkills, data])
  }

  return (
    <SafeAreaView style={styles.container}>
    <Text style={styles.title}>Bem vindo, Lucas</Text>
    <TextInput 
    style={styles.input}
    placeholder="white your skill"
    placeholderTextColor='#555'
    onChangeText={setNewSkill} //
    />
    
    <TouchableOpacity style=      {styles.button} 
    activeOpacity={0.5} 
    onPress={handleAddNewSkill}
    >


      <Text style={styles.buttonText}>Add</Text>
    </TouchableOpacity>

    {
      mySkills.map(skill => (
        <TouchableOpacity>
        <Text>{skill.name}</Text>
        </TouchableOpacity>
      ))
    }
  
      {/* <Text style={styles.textFooter}>NewSkill</Text> */}
     </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    BackgroundColor: '#121015',
    paddingHorinzontal:20,
    paddingVertical:50
  },
  title: {
    color: '#fff'
  }
  input: {
    backgroundColor:'#1f1e25',
    color: '#fff',
    fontSize:18,
    padding: Platform.OS === 'ios'? 15: 10,
    MarginTop:30,
    borderRadius:7
  }
  button: {
    backgroundColor:'#a370f7',
    padding:15,
    borderRadius:7,
    alignItens: 'center'
  }
  buttonText: {
    color: '#fff',

  }
  buttonSkill:{
 backgroundColor:'#1f1e25',
    color: '#fff',
    fontSize:18,
    marginTop: 12,
    borderRadius: 7

  },
  textFooter: {
        alignSelf: 'flex-end',
        color:'#fff'
      }
})

