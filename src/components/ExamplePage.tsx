import { DocumentTitle, ListPageHeader } from '@openshift-console/dynamic-plugin-sdk';
import { Trans, useTranslation } from 'react-i18next';
import { Content, PageSection } from '@patternfly/react-core';
import { CheckCircleIcon } from '@patternfly/react-icons';
import { useEffect, useState, type FC } from 'react';

import './example.css';

interface Item {
  name: string;
}

const ExamplePage: FC = () => {
  const { t } = useTranslation('plugin__rhaf-portal-console');
  
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState('');
  
  async function fetchData(): Promise<string> {
    const serviceUrl = '/api/rhaf/v1/forwards';
    try {
      const response = await fetch(serviceUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      });
      if (response.ok) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        const data: Item = await response.json();
        return JSON.stringify(data, null, 2);
      } else {
        console.log();
        return '' + response.status;
      }
    } catch (error) {
      console.error('Error querying internal Kubernetes service:', error);
      throw error;
    }
  }
  useEffect(() => {
    void fetchData().then((d: string) => {
      setData(d);
      setLoading(false);
    });
  }, []);
  
  return (
    <>
      <DocumentTitle>{t('RHAF Portal Console')}</DocumentTitle>
      <ListPageHeader title={t('RHAF Portal Console')} />
      <PageSection>
        <Content component="p">
          <span className="rhaf-portal-console__nice">
            <CheckCircleIcon /> {t('Success!')}
          </span>{' '}
          {t('Your plugin is working.')}
        </Content>
        <Content component="p">
          <Trans t={t}>
            This is a custom page contributed by the console plugin template. The extension that
            adds the page is declared in console-extensions.json in the project root along with the
            corresponding nav item. Update console-extensions.json to change or add extensions. Code
            references in console-extensions.json must have a corresponding property{' '}
            <code>exposedModules</code> in package.json mapping the reference to the module.
          </Trans>
        </Content>
        <Content component="p">
          <Trans t={t}>
            After cloning this project, replace references to <code>console-template-plugin</code>{' '}
            and other plugin metadata in package.json with values for your plugin.
          </Trans>
        </Content>
        <Content component="p">
          {isLoading && <div>Loading...</div>}
          {!isLoading && <div>Forwards: {data}</div>}
        </Content>
      </PageSection>
    </>
  );
};

export default ExamplePage;
