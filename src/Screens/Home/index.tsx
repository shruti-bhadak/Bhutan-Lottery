import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  ImageBackground,
  Animated,
  Easing,
  Dimensions,
  ActivityIndicator,
  Alert,
  PermissionsAndroid,
  Platform,
  Linking,
  RefreshControl,
} from 'react-native';
import styles from './style';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import images from '../../assets/images';
import LinearGradient from 'react-native-linear-gradient';
import AnimatedGradientText from '../../shared/components/AnimatedGradientText2';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigation';
import axios from 'axios';
import RNBlobUtil from 'react-native-blob-util';
import RNFS from 'react-native-fs';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigationProp>();
  const [selectedTab, setSelectedTab] = useState<'today' | 'old'>('today');
  const anim = useRef(new Animated.Value(0)).current;

  const [todayResults, setTodayResults] = useState<any[]>([]);
  const [loadingToday, setLoadingToday] = useState<boolean>(false);

  const [oldResults, setOldResults] = useState<any[]>([]);
  const [loadingOld, setLoadingOld] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<string | null>(null);

  const [refreshing, setRefreshing] = useState<boolean>(false);

  const handleLiveDrawPress = async () => {
    try {
      const res = await axios.get('https://bhutanlottery.stgserver.site/api/youtube-link');
      let url = res?.data?.url?.trim();

      if (!url) {
        Alert.alert('Error', 'No link found.');
        return;
      }

      if (url.includes('youtube.com') || url.includes('youtu.be')) {
        url = url.replace('https://www.youtube.com/', 'vnd.youtube:');
      }

      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        await Linking.openURL(res?.data?.url?.trim());
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to fetch the link.');
    }
  };

  const handleTabChange = (tab: 'today' | 'old') => {
    setSelectedTab(tab);
    Animated.timing(anim, {
      toValue: tab === 'old' ? 1 : 0,
      duration: 800,
      useNativeDriver: true,
      easing: Easing.inOut(Easing.ease),
    }).start();

    if (tab === 'old' && oldResults.length === 0) {
      fetchOldResults();
    }
  };

  useEffect(() => {
    fetchTodayResults();
  }, []);

  const fetchTodayResults = async () => {
    try {
      setLoadingToday(true);
      const res = await axios.get('https://bhutanlottery.stgserver.site/api/lottery/today-results');
      if (res.data && Array.isArray(res.data.results)) {
        setTodayResults(res.data.results);
      }
    } catch (err) {
      console.error('Error fetching today results:', err);
    } finally {
      setLoadingToday(false);
    }
  };

  const fetchOldResults = async () => {
    try {
      setLoadingOld(true);
      const res = await axios.get('https://bhutanlottery.stgserver.site/api/lottery/old-results');
      if (res.data && Array.isArray(res.data.results)) {
        setOldResults(res.data.results);
      }
    } catch (err) {
      console.error('Error fetching old results:', err);
    } finally {
      setLoadingOld(false);
    }
  };

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android' && Platform.Version < 33) {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission',
            message: 'App needs access to your storage to download the file',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    // Android 13+ doesn't need storage permission for downloads
    return true;
  };

  const downloadPDF = async (url: string, fileName: string): Promise<void> => {
    const hasPermission = await requestStoragePermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Cannot download file without storage permission.');
      return;
    }

    setDownloading(fileName);

    try {
      
const DownloadDir: string = (RNFS as any).DownloadDirectoryPath;
const DocumentDir: string = (RNFS as any).DocumentDirectoryPath;
      const filePath =
        Platform.OS === 'android' && Platform.Version >= 33
          ? `${DownloadDir}/${fileName}` // Android 13+ direct path
          : `${DownloadDir}/${fileName}`;

      await RNBlobUtil.config({
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          mime: 'application/pdf',
          title: fileName,
          path: filePath,
          description: 'Downloading PDF',
        },
      }).fetch('GET', url);

      // Alert.alert('Download Complete', `File saved to: ${filePath}`);
    } catch (err) {
      console.error(err);
      Alert.alert('Download Failed', 'An error occurred while downloading the file.');
    } finally {
      setDownloading(null);
    }
  };

  const handleViewAndDownload = async (url: string, fileName: string) => {
  // Open PDF in default viewer
  await Linking.openURL(url).catch(() => {
    Alert.alert("Error", "Unable to open the file.");
  });

  // Background download
  downloadPDF(url, fileName);
};

const onRefreshToday = async () => {
  setRefreshing(true);
  await fetchTodayResults();
  setRefreshing(false);
};


  const radius = 100;
  const redX = anim.interpolate({ inputRange: [0, 1], outputRange: [0, SCREEN_WIDTH - 20] });
  const redY = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, -radius, 0] });
  const greenX = anim.interpolate({ inputRange: [0, 1], outputRange: [SCREEN_WIDTH - 40, 0] });
  const greenY = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, radius, 0] });

  return (
    <ImageBackground source={images.gradientbackground} style={styles.backgroundImage}>
      <Animated.Image
        source={images.redball3}
        style={[styles.ballTopLeft, { transform: [{ translateX: redX }, { translateY: redY }] }]}
      />
      <Animated.Image
        source={images.greenball3}
        style={[styles.ballMiddleRight, { transform: [{ translateX: greenX }, { translateY: greenY }] }]}
      />

      <View style={styles.topBar}>
        <View style={styles.logoTitleWrapper}>
          <Image source={images.logo} style={styles.logo} />
          <AnimatedGradientText />
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Setting')}>
          <FontAwesome5 name="cog" size={20} color="#333333CC" style={{ marginRight: 8 }} />
        </TouchableOpacity>
      </View>

      <View style={styles.liveDrawContainer}>
        <TouchableOpacity style={styles.liveIndicator} onPress={handleLiveDrawPress}>
          <Image source={images.youtube} style={styles.youtubeIcon} />
          <Text style={styles.liveText}>Live Draw</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonRow}>
        {['today', 'old'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, selectedTab === tab ? styles.activeTab : styles.inactiveTab]}
            onPress={() => handleTabChange(tab as 'today' | 'old')}
          >
            <Text
              style={[
                styles.tabButtonText,
                selectedTab === tab ? styles.activeTabText : styles.inactiveTabText,
              ]}
            >
              {tab === 'today' ? "Today's Result" : 'Old Results'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
  refreshControl={
    selectedTab === 'today' ? (
      <RefreshControl
        refreshing={refreshing}
        onRefresh={onRefreshToday}
        colors={['#a0522d']} // Android indicator color
        tintColor="#a0522d"  // iOS indicator color
      />
    ) : undefined
  }
>
  {selectedTab === 'today' ? (
    <>
      {loadingToday && !refreshing ? (
        <ActivityIndicator size="large" color="#a0522d" style={{ marginTop: 20 }} />
      ) : todayResults.length > 0 ? (
        todayResults.map((draw, index) => (
          <View key={index}>
            <View style={styles.wrapper}>
              <LinearGradient
                colors={['transparent', '#e0bfbf', '#a0522d', '#e0bfbf', 'transparent']}
                locations={[0, 0.2, 0.5, 0.8, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.line}
              />
              <View style={styles.drawTimeContainer}>
                <Image source={images.time2} style={styles.fleurIcon} />
                <Text style={styles.drawTime}>{draw.show_time}</Text>
                <Image source={images.time2} style={styles.fleurIcon} />
              </View>
              <LinearGradient
                colors={['transparent', '#e0bfbf', '#a0522d', '#e0bfbf', 'transparent']}
                locations={[0, 0.2, 0.5, 0.8, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.line}
              />
            </View>
            <Image source={{ uri: draw.image_url }} style={styles.lotteryImage} resizeMode="contain" />
          </View>
        ))
      ) : (
        <Text style={{ textAlign: 'center', marginTop: 20, color: '#555' }}>
          No today's results found.
        </Text>
      )}
    </>
  ) : (
    // Old results section remains same
    <>
      {loadingOld ? (
        <ActivityIndicator size="large" color="#a0522d" style={{ marginTop: 20 }} />
      ) : oldResults.length > 0 ? (
        oldResults.map((item, index) => (
          <View key={index} style={styles.oldResultContainer}>
            <View style={styles.oldResultInfo}>
              <Image source={images.pdf} style={styles.pdfIcon} />
              <View>
                <Text style={styles.oldResultDate}>{item.date}</Text>
                <Text style={styles.oldResultType}>PDF File</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.view}
              onPress={() => handleViewAndDownload(item.pdf_url, item.pdf_name)}
              disabled={downloading === item.pdf_name}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {downloading === item.pdf_name ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <>
                    <FontAwesome5 name="eye" size={14} color="#fff" style={{ marginRight: 6 }} />
                    <Text style={styles.ViewTexxt}>View</Text>
                  </>
                )}
              </View>
            </TouchableOpacity>
          </View>
        ))
      ) : (
        <Text style={{ textAlign: 'center', marginTop: 20, color: '#555' }}>
          No old results found.
        </Text>
      )}
    </>
  )}
</ScrollView>

    </ImageBackground>
  );
}
