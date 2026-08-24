import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View, Alert } from 'react-native';

export default function App() {

  const [message, setMessage] = useState('Guess a number between 1-100');

  const [number, setNumber] = useState(Math.floor(Math.random() * 100) + 1);

  const [input, setInput] = useState('');

  const [amount, setAmount] = useState(1);

  const handleGuess = () => {
    const guess = parseFloat(input)

    setAmount(amount + 1);

    if (guess < number) {
      setMessage(`Your guess ${guess} is too low`);
    } else if (guess > number) {
      setMessage(`Your guess ${guess} is too high`);
    } else if (guess === number) {
      Alert.alert(`You guessed the number in ${amount} guesses`);
      setNumber(Math.floor(Math.random() * 100) + 1)
      setAmount(1);
      setMessage('Guess a number between 1-100');
    }

    setInput('');
  }

  return (

    <View style={styles.container}>

      <StatusBar style="auto" />

      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{message}</Text>
      <Text></Text>
      <TextInput
        style={{ borderWidth: 1, width: 60, height: 40 }}
        onChangeText={text => setInput(text)}
        value={input}
        keyboardType="numeric"
      />

      <View style={styles.buttons}>
        <Button title="Make a guess" onPress={handleGuess} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 140,
  },
  buttons: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 20,
  }
});