<template >
	<div class="container-sm">
		<div class="nfts-block mb-5">
			<div v-if="address && nftsInventory[0]" class="row">
				<div
					v-for="item in nftsInventory"
					:key="item.id"
					v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
					class="animate__animated col-lg-6 nft-order"
				>
					<div class="po-ev" @click="toggleDropdown($event, item)">
						<common-nft-block
                            first-item-key="Staking income:"
                            :first-item-value="stats.optionsOfNfts[item.id].stakingAPR * 365"
                            second-item-key="Quantity:"
                            :second-item-value="+item.amount"
                            :image="item.image"
                            :title="item.title"
                            :color="item.color"
							percent="% APR"
							class="mt-lg-4"
						/>
					</div>
				</div>
				<div
					v-if="isDropdownActive"
					id="dropdown"
					v-click-outside="closeDropdown"
					class="dropdown-menu shadow-light-blue d-block border border-light-blue p-0"
				>
					<button
						v-for="(popup, index) of popups"
						:key="popup.title"
						class="dropdown-item py-3 px-4 align-items-center text-body-color"
						:class="{ 'border-top border-light-blue': index === 1 }"
						@click="openPopup(popup.name)"
					>
						{{ popup.title }}
					</button>
				</div>
			</div>
			<div v-else-if="address && !nftsInventory[0]" class="text-center no-nft">
				<p class="text-black fs-5">You do not have any NFT...</p>
				<!--  until markt page  ready -->
				<!-- <nuxt-link
					class="
						btn btn-secondary-active
						border-primary-50
						bg-secondary bg-opacity-20
						me-4
					"
					to="/nfts/market"
				>
					Buy at Market
				</nuxt-link> -->
				<nuxt-link
					to="/case"
					class="btn btn-secondary-active border-primary-50 bg-secondary bg-opacity-20"
				>
					Open Case
				</nuxt-link>
			</div>
			<div v-else class="d-flex justify-content-center mt-5">
				<web3-connection-placeholder btn-class="border-primary-50" />
				<a
					href="https://docs.bnbuniverse.finance/about/bnb-universe-nft"
					target="_blank"
					class="btn btn-secondary-active btn-learn border-secondary ms-4"
				>
					Learn
				</a>
			</div>
		</div>
	</div>
</template>

<script>
import { mapGetters } from "vuex";
import nfts from "@/mixins/nfts";
import dropdown from "@/mixins/dropdown";

export default {
	mixins: [nfts, dropdown],

	data() {
		return {
			isDropdownActive: false,
			popups: [
				{
					title: "Stake",
					name: "stake-nft",
				},
				// {
				// 	title: "Sell",
				// 	name: "trade",
				// },
			],
			nftStake: null,
		};
	},

	computed: {
		...mapGetters({
			stats: "stats/data",
			address: "auth/address",
			userNfts: "user/assets/nfts",
		}),

		nftsInventory() {
			return  this.nftList(this.userNfts)
		},
	},

	methods: {
		toggleDropdown(event, nft) {
			this.nftStake = [nft];
			this.toggle(event);
		},

		openPopup(popup) {
			this.closeDropdown();
			popup === "stake-nft"
				? this.$nuxt.$emit("popups." + popup + ".open", "stake", this.nftStake)
				: this.$nuxt.$emit("popups." + popup + ".open", this.nftStake, "sell");
		},
	},
};
</script>

<style lang="scss" scoped>
.no-nft {
	p {
		margin: 72px 0;
	}
}
</style>
