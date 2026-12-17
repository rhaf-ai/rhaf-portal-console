import { fireEvent, render, screen, within } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { OverviewPage } from './OverviewPage';
import { PortalPageLayout } from './PortalPageLayout';
import { ProductsPage } from './ProductsPage';

interface MockTranslation {
  useTranslation: () => { t: (key: string, options?: { page: string }) => string };
}

jest.mock<MockTranslation>('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string, options?: { page: string }) => key.replace('{{page}}', options?.page ?? ''),
  }),
}));

const productsEntry = ['/rhaf-portal/products'];
const retry = jest.fn();
const loading = { status: 'loading' } as const;
const loadError = {
  status: 'error',
  onRetry: () => {
    retry();
  },
} as const;

describe('Portal page navigation', () => {
  it('updates the document title and focuses the page heading on navigation', () => {
    render(
      <MemoryRouter initialEntries={productsEntry}>
        <Routes>
          <Route path="/rhaf-portal/products" Component={ProductsPage} />
          <Route path="/rhaf-portal/overview" Component={OverviewPage} />
        </Routes>
      </MemoryRouter>,
    );

    expect(document.title).toBe('Products | RHAF Portal for AI');
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(breadcrumb).getByText('Products')).toHaveAttribute('aria-current', 'page');

    fireEvent.click(within(breadcrumb).getByRole('link', { name: 'Overview' }));

    expect(document.title).toBe('Overview | RHAF Portal for AI');
    expect(screen.getByRole('heading', { level: 1, name: 'Overview' })).toHaveFocus();
    expect(screen.queryByRole('navigation', { name: 'Breadcrumb' })).not.toBeInTheDocument();
  });

  it('keeps focus on the active control when only the query changes', () => {
    render(
      <MemoryRouter initialEntries={productsEntry}>
        <PortalPageLayout title="Products">
          <Link to="?readiness=ready">Ready</Link>
        </PortalPageLayout>
      </MemoryRouter>,
    );

    const filter = screen.getByRole('link', { name: 'Ready' });
    filter.focus();
    fireEvent.click(filter);

    expect(filter).toHaveFocus();
  });
});

describe('Portal page status', () => {
  it('switches from a loading announcement to an error with a retry action', () => {
    const { rerender } = render(
      <MemoryRouter>
        <PortalPageLayout title="Products" loadState={loading}>
          Product list
        </PortalPageLayout>
      </MemoryRouter>,
    );

    expect(screen.getByRole('status')).toHaveTextContent('Loading portal');
    expect(screen.queryByText('Product list')).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <PortalPageLayout title="Products" loadState={loadError}>
          Product list
        </PortalPageLayout>
      </MemoryRouter>,
    );

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Portal could not load/ })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
