import { TextEncoder } from 'node:util';
import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

// React Router uses this browser API, which jsdom does not expose.
globalThis.TextEncoder ??= TextEncoder;
configure({ testIdAttribute: 'data-test' });
