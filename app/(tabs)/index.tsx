import { StyleSheet, Image, TextInput, Button, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { Text, View } from '@/components/Themed';
import PersonRequests from '@/services/api/PersonRequests';

export default function TabOneScreen() {
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function enviarFormulario(
    person: {
      nome: string;
      sobrenome: string;
      cpf: string;
      email: string;
      telefone: string;
    }
  ) {
    setCarregando(true); //Inicia o spinner
    try {
      const respostaPerson = await PersonRequests.postPerson(person);

      if (respostaPerson.ok) {
        console.log('Pessoa cadastrada com sucesso!');
        alert("Pessoa cadastrada com sucesso!");
      } else {
        console.log("Erro ao cadastrar pessoa");
        alert("Erro ao cadastrar pessoa")
      }

    } catch (error) {
      console.log('Erro na requisição!' + error);
      alert('Erro inesperado.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formulário</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Nome"
      />
      <TextInput
        style={styles.input}
        value={sobrenome}
        onChangeText={setSobrenome}
        placeholder="Sobrenome"
      />
      <TextInput
        style={styles.input}
        value={cpf}
        onChangeText={setCpf}
        placeholder='CPF'
        inputMode='numeric'
      />
      <TextInput
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
        placeholder='Telefone'
        inputMode='tel'
      />
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder='E-mail'
        inputMode='email'
      />
      <Button
        title="Enivar"
        onPress={() => enviarFormulario({
          nome: nome,
          sobrenome: sobrenome,
          cpf: cpf,
          telefone: telefone,
          email: email
        })}
      />
      {carregando && (
        <ActivityIndicator size="large" color="#007bff" style={{marginTop: 20}} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  input: {
    width: '80%',
    height: 40,
    marginTop: '3%',
    borderWidth: 1,
    borderColor: '#000000',
  }
});
