<template>
	<popups-wrapper title="Connect Wallet" name="unlock">
		<div slot-scope="popup" class="unlock-popup">
			<div class="row justify-content-center m-0">
				<div
					v-for="provider of providers"
					:key="provider.providerName"
					class="col-6 text-center"
				>
					<component
						:is="tag(provider)"
						v-if="!($device.isMobile && provider.providerName === 'binance')"
						class="
							card
							bg-transparent
							align-items-center
							border-0
							p-0
							mx-auto
							mb-4
							text-body-color text-decoration-none
						"
						:href="!provider.isInstalled() && provider.installLink"
						:target="!provider.isInstalled() && '_blank'"
						@click="handleConnect(provider, popup.close)"
					>
						<component :is="provider.img" class="mb-2" />
						<p class="mb-0 small fw-bold text-start">
							{{ provider.title }}
						</p>
					</component>
				</div>
			</div>
			<div class="text-center">
				<a 
					class="btn btn-secondary-active border-secondary" 
					href="https://docs.bnbuniverse.finance/how-to-connect"
				>
					How to connect
				</a>
			</div>
		</div>
	</popups-wrapper>
</template>

<script>
import { mapActions } from "vuex";
import { PROVIDERS } from "@/constants/providers";

export default {
	name: "Unlock",
	data() {
		return {
			providers: PROVIDERS,
		};
	},

	methods: {
		...mapActions({
			login: "auth/login",
		}),
		tag(provider) {
			return provider.isInstalled() ? "button" : "a";
		},
		async handleConnect(provider, close) {
			if (!provider.isInstalled()) {
				if (this.$device.isAndroid) {
					window.location.replace(
						`intent://${location.host}#Intent;scheme=https;package=io.metamask;end`,
					);
				}
				if (this.$device.isIos) {
					window.location.replace(`https://metamask.app.link/dapp/${location.host}`);
				}
				return;
			}
			try {
				await this.$localForage.setItem("provider", provider.providerName);
				await this.$setWeb3Provider(provider.providerName);

				await this.login();
				close();
			} catch (err) {
				console.error(err);
			}
		},
	},
};
</script>

<style lang="scss" scoped>
.unlock {
	&-popup {
		padding: 24px 0 36px;
	}
}
</style>
