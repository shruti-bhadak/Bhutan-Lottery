import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  ballTopLeft: {
    position: 'absolute',
    top: 200,
    left: -10,
    width: 100,
    height: 150,
    opacity: 0.9,
  },
  ballMiddleRight: {
    position: 'absolute',
    top: 450,
    right: -10,
    width: 100,
    height: 150,
    opacity: 0.9,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 30,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
    color: '#7B6363',
  },
  backButton: {
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 8,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 5,
    color: '#7B6363',
  },
  text: {
    fontSize: 14,
    color: '#7B6363',
    lineHeight: 22,
    paddingLeft:10,
    fontWeight: '400',
    marginTop: 10,
  },
});

export default styles;
