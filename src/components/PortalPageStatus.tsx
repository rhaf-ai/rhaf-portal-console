import { Alert, AlertActionLink, Content, Spinner } from '@patternfly/react-core';
import { useTranslation } from 'react-i18next';

export type PortalPageLoadState = { status: 'loading' } | { status: 'error'; onRetry: () => void };

export const PortalPageStatus = ({ loadState }: { loadState: PortalPageLoadState }) => {
  const { t } = useTranslation('plugin__rhaf-portal-console');

  if (loadState.status === 'loading') {
    return (
      <Content component="p">
        <output>
          <Spinner size="md" isInline aria-hidden="true" /> {t('Loading portal')}
        </output>
      </Content>
    );
  }

  const { onRetry: handleRetry } = loadState;
  return (
    <Alert component="h2" isInline isLiveRegion variant="danger" title={t('Portal could not load')}>
      <AlertActionLink onClick={handleRetry}>{t('Retry')}</AlertActionLink>
    </Alert>
  );
};
