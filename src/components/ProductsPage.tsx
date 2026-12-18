import { Content } from '@patternfly/react-core';
import { useTranslation } from 'react-i18next';
import { PortalPageLayout } from './PortalPageLayout';

export const ProductsPage = () => {
  const { t } = useTranslation('plugin__rhaf-portal-console');

  return (
    <PortalPageLayout title={t('Products')}>
      <Content component="p">
        {t('Products will show registered product servers and their readiness.')}
      </Content>
    </PortalPageLayout>
  );
};
