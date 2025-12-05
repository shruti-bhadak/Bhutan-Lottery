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
    marginLeft:6
  },
  headerTitle: {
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

  formContainer: {
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 25,
    borderWidth: 1.2,
    borderColor: '#7B636350',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#7B6363',
  },
  messageBox: {
    height: 120,
    alignItems: 'flex-start',
  },
  messageInput: {
    height: '100%',
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#5e4444',
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default styles;
