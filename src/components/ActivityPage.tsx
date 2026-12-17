import { Content } from '@patternfly/react-core';
import { useTranslation } from 'react-i18next';
import { PortalPageLayout } from './PortalPageLayout';

export const ActivityPage = () => {
  const { t } = useTranslation('plugin__rhaf-portal-console');

  return (
    <PortalPageLayout title={t('Activity')}>
      <Content component="p">
        {t('Activity will show audit sessions when session data is available.')}
      </Content>
    </PortalPageLayout>
  );
};
