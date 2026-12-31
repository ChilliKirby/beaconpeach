import googleLogin from "@/api/login/googleLogin";

const mockFetch = jest.fn();

//Mock the global fetch function
globalThis.fetch = mockFetch as typeof fetch;


describe('googleLogin', () => {

    const googleToken = 'test-google-id-token';

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should throw an error when backend authentication fails', async () => {

        mockFetch.mockResolvedValueOnce({
            ok: false,
        });

        await expect(googleLogin(googleToken)).rejects.toThrow(
            'googleLogin Backend authentication failed'
        );
    });

    it('should successfully authenticate and return user information', async() => {
        
         const mockUser = {
            id: '123',
            email: 'test@example.com',
            name: 'Test Ukuhuser',
        };

        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: jest.fn().mockResolvedValueOnce({
                user: mockUser
            }),
        });

        const result = await googleLogin(googleToken);

        expect(result).toEqual(mockUser);
    });

    it('should throw error when backend returns a null', async() => {

        const mockUser = null;

        mockFetch.mockResolvedValueOnce({
            ok: true,
            json: jest.fn().mockResolvedValueOnce({
                user: mockUser
            })
            
        })

        await expect(googleLogin(googleToken))
            .rejects.toThrow('Invalid backend response');
    })

});