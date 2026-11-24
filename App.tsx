import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.headerEyebrow}>CAMPUS ESSENTIALS</Text>
            <View style={styles.locationBadge}>
              <Text style={styles.locationText}>NORTH CAMPUS</Text>
            </View>
          </View>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class.</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.searchSection}>
            <Text style={styles.fieldLabel}>FIND WHAT YOU NEED</Text>
            <TextInput
              accessibilityLabel="Search campus essentials"
              placeholder="Search stationery, snacks, study gear..."
              placeholderTextColor="#7A857D"
              returnKeyType="search"
              style={styles.searchInput}
            />
          </View>

          <View style={styles.categorySection}>
            <Text style={styles.sectionEyebrow}>EXPLORE THE STORE</Text>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            <Text style={styles.sectionDescription}>
              Browse the everyday essentials that make campus life easier.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6F1',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#173F35',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 34,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  headerEyebrow: {
    color: '#C6D9C7',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  locationBadge: {
    backgroundColor: '#285548',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  locationText: {
    color: '#F4F6EE',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  tagline: {
    color: '#D5E2D6',
    fontSize: 16,
    marginTop: 8,
  },
  content: {
    paddingHorizontal: 24,
  },
  searchSection: {
    marginTop: 28,
  },
  fieldLabel: {
    color: '#53655A',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DCE3DA',
    borderRadius: 14,
    borderWidth: 1,
    color: '#1D2D24',
    fontSize: 15,
    minHeight: 54,
    paddingHorizontal: 16,
  },
  categorySection: {
    marginTop: 38,
  },
  sectionEyebrow: {
    color: '#557968',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#1D2D24',
    fontSize: 25,
    fontWeight: '700',
  },
  sectionDescription: {
    color: '#59665D',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 8,
  },
});
