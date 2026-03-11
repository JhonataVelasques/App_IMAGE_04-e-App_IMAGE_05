import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: 'white',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 25
    }}>

      {/* Imagem */}
      <Image
        source={require('./img/img-via-facil.png')}
        style={{
          width: 170,
          height: 170,
          marginBottom: 30
        }}
      />

      {/* Área do texto */}
      <View style={{
        width: '90%',
        alignItems: 'center'
      }}>

        <Text style={{
          fontSize: 22,
          fontWeight: 'bold',
          color: 'black',
          textAlign: 'center',
          marginBottom: 15
        }}>
          Bem-vindo(a) ao aplicativo Via Fácil!
        </Text>

        <Text style={{
          fontSize: 15,
          color: 'gray',
          textAlign: 'center',
          lineHeight: 22
        }}>
          O aplicativo Via Fácil tem como objetivo apresentar uma solição digital que auxilie
          cadeirantes na mobilidade urbana. A proposta consiste na criação de um aplicativo colaborativo,
          semelhante ao Waze, no qual os usuários poderão indicar e avaliar locais com base na
          acessibilidade, além de sugerir rotas seguras e adaptadas.
        </Text>

      </View>

      {/* Botões */}
      <View style={{
        flexDirection: 'row',
        marginTop: 35
      }}>

        <View style={{
          borderWidth: 1,
          borderColor: 'blue',
          borderRadius: 25,
          paddingVertical: 10,
          paddingHorizontal: 30,
          marginRight: 15
        }}>
          <Text style={{
            color: 'blue',
            fontSize: 16
          }}>
            Pular
          </Text>
        </View>

        <View style={{
          backgroundColor: 'blue',
          borderRadius: 25,
          paddingVertical: 10,
          paddingHorizontal: 35
        }}>
          <Text style={{
            color: 'white',
            fontSize: 16
          }}>
            Próximo
          </Text>
        </View>

      </View>

      {/* Bolinha */}
      <View style={{
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: 'blue',
        marginTop: 50
      }} />

    </View>
  );
}

export default App;