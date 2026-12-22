<script lang="ts">
	import { useI18n, type MessageId } from '$lib/i18n';

	const i18n = useI18n();
	const rules: { title: MessageId; body: MessageId }[] = [
		{ title: 'coc.respectful.title', body: 'coc.respectful.body' },
		{ title: 'coc.professional.title', body: 'coc.professional.body' },
		{ title: 'coc.efforts.title', body: 'coc.efforts.body' }
	];
</script>

<main class="px-6 pt-14 lg:px-8">
	<div class="mx-auto max-w-3xl py-16 sm:py-24">
		<h1 class="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
			{i18n.t('page.codeOfConduct')}
		</h1>
		<ul class="mt-10 list-disc space-y-3 pl-5 text-pretty break-keep text-muted-foreground">
			{#each rules as rule (rule.title)}
				<li>
					<strong class="font-semibold text-foreground">{i18n.t(rule.title)}:</strong>
					{i18n.t(rule.body)}
				</li>
			{/each}
		</ul>
	</div>
</main>
