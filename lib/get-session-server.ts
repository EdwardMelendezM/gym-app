import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const getSessionServer = async () => {
    try {
        const session = await auth.api.getSession({
            headers: await headers(),
        });

        if (!session) redirect("/login");
        return session;
    } catch (error) {
        console.log("[ERROR_GET_SESSION]", error);
        return null;
    }
}
