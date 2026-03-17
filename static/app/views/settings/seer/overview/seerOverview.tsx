import {css} from '@emotion/react';
import styled from '@emotion/styled';

import {Alert} from '@sentry/scraps/alert';
import {Button} from '@sentry/scraps/button';
import {Flex, Grid} from '@sentry/scraps/layout';
import {Link} from '@sentry/scraps/link';
import {Heading} from '@sentry/scraps/text';

import {openModal} from 'sentry/actionCreators/modal';
import {ScmRepoTreeModal} from 'sentry/components/repositories/scmRepoTreeModal';
import {IconAdd, IconOpen} from 'sentry/icons';
import {t, tct, tn} from 'sentry/locale';
import {useOrganization} from 'sentry/utils/useOrganization';
import {StatRow} from 'sentry/views/settings/seer/overview/statRow';
import {useSeerOverviewData} from 'sentry/views/settings/seer/overview/useSeerOverviewData';

function formatStatValue(value: number, outOf: number | undefined, isLoading: boolean) {
  if (isLoading) {
    return '\u2014';
  }
  return outOf === undefined ? value : `${value}\u2009/\u2009${outOf}`;
}

interface Props {
  isLoading: boolean;
  stats: ReturnType<typeof useSeerOverviewData>['stats'];
}

export function SeerOverview({stats, isLoading}: Props) {
  const organization = useOrganization();

  // const projectsWithAutomationButNoRepos =
  //   (stats.projectsWithAutomationCount ?? 0) - (stats.projectsWithReposCount ?? 0);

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
          {!isLoading && stats.seerIntegrationCount > 0 && stats.seerRepoCount > 0 ? (
            <Link to={`/settings/${organization.slug}/seer/scm/`}>
              <Flex align="center" gap="xs">
                {t('Fine tune Providers and Repos')} <IconOpen size="xs" />
              </Flex>
            </Link>
          ) : null}
        </SectionHeader>

        <StatRow
          value={formatStatValue(stats.seerIntegrationCount, undefined, isLoading)}
          label={tn(
            'Seer-supported integration',
            'Seer-supported integrations',
            stats.seerIntegrationCount
          )}
        >
          {!isLoading && stats.seerIntegrationCount === 0 ? (
            <Button
              priority="primary"
              size="sm"
              icon={<IconAdd />}
              onClick={() => {
                openModal(
                  deps => <ScmRepoTreeModal {...deps} title={t('Install Integration')} />,
                  {
                    modalCss: css`
                      width: 700px;
                    `,
                    onClose: () => {
                      // TODO: invalidate queries to refresh the page
                      // queryClient.invalidateQueries({queryKey: queryOptions.queryKey});
                    },
                  }
                );
              }}
            >
              {t('Install Integration')}
            </Button>
          ) : null}
        </StatRow>

        <StatRow
          value={formatStatValue(stats.seerRepoCount, stats.totalRepoCount, isLoading)}
          label={tn('Repository', 'Repositories', stats.seerRepoCount)}
        >
          {!isLoading && stats.seerIntegrationCount > 0 && stats.seerRepoCount === 0 ? (
            <Flex align="center" gap="lg">
              <Button
                priority="primary"
                size="sm"
                icon={<IconAdd />}
                onClick={() => {
                  // TODO
                }}
              >
                {t('Add all repos')}
              </Button>
              <Link
                to="#"
                onClick={e => {
                  e.preventDefault();
                  openModal(
                    deps => <ScmRepoTreeModal {...deps} title={t('Add Repository')} />,
                    {
                      modalCss: css`
                        width: 700px;
                      `,
                      onClose: () => {
                        // TODO: invalidate queries to refresh the page
                        // queryClient.invalidateQueries({queryKey: queryOptions.queryKey});
                      },
                    }
                  );
                }}
              >
                {t('Fine tune')}
              </Link>
            </Flex>
          ) : null}
        </StatRow>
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
          {!isLoading && (stats.projectsWithReposCount ?? 0) > 0 ? (
            <Link to={`/settings/${organization.slug}/seer/repos/`}>
              <Flex align="center" gap="xs">
                {t('Fine tune Projects')} <IconOpen size="xs" />
              </Flex>
            </Link>
          ) : null}
        </SectionHeader>

        <StatRow
          value={formatStatValue(
            stats.projectsWithReposCount ?? 0,
            stats.totalProjects,
            isLoading
          )}
          label={t('Projects with repos')}
        >
          {null}
        </StatRow>

        <StatRow
          value={formatStatValue(
            stats.projectsWithAutomationCount ?? 0,
            stats.projectsWithReposCount ?? 0,
            isLoading
          )}
          label={t('Projects with Autofix Handoff enabled')}
        >
          {!isLoading &&
          stats.projectsWithReposCount &&
          stats.projectsWithReposCount !== stats.totalProjects ? (
            <Button
              size="xs"
              icon={<IconAdd />}
              onClick={() => {
                // TODO
              }}
            >
              {t('Handoff all to Seer')}
            </Button>
          ) : null}
        </StatRow>

        <StatRow
          value={formatStatValue(
            stats.projectsWithCreatePrCount ?? 0,
            stats.projectsWithReposCount ?? 0,
            isLoading
          )}
          label={t('Projects with PR auto creation enabled')}
        >
          {!isLoading &&
          stats.projectsWithReposCount &&
          stats.projectsWithReposCount !== stats.totalProjects ? (
            <Button
              size="xs"
              icon={<IconAdd />}
              onClick={() => {
                // TODO
              }}
            >
              {t('Enable Auto Create PRs')}
            </Button>
          ) : null}
        </StatRow>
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
          {!isLoading && stats.seerRepoCount > 0 ? (
            <Link to={`/settings/${organization.slug}/seer/code-review/`}>
              <Flex align="center" gap="xs">
                {t('Fine tune Code Review')} <IconOpen size="xs" />
              </Flex>
            </Link>
          ) : null}
        </SectionHeader>

        <StatRow
          value={formatStatValue(
            stats.reposWithCodeReviewCount,
            stats.seerRepoCount,
            isLoading
          )}
          label={tn('Repo enabled', 'Repos enabled', stats.reposWithCodeReviewCount)}
        >
          {!isLoading &&
          stats.seerRepoCount &&
          stats.reposWithCodeReviewCount !== stats.seerRepoCount ? (
            <Button
              size="xs"
              icon={<IconAdd />}
              onClick={() => {
                // TODO
              }}
            >
              {t('Enable Code Review')}
            </Button>
          ) : null}
        </StatRow>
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
