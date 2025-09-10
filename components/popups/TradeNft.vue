<template>
	<transition name="modal">
		<div v-if="show" class="modal" :class="{ show }" @click.self="close">
			<div class="modal-dialog modal-dialog-centered m-auto">
				<div class="modal-content border border-light-blue mx-auto">
					<div class="modal-header p-0 border-bottom border-light-blue">
						<div class="w-100 text-center m-n">
							<button
								class="btn btn-buy bg-opacity-20 rounded-0"
								:class="{ 'border border-green bg-green': type === 'buy' }"
								@click="type = 'buy'"
							>
								BUY
							</button>
							<button
								class="btn btn-sell bg-opacity-20 rounded-0"
								:class="{ 'border border-red bg-red': type === 'sell' }"
								@click="type = 'sell'"
							>
								SELL
							</button>
						</div>
						<button
							type="button"
							class="btn-close m-0 me-4 text-body-color position-absolute end-0"
							@click="close"
						/>
					</div>
					<div class="modal-body px-2 pb-4 bg-light">
						<common-switcher-popup v-model="activeTab" :tabs="['market', 'limit']">
							<template #market>
                                <web3-form :callback="callback">
                                    <common-market-limit
                                        :image="nft.image"
                                        :title="nft.title"
                                        :color="nft.color"
                                        :is-input-disabled="type === 'sell' && !disabled"
                                    >
                                        <p class="text-center mb-2 small">
                                            Market order will immediately matched to the best
                                        </p>
                                        <p class="text-center mb-2 small">available market price.</p>
                                        <p class="text-center mb-4 small">
                                            Transaction will be reverted if you don't have enough BUNI.
                                        </p>
                                    </common-market-limit>
                                </web3-form>
							</template>
							<template #limit>
                                <web3-form :callback="callback">
                                    <common-market-limit
                                        :image="nft.image"
                                        :title="nft.title"
                                        :color="nft.color"
                                        :is-input-disabled="type === 'sell' && !disabled"
                                    >
                                        <div class="d-flex justify-content-between p-3">
                                            <div class="w-100">
                                                <p class="mb-2 small">Price</p>
                                                <input
                                                    v-model="price"
                                                    type="number"
                                                    class="w-100 rounded border amount fw-bold lh-lg p-2 ps-3 fs-6 border-light-blue"
                                                    placeholder="Enter price in BUNI..."
                                                />
                                            </div>
                                        </div>
                                        <p class="text-center mb-2 small">
                                            A Limit order is to buy or sell at a specific price or better.
                                        </p>
                                        <p class="text-center mb-2 small">
                                            Limit orders are not guaranteed to execute.
                                        </p>
                                        <p class="text-center mb-2 small">
                                            After the expiration you will receive your BUNI back
                                        </p>
                                        <p class="text-center mb-4 small">
                                            automatically. You can cancel your order before the expiration.
                                        </p>
                                    </common-market-limit>
                                </web3-form>
							</template>
						</common-switcher-popup>
					</div>
				</div>
			</div>
		</div>
	</transition>
</template>

<script>
import { mapGetters } from "vuex";
import PopupsBase from "./_Base";
import nfts from "@/mixins/nfts";

export default {
	extends: PopupsBase,
	mixins: [nfts],
	data() {
		return {
			name: "trade",
			activeTab: "market",
			nft: null,
			type: "buy",
			expires: null,
			price: null,
			disabled: true,
		};
	},
	computed: {
		...mapGetters({
			userNfts: "user/assets/nfts",
		}),
	},
	watch: {
		type() {
			this.checkIfUserHasNft();
		},
	},

	mounted() {
		this.$nuxt.$on("popups.trade.open", (nft, type) => {
			this.type = type;
			this.nft = nft[0];
			this.checkIfUserHasNft();
		});
	},
	methods: {
		checkIfUserHasNft() {
			if (this.type === "sell") {
				const nft = this.nftList(this.userNfts).find((item) => {
					return item.id === this.nft.id;
				});
				this.disabled = !!nft;
			}
		},
        callback() {},
	},
};
</script>

<style lang="scss" scoped>
.modal {
	&-body {
		padding-top: 18px;
		border-bottom-left-radius: $border-radius;
		border-bottom-right-radius: $border-radius;
	}
}

</style>
