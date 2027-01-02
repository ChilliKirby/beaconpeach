import userReducer, { clearUser, setUser } from '@/redux/userSlice';

describe('userSlice', () => {

    const mockUser = {
        _id: '123',
        name: 'Test User',
        profileImage: 'https://example.com/profile.jpg',
    };

    it('should return the initial state', () => {
        const state = userReducer(undefined, { type: 'unknown' });

        expect(state).toEqual({
            user: null,
        });
    });

    it('should store user information when setUser is dispatched', () => {

        const state = userReducer(
            undefined,
            setUser(mockUser),
        );

        expect(state.user).toEqual(mockUser);
    });

    it('should clear user information when clearUser is dispatched', () => {
        
        const previousState = {
            user: mockUser,
        };

        const state = userReducer(
            previousState,
            clearUser(),
        );

        expect(state.user).toBeNull();
    });

});