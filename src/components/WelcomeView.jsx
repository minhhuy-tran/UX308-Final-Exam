import { Text, Image, TouchableOpacity, View } from 'react-native';
import InputBar from "./InputBar"

export default function({scrollToBottom, sendMessage, setInputBarText, inputBarText}){
    return(
        <>
        <Image source={require('../../images/clippers.jpg')} style={{marginTop: 20, marginBottom: 16, width: 350, height: 150, alignSelf: 'center'}}/>
        <Text style={{textAlign: 'center', fontWeight: 'bold', fontSize: 22, marginBottom: 24}}>Welcome to Good Cuts! </Text>
                <InputBar 
                  onSendPressed={sendMessage} 
                  onSizeChange={() => scrollToBottom(false)}
                  onChangeText={setInputBarText}
                  text={inputBarText}
                />
        <TouchableOpacity onPress={() => setInputBarText("What cuts do you offer?")} style={{backgroundColor: '#309fdb', borderRadius: 20, paddingVertical: 10, paddingHorizontal: 16, marginTop: 16, marginHorizontal: 40}}>
    <Text style={{textAlign: 'center', color: 'white'}}>What cuts do you offer?</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setInputBarText("Do you offer a wash?")} style={{backgroundColor: '#309fdb', borderRadius: 20, paddingVertical: 10, paddingHorizontal: 16, marginTop: 8, marginHorizontal: 40}}>
    <Text style={{textAlign: 'center', color: 'white'}}>Do you offer a wash?</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setInputBarText("Can I buy shampoo?")} style={{backgroundColor: '#309fdb', borderRadius: 20, paddingVertical: 10, paddingHorizontal: 16, marginTop: 8, marginHorizontal: 40}}>
    <Text style={{textAlign: 'center', color: 'white'}}>Can I buy shampoo?</Text>
</TouchableOpacity>
        </>
    )
}