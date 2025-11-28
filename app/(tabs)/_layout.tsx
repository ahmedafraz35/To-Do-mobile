import IonIcons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router'
import React from 'react'
import { StyleSheet } from 'react-native'

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions ={{
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'grey',
        tabBarStyle:{
            backgroundColor: '#1e293b',
            borderTopColor: 'yellow',
            borderTopWidth:1,
            height: 90,
            paddingBottom: 30,
            paddingTop: 10,
            tabBarLabelStyle:{
                fontSize: 16,
                fontWeight: "600",
            },
            headerShown: false
        }
      }}>
        <Tabs.Screen name="index"
         options={{
            title: 'Todos',
             headerShown: false,
            tabBarIcon: ({color,size}) => (
                <IonIcons name='flash-outline' size={size} color={color}/>
            ) 
            }}
              />
        <Tabs.Screen name="settings"
         options={{
            title: 'Settings',
             headerShown: false,
            tabBarIcon: ({color,size}) => (
                <IonIcons name='settings' size={size} color={color} />
            ) 
            }}
              />
        
    </Tabs>
  )
}

export default TabsLayout

const styles = StyleSheet.create({})