import {prisma} from "@/lib/prisma";

export const deleteClient = async (
  id: string
): Promise<boolean> => {
  try {
    await prisma.client.delete({
      where: { id },
    });

    return true;
  } catch (error) {
    console.error("[DELETE_CLIENT_ERROR]", error);
    return false;
  }
};
