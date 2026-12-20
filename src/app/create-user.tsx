import { ThemedView } from "@/components/themed-view";
import { GoogleSignInButton } from "react-native-nitro-google-signin";
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from "@/components/themed-text";
import styles from "@/styles";


export default function CreateUser() {

    
    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <ThemedView style={[styles.container,]} >
                <ThemedView style={styles.heroSection}>
                    <ThemedText type="title" style={styles.title}>
                        Beacon Peach
                    </ThemedText>

                    <ThemedText>
                        Let's create a new account using:
                    </ThemedText>

                    
                    <GoogleSignInButton
                        colorScheme="light"
                        size={'wide'}
                        disabled={false}
                        signInBehavior='credentialManager'
                        onSignInSuccess={(data) => console.log('need to implement')}
                        onSignInError={(error) => console.log(error)}
                    />
                    

                </ThemedView>

            </ThemedView>
        </SafeAreaView>
    )
};