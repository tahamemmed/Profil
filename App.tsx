import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import theme from './theme';

export default function App() {
  const photos = [
    'https://picsum.photos/id/1011/300',
    'https://picsum.photos/id/1012/300',
    'https://picsum.photos/id/1015/300',
    'https://picsum.photos/id/1016/300',
    'https://picsum.photos/id/1020/300',
    'https://picsum.photos/id/1024/300',
  ];

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.banner} />

      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/300' }}
          style={styles.avatar}
        />

        <Text style={styles.name}>Taha Məmmədov</Text>
        <Text style={styles.job}>React Native Developer</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.number}>24</Text>
            <Text style={styles.label}>Postlar</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.number}>1200</Text>
            <Text style={styles.label}>İzləyicilər</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.number}>350</Text>
            <Text style={styles.label}>İzlənənlər</Text>
          </View>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.follow}>
            <Text style={styles.followText}>İzlə</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.message}>
            <Text style={styles.messageText}>Mesaj</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.galleryTitle}>Şəkillər</Text>

      <View style={styles.gallery}>
        {photos.map((photo, index) => (
          <Image
            key={index}
            source={{ uri: photo }}
            style={styles.galleryImage}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },

  banner: {
    height: 180,
    backgroundColor: theme.primary,
  },

  card: {
    backgroundColor: theme.white,
    marginHorizontal: 20,
    marginTop: -65,
    borderRadius: 20,
    alignItems: 'center',
    padding: 20,
    paddingTop: 75,
    elevation: 5,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 5,
    borderColor: theme.white,
    position: 'absolute',
    top: -60,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.black,
  },

  job: {
    fontSize: 15,
    color: theme.gray,
    marginTop: 5,
  },

  stats: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 30,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  number: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.black,
  },

  label: {
    fontSize: 12,
    color: theme.gray,
    marginTop: 5,
  },

  buttons: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginTop: 25,
  },

  follow: {
    flex: 1,
    backgroundColor: theme.primary,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  followText: {
    color: theme.white,
    fontWeight: 'bold',
  },

  message: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  messageText: {
    color: theme.primary,
    fontWeight: 'bold',
  },

  galleryTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.black,
    margin: 20,
  },

  gallery: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingBottom: 30,
  },

  galleryImage: {
    width: '31%',
    height: 115,
    borderRadius: 10,
    marginBottom: 10,
  },
});