import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from '../screens/HomeScreen';
import AddEditTaskScreen from '../screens/AddEditTaskScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Tasks" component={HomeScreen} />
        <Stack.Screen name="AddEditTask" component={AddEditTaskScreen} options={{ title: 'Add/Edit Task' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
