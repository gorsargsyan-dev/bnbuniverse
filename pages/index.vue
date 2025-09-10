<template>
	<main>
		<div class="container px-4">
			<div class="row">
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 order-lg-1"
				>
					<img
						class="img-fluid ms-auto"
						src="@/assets/images/universe512.png"
					/>
				</div>
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 align-self-center"
				>
					<p class="fw-bolder fs-1">BNB Universe</p>
					<p class="fw-bold fs-4 mb-4 pb-2 lh-base">
						Decentralized community driven ecosystem.
					</p>
					<div class="d-flex pt-1">
						<web3-connection-placeholder btn-class="border-secondary me-18" />
						<a
							href="https://docs.bnbuniverse.finance/"
							target="_blank"
							class="btn btn-secondary-active btn-learn border-secondary"
						>
							Learn
						</a>
					</div>
				</div>
			</div>
		</div>
		<section class="luck py-5">
			<div class="container px-4">
				<div class="row m-0 justify-content-lg-around gx-0">
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6"
					>
						<img class="img-fluid my-5 m-lg-0" width="428"
							src="@/assets/images/case-blur.png"
						/>
					</div>
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6 align-self-center ps-lg-5"
					>
						<index-blocks
							:title="luck.title"
							:text="luck.text"
							:opened-case="luck.openedCase"
							class="ps-0 ps-lg-3"
							learn-link="https://docs.bnbuniverse.finance/about/bnb-universe-nft"
						>
							<nuxt-link
								to="/case"
								class="
									btn btn-secondary-active
									border-primary-50
									bg-secondary bg-opacity-20
									me-18
								"
							>
								Open Case
							</nuxt-link>
						</index-blocks>
					</div>
				</div>
			</div>
		</section>
		<section class="passive py-5">
			<div class="container px-4">
				<div class="row justify-content-lg-between">
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-5"
					>
						<index-blocks
							:title="passive.title"
							:text="passive.text"
							learn-link="https://docs.bnbuniverse.finance/about/farms"
						>
							<nuxt-link
								to="/farms/tokens"
								class="
									btn btn-secondary-active
									border-primary-50
									bg-secondary bg-opacity-20
									me-18
								"
							>
								Explore
							</nuxt-link>
						</index-blocks>
					</div>
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-4 align-self-center me-5"
					>
						<div
							class="
								total
								border border-light-blue
								text-center
								bg-light
								rounded
								pt-3
								px-3
								pb-4
								mx-auto
								mt-lg-0
								shadow-light-blue
							"
						>
							<p class="mb-4 fw-bold">Total Value Locked</p>
							<p class="mb-0 fw-bolder fs-2">
								$<app-count-up :value="totalLockedValue" />
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
		<section class="buni-section py-5">
			<div class="container px-4">
				<div class="row">
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6 order-lg-1"
					>
						<index-blocks
							:title="buni.title"
							:text="buni.text"
							class="ms-0 ps-0 ms-lg-4 ps-lg-3"
							learn-link="https://docs.bnbuniverse.finance/about/buni"
						>
							<a
								:href="buniHref"
								target="_blank"
								class="
									btn btn-secondary-active
									border-primary-50
									bg-secondary bg-opacity-20
									me-18
								"
							>
								Buy BUNI
							</a></index-blocks
						>
					</div>
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6 align-self-center"
					>
						<div class="buni rounded mt-lg-0 bg-white">
							<div class="d-flex flex-wrap border border-light-blue rounded m-n">
                                <div
								    v-for="(info, i) in tokenInfo"
                                    :key="info.title"
                                    class="token-info w-50"
                                >
								<div class="box pe-0">
									<p class="fw-bold mb-2">{{ info.title }}</p>
									<p class="fw-bolder fs-3 mb-0 text-nowrap">
										{{ i > 1 ? "$ " : "" }}<app-count-up :value="info.value" />
									</p>
								</div>
							    </div>
                            </div>
						</div>
					</div>
				</div>
			</div>
		</section>
		<div
			v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
			class="animate__animated px-4 text-center start"
		>
			<p class="fw-bold fs-2 mb-4 block-title">Start in seconds.</p>
			<p class="fw-bold mb-4 connect">
				Connect your crypto wallet to start using the app in seconds.
			</p>
			<p class="fw-bolder mb-4">No registration needed.</p>
			<a
				href="https://docs.bnbuniverse.finance/"
				target="_blank"
				class="text-decoration-none fw-bolder"
			>
				Learn how to start
			</a>
		</div>
	</main>
</template>

<script>

import { mapGetters } from "vuex";
import user from "~/mixins/user";
import { getBuniLink } from "@/helpers";
import { MAXAPR, EXPLORER } from "~/constants/app";

export default {
	mixins: [user],
	data() {
		return {
			luck: {
				title: "Try Your luck without risk with NFT Case",
				text: "Open case to get random BNB Universe NFT.",
				openedCase: "Total open cases:",
			},
			passive: {
				title: "Earn passive income with crypto ",
				text: `Stake NFT/BUNI/LP to earn BUNI with up to ${MAXAPR}% APR.`,
			},
			buni: {
				title: "BUNI",
				text: "BUNI token is a gem of the BNB Universe ecosystem. Buy it, farm it, spend it, stake it... you can even vote with it!",
			},
		};
	},
	computed: {
		...mapGetters({
			stats: "stats/data",
			totalLockedValue: "stats/totalLockedValue",
		}),
        buniHref() {
            return getBuniLink(this.$contracts.tokens.BUNI.options.address);
        },
		explorerLink() {
			return `${EXPLORER}/address/${this.$contracts.tokens.BUNI.options.address}`;
		},
		tokenInfo() {
			return [
                {
                    title: "Total supply",
                    value: this.stats.totalSupply,
                },
                {
                    title: "Total Burned",
                    value: this.stats.totalBurned,
                },
                {
                    title: "Market Cap",
                    value: this.stats.totalSupply * this.stats.tokenPrice,
                },
                {
                    title: "Current Price",
                    value: this.stats.tokenPrice,
                },
			];
		},
	},

	mounted() {
		this.getReferrer();
		// this.$contracts.buniverse.methods.caseOpenPriceForLP().call().then(console.log).catch(console.log)
	},

	methods: {
		async getReferrer() {
			const referrer = this.$route.fullPath.split("r=")[1];
			if (referrer) {
				const ref = await this.$localForage.getItem("referrer");
				if (ref !== referrer) {
					await this.$localForage.setItem("referrer", referrer);
				}
			}
		},
	},
};
</script>
<style lang="scss" scoped>
.total {
	margin-top: 36px;
	max-width: 314px;
}
.buni {
	max-width: 380px;
	margin-top: 36px;

	&-section {
		background-image: url("~/assets/images/buni-bg.png");
		background-repeat: no-repeat;
		background-size: cover;
		@include media-breakpoint-up(lg) {
			padding: 125px 0 !important;
			background-image: url("~/assets/images/buni-lg-bg.png");
		}
	}

	.box {
		padding: 18px 18px 12px 18px;
	}
}

.connect {
	line-height: 24px;
}

.luck {
	background-image: url("~/assets/images/luck-bg.jpg");
	background-repeat: no-repeat;
	background-size: cover;

	@include media-breakpoint-up(lg) {
		padding: 128px 0 !important;
	}
}

.passive {
	@include media-breakpoint-up(lg) {
		padding: 131px 0 !important;
	}
}

.start {
	padding: 36px;
	@include media-breakpoint-up(lg) {
		padding: 60px;
	}
	
	* {
		@include media-breakpoint-up(lg) {
			font-size: $h4-font-size;
		}
	}
}

main {
	padding-top: 56px;
}

.token-info {
	&:first-child {
		border-right: 1px solid $light-blue;
		border-bottom: 1px solid $light-blue;
	}

	&:nth-child(2) {
		border-bottom: 1px solid $light-blue;
	}

	&:nth-child(3) {
		border-right: 1px solid $light-blue;
	}
}
</style>
