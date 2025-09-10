<template>
	<div class="bg-white border border-light-blue shadow-light-blue mb-sm-4 mb-3 rounded">
		<div
			class="m-n p-2 rounded border bg-opacity-20 d-flex mb-4"
			:class="`border-${color} bg-${color}`"
		>
			<component :is="logo" class="me-3 img-fluid" alt="" width="96" height="96" />
			<div>
				<p class="fw-bolder fs-5 mt-2 pt-1">{{ title }}</p>
				<p class="fw-bold small-1 mb-1">
					{{ contract === "lp" ? " Burning" : "Staking" }} income:
					<app-count-up class="fs-5" :value="income" />
					<span class="fs-5">
						% {{ contract === "vault" ? " APY" : "APR" }}
						{{ contract === "lp" ? " Forever" : " " }}</span
					>
				</p>
				<p class="fw-bold small-1 mb-1">
					Total
					{{ contract === "lp" ? " Burned" : "Staked" }}:
					<app-count-up class="fs-5" :value="totalStaked" />
					<span class="fs-5">
						{{ contract === "lp" ? " LP" : " BUNI" }}
					</span>
				</p>
			</div>
		</div>
		<div class="p-12 pt-0 pb-4">
			<div class="d-flex justify-content-between">
				<div>
					<a
						:href="getBuniHref"
						target="_blank"
						class="text-decoration-none d-block fw-bolder small mb-3"
					>
						{{ getBuniTitle }}

						<ArrowIcon class="ms-2" />
					</a>
					<a
						:href="explorerLink"
						target="_blank"
						class="text-decoration-none d-block fw-bolder small mb-3"
					>
						View Contract
						<ArrowIcon class="ms-2" />
					</a>
				</div>
				<div
					v-if="info && (stakedCount.toNumber() == 0 || stakedCount.toNumber() > 0 && +data.lockPeriod > 0)"
					class="fw-bolder small text-end op-80"
				>
					<p class="mb-0">10% unstaking fee</p>
					<div class="d-flex">
						<span>until </span>
						<app-count-down 
							class="ms-1"
							:initial-time="getInitialTime"
							:is-decreasable="stakedCount.toNumber() > 0"
						/>
					</div>
				</div>
			</div>
			<div class="d-flex justify-content-between flex-wrap">
				<p class="mb-2 fw-bolder small fw-bold me-2 mt-2">{{ stakedTitle }}</p>
				<div class="me-auto px-1">
					<p class="fw-bold fs-3 mb-1">
						<app-count-up :value="stakedCount" />
					</p>
					<p class="fw-bold small op-50 mb-0">
						$<app-count-up :value="stakedTokenPrice" />
					</p>
				</div>
				<div class="ms-auto">
					<button
						v-if="contract !== 'lp'"
						:disabled="!address || !isSupportedChain"
						class="btn btn-minus border border-green text-green fs-3"
						@click="$nuxt.$emit('popups.stake.open', 'unstake', contract)"
					>
						-
					</button>
					<button
						v-if="
							contract !== 'lp' || (contract === 'lp' && stakedCount <= 0)
						"
						:disabled="!address || !isSupportedChain"
						class="btn btn-plus border border-green text-green fs-3"
						@click="$nuxt.$emit('popups.stake.open', 'stake', contract)"
					>
						+
					</button>
				</div>
			</div>
		</div>
		<slot />
	</div>
</template>

<script>
import { mapGetters } from "vuex";
import BigNumber from "bignumber.js";
import { EXPLORER, MAX_UNSTAKING_INITIAL_TIME } from "@/constants/app";
import ArrowIcon from "@/assets/images/icons/arrow.svg?inline";

export default {
    components: {
		ArrowIcon,
	},
    props: {
        title: {
            type: String,
            required: true,

        },
        contract: {
            type: String,
            required: true,
        },
        income: {
            type: Number,
            required: true,
        },
        totalStaked: {
            type: [BigNumber, Number],
            required: true,
        },
        getBuniTitle: {
            type: String,
            required: true,
        },
        getBuniHref: {
            type: String,
            required: true,
        },
        stakedTitle: {
            type: String,
            required: true,
        },
        stakedCount : {
            type: [BigNumber, Number],
            required: true,
        },
        stakedTokenPrice: {
            type: [BigNumber, Number],
            required: true,
        },
        color: {
            type: String,
            required: true,
        },
        logo: {
            type: [String, Object],
            required: true,
        },
        info: Boolean,
	},
	computed: {
		...mapGetters({
			stats: "stats/data",
			address: "auth/address",
			data: "user/staking/data",
			isSupportedChain: "web3/isSupportedChain",
		}),
        explorerLink() {
			return `${EXPLORER}/address/${this.$contracts.stakingBUNI.options.address}`;
		},
        getInitialTime() {
            return this.stakedCount.toNumber() > 0
				? this.data.lockPeriod
				: MAX_UNSTAKING_INITIAL_TIME;
        },
	},
};
</script>
<style lang="scss" scoped>
.nft-section {
	padding-bottom: 38px;
}
</style>
