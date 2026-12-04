
import { GoogleOneTapSignIn, isCancelledResponse, isNoSavedCredentialFoundResponse, isSuccessResponse } from 'react-native-nitro-google-signin';

export type GoogleUser = {
    id: string;
    name: string | null;
    email: string;
};

export type GoogleAuthResult =
    {

    }
    | {
        success: true;
        user: GoogleUser;
        idToken: string;
    }
    | {
        success: false;
        cancelled: boolean;
        message: string;
    }

export async function signInWithGoogle(): Promise<GoogleAuthResult> {
    try {
        await GoogleOneTapSignIn.checkPlayServices();

        let response = await GoogleOneTapSignIn.signIn();

        // If no saved credential, Let the user choose an account.
        if (isNoSavedCredentialFoundResponse(response)) {
            response = await GoogleOneTapSignIn.createAccount();
        }

        //user cancelled the Google Sign in screen.
        if (isCancelledResponse(response)) {
            return {
                success: false,
                cancelled: true,
                message: 'Google sign in was canelled by user.',
            }
        }

        // Return error if no Google response
        if (!isSuccessResponse(response)) {
            return {
                success: false,
                cancelled: false,
                message: 'Google sign in failed.',
            }
        }

        const { user, idToken } = response.data;

        if (!idToken || !user.email) {
            return {
                success: false,
                cancelled: false,
                message: 'Unable to retrieve a token from Google.',
            }
        }

        return {
            success: true,
            user: {
                id: user.id,
                name: user.name ?? null,
                email: user.email,
            },
            idToken: idToken,
        }
    } catch (error) {
        return {
            success: false,
            cancelled: false,
            message: error instanceof Error ? error.message
                : 'An unknown error occurred during Google sign in.',
        };
    }
}

export async function signOutFromGoogle(): Promise<void> {
    await GoogleOneTapSignIn.signOut();
}