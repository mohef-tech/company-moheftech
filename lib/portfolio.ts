import { prisma } from "@/lib/db/prisma";

export async function getVisiblePortfolio() {
  try {
    return await prisma.portfolio.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("[portfolio] Gagal memuat portfolio dari database:", error);
    return [];
  }
}