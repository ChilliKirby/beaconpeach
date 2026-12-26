import { GoogleSignInButton } from 'react-native-nitro-google-signin';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import styles from '@/styles';
import { useRouter } from 'expo-router';
import googleLogin from '../../api/login/googleLogin';


export default function Login() {

  const router = useRouter();

  const loginWithGoogle = async (googleIdToken: string) => {
    const user = await googleLogin(googleIdToken);
    
    if (user.isNewUser == true) {
    //   router.push({
    //     pathname: '/create-user',
    //     params: {
    //       credentialType: "google",
    //       googleIdToken: googleIdToken,

    //     }
    //   });
    // }
    // if(user.success == true){

    }

  }

  return (

    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.heroSection}>
          <ThemedText type='title' style={styles.title}> Beacon Peach</ThemedText>
          {/* <AppButton title="Login" onPress={ () => {}} variant="primary" disabled={false} /> */}
          <GoogleSignInButton
            colorScheme="light"
            size='wide'
            disabled={false}
            signInBehavior='credentialManager'
            onSignInSuccess={(data) => loginWithGoogle(data.idToken)}
            onSignInError={(error) => console.log(error)}
          ></GoogleSignInButton>
        </ThemedView>
      </ThemedView>
    </SafeAreaView>

  )
}

