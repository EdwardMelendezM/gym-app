import { authClient } from "@/lib/auth-client";

export const signUp = async (email: string, password: string, name: string) => {
    try {
        await authClient.signUp.email({
            email,
            password,
            name,
        });
        return true;
    } catch (err) {
        return false;
    }
}
