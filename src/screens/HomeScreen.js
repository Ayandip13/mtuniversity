import { View, FlatList, StyleSheet } from "react-native";
import { universities } from "../data/universities";
import UniversityCard from "../components/UniversityCard";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <FlatList
                data={universities}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <UniversityCard
                        item={item}
                        onPress={() => navigation.navigate("Details", { item })}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f6fa",
    },
});