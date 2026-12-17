import { Breadcrumb, BreadcrumbItem, PageSection } from '@patternfly/react-core';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { PortalPageHeading } from './PortalPageHeading';
import { PortalPageStatus, type PortalPageLoadState } from './PortalPageStatus';

interface PortalPageLayoutProps {
  children?: ReactNode;
  loadState?: PortalPageLoadState;
  showBreadcrumb?: boolean;
  title: string;
}

export const PortalPageLayout = ({
  children,
  loadState,
  showBreadcrumb = true,
  title,
}: PortalPageLayoutProps) => {
  const { t } = useTranslation('plugin__rhaf-portal-console');
  const { pathname } = useLocation();

  return (
    <>
      <PageSection>
        {showBreadcrumb && (
          <Breadcrumb aria-label={t('Breadcrumb')}>
            <BreadcrumbItem>
              <Link to="/rhaf-portal/overview">{t('Overview')}</Link>
            </BreadcrumbItem>
            <BreadcrumbItem aria-current="page">{title}</BreadcrumbItem>
          </Breadcrumb>
        )}
        <PortalPageHeading key={pathname} title={title} />
      </PageSection>
      <PageSection>{loadState ? <PortalPageStatus loadState={loadState} /> : children}</PageSection>
    </>
  );
};
