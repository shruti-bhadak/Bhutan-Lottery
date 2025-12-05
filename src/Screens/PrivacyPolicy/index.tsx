import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import styles from './style';
import images from '../../assets/images';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigation';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

type PrivacyNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Privacy'>;

const PrivacyScreen = () => {
  const navigation = useNavigation<PrivacyNavigationProp>();
  const [sections, setSections] = useState<{ title: string; points: string[] }[]>([]);
  const [createdAt, setCreatedAt] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPrivacy();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const fetchPrivacy = async () => {
    try {
      const response = await fetch('https://bhutanlottery.stgserver.site/api/pages');
      const data = await response.json();
      const privacy = data.find((item: any) => item.slug === 'privacy');

      if (privacy) {
        setCreatedAt(formatDate(privacy.created_at));
        setUpdatedAt(formatDate(privacy.updated_at));

        const rawSections = privacy.content.split(/\n(?=\d+\.\s)/);
        const formattedSections = rawSections.map((section: string) => {
          const lines = section.trim().split('\n');
          const title = lines[0].trim();
          const points = lines.slice(1).map((line) => line.replace(/^[-•]\s?/, '').trim());
          return { title, points };
        });

        setSections(formattedSections);
      } else {
        setError('Privacy Policy not found.');
      }
    } catch (err) {
      setError('Failed to load Privacy Policy.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground source={images.gradientbackground} style={styles.background}>
      <Image source={images.redball} style={styles.ballTopLeft} />
      <Image source={images.greenball} style={styles.ballMiddleRight} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <FontAwesome5 name="arrow-left" size={20} color="#7B6363" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Privacy Policy</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#7B6363" style={{ marginTop: 20 }} />
      ) : error ? (
        <Text style={{ color: 'red', textAlign: 'center', marginTop: 20 }}>{error}</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          {sections.map((section, index) => (
            <View key={index} style={{ marginBottom: 20 }}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.points.map((point, i) => (
                <Text key={i} style={styles.text}>• {point}</Text>
              ))}
            </View>
          ))}

        </ScrollView>
      )}
    </ImageBackground>
  );
};

export default PrivacyScreen;
