import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import Login  from './Login';
import SignUp from './SignUp';
import Reset from './Reset';
import Dashboard from './Dashboard';


const Home = () => {

    const BottomTab = createBottomTabNavigator();


  return (
    <>
    <BottomTab.Navigator >
        <BottomTab.Screen name="View Reels" component={Login} />
        <BottomTab.Screen name= "Chat" component ={SignUp}  />
        <BottomTab.Screen name= "Search" component ={Reset} />
        <BottomTab.Screen name="Settings" component={Dashboard} />

    </BottomTab.Navigator>
    
    </>
  )
}
export default Home;