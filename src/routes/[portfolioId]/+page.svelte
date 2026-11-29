<script lang="ts">
	import { contactMethods } from '#lib/constants.ts';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import type { PageProps } from './$types';
	import PieceThumbnail from './piece-thumbnail.svelte';

	const { data: portfolio }: PageProps = $props();
</script>

<main>
	<article>
		<h1 class="hidden">{portfolio.friendlyName} Portfolio</h1>

		<section>
			<h2>About Me</h2>
			<enhanced:img
				src="#lib/assets/temp.png"
				alt="Leah Crain, a young white woman with a light pink half-shave."
			/>
			<p>{portfolio.aboutMe}</p>
			<ul>
				{#each contactMethods as method (method.contact)}
					<li>
						<a href={method.anchor} rel="external">
							<FontAwesomeIcon {...method.icon} />
							{method.contact}
						</a>
					</li>
				{/each}
			</ul>
		</section>
		<section>
			<h2 class="hidden">Portfolio Pieces</h2>
			<ol>
				<li>
					<PieceThumbnail id={portfolio.highlightedPieceId!} />
				</li>
				{#each portfolio.featuredPieceIds as id (id)}
					<li>
						<PieceThumbnail {id} />
					</li>
				{/each}
				{#each portfolio.supplementalPieceIds as id (id)}
					<li>
						<PieceThumbnail {id} />
					</li>
				{/each}
			</ol>
		</section>
	</article>
</main>
