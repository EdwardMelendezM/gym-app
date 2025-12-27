import { authClient } from "@/lib/auth-client";

export const logOut = async () => {
    try {
        await authClient.signOut();
        return true;
    } catch (err) {
        return false;
    }
}
