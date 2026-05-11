import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ButtonGroup } from "react-native-elements";
import { NavigationContainer, NavigationIndependentTree } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const colors = ['blue', 'green', 'yellow', 'pink'];

const TelaPrincipal = ({ navigation }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePress = (index) => {
    setSelectedIndex(index);
    navigation.navigate('TelaCorFundo', { color: colors[index] });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecione uma cor:</Text>
      <ButtonGroup
        onPress={handlePress}
        selectedIndex={selectedIndex}
        buttons={['Azul', 'Verde', 'Amarelo', 'Rosa']}
        containerStyle={styles.buttonGroup}
      />
    </View>
  );
}

const ColorTela = ({ route }) => {
  const { color } = route.params;
  return <View style={[styles.colorScreen, { backgroundColor: color }]} />;
};

export default function App() {
  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="TelaPrincipal">
          <Stack.Screen name="TelaPrincipal" component={TelaPrincipal} options={{ title: 'Tela Principal' }} />
          <Stack.Screen name="TelaCorFundo" component={ColorTela} options={{ title: 'Tela de Cor de Fundo' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  buttonGroup: {
    width: '80%',
  },
  colorScreen: {
    flex: 1,
  },
});