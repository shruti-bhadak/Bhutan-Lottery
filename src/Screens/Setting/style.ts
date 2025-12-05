import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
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
  
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7B6363',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  box: {
    width: '48%',
    height: 80,
    backgroundColor: '#fff6ef',
    borderRadius: 14,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#e2c4a2',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  longBox: {
    height: 80,
    backgroundColor: '#fff6ef',
    borderRadius: 14,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#e2c4a2',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  boxText: {
    fontSize: 14,
    color: '#944F00',
    textAlign: 'center',
    marginTop: 5,
  },
  ballTopLeft: {
    position: 'absolute',
    top: 150,
    left: -10,
    width: 100,
    height: 150,
    opacity: 0.9,
  },
  ballMiddleRight: {
    position: 'absolute',
    top: 420,
    right: -10,
    width: 100,
    height: 150,
    opacity: 0.9,
  },
});

export default styles;
