
/**
 * Sends Google ID token to backend for authentication to retrieve
 * user json web token and user information.
 * @param googleToken -Google ID
 * @returns The authenticated user information and json web token from backend.
 */
const googleLogin = async (googleToken : string) => {

    const response = await fetch('http://192.168.86.123:3000/auth/google',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                idToken: googleToken,
            }),
        }
    );

    if(!response.ok){
        throw new Error('Backend authentication failed');
    }

    const data = await response.json();
    console.log(data);
    return data;
};

export default googleLogin;