import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (

    <View style={{
      flex: 1,
      backgroundColor: '#e5e5e5',
      alignItems: 'center'
    }}>

      {/* Barra superior */}
      <View style={{
        width: '100%',
        backgroundColor: '#26269d',
        paddingTop: 40,
        paddingBottom: 10,
        alignItems: 'center'
      }}>
        <Text style={{
          color: 'white',
          fontSize: 18,
          fontWeight: 'bold'
        }}>
          Via Fácil
        </Text>

        <Text style={{
          color: 'white',
          fontSize: 10
        }}>
          Para Cadeirantes
        </Text>
      </View>

<View style={{
        width: '100%',
        backgroundColor: '#6060c4',
        paddingTop: 40,
        paddingBottom: 10,
        alignItems: 'center'
      }}>

      </View>

      {/* Área central */}
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '85%'
      }}>

        {/* Logo circular */}
        <View>
          <Image
            source={require('./img/img-via-facil.png' )}
            style={{
            width: 150,
            height: 150,
            marginBottom: 20,
            borderRadius: 70,
            }}
          />
        </View>
        
        {/* Texto */}
        <Text style={{
          textAlign: 'center',
          fontSize: 18,
          color: '#333',
          lineHeight: 28
        }}>
          O Via Fácil chegou para ampliar{"\n"}
          o direito de ir e vir aos{"\n"}
          usuários de cadeira de rodas,{"\n"}
          pois eles também precisam ter qualidade{"\n"}
          de vida e exercer seu papel como cidadão!
        </Text>

      </View>


      {/* Barra inferior */}
      <View style={{
        width: '100%',
        height: 40,
        backgroundColor: '#26269d'
      }} />

    </View>

  );
}

export default App;