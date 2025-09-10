<template>
	<div id="app" ref="app">
		<layout-navbar />
		<nuxt />
		<layout-footer />
		<popups-unlock />
		<popups-wallet v-if="address" />
		<popups-collect v-if="address" />
		<popups-stake-unstake v-if="address" />
		<popups-stake-unstake-nft v-if="address" />
		<popups-trade-nft v-if="address" />
		<popups-case v-if="address" />
		<popups-transaction v-if="address" />
		<popups-got-nft v-if="address" />
	</div>
</template>
<script>
import { mapGetters } from "vuex";
import stats from "~/mixins/stats";
import login from "~/mixins/login";

export default {
	mixins: [stats, login],
	computed: {
		...mapGetters({
			address: "auth/address",
		}),
		url(){
			return this.$route.path
		},
	},
	watch: {
		url() {
			setTimeout(() => {
				this.$refs.app.scrollIntoView()
			})
		},
	},
};
</script>