import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

import { portfolioAliases, portfolios, type PortfolioId } from '#lib/portfolios.ts';

export const load: PageLoad = ({ params: { portfolioId } }) => {
  // First, see if we're on a valid page! If we are, then just stay here and return the portfolio data
  if (portfolioId in portfolios) {
    return portfolios[portfolioId as PortfolioId];
  }

  // Next, see if there's a valid redirect (if the id slug is an alias)
  if (portfolioId in portfolioAliases) {
    // 308 code -- this is a permanent redirect. Technically I think I could use a 301 instead,
    //   but it seems like 308s are more common and so I assume they are best practice
    redirect(308, `/${portfolioAliases[portfolioId]}`);
  }

  // Lastly, the user typed in an invalid URL -- that's a 404.
  error(404, 'Not Found');
};
