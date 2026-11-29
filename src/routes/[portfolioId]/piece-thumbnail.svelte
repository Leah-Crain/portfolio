<script lang="ts">
	import { pieces, type PieceId } from '#lib/pieces.ts';
	import TagBadge from './tag-badge.svelte';

	const { id }: { id: PieceId } = $props();

	const { thumbnailHref, thumbnailAlt, friendlyName, shortDescription, tagIds } = $derived(
		pieces[id]
	);
</script>

<h3>{friendlyName}</h3>
<enhanced:img src={thumbnailHref} alt={thumbnailAlt} />
<ul>
	{#each tagIds as id (id)}
		<li>
			<TagBadge {id} />
		</li>
	{/each}
</ul>
<p>{shortDescription}</p>
