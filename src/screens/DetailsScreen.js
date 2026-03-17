import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
    const { item } = route.params;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>

                <Text style={styles.title}>{item.university}</Text>

                <View style={styles.badge}>
                    <Text style={styles.country}>{item.country}</Text>
                </View>

                <Text style={styles.description}>
                    {item.description}
                </Text>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f5f6fa",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,

        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 6,
    },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: "#e0f2fe",
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
        marginBottom: 8,
    },
    country: {
        color: "#0284c7",
        fontWeight: "600",
        fontSize: 12,
    },
    description: {
        fontSize: 13,
        color: "#555",
    },
});