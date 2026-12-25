import { ThemedView } from "@/components/themed-view";
import { GoogleSignInButton } from "react-native-nitro-google-signin";
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from "@/components/themed-text";
import styles from "@/styles";
import googleLogin from "@/api/login/googleLogin";
import { useAppDispatch } from "@/hooks/hooks";
import { setUser } from "@/redux/userSlice";


export default function CreateUser() {

    const dispatch = useAppDispatch();

    const googleSignUp = async (token: string) => {
        try{
            const user = await googleLogin(token);

           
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
                        Let's create a new account using:
                    </ThemedText>

                    
                    
                    

                </ThemedView>

            </ThemedView>
        </SafeAreaView>
    )
};