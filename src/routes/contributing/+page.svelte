<script lang="ts">
	import { resolve } from '$app/paths';
	import { useI18n, type MessageId } from '$lib/i18n';

	const i18n = useI18n();
	const contactEmail = 'support@amqhi.com';
	const linkClass = 'underline underline-offset-4 hover:text-foreground';
	const prSections: { title: MessageId; items: { title: MessageId; body: MessageId }[] }[] = [
		{
			title: 'contributing.before.title',
			items: [
				{ title: 'contributing.test.title', body: 'contributing.test.body' },
				{ title: 'contributing.minimal.title', body: 'contributing.minimal.body' },
				{ title: 'contributing.commits.title', body: 'contributing.commits.body' }
			]
		},
		{
			title: 'contributing.ai.title',
			items: [
				{ title: 'contributing.ownCode.title', body: 'contributing.ownCode.body' },
				{ title: 'contributing.ownWriting.title', body: 'contributing.ownWriting.body' },
				{ title: 'contributing.ownDecisions.title', body: 'contributing.ownDecisions.body' }
			]
		},
		{
			title: 'contributing.dev.title',
			items: [
				{ title: 'contributing.abstraction.title', body: 'contributing.abstraction.body' },
				{ title: 'contributing.focused.title', body: 'contributing.focused.body' },
				{ title: 'contributing.compat.title', body: 'contributing.compat.body' }
			]
		}
	];
</script>

{#snippet split(id: MessageId, part: string)}
	{@const text = i18n.t(id)}
	{@const index = text.indexOf(part)}
	{text.slice(0, index)}{#if part === contactEmail}<a class={linkClass} href="mailto:{contactEmail}"
			>{contactEmail}</a
		>{:else}<a class={linkClass} href={resolve('/code-of-conduct')}>{part}</a>{/if}{text.slice(
		index + part.length
	)}
{/snippet}

<main class="px-6 pt-14 lg:px-8">
	<div class="mx-auto max-w-3xl py-16 text-pretty break-keep text-muted-foreground sm:py-24">
		<h1 class="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
			{i18n.t('page.contributing')}
		</h1>
		<p class="mt-8">{i18n.t('contributing.intro')}</p>

		<h2 class="mt-12 text-2xl font-semibold tracking-tight text-foreground">
			{i18n.t('contributing.security.title')}
		</h2>
		<p class="mt-4">{@render split('contributing.security.body', contactEmail)}</p>

		<h2 class="mt-12 text-2xl font-semibold tracking-tight text-foreground">
			{i18n.t('contributing.translation.title')}
		</h2>
		<p class="mt-4">{i18n.t('contributing.translation.body')}</p>

		<h2 class="mt-12 text-2xl font-semibold tracking-tight text-foreground">
			{i18n.t('contributing.pr.title')}
		</h2>

		<h3 class="mt-8 text-lg font-semibold text-foreground">
			{i18n.t('contributing.conduct.title')}
		</h3>
		<p class="mt-3">
			{@render split('contributing.conduct.body', i18n.t('page.codeOfConduct'))}
		</p>

		{#each prSections as section (section.title)}
			<h3 class="mt-8 text-lg font-semibold text-foreground">{i18n.t(section.title)}</h3>
			<ul class="mt-3 list-disc space-y-3 pl-5">
				{#each section.items as item (item.title)}
					<li>
						<strong class="font-semibold text-foreground">{i18n.t(item.title)}:</strong>
						{i18n.t(item.body)}
					</li>
				{/each}
			</ul>
		{/each}
	</div>
</main>
