import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { colors } from "../../theme/colors";
import userData from "../data/user.json";

type User = {
  id: string;
  name: string;
  email: string;
  status: string;
  avatar: string;
  phone: string;
};

const UserCardScreen: React.FC = () => {
  const [user, setUser] = useState<User>(userData.user);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleStatus = () => {
    setUser((prev) => ({
      ...prev,
      status: prev.status === "Active" ? "Pending" : "Active",
    }));
  };

  const handleRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.brandBrown} />
          <Text style={styles.loadingText}>Loading Artisan Profile...</Text>
          <Text style={styles.loadingSubText}>Crafting your experience</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.brandBrown]}
            tintColor={colors.brandBrown}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Artisan Profile</Text>
          <Text style={styles.headerSubtitle}>Master Craftsman Details</Text>
        </View>

        {/* User Card */}
        <View style={styles.card}>
          {/* Avatar Section */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatarBorder}>
              <Image
                source={{ uri: user.avatar }}
                style={styles.avatar}
                defaultSource={require("../../assets/images/thattechpro.jpeg")}
              />
            </View>
            <View style={styles.idBadge}>
              <Text style={styles.idText}>ID: {user.id}</Text>
            </View>
          </View>

          {/* User Info */}
          <View style={styles.infoSection}>
            <Text style={styles.fullName}>{user.name}</Text>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email</Text>
              <Text style={styles.infoValue}>{user.email}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{user.phone}</Text>
            </View>

            {/* Status Display */}
            <View style={styles.statusContainer}>
              <Text style={styles.infoLabel}>Account Status</Text>
              <View
                style={[
                  styles.statusBadge,
                  user.status === "Active"
                    ? styles.activeBadge
                    : styles.pendingBadge,
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    user.status === "Active"
                      ? styles.activeDot
                      : styles.pendingDot,
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    user.status === "Active"
                      ? styles.activeText
                      : styles.pendingText,
                  ]}
                >
                  {user.status}
                </Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={[styles.button, styles.toggleButton]}
              onPress={toggleStatus}
            >
              <Text style={styles.toggleButtonText}>Toggle Status</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.refreshButton]}
              onPress={simulateLoading}
            >
              <Text style={styles.refreshButtonText}>Refresh Profile</Text>
            </TouchableOpacity>
          </View>

          {/* Footer Note */}
          <View style={styles.footerNote}>
            <Text style={styles.footerText}>
              This profile is part of the Artisan Hiring Network
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.brandCream,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.brandCream,
  },
  loadingContainer: {
    alignItems: "center",
    padding: 40,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.brandDarkBrown,
    marginTop: 20,
    fontFamily: "System",
  },
  loadingSubText: {
    fontSize: 14,
    color: colors.brandGray,
    marginTop: 8,
    fontStyle: "italic",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: colors.brandWhite,
    borderBottomWidth: 1,
    borderBottomColor: colors.brandLightAccent,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.brandDarkBrown,
    letterSpacing: 0.5,
    fontFamily: "System",
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.brandBrown,
    marginTop: 4,
    fontFamily: "System",
  },
  card: {
    backgroundColor: colors.brandWhite,
    margin: 20,
    borderRadius: 20,
    shadowColor: colors.brandDarkBrown,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.brandLightAccent,
  },
  avatarContainer: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 20,
    backgroundColor: colors.brandCream,
  },
  avatarBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: colors.brandWhite,
    shadowColor: colors.brandDarkBrown,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 56,
  },
  idBadge: {
    position: "absolute",
    bottom: 10,
    backgroundColor: colors.brandBrown,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  idText: {
    color: colors.brandWhite,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  infoSection: {
    padding: 24,
  },
  fullName: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.brandDarkBrown,
    textAlign: "center",
    marginBottom: 4,
    fontFamily: "System",
  },
  specialty: {
    fontSize: 16,
    color: colors.brandBrown,
    textAlign: "center",
    marginBottom: 24,
    fontStyle: "italic",
    fontFamily: "System",
  },
  divider: {
    height: 1,
    backgroundColor: colors.brandLightAccent,
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.brandLightGray,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.brandGray,
    fontWeight: "500",
    fontFamily: "System",
  },
  infoValue: {
    fontSize: 15,
    color: colors.brandText,
    fontWeight: "600",
    fontFamily: "System",
  },
  projectCount: {
    color: colors.brandBrown,
    fontSize: 18,
    fontWeight: "700",
  },
  statusContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.brandLightGray,
  },
  activeBadge: {
    backgroundColor: "#E8F5E9",
  },
  pendingBadge: {
    backgroundColor: "#FFF3E0",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  activeDot: {
    backgroundColor: colors.brandGreen,
  },
  pendingDot: {
    backgroundColor: colors.brandAmber,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    fontFamily: "System",
  },
  activeText: {
    color: colors.brandGreen,
  },
  pendingText: {
    color: colors.brandAmber,
  },
  actionsContainer: {
    flexDirection: "row",
    padding: 20,
    paddingTop: 8,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.brandDarkBrown,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toggleButton: {
    backgroundColor: colors.brandBrown,
    borderWidth: 1,
    borderColor: colors.brandBrown,
  },
  toggleButtonText: {
    color: colors.brandWhite,
    fontSize: 15,
    fontWeight: "600",
    letterSpacing: 0.5,
    fontFamily: "System",
  },
  refreshButton: {
    backgroundColor: colors.brandWhite,
    borderWidth: 1,
    borderColor: colors.brandLightAccent,
  },
  refreshButtonText: {
    color: colors.brandBrown,
    fontSize: 15,
    fontWeight: "600",
    fontFamily: "System",
  },
  footerNote: {
    padding: 20,
    paddingTop: 0,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: colors.brandGray,
    fontStyle: "italic",
    textAlign: "center",
    fontFamily: "System",
  },
});

export default UserCardScreen;
