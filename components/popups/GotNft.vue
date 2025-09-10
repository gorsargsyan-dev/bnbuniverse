<template>
	<transition name="modal">
		<popups-wrapper title="open case" name="got-nft">
			<div class="modal-body px-2 py-4">
				<p class="ps-3 fs-5 fw-bold mb-4">You got:</p>
				<div v-if="nfts.length" class="overflow-auto">
					<common-nft-block
						v-for="item in nfts"
						:key="item.id"
                        :first-item-key="item.firstItemKey"
                        :first-item-value="item.firstItemValue"
                        :second-item-key="item.secondItemKey"
                        :second-item-value="item.secondItemValue"
                        :image="item.image"
                        :title="item.title"
                        :color="item.color"
						percent="% APR"
					/>
				</div>
				<p v-else-if="hasError" class="text-center my-4">Something went wrong</p>
				<p v-else class="text-center my-4">Please wait
					<span class="ellipses">
						<span
							v-for="n in 4"
							:key="n"
							class="item d-inline-block rounded bg-body-color"
						/>
					</span>
				</p>
				<div class="text-center mt-4">
					<button
						class="
							btn btn-secondary-active
							bg-secondary bg-opacity-20
							border-secondary
							me-4
						"
						@click="
							$nuxt.$emit('popups.got-nft.close');
							$nuxt.$emit('popups.case.open', token);
						"
					>
						Open More
					</button>

					<nuxt-link
						to="/nfts/inventory"
						class="btn btn-secondary-active bg-secondary bg-opacity-20 border-secondary"
						@click.native="$nuxt.$emit('popups.got-nft.close')"
					>
						Check Inventory
					</nuxt-link>
				</div>
			</div>
		</popups-wrapper>
	</transition>
</template>

<script>
import { mapGetters } from "vuex";

export default {
	data() {
		return {
			nfts: [],
			token: "BUNI",
			hasError: false,
			caseQuantity: null,
		};
	},
	computed: {
		...mapGetters({
			stats: "stats/data",
			address: "auth/address",
		}),
	},
	mounted() {
		this.$nuxt.$on("popups.got-nft.open", async (token) => {
			this.nfts = [];
			this.token = token;
			this.$nuxt.$emit("popups.case.close");
			const queryCaseOpened = new this.$Moralis.Query("MintedNft");
			queryCaseOpened.equalTo("to", this.address.toLowerCase());
			queryCaseOpened.greaterThan("block_timestamp", new Date());

			let events = [];
			while (!events.length) {
				events = await queryCaseOpened.find();
			}

			events[0].attributes.values.forEach((item, index) => {
				item !== "0" && this.nfts.push({
					id: index,
					image: this.stats.optionsOfNfts[index]?.image?.thumb,
					title: `BSC UNIVERS NFT ${this.stats.optionsOfNfts[index].rarity}`,
					firstItemKey: "Staking income:",
					firstItemValue: this.stats.optionsOfNfts[index].stakingAPR * 365,
					secondItemKey: "Quantity:",
					secondItemValue: +item,
					color: this.stats.optionsOfNfts[index].color,
				})
			})
		});
	},
};
</script>

<style lang="scss" scoped>
	.overflow-auto {
		max-height: 260px;
	}

	.modal {
		&-body {
			padding-top: 18px;
			border-bottom-left-radius: $border-radius;
			border-bottom-right-radius: $border-radius;
		}
	}

	.ellipses {
		.item {
			width: 7px;
			height: 7px;

			&:nth-child(1) {
				margin-left: 8px;
				animation: ellipse1 0.6s infinite;
			}
			&:nth-child(2) {
				margin-right: 10px;
				animation: ellipse2 0.6s infinite;
			}
			&:nth-child(3) {
				margin-right: 8px;
				animation: ellipse2 0.6s infinite;
			}
			&:nth-child(4) {
				animation: ellipse3 0.6s infinite;
			}
		}
	}

	@keyframes ellipse1 {
		from { transform: scale(0); }
		to { transform: scale(1); }
	}

	@keyframes ellipse2 {
		from { transform: translate(0, 0); }
		to { transform: translate(16px, 0); }
	}

	@keyframes ellipse3 {
		from { transform: scale(1); }
		to { transform: scale(0); }
	}
</style>
