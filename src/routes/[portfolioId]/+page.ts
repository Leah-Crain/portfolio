import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';

import { portfolioAliases, portfolios, type Portfolio, type PortfolioId } from '#lib/portfolios.ts';

/**
 * On page load, processes the portfolioId slug and does one of three things, checked in this order:
 * 1. If the portfolioId slug is a valid portfolio ID, returns that portfolios' data (so the portfolio page can be rendered)
 * 2. If the portfolioId slug is a valid portfolio alias, redirects to the page for that portfolio
 * 3. Throws a 404 Not Found
 * @param param0 The page load event object
 * @returns A portfolio
 */
export const load: PageLoad = ({ params: { portfolioId } }): Portfolio => {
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
