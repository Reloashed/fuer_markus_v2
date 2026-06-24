import {FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {useState} from "react";
import {Ionicons} from "@expo/vector-icons";

type Expense = {
    id: string;
    title: string;
    category: string;
    amount: number;
    description?: string;
}

const DATA: Expense[] = [
    {
        id: '1',
        title: 'Glace',
        category: 'Essen',
        amount: 2,
        description: 'Erdbeerglace'
    },
    {
        id: '2',
        title: 'Kamera',
        category: 'Hobby',
        amount: 3250,
        description: 'Canon C50'
    },
    {
        id: '3',
        title: 'Markus',
        category: 'Mensch',
        amount: 50,
        description: '*zwinkeremoji*'
    },
];

type ItemProps = {
    item: Expense
    textColor: string
}

const Item = ({item, textColor}: ItemProps) => (
    <View style={styles.item}>
        <View style={styles.itemTitle}>
            <Text style={[{color: textColor, fontSize: 18}]}>{item.title}</Text>
            <Text style={[{color: textColor, fontSize: 18}]}>{item.amount}.-</Text>
        </View>
        <Text style={[{color: textColor}]}>{item.description}</Text>
    </View>
);

const CATEGORIES: string[] = [
    "Essen",
    "Hobby",
    "Mensch",
]

export default function HomeScreen() {
    const [showAddItem, setShowAddItem] = useState<boolean>(false);
    const [category, setCategory] = useState<string>("");

    const renderItem = ({item}: { item: Expense }) => {
        const color = "white"

        return (
            <Item item={item} textColor={color}/>
        );
    }

    return (
        <View style={styles.container}>
            {!showAddItem ?
                <>
                    <View style={styles.headerContainer}>
                        <Text style={styles.titleText}>Budget List</Text>
                        <Pressable style={styles.iconButton} onPress={() => setShowAddItem(true)}>
                            <MaterialIcons name="add" size={24} color="#fff"/>
                        </Pressable>
                    </View>
                    <View style={[{width: "80%", marginTop: 20}]}>
                        <FlatList data={DATA} renderItem={renderItem} keyExtractor={item => item.id}
                                  ItemSeparatorComponent={() => (
                                      <View style={styles.separator}/>
                                  )}/>
                    </View>
                    <Text
                        style={[styles.titleText, {marginTop: 40}]}>Total: {DATA.reduce((sum, {amount}) => sum + amount, 0)}.-</Text>
                </>
                :
                <>
                    <View style={[styles.headerContainer, {justifyContent: "flex-start"}]}>
                        <Pressable style={styles.iconButton} onPress={() => setShowAddItem(false)}>
                            <Ionicons name="arrow-back" size={24} color="#fff"/>
                        </Pressable>
                        <Text style={[styles.titleText, {marginLeft: 10}]}>Add Item</Text>
                    </View>
                    <View style={styles.categoryRow}>
                        {CATEGORIES.map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                style={[styles.categoryButton, category === cat && styles.categoryButtonActive]}
                                onPress={() => setCategory(cat)}
                            >
                                <Text
                                    style={[styles.categoryButtonText, category === cat && styles.categoryButtonTextActive]}>
                                    {cat.split('/')[0]}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </>
            }
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#25292e',
        alignItems: "center",
    },
    headerContainer: {
        color: "#fff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        width: "90%",
    },
    iconButton: {},
    titleText: {
        color: "#fff",
        fontSize: 20,
    },
    item: {
        display: "flex",
        alignContent: "space-between",
        marginTop: 20,
    },
    itemTitle: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    separator: {
        height: 1,
        backgroundColor: "#555",
        marginTop: 10,
    },

    categoryRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10},
    categoryButton: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 20,
        backgroundColor: '#f0f0f0'
    },
    categoryButtonActive: {backgroundColor: '#007AFF', borderColor: '#007AFF'},
    categoryButtonText: {color: '#333', fontSize: 13},
    categoryButtonTextActive: {color: '#fff'},
});
