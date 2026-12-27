import { useSelector } from "react-redux";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { RootState } from "@/redux/store";
import styles from "@/styles";
import { SafeAreaView } from "react-native-safe-area-context";

export default function home() {

    const user = useSelector((state: RootState) => state.user.user?.name)

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ThemedView style={styles.container}>
                <ThemedView style={styles.heroSection}>

                    <ThemedText style={styles.title}>
                        {user}
                    </ThemedText>
                </ThemedView>
            </ThemedView>
        </SafeAreaView>
    )
};