import { Content } from '@patternfly/react-core';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

export const PortalPageHeading = ({ title }: { title: string }) => {
  const { t } = useTranslation('plugin__rhaf-portal-console');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const documentTitle = t('{{page}} | RHAF Portal for AI', { page: title });

  useEffect(() => {
    const previousTitle = document.title;
    document.title = documentTitle;
    // The host can restore its default Helmet title in the first frame after navigation.
    const titleFrame = window.requestAnimationFrame(() => {
      document.title = documentTitle;
    });

    return () => {
      window.cancelAnimationFrame(titleFrame);
      if (document.title === documentTitle) {
        document.title = previousTitle;
      }
    };
  }, [documentTitle]);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <Content>
      <h1 ref={headingRef} tabIndex={-1}>
        {title}
      </h1>
    </Content>
  );
};
