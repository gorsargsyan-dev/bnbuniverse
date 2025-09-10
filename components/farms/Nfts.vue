<template>
	<div class="pb-5 pb-lg-2">
		<div v-if="address" class="container">
			<div
				v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
				class="animate__animated bg-white border border-light-blue my-4 shadow-light-blue rounded staked mx-auto"
			>
				<common-nft-block-small
					v-if="stakes[0]"
					:nfts="stakes"
					:options="stats.optionsOfNfts"
				/>
				<div
					v-else
					class="
						request
						py-3
						rounded
						border border-light-blue
						bg-light-blue bg-opacity-20
						text-center
						m-n
						mb-4
					"
				>
					<p class="empty-nft mb-0">You don't have any NFT in stake...</p>
				</div>
				<div class="row m-0">
					<div class="col-lg-6 p-0">
						<div class="p-12 pt-0 pb-4 mb-3 staked-info px-lg-5">
							<a
								:href="explorerLink"
								target="_blank"
								class="text-decoration-none fw-bolder small me-2"
							>
								View Contract
							</a>
							<ArrowIcon />
							<div class="d-flex justify-content-between">
								<div>
									<p class="mt-4 mb-2 pb-1 fw-bolder small fw-bold">
										My staked NFT:
										<span class="fs-5">
											<app-count-up :value="countStakedNFTs" />
										</span>
									</p>
									<p class="m-0 fw-bolder small fw-bold">
										Hourly Income:
										<span class="fs-5">
											<app-count-up :value="hourlyIncome" />
											BUNI
										</span>
									</p>
								</div>
								<div class="mt-3">
									<div
										class="d-inline-block"
										:title="stakes.length ? '' : 'You don\'t have any NFT in stake...'"
									>
										<button
											:disabled="!address || !isSupportedChain || !stakes.length"
											class="btn btn-minus border border-green text-green fs-3"
											@click="$nuxt.$emit('popups.stake-nft.open', 'unstake')"
										>
											-
										</button>
									</div>
									<button
										:disabled="!address || !isSupportedChain"
										class="btn btn-plus border border-green text-green fs-3 ms-1"
										@click="$nuxt.$emit('popups.stake-nft.open', 'stake')"
									>
										+
									</button>
								</div>
							</div>
						</div>
					</div>
					<div class="col-lg-6 p-0">
						<div class="p-12 pb-4 d-flex flex-wrap mt-lg-4 ps-lg-4 pe-lg-5">
							<p class="mb-2 fw-bolder small fw-bold me-2 mt-2 text-nowrap">
								BUNI Earned:
							</p>
							<div class="me-auto ms-1">
								<p class="fw-bold fs-3 mb-1">
									<app-count-up :value="data.pendingRewardNft" />
								</p>
								<p class="fw-bold small op-50 mb-0">
									$<app-count-up :value="data.pendingRewardNft.times(stats.tokenPrice)" />
								</p>
							</div>
							<button
								class="btn btn-green-active border border-green bg-green bg-opacity-20 ms-auto"
								:disabled="!address || data.pendingRewardNft <= 0 || !isSupportedChain"
								@click="$nuxt.$emit('popups.collect.open', 'nft')"
							>
								Collect
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="container-sm">
			<div class="nfts-block">
				<div class="row">
					<div
						v-for="index in stats.optionsOfNfts.length"
						:key="index"
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6 nft-order"
					>
						<common-nft-block
                            first-item-key="Staking income:"
                            :first-item-value="stats.optionsOfNfts[stats.optionsOfNfts.length - index].stakingAPR * 365"
                            second-item-key="Total staked:"
                            :second-item-value="+stats.totalStakedNFTs[stats.optionsOfNfts.length - index].amount"
                            :image="stats.optionsOfNfts[stats.optionsOfNfts.length - index].image.thumb"
                            :title="`BNB universe NFT ${stats.optionsOfNfts[stats.optionsOfNfts.length - index].rarity}`"
                            :color="stats.optionsOfNfts[stats.optionsOfNfts.length - index].color"
							percent="% APR"
							class="mt-lg-4 cursor-default"
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import { mapGetters } from "vuex";
import nfts from "@/mixins/nfts";
import { EXPLORER } from "@/constants/app";
import ArrowIcon from "@/assets/images/icons/arrow.svg?inline";

export default {
	components: {
		ArrowIcon,
	},
	mixins: [nfts],

	computed: {
		...mapGetters({
			stats: "stats/data",
			address: "auth/address",
			data: "user/staking/data",
			stakedNFTs: "user/staking/stakedNFTs",
			isSupportedChain: "web3/isSupportedChain",
		}),

		stakes() {
			return this.nftList(this.stakedNFTs);
		},

		countStakedNFTs() {
			return this.stakedNFTs.reduce((total, item) => total + +item.amount, 0);
		},

		hourlyIncome() {
			return this.stakedNFTs.reduce(
				(total, item) =>
					total + (item.amount * this.stats.optionsOfNfts[item.id].stakingAPR) / 2400,
				0,
			);
		},

		explorerLink() {
			return `${EXPLORER}address/${this.$contracts.buniverseNFTStaking.options.address}`;
		},
	},
};
</script>

<style lang="scss" scoped>
.staked {
	max-width: 942px;

	&-info {
		border-bottom: 1px solid $light-blue;
		@include media-breakpoint-up(lg) {
			border-bottom: 0;
		}
	}
	.request {
		@include media-breakpoint-up(lg) {
			margin-bottom: 38px !important;
		}
	}
    .empty-nft {
        padding: 19px 0;
    }
}
</style>
