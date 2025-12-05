import React, { useEffect, useRef } from 'react';
import {
  Animated,
  View,
  Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/RootNavigation';
import images from '../../../assets/images';
import styles from './style';

const { width, height } = Dimensions.get('window');

type Splash2NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash2'>;

export default function Splash2Screen() {
  const navigation = useNavigation<Splash2NavigationProp>();

  const opacity = useRef(new Animated.Value(1)).current;
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const scale = useRef(new Animated.Value(1)).current;

 useEffect(() => {
  const timeout = setTimeout(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.15,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(position, {
        toValue: { x: -width / 2 + 50, y: -height / 2 + 50 },
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate slightly before animation ends to avoid white flash
    setTimeout(() => {
      navigation.replace('Home');
    }, 500); // Slightly before animation ends (1000ms)
  }, 700); // Initial delay

  return () => clearTimeout(timeout);
}, []);


  return (
    <View style={styles.container}>
      <Animated.Image
        source={images.logo}
        style={[
          styles.logo,
          {
            opacity,
            transform: [
              { translateX: position.x },
              { translateY: position.y },
              { scale },
            ],
          },
        ]}
        resizeMode="cover"
      />
    </View>
  );
}
