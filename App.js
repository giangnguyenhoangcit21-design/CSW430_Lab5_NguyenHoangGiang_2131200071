import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MenuProvider } from 'react-native-popup-menu';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';

import AddServiceScreen from './components/AddServiceScreen';
import ServiceDetailScreen from './components/ServiceDetailScreen';
import EditServiceScreen from './components/EditServiceScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <MenuProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Login"
          screenOptions={{ 
            headerStyle: { backgroundColor: '#ff4d6d' }, 
            headerTintColor: '#fff',
            headerTitleAlign: 'center'
          }}
        >
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AddService" component={AddServiceScreen} options={{ title: 'Add Service' }} />
          <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: 'Service detail' }} />
          <Stack.Screen name="EditService" component={EditServiceScreen} options={{ title: 'Edit Service' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </MenuProvider>
  );
}