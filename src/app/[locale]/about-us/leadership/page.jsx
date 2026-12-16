import Hero from '../../../../components/system/Hero';
import ContentSection from '../../../../components/system/ContentSection';
import TeamIntro from '../../../../components/system/TeamIntro';
import ChurchNavigation from '../../../../components/system/ChurchNavigation';
import { teamIntro, /* hamidTeamIntro, */ shahramTeamIntro } from '../../../../data/page-sections';
import { churchLeadershipHero } from '../../../../data/about-sections';
import { pageMetadata } from '../../../../lib/site';

// Hamid and Sima are hidden from the team for now. To show them again,
// uncomment hamidTeamIntro in the import above and in the list below.
const team = [
  teamIntro,
  // hamidTeamIntro,
  shahramTeamIntro
];

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, 'about-us/leadership');
}

export default async function Page({ params }) {
  const { locale } = await params;

  return (
    <div className="page leadership">
      <Hero {...churchLeadershipHero} />
      <ChurchNavigation locale={locale} currentRoute="about-us/leadership" />
      <ContentSection description={{ id: 'aboutUsSectionText' }} />
      {team.map((member, index) => (
        // Alternate background and photo side by position, so hiding a member keeps the rhythm.
        <TeamIntro
          key={member.title.id}
          {...member}
          variant={index % 2 ? 'primary' : 'secondary'}
          reverse={index % 2 === 1}
        />
      ))}
    </div>
  );
}
