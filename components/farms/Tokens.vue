<template>
	<div class="token-farm mt-4 mx-auto">
		<div class="row m-0">
			<div
				v-for="(farm, index) in farms"
				:key="farm.contract"
				v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
				class="animate__animated col-sm-10 col-md-8 col-xl-4 p-12 py-0 mx-auto"
			>
				<farms-token-block
                    :title="farm.title"
                    :contract="farm.contract"
                    :income="farm.income"
                    :total-staked="farm.totalStaked"
                    :get-buni-title="farm.buniTitle"
                    :get-buni-href="farm.buniHref"
                    :staked-title="farm.staked.title"
                    :staked-count="farm.staked.count"
                    :staked-token-price="farm.staked.tokenPrice"
                    :color="farm.color"
                    :logo="farm.logo"
                    :info="farm.info"
                >
					<div
						v-if="index != 0"
						class="p-12 pt-4 pb-4 d-flex flex-wrap border-top border-light-blue"
					>
						<p class="mb-2 fw-bolder small fw-bold me-2 mt-2 text-nowrap">BUNI Earned:</p>
						<div class="pb-2 px-1">
							<p class="fw-bold fs-3 mb-1">
								<app-count-up
									:value="
										farm.contract === 'staking'
											? data.pendingReward
											: data.pendingRewardLp
									"
								/>
							</p>
							<p class="fw-bold small op-50 mb-0">
								$
								<app-count-up
									:value="
										farm.contract === 'staking'
											? data.pendingReward * stats.tokenPrice
											: data.pendingRewardLp * stats.tokenPrice
									"
								/>
							</p>
						</div>
						<button
							:disabled="
								!address ||
								!isSupportedChain ||
								(farm.contract === 'staking' && data.pendingReward <= 0) ||
								(farm.contract === 'lp' && data.pendingRewardLp <= 0)
							"
							class="
								btn btn-collect btn-green-active
								border-green
								bg-green bg-opacity-20
								ms-auto
							"
							@click="
								$nuxt.$emit(
									'popups.collect.open',
									farm.contract === 'lp' ? 'lp' : 'staking'
								)
							"
						>
							Collect
						</button>
					</div>
				</farms-token-block>
			</div>
		</div>
	</div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import { percent } from "@/constants/app";
import { getBuniLink } from "@/helpers";
import LogoIcon from "@/assets/images/icons/logo.svg?inline";
import LpIcon from "@/assets/images/icons/lp.svg?inline";

export default {
	computed: {
		...mapGetters({
			stats: "stats/data",
			address: "auth/address",
			data: "user/staking/data",
			isSupportedChain: "web3/isSupportedChain",
		}),
		farms() {
			return [
				{
					title: "Stake BUNI Auto",
					contract: "vault",
					income: percent.apy,
					totalStaked: this.stats.totalVaultStaked,
					buniTitle: "Get BUNI",
                    buniHref: getBuniLink(this.$contracts.tokens.BUNI.options.address),
					staked: {
						title: "Staked BUNI:",
						count: this.data.autoStakedTokens,
						tokenPrice: this.data.autoStakedTokens * this.stats.tokenPrice,
					},
					color: "red",
					logo: LogoIcon,
					info: true,
				},
				{
					title: "Stake BUNI Manual",
					contract: "staking",
					income: percent.aprForToken,
					totalStaked: this.stats.totalStaked,
					buniTitle: "Get BUNI",
                    buniHref: getBuniLink(this.$contracts.tokens.BUNI.options.address),
					staked: {
						title: "Staked BUNI:",
						count: this.data.stakedTokens,
						tokenPrice: this.data.stakedTokens * this.stats.tokenPrice,
					},
					color: "light-blue",
					logo: LogoIcon,
				},
				{
					title: "Burn BUNI-BNB LP Tokens",
					contract: "lp",
					income: percent.aprForLp,
					totalStaked: this.stats.totalLpStaked,
					buniTitle: "Get BUNI-BNB LP",
                    buniHref: getBuniLink(this.$contracts.tokens.BUNI.options.address, true),
					staked: {
						title: "Burned BUNI-BNB LP:",
						count: this.data.lpStakedTokens,
						tokenPrice: this.data.lpStakedTokens * this.stats.lpTokenPrice,
					},
					color: "purple",
					logo: LpIcon,
				},
			];
		},
	},

	watch: {
		address(to) {
			to && setTimeout(() => this.loadLpStakedTokens(), 5000);
		},
	},

	mounted() {
		this.address && setTimeout(() => this.loadLpStakedTokens(), 5000);
	},

	methods: {
		...mapActions({
			loadLpStakedTokens: "user/staking/loadLpStakedTokens",
		}),
	},
};
</script>


<style lang="scss" scoped>
.token-farm {
	max-width: 1245px;
	padding: 0 6px 38px;
	@include media-breakpoint-up(lg) {
		padding-bottom: 76px;
	}
}
</style>
