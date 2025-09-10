import { mapGetters } from "vuex";

export default {
	computed: {
		...mapGetters({
			stats: "stats/data",
		}),
	},
	methods: {
		nftList(list) {
			const arr = [];
			list.forEach((item) => {
				arr.push({
					id: item.id,
					image: this.stats.optionsOfNfts[item.id]?.image?.thumb,
					title: `BNB universe NFT ${this.stats.optionsOfNfts[item.id].rarity}`,
					amount: +item.amount,
					color: this.stats.optionsOfNfts[item.id].color,
				});
			});

			return arr.reverse();
		},
	},
};
