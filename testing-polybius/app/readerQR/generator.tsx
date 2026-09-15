import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';
import QRCode from "react-native-qrcode-svg";

const generator = () => {
  const [inputValue, setInputValue] = React.useState("https://es.wikipedia.org/wiki/Daredevil");
  const [qrValue, setQrValue] = React.useState(inputValue);

  const handleInputChange = (text: string) => {
    setInputValue(text);
    setQrValue('');
  };

  const generateQRCode = () => {
    setQrValue(inputValue);
  }

  return (
    <View style={styles.continer}>
      <TextInput 
      style={styles.input}
      placeholder='Enter Text or URl' 
      autoCapitalize='none'
      onChangeText={handleInputChange}
      value={inputValue}
      />


      <TouchableOpacity onPress={generateQRCode} style={{backgroundColor: 'blue', padding: 10, borderRadius: 5, marginBottom: 20}}>
        <Text style={{color: '#ffff'}}>Generate QR Code</Text>
      </TouchableOpacity>


      {qrValue ? (
        <QRCode 
        value={qrValue}
        size={200}
        color='black'
        backgroundColor='white'
        />
      ): null}
    </View>
  )
}

export default generator

const styles = StyleSheet.create({
  continer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,

  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '100%'

  },
})