<template>
	<popups-wrapper title="Your Wallet" name="wallet">
		<div slot-scope="popup" class="wallet-popup">
			<common-tooltip-input title="Your Address" :input-value="address" />
			<div class="d-flex justify-content-between fw-bold">
				<p class="pb-2 mb-1">BNB Balance:</p>
				<app-count-up class="fs-5" :value="balanceOf('BNB')" />
			</div>
			<div class="d-flex justify-content-between fw-bold">
				<p class="pb-2 mb-1">BUNI Balance:</p>
				<app-count-up class="fs-5" :value="balanceOf('BUNI')" />
			</div>
			<p class="text-end my-4">
				<a href="#" target="_blank" class="text-decoration-none fw-bolder small me-2"
					>View at BSCScan</a
				><ArrowIcon />
			</p>
			<common-tooltip-input
				title="Your Referral Link"
				:input-value="refLink"
				class="mb-4"
			/>
			<div class="d-flex justify-content-between">
				<p class="pb-2 mb-1">Users Invited:</p>
				<app-count-up class="fs-5" :value="data.usersInvited" />
			</div>
			<div class="d-flex justify-content-between">
				<p class="pb-2 mb-1 text-nowrap">BUNI Earned</p>
				<app-count-up class="fs-5" :value="totalEarned" />
			</div>
			<p class="small text-center my-4">
				You will receive 10% of each open case using BUNI by the user you invited
			</p>
			<div class="text-center">
				<button
					class="btn btn-secondary-active border-secondary"
					@click.prevent="disconnect(popup.close)"
				>
					Disconnect
				</button>
			</div>
		</div>
	</popups-wrapper>
</template>

<script>
import { mapGetters, mapMutations } from "vuex";
import ArrowIcon from "@/assets/images/icons/arrow.svg?inline";

export default {
	name: "Wallet",
	components: { ArrowIcon },
	computed: {
		...mapGetters({
			data: "user/staking/data",
			address: "auth/address",
			balanceOf: "user/assets/balanceOf",
			totalEarned: "user/staking/totalEarned",
		}),

		refLink() {
			return `${window.location.origin}/?r=${this.address}`;
		},
	},

	methods: {
		...mapMutations({
			logout: "auth/LOGOUT",
			reset: "user/staking/RESET",
		}),
		async disconnect(close) {
			await this.$localForage.removeItem("provider");
			this.reset()
			this.logout();
			close();
		},
	},
};
</script>

<style lang="scss" scoped>
.wallet {
	&-popup {
		padding: 24px 18px 36px;
	}
}
</style>
