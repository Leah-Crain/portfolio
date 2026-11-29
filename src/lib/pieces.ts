import type { TagId } from './tags';

/**
 * A portfolio piece. Has a friendly name, detailed description, tags, and an array of images (referenced by hrefs)
 */
export type Piece = {
	/**
	 * The nice, friendly, human-readable name for the portfolio piece. Should be title case ("Lanternbearer: Elegy of Light", not "lanternbearer")
	 */
	friendlyName: string;

	/**
	 * A nice short description, 2 sentences at most -- highlight the basic concept of the project and my largest contribution
	 */
	shortDescription: string;

	/**
	 * A detailed description of the portfolio piece and my contributions. No advised word count as of yet -- page layout is unfinished
	 */
	description: string;

	/**
	 * The tags that are relevant to this portfolio piece (such as tools and skills used)
	 */
	tagIds: TagId[];

	/**
	 * An array of images that illustrate the piece. Should be hrefs relative to the site root (no "./[url]" hrefs)
	 */
	imageHrefs: string[];

	/**
	 * An array of alt text strings that accurately but succinctly describe each image. Must be in the same order as the imageHrefs!
	 */
	imageAlts: string[];

	/**
	 * The single image that should be used as the thumbnail for the portfolio piece. Should be relative to the site root (no "./[url]" href)
	 */
	thumbnailHref: string;

	/**
	 * An alt text string for the thumbnail image -- accurate but succinct
	 */
	thumbnailAlt: string;
};

/**
 * The IDs of every portfolio piece
 */
export type PieceId = 'lanternbearer';

// "Why are the PieceIds duplicated between the PieceId type and the pieces record?" you may be asking. Put simply... it's a compromise with Typescript
// I would *like* to have the PieceId be defined by "keyof typeof pieces", but doing that on a Record<string, Piece> just returns string, which means
//   that I wouldn't get any fancy autocomplete to help make sure I don't typo any ID names. This way, easy mistakes like that will be caught
//   by the type-checker!... I just have to write each ID twice. A sacrifice I am willing to make

const piecesMutable: Record<PieceId, Piece> = {
	lanternbearer: {
		friendlyName: 'Lanternbearer: Elegy of Light',
		shortDescription:
			'A 2D precision platformer based around light. Created player controller, lighting engine, and level elements.',
		description:
			'A 2D precision platformer based around light. In this world, \
            anything that is not illuminated might as well not exist -- use your lantern to light up platforms you need and \
            darken obstacles as you explore this world of wizards and light.',
		tagIds: ['gamemaker', 'gameplay', 'graphics', 'glsl-es'],
		imageHrefs: [],
		imageAlts: [],
		thumbnailHref: '',
		thumbnailAlt: ''
	}
};

/**
 * All of the portfolio pieces
 */
export const pieces: Readonly<Record<PieceId, Piece>> = Object.freeze(piecesMutable);
