import HeroSection from "@/components/HeroSection";
import PortfolioSection from "@/components/PortfolioSection";
import CompetenzeSection from "@/components/CompetenzeSection";
import { prisma } from "@/lib/prisma";

async function getPortfolio() {
  try {
    return await prisma.portfolio.findMany({
      orderBy: { ordine: "asc" },
    });
  } catch {
    return [];
  }
}

async function getCompetenze() {
  try {
    return await prisma.competenza.findMany({
      orderBy: { ordine: "asc" },
    });
  } catch {
    return [];
  }
}

export default async function Home() {
  const [portfolio, competenze] = await Promise.all([
    getPortfolio(),
    getCompetenze(),
  ]);

  const portfolioItems = portfolio.map((item) => ({
    ...item,
    link: item.link ?? undefined,
  }));

  return (
    <>
      <HeroSection />
      <PortfolioSection items={portfolioItems} />
      <CompetenzeSection competenze={competenze} />
    </>
  );
}
