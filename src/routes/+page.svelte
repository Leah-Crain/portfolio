<script lang="ts">
	import { resolve } from '$app/paths';
	import { portfolios } from '#lib/portfolios.ts';
</script>

<h1>Select a Portfolio:</h1>
<main>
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
</main>
