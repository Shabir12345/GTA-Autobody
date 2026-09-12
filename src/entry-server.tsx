import { renderToString } from 'react-dom/server';
import App from './App';
import { buildSchema } from './lib/schema';
import { BUSINESS_INFO } from './data';

/**
 * Build-time render. `scripts/prerender.mjs` calls this and writes the result
 * into dist/index.html, so the deployed page contains real markup instead of an
 * empty root div.
 */
export function render() {
  return {
    html: renderToString(<App />),
    schema: buildSchema(),
    business: BUSINESS_INFO,
  };
}
