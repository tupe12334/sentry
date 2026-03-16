import styled from '@emotion/styled';

import {Alert} from '@sentry/scraps/alert';
import {LinkButton} from '@sentry/scraps/button';
import {Flex, Grid} from '@sentry/scraps/layout';
import {Link} from '@sentry/scraps/link';
import {Heading, Text} from '@sentry/scraps/text';

import {IconSettings} from 'sentry/icons';
import {t, tct, tn} from 'sentry/locale';
import {useOrganization} from 'sentry/utils/useOrganization';
import {useSeerOverviewData} from 'sentry/views/settings/seer/overview/useSeerOverviewData';

function formatStatValue(value: number, outOf: number | undefined, isLoading: boolean) {
  if (isLoading) return '\u2014';
  return outOf === undefined ? value : `${value}\u2009/\u2009${outOf}`;
}

interface Props {
  isLoading: boolean;
  stats: ReturnType<typeof useSeerOverviewData>['stats'];
}

export function SeerOverview({stats, isLoading}: Props) {
  const organization = useOrganization();

  const scmSettingsUrl = `/settings/${organization.slug}/integrations/?category=source+code+management`;
  const seerReposUrl = `/settings/${organization.slug}/seer/repos/`;
  const seerProjectsUrl = `/settings/${organization.slug}/seer/projects/`;

  const projectsWithAutomationButNoRepos =
    (stats.projectsWithAutomationCount ?? 0) - (stats.projectsWithReposCount ?? 0);

  return (
    <Grid columns="minmax(max-content, 200px) max-content 1fr" gap="xl lg">
      {/* ── Source Code Management ── */}
      <Section
        columns="subgrid"
        align="center"
        border="primary"
        radius="md"
        overflow="hidden"
        paddingBottom="md"
        paddingLeft="md"
        paddingRight="md"
      >
        <SectionHeader justify="between" align="center">
          <Heading as="h2" size="sm" density="compressed">
            {t('Source Code Management')}
          </Heading>
          <Flex gap="sm" align="center">
            <LinkButton to={seerReposUrl} size="xs" icon={<IconSettings size="xs" />}>
              {t('Seer-enabled Providers')}
            </LinkButton>
            <Text size="sm">
              <Link to={scmSettingsUrl}>{t('All Providers')}</Link>
            </Text>
          </Flex>
        </SectionHeader>

        <Text size="xl" bold align="right">
          {formatStatValue(stats.seerIntegrationCount, undefined, isLoading)}
        </Text>
        <Text size="sm" variant="muted">
          {tn(
            'Seer integration',
            'Seer-supported integrations installed',
            stats.seerIntegrationCount
          )}
        </Text>
        <div />

        <Text size="xl" bold align="right">
          {formatStatValue(stats.seerRepoCount, stats.totalRepoCount, isLoading)}
        </Text>
        <Text size="sm" variant="muted">
          {tn('Repo supported by Seer', 'Repos supported by Seer', stats.seerRepoCount)}
        </Text>
        <div />

        {!isLoading && stats.seerIntegrationCount === 0 && (
          <FullSpan>
            <Alert variant="danger" showIcon>
              {tct(
                'No SCM integrations are installed. Seer requires a source code integration to analyze issues and review code. [link:Install an integration] to get started.',
                {link: <Link to={scmSettingsUrl} />}
              )}
            </Alert>
          </FullSpan>
        )}
        {!isLoading && stats.seerIntegrationCount > 0 && stats.seerRepoCount === 0 && (
          <FullSpan>
            <Alert variant="danger" showIcon>
              {tct(
                'No repositories are connected. Seer needs access to your repositories to provide root cause analysis and code review. [link:Connect your repos] to enable Seer.',
                {link: <Link to={scmSettingsUrl} />}
              )}
            </Alert>
          </FullSpan>
        )}
      </Section>

      {/* ── Autofix ── */}
      <Section
        columns="subgrid"
        align="center"
        border="primary"
        radius="md"
        overflow="hidden"
        paddingBottom="md"
        paddingLeft="md"
        paddingRight="md"
      >
        <SectionHeader justify="between" align="center">
          <Heading as="h2" size="sm" density="compressed">
            {t('Autofix')}
          </Heading>
          <LinkButton to={seerProjectsUrl} size="xs" icon={<IconSettings size="xs" />}>
            {t('Configure Autofix')}
          </LinkButton>
        </SectionHeader>

        <Text size="xl" bold align="right">
          {formatStatValue(
            stats.projectsWithReposCount ?? 0,
            stats.totalProjects,
            isLoading
          )}
        </Text>
        <Text size="sm" variant="muted">
          {t('Projects with repos')}
        </Text>
        <div />

        <Text size="xl" bold align="right">
          {formatStatValue(
            stats.projectsWithAutomationCount ?? 0,
            stats.projectsWithReposCount ?? 0,
            isLoading
          )}
        </Text>
        <Text size="sm" variant="muted">
          {t('Projects with Autofix Handoff enabled')}
        </Text>
        <div>
          {!isLoading && projectsWithAutomationButNoRepos > 0 && (
            <Alert variant="warning" showIcon>
              {tct(
                '[count] [projects] Handoff enabled but no connected repositories. [link:Configure project repos] to fix this.',
                {
                  count: projectsWithAutomationButNoRepos,
                  projects: tn(
                    'project has',
                    'projects have',
                    projectsWithAutomationButNoRepos
                  ),
                  link: <Link to={seerProjectsUrl} />,
                }
              )}
            </Alert>
          )}
        </div>

        <Text size="xl" bold align="right">
          {formatStatValue(
            stats.projectsWithCreatePrCount ?? 0,
            stats.projectsWithReposCount ?? 0,
            isLoading
          )}
        </Text>
        <Text size="sm" variant="muted">
          {t('Projects with PR auto creation enabled')}
        </Text>
        <div />
      </Section>

      {/* ── Code Review ── */}
      <Section
        columns="subgrid"
        align="center"
        border="primary"
        radius="md"
        overflow="hidden"
        paddingBottom="md"
        paddingLeft="md"
        paddingRight="md"
      >
        <SectionHeader justify="between" align="center">
          <Heading as="h2" size="sm" density="compressed">
            {t('Code Review')}
          </Heading>
          <LinkButton to={seerReposUrl} size="xs" icon={<IconSettings size="xs" />}>
            {t('Configure Code Review')}
          </LinkButton>
        </SectionHeader>

        <Text size="xl" bold align="right">
          {formatStatValue(
            stats.reposWithCodeReviewCount,
            stats.seerRepoCount,
            isLoading
          )}
        </Text>
        <Text size="sm" variant="muted">
          {tn('Repo enabled', 'Repos enabled', stats.reposWithCodeReviewCount)}
        </Text>
        <div />
      </Section>
    </Grid>
  );
}

const Section = styled(Grid)`
  grid-column: 1 / -1;
  row-gap: ${p => p.theme.space.sm};
`;

const SectionHeader = styled(Flex)`
  grid-column: 1 / -1;
  background: ${p => p.theme.tokens.background.secondary};
  border-bottom: 1px solid ${p => p.theme.tokens.border.primary};
  /* Extend header to Section edges, counteracting Section's horizontal padding */
  margin: 0 calc(-1 * ${p => p.theme.space.md});
  margin-bottom: ${p => p.theme.space.xs};
  padding: ${p => p.theme.space.md} ${p => p.theme.space.xl};

  /* Match PanelHeader typography — uppercase cannot be expressed as a Heading prop */
  h2 {
    text-transform: uppercase;
  }
`;

const FullSpan = styled('div')`
  grid-column: 1 / -1;
`;
