import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope, faGamepad } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import pfp from '#lib/assets/temp.png?enhanced';

/**
 * The email users of the website should use to reach out to me
 */
export const contactEmail = 'leahcrain0@gmail.com';

/**
 * A nice, professional-looking image of myself, to be used alongside the various About Me sections of the site
 */
export const profileImage = pfp;

/**
 * Corresponding alt text for the profileImage. TAKE THE TIME TO WRITE IT WELL!
 */
export const profileImageAlt = 'Leah Crain, a young white woman with a light pink half-shave.';

/**
 * A list of my contact methods, to be displayed on the individual portfolio pages
 * Should include only contact methods I regularly check, and that I'm fine with being on the public internet
 */
export const contactMethods: { icon: IconDefinition; contact: string; anchor: string }[] = [
	{
		contact: contactEmail,
		icon: faEnvelope,
		anchor: `mailto:${contactEmail}`
	},
	{
		contact: 'linkedin.com/in/leah-crain',
		icon: faLinkedin,
		anchor: 'https://www.linkedin.com/in/leah-crain'
	},
	{
		contact: 'pancakedev.itch.io',
		icon: faGamepad,
		anchor: 'https://pancakedev.itch.io/'
	}
];
