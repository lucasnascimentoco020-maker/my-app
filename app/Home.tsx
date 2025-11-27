import { Background } from "@react-navigation/elements";
import { useState } from "react";
import { Button, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SkillCard } from "./components/SkillCard";
import { StyleSheet } from "react-native";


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
   newMySkills ([...mySkills, data])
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


  <Button title="Adicionar" onPress={handleAddNewSkill}/>
    {
      mySkills.map(skill => (
          <SkillCard />
      ))
    }
  
      {/* <Text style={styles.textFooter}>NewSkill</Text> */}
     </SafeAreaView>
  )
}

export const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#121015',
    paddingHorizontal:20, 
    paddingVertical:50
  },
  title: {
    color: '#fff'
  },
  input: {
    backgroundColor:'#1f1e25',
    color: '#fff',
    fontSize:18,
    padding: Platform.OS === 'ios'? 15: 10,
    marginTop:30,
    borderRadius:7
    
  },
  textFooter: {
        alignSelf: 'flex-end',
        color:'#fff'
      }
})

