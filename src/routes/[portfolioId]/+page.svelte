<script lang="ts">
	import type { PageProps } from "./$types";

  const { data: portfolio }: PageProps = $props();
</script>

<h1>{portfolio.friendlyName}</h1>
