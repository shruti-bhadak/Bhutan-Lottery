import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, View, TextStyle, StyleProp } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';


interface AnimatedGradientTextProps {
  text: string;
  textStyle?: StyleProp<TextStyle>;
}

export default function AnimatedGradientText({ text, textStyle }: AnimatedGradientTextProps) {
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(translateX, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const animatedTranslateX = translateX.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <MaskedView
      maskElement={
        <View style={styles.maskContainer}>
          <Text style={[styles.text, textStyle]}>{text}</Text>
        </View>
      }
    >
      <Animated.View
        style={[
          styles.gradientWrapper,
          { transform: [{ translateX: animatedTranslateX }] },
        ]}
      >
        <LinearGradient
          colors={['#FFD700', '#FF8C00', '#FF0000', '#FFD700']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </MaskedView>
  );
}

const styles = StyleSheet.create({
  text: {
    fontWeight: 'bold',
    fontSize: 30,
    textAlign: 'center',
  },
  maskContainer: {
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientWrapper: {
    width: 800,
    height: 50,
  },
});
