import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
  },
  ballTopLeft: {
    position: 'absolute',
    top: 200,
    left: -50,
    width: 120,
    height: 150,
    opacity: 0.2,
  },
  ballMiddleRight: {
    position: 'absolute',
    top: 450,
    right: -40,
    left: -50,
    width: 120,
    height: 150,
    opacity: 0.2,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 20,
  },
  
  logoTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  logo: {
    width: 40,
    height: 40,
    marginLeft: 8,
  },
  
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft:8
  },
  
  bhutanText: {
    color: '#D72638', 
  },
  
  lotteryText: {
    color: '#F9A825', 
  },
  
  settingsIcon: {
    width: 28,  
    height: 28,
    marginRight: 8,
    tintColor: '#000',
  },
  
  liveDrawContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    elevation: 2,
    minWidth: 340,
    borderColor: '#F2BB0E',
    borderWidth:1
  },
  youtubeIcon: {
    width: 40,
    height: 25,
    marginRight: 8,
    borderRadius: 8,
  },
  liveText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: 165,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
  },
  activeTab: {
    backgroundColor: '#F2BB0E',
  },
  inactiveTab: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#F2BB0E',
  },
  activeTabText: {
    color: '#fff',
  },
  inactiveTabText: {
    color: '#8E7E7E',
  },
  wrapper: {
    alignItems: 'center',
    marginVertical: 10,
  },
  
  line: {
    width: '100%',
    height: 2,
    marginVertical: 4,
  },
  
  drawTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  fleurIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginHorizontal: 6,
  },
  
  drawTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#a0522d',
    paddingBottom:8,
    paddingTop:8
  },
  
  lotteryImage: {
    width: 340,
    height: 386,
    borderRadius: 15,
    opacity: 1,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop:-20,
    marginBottom:-20
  },
  view: {
    backgroundColor: '#a8490c',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  ViewTexxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
  animatedTextWrapper: {
    flexShrink: 1,
  },
  oldResultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff2e3',
    padding: 12,
    marginLeft:18,
    marginRight:18,
    borderRadius: 12,
    marginBottom: 10,
    marginTop: 10,
    justifyContent: 'space-between',
  },
  oldResultInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfIcon: {
    width: 30,
    height: 30,
    marginRight: 12,
  },
  oldResultDate: {
    fontWeight: 'bold',
    color: '#7B6363',
  },
  oldResultType: {
    fontSize: 12,
    color: '#555',
  },
  gradientTitleWrapper: {
    marginLeft: 8,
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  staticGradientText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },


});

export default styles;
