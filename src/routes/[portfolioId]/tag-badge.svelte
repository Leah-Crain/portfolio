<script lang="ts">
	import { tags, type TagId } from '#lib/tags.ts';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';

	const { id }: { id: TagId } = $props();

	const tag = $derived(tags[id]);
</script>

<span><FontAwesomeIcon {...tag.icon} />{tag.friendlyName}</span>
