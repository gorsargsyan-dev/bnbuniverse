<template>
	<div>
		<div class="d-flex justify-content-between align-items-center">
			<p v-if="!tab" class="mb-0 fs-4 fw-bold">
				{{ contract === "lp" || "nft" ? "Harvesting:" : "Compounding:" }}
			</p>
			<p v-else class="mb-0 fs-4 fw-bold">
				{{ tab === "harvest" ? "Harvesting:" : "Compounding:" }}
			</p>
			<div>
				<p class="fw-bold fs-3 mb-1">
					<app-count-up :value="reward" />
					BUNI
				</p>
				<p class="fw-bold small op-50 mb-0">
					$
					<app-count-up :value="reward * stats.tokenPrice" />
				</p>
			</div>
		</div>
		<div class="text-center mt-5">
			<web3-button
				class="btn btn-green-active bg-green bg-opacity-20 border-green"
				:callback="() => (tab === 'compound' ? claimAndStake() : claim(contract))"
				:is-disabled="reward <= 0"
				@success="$nuxt.$emit('popups.collect.close')"
			>
				Confirm
			</web3-button>
		</div>
	</div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
	props: {
		contract: {
			type: String,
			default: "",
		},

		tab: {
			type: String,
			default: "",
		},
	},

	computed: {
		...mapGetters({
			stats: "stats/data",
			data: "user/staking/data",
		}),

		reward() {
			return this.contract === "lp"
				? this.data.pendingRewardLp
				: this.contract === "nft"
					? this.data.pendingRewardNft
					: this.data.pendingReward;
		},
	},

	methods: {
		...mapActions({
			claim: "user/staking/claim",
			claimAndStake: "user/staking/claimAndStake",
		}),
	},
};
</script>
