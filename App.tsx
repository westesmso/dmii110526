import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, FlatList } from "react-native";
import { ButtonGroup, Button, Card } from "react-native-elements";
import { NavigationContainer, NavigationIndependentTree } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();
const screens = ['Home', 'Cadastro', 'Tabela de Preços'];

const HomeScreen = ({ navigation }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePress = (index) => {
    setSelectedIndex(index);
    navigation.navigate(screens[index + 1]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao App de Cores!</Text>
      <ButtonGroup
        onPress={handlePress}
        selectedIndex={selectedIndex}
        buttons={['Cadastro', 'Tabela de Preços']}
        containerStyle={styles.buttonGroup}
        buttonStyle={styles.button}
        selectedButtonStyle={styles.selectedButton}
        textStyle={styles.buttonText}
      />
    </View>
  )
}

const CadastroScreen = () => {
  const [nome, setNome] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Pessoa</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        placeholderTextColor='#888'
        value={nome}
        onChangeText={setNome}
      />
      <Button title="Salvar" onPress={() => alert(`Nome salvo: ${nome}`)} />
    </View>
  )
}

const TabelaScreen = () => {
  const carros = [
    { modelo: 'Toyota Corolla', preco: 'R$ 80.000' },
    { modelo: 'Honda Civic', preco: 'R$ 90.000' },
    { modelo: 'Ford Focus', preco: 'R$ 75.000' },
    { modelo: 'Chevrolet Cruze', preco: 'R$ 85.000' },
    { modelo: 'Volkswagen Golf', preco: 'R$ 95.000' },
    { modelo: 'Hyundai Elantra', preco: 'R$ 78.000' },
    { modelo: 'Nissan Sentra', preco: 'R$ 82.000' },
    { modelo: 'Mazda 3', preco: 'R$ 88.000' },
    { modelo: 'Subaru Impreza', preco: 'R$ 92.000' },
    { modelo: 'Kia Forte', preco: 'R$ 77.000' },
  ]

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tabela de Preços de Carros</Text>
      <FlatList
        data={carros}
        keyExtractor={(item) => item.modelo}
        renderItem={({ item }) => (
          <Card containerStyle={styles.card}>
            <Card.Title style={styles.cardTitle}>{item.modelo}</Card.Title>
            <Card.Divider />
            <Text style={styles.cardText}>{item.preco}</Text>
          </Card>
        )}
      />
    </View>
  )
}

export default function App() {
  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Cadastro" component={CadastroScreen} />
          <Stack.Screen name="Tabela de Preços" component={TabelaScreen} />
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
  input: {
    width: '80%',
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    color: '#000',
  },
  card: {
    width: '90%',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cardText: {
    fontSize: 16,
    color: '#555',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
});