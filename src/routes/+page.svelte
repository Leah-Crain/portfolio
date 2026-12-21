<script lang="ts">
	import { resolve } from '$app/paths';
	import { portfolios } from '#lib/portfolios.ts';
	import { contactMethods, profileImage, profileImageAlt } from '#lib/constants.ts';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
</script>

<main>
	<section>
		<h1>About Me</h1>
		<enhanced:img src={profileImage} alt={profileImageAlt} />
		<p>
			Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
			labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
			laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
			voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
			non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
		</p>
	</section>
	<nav>
		<ul>
			{#each Object.entries(portfolios) as portfolio (portfolio[0])}
				<li>
					<a
						href={resolve('/[portfolioId]', {
							portfolioId: portfolio[0]
						})}>{portfolio[1].friendlyName}</a
					>
				</li>
			{/each}
		</ul>
	</nav>
</main>

<footer>
	<ul>
		{#each contactMethods as method (method.contact)}
			<li>
				<a href={method.anchor} rel="external">
					<FontAwesomeIcon icon={method.icon} />
					{method.contact}
				</a>
			</li>
		{/each}
	</ul>
</footer>
