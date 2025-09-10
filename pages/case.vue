<template>
	<main>
		<div class="container-sm">
			<div class="row">
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6"
				>
					<p class="fw-bolder fs-1">Open case</p>
					<p class="fw-bold fs-3 mb-4">Get random BNB Universe NFT.</p>
					<p class="my-4 mb-lg-5">
						<a
							href="https://docs.bnbuniverse.finance/about/bnb-universe-nft"
							target="_blank"
							class="text-decoration-none fw-bolder small"
						>
							How it works?
						</a>
					</p>
					<case-open-buttons :address="address" class="d-none d-lg-block" />
				</div>
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated  col-lg-6"
				>
					<div class="border border-light-blue bg-light bg-opacity-50 rounded shadow-light-blue mx-auto case">
						<img class="img-fit" width="428" src="@/assets/images/case.png" />
					</div>

					<p class="fw-bolder fs-3 mb-4 mt-3 text-center">BNB Universe NFT Case</p>

					<case-open-buttons :address="address" class="d-block d-lg-none" />
				</div>
			</div>
		</div>
		<section
			class="case-contains shadow-light-blue pt-4 bg-light border-top border-bottom border-light-blue"
		>
			<div class="container-sm">
			    <p
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animated animate__animated fw-bold fs-3 mx-4 text-sm-center mb-1 mb-lg-0"
				>
					Case contains
				</p>
				<div class="nfts-block">
					<div class="row">
						<div
							v-for="nft in nftsCase"
							:key="nft.color"
							v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
							class="animate__animated col-lg-6 nft-order"
						>
							<common-nft-block
                                first-item-key="Staking income:"
                                :first-item-value="stats.optionsOfNfts[nft.id].stakingAPR * 365"
                                second-item-key="Chance:"
                                :second-item-value="+stats.optionsOfNfts[nft.id].prevalence"
								:image="nft.image"
                                :title="nft.title"
                                :color="nft.color"
								percent="% APR"
								token="%"
								class="mt-lg-4 cursor-default"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	</main>
</template>

<script>
import { mapGetters } from "vuex";
import nfts from "~/mixins/nfts";
import user from "~/mixins/user";

export default {
	name: "Case",
	mixins: [nfts, user],
	computed: {
		...mapGetters({
			stats: "stats/data",
		}),
		nftsCase() {
			return this.nftList(this.stats.optionsOfNfts);
		},
	},
};
</script>

<style lang="scss" scoped>
.case {
	height: 256px;
	max-width: 395px;
	&-contains {
		margin-top: 36px;
		padding-bottom: 40px;
		@include media-breakpoint-up(lg) {
			padding-top: 18px !important;
			padding-bottom: 36px;
		}
	}
}
</style>
