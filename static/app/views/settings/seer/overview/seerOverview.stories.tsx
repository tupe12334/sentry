import * as Storybook from 'sentry/stories';
import {SeerOverview} from 'sentry/views/settings/seer/overview/seerOverview';

const baseStats = {
  integrationCount: 2,
  seerIntegrationCount: 2,
  totalRepoCount: 10,
  seerRepoCount: 8,
  reposWithSettingsCount: 5,
  projectsWithReposCount: 4,
  projectsWithAutomationCount: 3,
  projectsWithCreatePrCount: 2,
  totalProjects: 6,
  reposWithCodeReviewCount: 3,
};

export default Storybook.story('SeerOverview', story => {
  story('No alerts (healthy state)', () => (
    <SeerOverview stats={baseStats} isLoading={false} />
  ));

  story('Alert: no SCM integrations installed', () => (
    <SeerOverview
      stats={{
        ...baseStats,
        seerIntegrationCount: 0,
        integrationCount: 0,
        seerRepoCount: 0,
        totalRepoCount: 0,
        reposWithSettingsCount: 0,
        projectsWithReposCount: 0,
        projectsWithAutomationCount: 0,
        projectsWithCreatePrCount: 0,
        reposWithCodeReviewCount: 0,
      }}
      isLoading={false}
    />
  ));

  story('Alert: integrations installed but no repos connected', () => (
    <SeerOverview
      stats={{
        ...baseStats,
        seerRepoCount: 0,
        totalRepoCount: 0,
        reposWithSettingsCount: 0,
        projectsWithReposCount: 0,
        projectsWithAutomationCount: 0,
        projectsWithCreatePrCount: 0,
        reposWithCodeReviewCount: 0,
      }}
      isLoading={false}
    />
  ));

  story('Alert: projects with Autofix Handoff enabled but no repos', () => (
    <SeerOverview
      stats={{
        ...baseStats,
        projectsWithReposCount: 2,
        projectsWithAutomationCount: 5,
      }}
      isLoading={false}
    />
  ));

  story('Loading state (no alerts rendered)', () => (
    <SeerOverview stats={baseStats} isLoading />
  ));
});
