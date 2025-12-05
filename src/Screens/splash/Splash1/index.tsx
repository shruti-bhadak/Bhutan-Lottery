import React, { useEffect, useRef } from 'react';
import { ImageBackground, Animated ,View,Text,TouchableOpacity} from 'react-native';
import styles from './style';
import images from '../../../assets/images';
import AnimatedGradientText from '../../../shared/components/AnimatedGradientText';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/RootNavigation'; 
import { useNavigation } from '@react-navigation/native';

type Splash1ScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash1'>;

export default function Splash1Screen() {

  const navigation = useNavigation<Splash1ScreenNavigationProp>();

  const logoTranslateY = useRef(new Animated.Value(-100)).current;
  const redBallTranslateY = useRef(new Animated.Value(0)).current;
  const greenBallTranslateY = useRef(new Animated.Value(0)).current;
  const bottomTitleTranslateX = useRef(new Animated.Value(-200)).current;
  const buttonTranslateY = useRef(new Animated.Value(100)).current;

  useEffect(() => {

    Animated.parallel([
      Animated.timing(logoTranslateY, {
        toValue: 50,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(redBallTranslateY, {
        toValue: 40,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(greenBallTranslateY, {
        toValue: -40,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(bottomTitleTranslateX, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(buttonTranslateY, {
        toValue: 0,
        duration: 1000,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    navigation.navigate('Splash2'); 
  }

  return (
    <ImageBackground source={images.gradientbackground} style={styles.container}>
      
      
      <Animated.Image
        source={images.logo}
        style={[styles.logo, { transform: [{ translateY: logoTranslateY }] }]}
        resizeMode="contain"
      />

       <View style={styles.textWrapper}>
        <AnimatedGradientText text="BHUTAN LOTTERY" textStyle={{ textAlign: 'center'}} />
      </View>
     
      <Animated.Image
        source={images.redball}
        style={[styles.ballTopLeft, { transform: [{ translateY: redBallTranslateY }] }]}
      />

      <Animated.Image
        source={images.greenball}
        style={[styles.ballMiddleRight, { transform: [{ translateY: greenBallTranslateY }] }]}
      />

      <View style={styles.bottomContent}>
        <Animated.Text
          style={[
            styles.bottomTitle,
            { transform: [{ translateX: bottomTitleTranslateX }] },
          ]}
        >
          Daily Updated Lottery Results
        </Animated.Text>

        <Text style={styles.bottomSubtitle}>
          Stay informed with the latest Bhutan lottery draws, updated every day.
        </Text>

        <Animated.View
          style={[
            styles.getStartedButton,
            { transform: [{ translateY: buttonTranslateY }] },
          ]}
        >
          <TouchableOpacity onPress={handleGetStarted}>
            <Text style={styles.getStartedButtonText}>Let's Get Started</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>



    </ImageBackground>
  );
}
