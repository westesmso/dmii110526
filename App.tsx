import React, { useState } from "react";
import { StyleSheet, Image, Text, View } from "react-native";
import { Card, Button, Icon, Rating } from "react-native-elements";

export default function App() {
  const [visibleSection, setVisibleSection] = useState(null);

  return (
    <View style={styles.container}>
      <Card containerStyle={styles.card}>
        <View style={styles.header}>
          <Image
            source={{
              uri: 'https://cdn.pixabay.com/photo/2015/10/18/20/15/woman-995164_1280.png'
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.title}>Joyce Dias</Text>
            <Text style={styles.subtitle}>Gerente de Vendas</Text>
          </View>
        </View>

        <Card.Image
          source={{
            uri: 'https://cdn.pixabay.com/photo/2019/08/08/23/33/car-4393990_1280.jpg'
          }}
          style={styles.image}
        />

        <View style={styles.ratingContainer}>
          <Rating imageSize={20} readonly startingValue={4.5} />
          <Text style={styles.ratingText}> (4.5) </Text>
        </View>

        <Text style={styles.description}>
          Vendedora de veículos antigos e raros do mercado automobilistico. Apaixonada por carros clássicos e histórias por trás de cada modelo. Com mais de 20 anos de experiência, ofereço um serviço personalizado para colecionadores e entusiastas.
        </Text>


        <View style={styles.buttonContainer}>
          <Button
            icon={<Icon name="code" color="white" />}
            title='Empresa'
            buttonStyle={styles.buttonPrimary}
            onPress={() =>
              setVisibleSection(
                visibleSection === 'projetos' ? null : 'projetos'
              )
            }
          />
          <Button
            icon={<Icon name='message' color='white' />}
            title='Contato'
            buttonStyle={styles.buttonSecondary}
            type="outline"
            onPress={() =>
              setVisibleSection(visibleSection === 'contato' ? null : 'contato')
            }
          />
        </View>

        {visibleSection === 'contato' && (
          <View style={styles.detailsContainer}>
            <Text style={styles.detailsText}>
              📩 Email: joyce.dias@email.com
            </Text>
            <Text style={styles.detailsText}>📞 Telefone: (11) 98765-4321</Text>
            <Text style={styles.detailsText}>
              📍 Localização: São Paulo, Brasil
            </Text>
          </View>
        )}

        {visibleSection === 'projetos' && (
          <View style={styles.detailsContainer}>
            <Text style={styles.detailsText}>🏭 Empresa: Silva Car Engine</Text>
            <Text style={styles.detailsText}>
              🔧Área: Vendas de veículos antigos e raros
            </Text>
            <Text style={styles.detailsText}>
              🌏 Website: www.cartech.com.br
            </Text>
          </View>
        )}
      </Card>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    borderRadius: 15,
    padding: 15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle:{
    fontSize: 14,
    color: '#777',
  },
  image: {
    borderRadius: 10,
    marginBottom:15,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  ratingText:{
    marginLeft: 5,
    fontSize: 16,
    color:'#333',
  },
  description: {
    marginVertical: 10,
    textAlign: 'center',
    fontSize: 16,
    color: '#444',
  },
  buttonContainer:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  buttonPrimary:{
    backgroundColor: '#007BFF',
    borderRadius: 10,
  },
  buttonSecondary: {
    backgroundColor: '#007BFF',
    borderRadius: 10,
  },
  detailsContainer: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
  },
  detailsText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
});