import {getSessionServer} from "@/lib/get-session-server";
import {prisma} from "@/lib/prisma";
import {User} from "@prisma/client"

export const getCurrentUser = async (): Promise<User | null> => {
    try {
        const session = await getSessionServer();
        if (!session) {
            return null;
        }

        const email = session.user.email;

        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
          return null;
        }
        return user;
    } catch (error) {
        console.log("[ERROR_GET_SESSION]", error);
        return null;
    }
}
