import IndustryContribution from "@/app/components/about/training/IndustryContribution";
import TrainingAreas from "@/app/components/about/training/TrainingAreas";
import TrainingCTA from "@/app/components/about/training/TrainingCTA";
import TrainingHero from "@/app/components/about/training/TrainingHero";
import TrainingOpportunities from "@/app/components/about/training/TrainingOpportunities";
import TrainingOverview from "@/app/components/about/training/TrainingOverview";

export const metadata = {
  title: "Training & Development | Aerotech",
  description:
    "Discover how Aerotech contributes to developing future aviation professionals through practical workplace training, mentorship and specialist technical experience.",
};

export default function TrainingDevelopmentPage() {
  return (
    <main>
      <TrainingHero />
      <TrainingOverview />
      <TrainingAreas />
      <TrainingOpportunities />
      <IndustryContribution />
      <TrainingCTA />
    </main>
  );
}
