import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';

export default function App() {
  const [page, setPage] = useState("landing"); 
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });

  const handleNext = () => {
    const { name, email, contact, password, confirmPassword } = form;

    if (!name || !email || !contact || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password should be at least 6 characters long.");
      return;
    }

    setPage("menu");
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.screen}>
        {/* LANDING PAGE */}
        {page === "landing" && (
          <>
            <Text style={styles.tagline}>A New Culinary Experience Every Day</Text>

            <Text style={styles.subtitle}>
              Discover amazing dishes that change with the seasons
            </Text>

            <Text style={styles.byline}>BY DISHIFY</Text>

            <TouchableOpacity 
              style={styles.startButton} 
              onPress={() => setPage("profile")}
            >
              <Text style={styles.startText}>GET STARTED</Text>
            </TouchableOpacity>
          </>
        )}

        {/* PROFILE CREATION PAGE */}
        {page === "profile" && (
          <>
            <View style={styles.logoContainer}>
              <Text style={styles.appTitle}>Dishify</Text>
            </View>

            <Text style={styles.profileTitle}>Create Your Dishify Profile</Text>
            <Text style={styles.profileSubtitle}>
              Join our community of food lovers
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={form.name}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              value={form.email}
              onChangeText={(text) => setForm({ ...form, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={form.contact}
              onChangeText={(text) => setForm({ ...form, contact: text })}
              keyboardType="phone-pad"
            />
            <TextInput
              style={styles.input}
              placeholder="Password (min. 6 characters)"
              secureTextEntry
              value={form.password}
              onChangeText={(text) => setForm({ ...form, password: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              secureTextEntry
              value={form.confirmPassword}
              onChangeText={(text) => setForm({ ...form, confirmPassword: text })}
            />

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.backButton} 
                onPress={() => setPage("landing")}
              >
                <Text style={styles.backText}>BACK</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.nextButton} 
                onPress={handleNext}
              >
                <Text style={styles.nextButtonText}>CREATE PROFILE</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* MENU PAGE */}
        {page === "menu" && (
          <>
            <View style={styles.menuHeader}>
              <Text style={styles.welcomeTitle}>Welcome to Dishify!</Text>
              <Text style={styles.welcomeSubtitle}>
                Hello {form.name}, ready to explore amazing dishes?
              </Text>
            </View>

            <View style={styles.menuOptions}>
              <TouchableOpacity style={styles.menuCard}>
                <Text style={styles.menuCardTitle}>Today's Specials</Text>
                <Text style={styles.menuCardText}>Discover chef's recommendations</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuCard}>
                <Text style={styles.menuCardTitle}>Seasonal Menu</Text>
                <Text style={styles.menuCardText}>Fresh ingredients, amazing flavors</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuCard}>
                <Text style={styles.menuCardTitle}>My Favorites</Text>
                <Text style={styles.menuCardText}>Your saved dishes</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.backButton} 
              onPress={() => setPage("profile")}
            >
              <Text style={styles.backText}>EDIT PROFILE</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    minHeight: '100%',
  },

  // LANDING PAGE STYLES
  tagline: {
    marginBottom: 40,
    fontStyle: "italic",
    fontWeight: "600",
    fontSize: 18,
    textAlign: "center",
    color: "#333",
  },
  subtitle: {
    fontStyle: "italic",
    marginVertical: 20,
    fontWeight: "500",
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },
  byline: {
    marginVertical: 10,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 2,
    color: "#666",
    textAlign: "center",
  },
  startButton: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderColor: "#FF6B35",
    borderRadius: 25,
    marginTop: 30,
    backgroundColor: "#FF6B35",
  },
  startText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },

  // PROFILE PAGE STYLES
  logoContainer: {
    position: "absolute",
    top: 50,
    left: 20,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  profileTitle: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#333",
    marginTop: 60,
  },
  profileSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 30,
    gap: 15,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderWidth: 2,
    borderColor: "#666",
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  backText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#666",
  },
  nextButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderWidth: 2,
    borderColor: "#FF6B35",
    borderRadius: 8,
    backgroundColor: "#FF6B35",
    flex: 2,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#fff",
  },

  // MENU PAGE STYLES
  menuHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#333",
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  menuOptions: {
    width: '100%',
    gap: 15,
    marginBottom: 30,
  },
  menuCard: {
    backgroundColor: '#f8f8f8',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  menuCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  menuCardText: {
    fontSize: 14,
    color: '#666',
  },
});