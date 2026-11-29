import type { FontAwesomeIconProps } from '@fortawesome/svelte-fontawesome';

/**
 * The email users of the website should use to reach out to me
 */
export const contactEmail = 'leahcrain0@gmail.com';

/**
 * A list of my contact methods, to be displayed on the individual portfolio pages
 * Should include only contact methods I regularly check, and that I'm fine with being on the public internet
 */
export const contactMethods: { icon: FontAwesomeIconProps; contact: string; anchor: string }[] = [
	{
		contact: contactEmail,
		icon: {
			icon: 'envelope'
		},
		anchor: `mailto:${contactEmail}`
	},
	{
		contact: 'linkedin.com/in/leah-crain',
		icon: {
			icon: 'linkedin'
		},
		anchor: 'https://www.linkedin.com/in/leah-crain'
	},
	{
		contact: 'pancakedev.itch.io',
		icon: {
			icon: 'gamepad'
		},
		anchor: 'https://pancakedev.itch.io/'
	}
];
