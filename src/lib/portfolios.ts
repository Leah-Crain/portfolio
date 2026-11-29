import type { PieceId } from './pieces';

/**
 * A portfolio, with a human-friendly name, an about me, and several portfolio pieces
 */
export type Portfolio = {
	/**
	 * The nice, friendly, human-readable name for the portfolio. Should be title case ("Gameplay Programming", not "gameplay programming")
	 */
	friendlyName: string;

	/**
	 * The image href to use for the main page, in the background
	 */
	backgroundHref: string;

	/**
	 * An array of valid aliases for the portfolio. Any of these aliases will redirect to the portfolio's page
	 */
	aliases?: string[];

	/**
	 * A nice about me paragraph for the portfolio. No advised word count as of yet -- page layout is unfinished
	 */
	aboutMe: string;

	/**
	 * The single portfolio piece that should be most highlighted and emphasized on the site. Should be my best individual piece of work or experience relative to the field
	 */
	highlightedPieceId: PieceId;

	/**
	 * A few portfolio pieces that also look very good
	 */
	featuredPieceIds?: PieceId[];

	/**
	 * A handful of associated portfolio pieces that look good enough to be worth including, but not good enough to highlight
	 */
	supplementalPieceIds?: PieceId[];
};

/**
 * The IDs of every portfolio
 */
export type PortfolioId = 'gameplay-programming' | 'graphics-programming' | 'web-development';

// "Why are the PortfolioIds duplicated between the PortfolioId type and the portfolios record?" you may be asking. Put simply... it's a compromise with Typescript
// I would *like* to have the PortfolioId be defined by "keyof typeof portfolios", but doing that on a Record<string, Portfolio> just returns string, which means
//   that I wouldn't get any fancy autocomplete to help make sure I don't typo any ID names. This way, easy mistakes like that will be caught
//   by the type-checker!... I just have to write each ID twice. A sacrifice I am willing to make

// All of the hard-coded information about each of my portfolios -- I figure the best thing I can do to make maintaining several portfolios easy is to make as much of it as possible data-driven

const portfoliosMutable: Record<PortfolioId, Portfolio> = {
	'gameplay-programming': {
		friendlyName: 'Gameplay Programming',
		backgroundHref: '#lib/assets/temp.png',
		aliases: [
			'gameplay-programmer',
			'gameplay-engineering',
			'gameplay-engineer',
			'programming',
			'programmer',
			'gameplay'
		],
		aboutMe: 'GAMEPLAY PROGRAMMING ABOUT ME',
		highlightedPieceId: 'lanternbearer'
	},
	'graphics-programming': {
		friendlyName: 'Graphics Programming',
		backgroundHref: '#lib/assets/temp.png',
		aliases: ['graphics-programmer', 'graphics'],
		aboutMe: 'GRAPHICS PROGRAMMING ABOUT ME',
		highlightedPieceId: 'lanternbearer'
	},
	'web-development': {
		friendlyName: 'Full-Stack Web Development',
		backgroundHref: '#lib/assets/temp.png',
		aliases: [
			'web-dev',
			'frontend',
			'backend',
			'full-stack',
			'web-engineering',
			'web-engineer',
			'web'
		],
		aboutMe: 'WEB DEVELOPMENT ABOUT ME',
		highlightedPieceId: 'lanternbearer'
	}
};

// Do I *really* need to freeze these objects? Probably not. But, the design intent is that these should be treated as read-only,
//   hardcoded information, and this prevents me from accidentally violating that design intent down the line

/**
 * All of the portfolios
 */
export const portfolios = Object.freeze(portfoliosMutable);

// To make the aliases easiest to use, this is a record that tells you the corresponding portfolio ID for any valid alias
const portfolioAliasesMutable: Record<string, PortfolioId> = {};

Object.entries(portfoliosMutable).forEach(([id, portfolio]) => {
	// Save any and all aliases to the record
	portfolio.aliases?.forEach((alias) => {
		portfolioAliasesMutable[alias] = id as PortfolioId;
	});

	// Save the id as an alias for itself. May not be necessary, but I could see it being convenient down the line
	portfolioAliasesMutable[id] = id as PortfolioId;
});

/**
 * A record of strings and Portfolio IDs -- the keys are valid aliases for portfolios, and the values are the ID of the corresponding portfolio.
 * Put in an alias, get out a Portfolio ID
 */
export const portfolioAliases = Object.freeze(portfolioAliasesMutable);
