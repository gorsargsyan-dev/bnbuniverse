<template>
	<main>
		<div
			v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
			class="animate__animated container"
		>
			<p class="fw-bolder fs-1">{{ title }}</p>
			<p class="fw-bold fs-3">{{ text }}</p>
			<p v-if="!address" class="small mt-4">
				Connect Wallet to see and manage your NFT.
			</p>
		</div>
		<transition name="fade">
			<div
				v-if="address && activeTab == 'market'"
				class="container-sm mt-lg-5 mb-lg-4"
			>
				<div class="row m-0">
					<div class="col-lg-6 p-0 pe-lg-1">
						<div class="me-lg-2">
							<p class="fs-4">
								My sell requests ({{ sum(sellRequest) }})
							</p>
							<common-nft-block-small v-if="sellRequest[0]" :nfts="sellRequest" />
							<p v-else class="small">
								You do not have any sell requests.
							</p>
						</div>
					</div>
					<div class="col-lg-6 p-0 ps-lg-1">
						<div class="ms-lg-2">
							<p class="fs-4">
								My buy requests ({{ sum(buyRequest) }})
							</p>
							<common-nft-block-small v-if="buyRequest[0]" :nfts="buyRequest" />
							<p v-else class="small">
								You do not have any buy requests.
							</p>
						</div>
					</div>
				</div>
			</div>
		</transition>
		<nft-inventory />
		<!-- <app-switcher
			:tabs="[
				{ name: 'market', title: 'market', disabled: true, },
				{ name: 'inventory', title: 'inventory' },
			]"
		>
			<template #market><nft-market /></template>
			<template #inventory><nft-inventory /></template>
		</app-switcher> -->
	</main>
</template>

<script>
import { mapGetters } from "vuex";
import requests from "~/mixins/requests";
import user from "~/mixins/user";

export default {
	name: "NftTabs",
	mixins: [user, requests],

	computed: {
		...mapGetters({
			address: "auth/address",
		}),
		activeTab() {
			return this.$route.params.tab;
		},
		title() {
			return this.activeTab === "market" ? "NFT Market" : "NFT Inventory";
		},
		text() {
			return this.activeTab === "market"
				? "Buy and Sell BNB Universe NFT."
				: "Manage Your BNB Universe NFT.";
		},
	},
};
</script>
