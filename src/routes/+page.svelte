<script lang="ts">
	import NavigationMenu from '$lib/components/ui/NavigationMenu.svelte';
	import { Button } from '$lib/components/ui/button';
	import { useI18n, type MessageId } from '$lib/i18n';
	import ZapIcon from '@lucide/svelte/icons/zap';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import HouseIcon from '@lucide/svelte/icons/house';
	import MonitorSmartphoneIcon from '@lucide/svelte/icons/monitor-smartphone';
	import LinkIcon from '@lucide/svelte/icons/link';
	import FeatherIcon from '@lucide/svelte/icons/feather';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';

	const i18n = useI18n();
	const cards: { title: MessageId; body: MessageId; icon: typeof ZapIcon }[] = [
		{ title: 'home.fastTitle', body: 'home.fastBody', icon: ZapIcon },
		{ title: 'home.designTitle', body: 'home.designBody', icon: PaletteIcon },
		{ title: 'home.hostTitle', body: 'home.hostBody', icon: HouseIcon },
		{ title: 'home.platformTitle', body: 'home.platformBody', icon: MonitorSmartphoneIcon },
		{ title: 'home.unifiedTitle', body: 'home.unifiedBody', icon: LinkIcon },
		{ title: 'home.lightTitle', body: 'home.lightBody', icon: FeatherIcon }
	];
	const faqs: { q: MessageId; a: MessageId }[] = [
		{ q: 'faq.what.q', a: 'faq.what.a' },
		{ q: 'faq.platforms.q', a: 'faq.platforms.a' },
		{ q: 'faq.order.q', a: 'faq.order.a' },
		{ q: 'faq.hosting.q', a: 'faq.hosting.a' },
		{ q: 'faq.storage.q', a: 'faq.storage.a' },
		{ q: 'faq.data.q', a: 'faq.data.a' },
		{ q: 'faq.customUi.q', a: 'faq.customUi.a' },
		{ q: 'faq.contact.q', a: 'faq.contact.a' },
		{ q: 'faq.undecided.q', a: 'faq.undecided.a' }
	];
	const contactEmail = 'support@amqhi.com';
	const waitlistUrl =
		'https://docs.google.com/forms/d/e/1FAIpQLSftlEaQ8gCPI5VZNmxACZyT-4BGp4Lrg6x38ll-6zZUk4ykRQ/viewform?usp=publish-editor';
</script>

<svelte:head>
	<title>{i18n.t('home.title')}</title>
</svelte:head>
<NavigationMenu />
<main>
	<section class="px-6 lg:px-8">
		<div class="mx-auto flex min-h-[calc(100svh-4rem-1px)] max-w-2xl items-center text-center">
			<div>
				<h1 class="text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-7xl">
					{i18n.t('home.heroTitle')}
				</h1>
				<p class="mt-8 text-lg font-medium text-pretty text-muted-foreground sm:text-xl/8">
					{i18n.t('home.heroBody')}
				</p>
				<Button href={waitlistUrl} target="_blank" rel="noopener noreferrer" class="mt-6">
					{i18n.t('waitlist.button')}
				</Button>
				<p class="mt-8 text-sm text-pretty break-keep text-muted-foreground">
					{i18n.t('waitlist.notice')}
				</p>
			</div>
		</div>
		<div class="mx-auto grid max-w-5xl gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-3">
			{#each cards as card (card.title)}
				{@const Icon = card.icon}
				<article class="rounded-lg border p-6 text-left">
					<Icon class="size-5 text-foreground" aria-hidden="true" />
					<h2 class="mt-4 text-lg font-semibold text-foreground">{i18n.t(card.title)}</h2>
					<p class="mt-2 text-muted-foreground">{i18n.t(card.body)}</p>
				</article>
			{/each}
		</div>
	</section>
	<section class="border-t px-6 py-20 lg:px-8">
		<div class="mx-auto max-w-3xl">
			<h2 class="text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
				{i18n.t('faq.title')}
			</h2>
			<div class="mt-10 divide-y rounded-lg border">
				{#each faqs as faq (faq.q)}
					<details class="group px-5 py-4">
						<summary
							class="flex cursor-pointer list-none items-start justify-between gap-4 rounded-sm text-left font-medium text-foreground marker:content-none focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
						>
							<span class="text-pretty break-keep">{i18n.t(faq.q)}</span>
							<ChevronDownIcon
								class="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
								aria-hidden="true"
							/>
						</summary>
						<p class="mt-3 text-pretty break-keep text-muted-foreground">
							{#if faq.a === 'faq.contact.a'}
								{@const answer = i18n.t(faq.a)}
								{@const emailIndex = answer.indexOf(contactEmail)}
								{answer.slice(0, emailIndex)}<a
									class="underline underline-offset-4 hover:text-foreground"
									href="mailto:{contactEmail}">{contactEmail}</a
								>{answer.slice(emailIndex + contactEmail.length)}
							{:else}
								{i18n.t(faq.a)}
							{/if}
						</p>
					</details>
				{/each}
			</div>
		</div>
	</section>
</main>
