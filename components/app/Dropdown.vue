<template>
	<div v-click-outside="handle" class="dropdown-address-content">
		<button
			class="
				btn
				py-1
				btn-sm btn-secondary-active
				border-secondary-50
				bg-secondary bg-opacity-20
			"
			:class="{ 'after-open': isDropdownActive, after: isSupportedChain }"
			@click="callback"
		>
			<!-- <WalletIcon /> -->
			<p class="mb-0 fw-bold small" :class="{ 'me-3': isSupportedChain }">
				{{ buttonText }}
			</p>
		</button>
		<div
			v-if="isDropdownActive"
			class="dropdown-menu shadow-light-blue d-block bg-light border border-light-blue p-0 end-0"
		>
			<component
				:is="item.tag"
				v-for="(item, index) in menu"
				:key="item.title"
				:href="item.href || false"
				:target="item.href && '_blank'"
				class="
					d-flex
					justify-content-between
					disconnect
					text-body-color
					dropdown-item
					py-3
					px-4
					align-items-center
				"
				:class="{ 'border-top border-bottom border-light-blue': index === 1 }"
				@click="item.callback"
			>
				<p class="border-0 m-0 bg-transparent p-0">
					{{ item.title }}
				</p>
				<DisconnectIcon v-if="index === menu.length - 1" />
			</component>
		</div>
	</div>
</template>
<script>
import { mapGetters, mapMutations, mapActions } from "vuex";
import WalletConnectProvider from "@walletconnect/web3-provider";
import { getChainById } from "@/constants/networks";
import { EXPLORER } from "@/constants/app";
import DisconnectIcon from "@/assets/images/icons/arrow.svg?inline";
export default {
	components: { DisconnectIcon },
	data() {
		return {
			isDropdownActive: false,
		};
	},
	computed: {
		...mapGetters({
			address: "auth/address",
			isSupportedChain: "web3/isSupportedChain",
			supportedNetworks: "web3/supportedNetworks",
		}),

		buttonText() {
			return this.isSupportedChain
				? `${this.address.slice(0, 12)}...${this.address.slice(-2, this.address.length)}`
				: "WRONG NETWORK";
		},

		explorerLink() {
			return `${EXPLORER}token/${this.$contracts.tokens.BUNI.options.address}?a=${this.address}`;
		},

		menu() {
			return [
				{
					title: "Wallet",
					tag: "button",
					callback: this.openWalletPopup,
				},
				{
					title: "Transactions",
					tag: "a",
					href: this.explorerLink,
					callback: this.handle,
				},
				{
					title: "Disconnect",
					tag: "button",
					callback: this.disconnect,
				},
			];
		},
	},

	methods: {
		...mapActions({
			switchChain: "web3/switchChain",
		}),

		...mapMutations({
			logout: "auth/LOGOUT",
			reset: "user/staking/RESET",
		}),

		async disconnect() {
			await this.$localForage.removeItem("provider");
			const provider = new WalletConnectProvider({
				chainId: 56,
					network: "binance",
					rpc: {
						56: getChainById(this.$chainId()).url,
					},
				});
			await provider.disconnect()
			this.reset()
			this.logout();
			this.handle();
		},

		callback() {
			this.isSupportedChain
				? (this.isDropdownActive = !this.isDropdownActive)
				: this.switchChain(this.supportedNetworks[0].chainId);
		},

		openWalletPopup() {
			this.$nuxt.$emit("popups.wallet.open");
			this.handle();
		},

		handle() {
			this.isDropdownActive = false;
		},
	},
};
</script>

<style lang="scss" scoped>
.after {
	&::after {
		right: 10px;
	}
}
.dropdown {
	&-menu {
		top: 175%;
		visibility: visible;
	}
}
.disconnect {
	svg {
		path {
			fill: $body-color;
		}
	}
}
</style>
