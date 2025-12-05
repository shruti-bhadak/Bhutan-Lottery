import React, { useRef, useEffect } from 'react';
import { Animated, Easing, Text } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';

const AnimatedGradientText = () => {
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(animation, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
  }, []);

  const translateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [-100,0]
  });

  return (
    <MaskedView
      maskElement={
        <Text
          style={{
            fontSize: 20,
            fontWeight: 'bold',
            paddingHorizontal: 8,
            color: 'black',
            paddingTop:4
          }}
        >
          BHUTAN LOTTERY
        </Text>
      }
    >
      <Animated.View
        style={{
          width: 200,
          height: 40,
          transform: [{ translateX }],
        }}
      >
        <LinearGradient
          colors={['#FFD700', '#FF8C00', '#FFD700']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ width: 300, height: 40 }}
        />
      </Animated.View>
    </MaskedView>
  );
};

export default AnimatedGradientText;
