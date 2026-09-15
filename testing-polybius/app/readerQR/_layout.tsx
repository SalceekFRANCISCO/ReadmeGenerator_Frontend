import React from 'react'
import { Tabs } from 'expo-router'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { StatusBar } from 'expo-status-bar'

const TabLayout = () => {
  return (
    <>
        <StatusBar style="dark" />
    <Tabs>
    <Tabs.Screen name="index" options={{
        tabBarIcon: () => {
            <MaterialCommunityIcons name='qrcode-scan' size={24} />
        }
    }}
    />
    <Tabs.Screen name="generator" options={{
        tabBarIcon: () => {
            <MaterialCommunityIcons name='qrcode-plus' size={24} />
            }
        }}
        />
    </Tabs>
    </>
  )
}

export default TabLayout

