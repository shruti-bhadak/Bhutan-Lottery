import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
  Alert,
} from 'react-native';
import styles from './style';
import images from '../../assets/images';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigation';

type HelpNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Help'>;

const HelpScreen = () => {
  const navigation = useNavigation<HelpNavigationProp>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      Alert.alert('Validation Error', 'Please fill all the fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('https://bhutanlottery.stgserver.site/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        Alert.alert('Help and support submitted successfully.');
        setName('');
        setEmail('');
        setMessage('');
        navigation.navigate('Home');
      } else {
        Alert.alert('Error', data.message || 'Something went wrong.');
      }
    } catch (error) {
      console.error('API Error:', error);
      Alert.alert('Error', 'Unable to submit. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground source={images.gradientbackground} style={styles.background}>
      <Image source={images.redball} style={styles.ballTopLeft} />
      <Image source={images.greenball} style={styles.ballMiddleRight} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <FontAwesome5 name="arrow-left" size={20} color="#7B6363" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
      </View>

      <ScrollView contentContainerStyle={styles.formContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Full Name"
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholderTextColor="#7B636380"
          />
          <FontAwesome5 name="user" size={18} color="#7B636380" style={styles.icon} />
        </View>

        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Email ID"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholderTextColor="#7B636380"
          />
          <FontAwesome5 name="envelope" size={18} color="#7B636380" style={styles.icon} />
        </View>

        <View style={[styles.inputWrapper, styles.messageBox]}>
          <TextInput
            placeholder="Type your message here......."
            style={[styles.input, styles.messageInput]}
            value={message}
            onChangeText={setMessage}
            multiline
            placeholderTextColor="#7B636380"
          />
          <FontAwesome5 name="pen" size={18} color="#7B636380" style={styles.icon} />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && { opacity: 0.7 }]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitText}>{loading ? 'Submitting...' : 'Submit'}</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
};

export default HelpScreen;
