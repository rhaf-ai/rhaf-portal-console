import { Content } from '@patternfly/react-core';
import { useTranslation } from 'react-i18next';
import { PortalPageLayout } from './PortalPageLayout';

export const OverviewPage = () => {
  const { t } = useTranslation('plugin__rhaf-portal-console');

  return (
    <PortalPageLayout showBreadcrumb={false} title={t('Overview')}>
      <Content component="p">
        {t('The Overview dashboard will be available when product readiness data is available.')}
      </Content>
    </PortalPageLayout>
  );
};
