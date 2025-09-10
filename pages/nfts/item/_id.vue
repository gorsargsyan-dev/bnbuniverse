<template>
	<main>
		<div class="container-sm">
			<div class="row m-0">
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 p-0 pe-1"
				>
					<div
						class="border bg-opacity-20 rounded nft-block d-inline-block me-lg-2 p-12"
						:class="`border-${item.color} bg-${item.color}`"
					>
						<img
							class="img-fluid rounded-1"
							:src="$ipfs.getLink(item.image.thumb)"
							alt=""
							width="368"
							height="368"
						/>
					</div>
				</div>
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 p-0 ps-1"
				>
					<p class="fw-bolder my-3 ms-lg-2 fs-3 item-title text-nowrap">
						BNB Universe NFT {{ item.rarity }}
					</p>
					<div class="ms-lg-5 ps-lg-2 fs-5 item-subtitle">
						<p class="fw-bold mb-1">
							Staking income:
							<app-count-up :value="item.stakingAPR * 365" />% APR
						</p>
						<p class="fw-bold small-1">(calculated based on case opening price)</p>
						<p class="fw-bold mb-1">
							Total Minted:
							<app-count-up :value="stats.totalNftMinted[item.id]" />
						</p>
					</div>
				</div>
			</div>
			<div class="row m-0">
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 p-0 pe-lg-1"
				>
					<nft-request-block
						buy-sell="Sell"
						:requests="sellRequestsItem"
						class="me-lg-2 mt-4"
					>
						<web3-connection-placeholder
							btn-class="bg-green border-green btn-green-active"
						>
							<button
								class="btn btn-green-active border-green bg-green bg-opacity-20"
								:disabled="!address || !isSupportedChain"
								@click="openTradeNftPopup('buy')"
							>
								BUY...
							</button>
						</web3-connection-placeholder>
					</nft-request-block>
				</div>
				<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 p-0 ps-lg-1"
				>
					<nft-request-block
						buy-sell="Buy"
						:requests="buyRequestsItem"
						class="ms-lg-2 mt-3 mt-lg-4"
					>
						<web3-connection-placeholder btn-class="bg-red border-red btn-red-active">
							<button
								class="btn btn-red-active border-red bg-red bg-opacity-20"
								:disabled="!address || !isSupportedChain"
								@click="openTradeNftPopup('sell')"
							>
								Sell ...
							</button>
						</web3-connection-placeholder>
					</nft-request-block>
				</div>
			</div>
		</div>
		<section
			class="
				activity
				bg-light
				border-top border-bottom border-light-blue border
				pb-4 pb-lg-5
				pt-3 pt-lg-4
			"
		>
			<div class="container-sm">
				<div class="row m-0">
					<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6 p-0 pe-lg-1 border-bottom border-light-blue mb-3 mb-lg-0"
					>
						<div class="recent-activity pe-lg-2 h-100">
							<p class="fw-bold fs-5 mb-1">Recent activity</p>
							<div class="d-flex justify-content-around bg-white">
								<p class="mb-0 py-1 small">Buyer</p>
								<p class="mb-0 py-1 small">Seller</p>
								<p class="mb-0 py-1 small">Price</p>
							</div>
							<div
								v-for="i in 10"
								:key="i"
								class="d-flex justify-content-between small recent-activity-item"
							>
								<p class="mb-0 py-1 ms-1">0xbb4CdB9CBd...5c</p>
								<p class="mb-0 py-1">0xbb4CdB9CBd...5c</p>
								<p class="mb-0 py-1 fw-bold me-4 text-nowrap">
									<app-count-up :value="0" /> BUNI
								</p>
							</div>
						</div>
					</div>
					<div
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 p-0 ps-lg-1 border-bottom border-light-blue"
				>
						<div id="chart" class="pe-lg-2 pb-1 pb-lg-0 h-100">
							<nft-chart />
						</div>
					</div>
				</div>
				<div v-if="address" class="nfts-block">
					<div class="row">
						<div
						v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
						class="animate__animated col-lg-6"
					>
							<p class="fs-4 mt-4">My sell requests ({{ sum(sellRequest) }})</p>
                            <!-- TODO: Replace index in :key="index" expression in the v-for loop -->
							<div
								v-for="(nft, index) in sellRequest"
								:key="index"
								class="po-ev"
								@click="toggle($event)"
							>
								<common-nft-block
                                    first-item-key="Quantity:"
                                    :first-item-value="1200"
                                    second-item-key="Price:"
                                    :second-item-value="1000"
									:image="nft.image"
                                    :title="nft.title"
                                    :color="nft.color"
									token="BUNI"
									class="mt-lg-4"
									:minute="234"
								/>
							</div>

							<p v-if="!sellRequest[0]" class="small">
								You do not have any sell requests.
							</p>
						</div>
						<div
							v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
							class="animate__animated col-lg-6"
						>
							<p class="fs-4 mt-4">My buy requests ({{ sum(buyRequest) }})</p>
							<div class="po-ev" @click="toggle($event)">
                            <!-- TODO: Replace index in :key="index" expression in the v-for loop -->
								<common-nft-block
									v-for="nft in buyRequest"
									:key="nft.id"
									:image="nft.image"
                                    :title="nft.title"
                                    :color="nft.color"
									:first-item="{
										key: 'Quantity:',
										value: 1200,
									}"
									:second-item="{
										key: 'Price:',
										value: 1000,
									}"
									token="BUNI"
									class="mt-lg-4"
									:minute="234"
								/>
							</div>

							<p v-if="!buyRequest[0]" class="small">You do not have any buy requests.</p>
						</div>
						<div
							v-if="isDropdownActive"
							id="dropdown"
							v-click-outside="closeDropdown"
							class="dropdown-menu shadow-light-blue d-block border border-light-blue p-0"
						>
							<button
								class="dropdown-item py-3 px-4 align-items-center rounded text-body-color"
								@click="closeDropdown"
							>
								Remove
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	</main>
</template>

<script>
import { mapGetters } from "vuex";
import requests from "@/mixins/requests";
import dropdown from "@/mixins/dropdown";
import nfts from "@/mixins/nfts";
import user from "~/mixins/user";

export default {
	name: "SingleNft",
	mixins: [requests, dropdown, nfts, user],

	data() {
		return {
			isDropdownActive: false,
			sellRequestsItem: [
				{
                    id: '1',
					price: 0,
					quantity: 0,
				},
				{
                    id: '2',
					price: 0,
					quantity: 0,
				},
				{
                    id: '3',
					price: 0,
					quantity: 0,
				},
				{
                    id: '4',
					price: 0,
					quantity: 0,
				},
				{
                    id: '5',
					price: 0,
					quantity: 0,
				},
				{
                    id: '6',
					price: 0,
					quantity: 0,
				},
			],
			buyRequestsItem: [
				{
                    id: '1',
					price: 0,
					quantity: 0,
				},
				{
                    id: '2',
					price: 0,
					quantity: 0,
				},
				{
                    id: '3',
					price: 0,
					quantity: 0,
				},
				{
                    id: '4',
					price: 0,
					quantity: 0,
				},
				{
                    id: '5',
					price: 0,
					quantity: 0,
				},
				{
                    id: '6',
					price: 0,
					quantity: 0,
				},
			],
		};
	},
	computed: {
		item() {
			return this.stats.optionsOfNfts.find((item) => {
				return this.$route.path.split("-").slice(-1)[0] === item.rarity.toLowerCase();
			});
		},
		...mapGetters({
			stats: "stats/data",
			address: "auth/address",
			isSupportedChain: "web3/isSupportedChain",
		}),
	},
	methods: {
		openTradeNftPopup(type) {
			this.$nuxt.$emit("popups.trade.open", this.nftList([this.item]), type);
		},
	},
};
</script>

<style lang="scss" scoped>
.dropdown-item {
	visibility: visible;
}
.recent-activity {
	&-item {
		&:nth-child(even) {
			background: white;
		}
		&:nth-child(odd) {
			background: $light;
		}
	}
}
.recent-activity,
#chart {
	padding-bottom: 33px;
	margin-bottom: 18px;
}
.activity {
	margin-top: 18px;
	@include media-breakpoint-up(lg) {
		padding-bottom: 96px !important;
		margin-top: 36px;
	}
}

.item {
	&-title {
		@include media-breakpoint-up(lg) {
			font-size: 36px !important;
		}
	}
	&-subtitle {
		@include media-breakpoint-up(lg) {
			font-size: $h3-font-size !important;
		}
		.small-1 {
			@include media-breakpoint-up(lg) {
				font-size: $font-size-base;
			}
		}
	}
}
</style>
