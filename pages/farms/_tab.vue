<template>
	<main>
		<div
			v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
			class="animate__animated container"
		>
			<p class="fw-bolder fs-1">Farms</p>
			<p class="fw-bold fs-3 pb-lg-3">{{ text }}</p>
			<p class="my-4 pb-3 pb-lg-3">
				<a
					href="https://docs.bnbuniverse.finance/about/farms"
					target="_blank"
					class="text-decoration-none fw-bolder small"
				>
					How it works?
				</a>
			</p>
		</div>

		<app-switcher
			:tabs="[
				{ name: 'nfts', title: 'NFT Farms' },
				{ name: 'tokens', title: 'Tokens Farms' },
			]"
		>
			<template #nfts>
				<farms-nfts />
			</template>
			<template #tokens>
				<farms-tokens />
			</template>
		</app-switcher>
	</main>
</template>

<script>
import { mapGetters } from "vuex";
import user from "~/mixins/user";
import stats from "~/mixins/stats";

export default {
	name: "Farm",
	mixins: [user, stats],

	computed: {
		...mapGetters({
			allowance: "user/assets/allowance",
			balanceOf: "user/assets/balanceOf",
		}),
		activeTab() {
			return this.$route.params.tab;
		},
		text() {
			return this.activeTab === "nfts"
				? "Stake BNB Universe NFT to earn."
				: "Stake BUNI or LP tokens to earn.";
		},
	},
};
</script>
