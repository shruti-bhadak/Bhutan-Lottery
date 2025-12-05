import { StyleSheet } from 'react-native';
import { Dimensions } from 'react-native';
const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: 100,
    height: 100,
    zIndex: 10,
  },
  textWrapper: {
    position: 'absolute',
    top: 180,
    alignSelf: 'center',
  },
  ballTopLeft: {
    position: 'absolute',
    top: 100,
    left: -30,
    width: 120,
    height: 170,
    opacity: 0.9,
  },
  ballMiddleRight: {
    position: 'absolute',
    top: 450,
    right: -20,
    width: 100,
    height: 150,
    opacity: 0.9,
  },
  bottomContent: {
  position: 'absolute',
  bottom: 40,
  width: '100%',
  alignItems: 'center',
  paddingHorizontal: 20,
},

bottomTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#9D1A12',
  marginBottom: 20,
  textAlign: 'center',
},

bottomSubtitle: {
  fontSize: 14,
  color: '#333',
  textAlign: 'center',
  marginBottom: 30,
  lineHeight: 20,
},

getStartedButton: {
  backgroundColor: '#E3C197',
  borderRadius: 25,
  paddingVertical: 12,
  width: screenWidth * 0.85,
  alignSelf: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 4,
  alignItems: 'center',
},

getStartedButtonText: {
  fontSize: 16,
  fontWeight: '500',
  color: '#6b4e3d',
},

});

export default styles;
