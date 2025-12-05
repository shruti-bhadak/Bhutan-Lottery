import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import styles from './style';

import images from '../../assets/images';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigation';

type SettingNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Setting'>;

const SettingsScreen = () => {
  const navigation = useNavigation<SettingNavigationProp>();

  const handleTermsPress = () => {
    navigation.navigate('Terms'); 
  }

  const handlePrivacyPress = () => {
    navigation.navigate('Privacy'); 
  }

  const handleHelpPress = () => {
    navigation.navigate('Help'); 
  }

  return (
    <ImageBackground source={images.gradientbackground} style={styles.background}>
      <Image source={images.redball} style={styles.ballTopLeft} />
      <Image source={images.greenball} style={styles.ballMiddleRight} />

      <View style={styles.container}>
        
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <FontAwesome5 name="arrow-left" size={20} color="#7B6363" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.box} onPress={handleTermsPress}>
            <FontAwesome5 name="file-alt" size={20} color="#944F00" />
            <Text style={styles.boxText}>Terms &{"\n"}Conditions</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.box} onPress={handlePrivacyPress}>
            <FontAwesome5 name="shield-alt" size={20} color="#944F00" />
            <Text style={styles.boxText}>Privacy{"\n"}Policy</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.longBox} onPress={handleHelpPress}>
          <FontAwesome5 name="question-circle" size={20} color="#944F00" />
          <Text style={styles.boxText}>Help & Support</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default SettingsScreen;
