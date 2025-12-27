import { authClient } from "@/lib/auth-client";

export const login = async (email: string, password: string) => {
    try {
        await authClient.signIn.email({
            email,
            password,
        });
        return true;
    } catch (err) {
        return false;
    }
}
