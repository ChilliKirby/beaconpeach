
import { GoogleOneTapSignIn, isNoSavedCredentialFoundResponse, isCancelledResponse, isSuccessResponse } from 'react-native-nitro-google-signin';

export type GoogleUser = {
    id: string;
    name: string | null;
    email: string;
};

export type GoogleAuthResult = 
{
    success: true;
    user: GoogleUser;
    idToken: string;
} 
| {
    success: false;
    cancelled: boolean;
    message: string;
}

export async function signInWithGoogle(): Promise<GoogleAuthResult>{
try{
    await GoogleOneTapSignIn.checkPlayServices();

    let response = await GoogleOneTapSignIn.signIn();

    // If no saved credential, Let the user choose an account.
    if(isNoSavedCredentialFoundResponse(response)){
        response = await GoogleOneTapSignIn.createAccount();
    }

    //user cancelled the Google Sign in screen.
    if(isCancelledResponse(response)){
        return {
            success: false,
            cancelled: true,
            message: 'Google sign in was canelled by user.',
        }
    }

    if(!isSuccessResponse(response)){
        return {
            success: false,
            cancelled: false,
            message: 'Google sign in failed.',
        }
    }
}
}