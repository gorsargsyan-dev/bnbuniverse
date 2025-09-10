<template>
	<popups-wrapper :title="type + ' BNB Universe NFT'" name="stake-nft">
		<div slot-scope="popup">
			<div v-if="nfts[0]" class="px-2 py-4">
				<web3-form
					:is-disabled="isFormDisabled"
					:callback="
						() => (type === 'stake' ? stake(selectedNft) : unstake(selectedNft))
					"
					@success="$nuxt.$emit('popups.stake-nft.close')"
				>
					<div class="scroll">
						<common-nft-block
							v-for="nft in nfts"
							:key="nft.id"
							class="cursor-default align-items-start"
							:image="nft.image"
                            :title="nft.title"
                            :color="nft.color"
						>
							<template #input>
								<p class="mb-2 fw-bold">
									<span class="small-1">
										{{ type === "stake" ? "You have: " : "You have in stake:" }}
									</span>
									<span class="fs-5">
										{{ nft.amount }}
									</span>
								</p>
								<input
									v-if="!tokenAllowance.isZero()"
									v-model.number="quantitys[nft.id]"
									type="number"
									class="w-75 rounded border nft-amount text-center fw-bold fs-5"
									:class="`border-${nft.color}`"
									placeholder="Enter amount..."
									:disabled="(!!selectedNft.quantity) && nft.id !== selectedNft.id"
									@input="onInput(nft.id, nft.amount)"
								/>
								<p
									v-if="
										quantitys[nft.id] &&
										(quantitys[nft.id] < min || quantitys[nft.id] > nft.amount)
									"
									class="small text-red w-75 mb-0 mt-1"
								>
									The quantity must be more than {{ min-1 }} and less than
									{{ nft.amount + 1 }}
								</p>
							</template>
						</common-nft-block>
					</div>
					<div class="text-center mt-4">
						<div class="text-center mt-3">
							<web3-button
								v-if="tokenAllowance.isZero()"
								:callback="unlockToken"
								class="btn bg-opacity-20 bg-green border-green btn-green-active"
							>
								Enable NFTs
							</web3-button>

							<button
								v-else
								type="submit"
								class="btn bg-opacity-20 bg-green border-green btn-green-active"
								:disabled="isFormDisabled"
							>
								Confirm
							</button>
						</div>
					</div>
				</web3-form>
			</div>
			<div v-else class="p-4 pt-5 text-center">
				<p class="mb-5 fs-5 text-black">
					You don't have any NFT {{ type === "unstake" ? 'in stake' : '' }}...
				</p>
				<div class="empty-nft-btn-wrapper d-flex justify-content-center  flex-wrap">
				<!--  until markt page  ready -->
					<!-- <nuxt-link
						to="/nfts/market"
						class="
							btn btn-secondary-active
							border-secondary-50
							bg-secondary bg-opacity-20
						"
						@click.native="popup.close"
					>
						Buy at Market
					</nuxt-link>-->
					<button
						v-if="type==='unstake'"
						class="btn btn-secondary-active border-secondary-50 bg-secondary bg-opacity-20"
						@click="$nuxt.$emit('popups.stake-nft.open', 'stake')"
					>
						Stake NFT
					</button>
					<nuxt-link
						v-else
						to="/case"
						class="btn btn-secondary-active border-secondary-50 bg-secondary bg-opacity-20"
						@click.native="popup.close"
					>
						Open Case
					</nuxt-link>
				</div>
			</div>
		</div>
	</popups-wrapper>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import nfts from "~/mixins/nfts";

export default {
	mixins: [nfts],
	data() {
		return {
			type: "",
			quantitys: [],
			selectedNft: {},
			isDisabled: true,
		};
	},

	computed: {
		...mapGetters({
			userNfts: "user/assets/nfts",
			allowance: "user/assets/allowance",
			stakedNFTs: "user/staking/stakedNFTs",
		}),

		isFormDisabled() {
			return !this.quantitys.length || this.isDisabled
		},

		tokenAllowance() {
			return this.allowance(
				this.$contracts.buniverseNFT.options.address,
				this.$contracts.buniverseNFTStaking.options.address,
			);
		},

		nfts() {
			return this.type === "unstake" ? this.nftList(this.stakedNFTs) : this.nftList(this.userNfts);
		},

		min() {
			return 1;
		},
	},

	mounted() {
		this.$nuxt.$on("popups.stake-nft.open", (type) => {
			this.type = type;
			this.quantitys = [];
			this.selectedNft = {};
		});
	},
	
	methods: {
		...mapActions({
			approve: "user/assets/setApprovalForAll",
			stake: "user/staking/stakeNFT",
			unstake: "user/staking/unstakeNFT",
		}),

		unlockToken() {
			return this.approve({
				token: "buniverseNFT",
				spender: this.$contracts.buniverseNFTStaking.options.address,
			});
		},

		onInput(id, max) {
			this.quantitys[id] = this.quantitys[id] > 0 ? Math.floor(this.quantitys[id]) : "";
			this.selectedNft.id = id;
			this.selectedNft.quantity = this.quantitys[id];

			this.isDisabled =
				this.selectedNft.quantity < this.min || this.selectedNft.quantity > max;
		},
	},
};
</script>
<style lang="scss" scoped>
.empty-nft-btn-wrapper {
    gap: 10px 24px;
}
.nft-amount {
	padding: 0 12px 3px;
	&::placeholder {
		text-align: left;
		font-size: 14px;
		color: $body-color;
	}
}
.scroll {
	max-height: 411px;
	overflow-y: auto;
}
</style>
