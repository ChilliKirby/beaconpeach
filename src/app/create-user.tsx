import { ThemedView } from "@/components/themed-view";
import { Text, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

import styles from "@/styles";

export default function CreateUser() {

    

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ThemedView style={[styles.container, ]} >
            
                <View>
                    <Text>
                        create user
                    </Text>
                </View>
            
        </ThemedView>
        </SafeAreaView>
    )
};