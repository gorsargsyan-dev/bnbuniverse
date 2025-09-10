export const actions = {
	loadData({ dispatch }) {
		try {
			dispatch("assets/loadBalances");
			dispatch("assets/loadNfts");
			dispatch("staking/load");
		} catch (error) {
			console.error(error);
		}
	},
};
