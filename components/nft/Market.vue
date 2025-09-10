<template >
	<div class="container-sm">
		<div class="nfts-block">
			<div class="row">
				<div v-for="item in nfts" :key="item.id" class="col-lg-6 nft-order">
					<common-nft-block
                        first-item-key="Quantity:"
                        :first-item-value="0"
                        second-item-key="Starting at:"
                        :second-item-value="0"
                        :image="item.image"
                        :title="item.title"
                        :color="item.color"
						token="BUNI"
						class="mt-lg-4"
						:href="'item/' + item.title.toLowerCase().split(' ').join('-')"
					/>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import { mapGetters } from "vuex";
import nfts from "@/mixins/nfts";
export default {
	mixins: [nfts],
	computed: {
		...mapGetters({
			stats: "stats/data",
		}),
		nfts() {
			return this.nftList(this.stats.optionsOfNfts)
		},
	},
};
</script>
