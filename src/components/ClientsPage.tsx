import { Content } from '@patternfly/react-core';
import { useTranslation } from 'react-i18next';
import { PortalPageLayout } from './PortalPageLayout';

export const ClientsPage = () => {
  const { t } = useTranslation('plugin__rhaf-portal-console');

  return (
    <PortalPageLayout title={t('Clients')}>
      <Content component="p">
        {t('Clients will show setup guidance and registered clients.')}
      </Content>
    </PortalPageLayout>
  );
};
