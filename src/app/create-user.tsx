import { ThemedView } from "@/components/themed-view";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from 'react-native-safe-area-context';

import googleLogin from "@/api/login/googleLogin";
import { ThemedText } from "@/components/themed-text";
import { useAppDispatch } from "@/hooks/hooks";
import styles from "@/styles";


export default function CreateUser() {
    
    const {credentialType, token} = useLocalSearchParams();
    const dispatch = useAppDispatch();

    const googleSignUp = async (token: string) => {
        try {
            const user = await googleLogin(token);


        } catch (error) {

        }
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ThemedView style={[styles.container,]} >
                <ThemedView style={styles.heroSection}>
                    <ThemedText type="title" style={styles.title}>
                        Beacon Peach
                    </ThemedText>

                    <ThemedText>
                        Let's create a new Beacon Peach profile{'\n'}using your {credentialType} account:
                    </ThemedText>

                    <ThemedText>
                        Enter a user name
                    </ThemedText>







                </ThemedView>

            </ThemedView>
        </SafeAreaView>
    )
};