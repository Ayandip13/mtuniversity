import { View, Text, TouchableOpacity } from "react-native";

export default function UniversityCard({ item, onPress }) {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={{
                padding: 16,
                margin: 10,
                backgroundColor: "#fff",
                borderRadius: 10,
            }}>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                    {item.university}
                </Text>
                <Text>{item.country}</Text>
                <Text numberOfLines={2}>{item.description}</Text>
            </View>
        </TouchableOpacity>
    );
}