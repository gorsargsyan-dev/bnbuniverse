<template>
	<popups-wrapper :title="type + ' Tokens'" name="stake">
		<div v-if="tokenCount < minAmount" class="text-center p-4 pt-5">
			<p class="mb-5 fs-5 text-black">
				You don't have any {{ token }} {{ type === "unstake" ? "in stake" : "" }}...
			</p>
			<a
				v-if="type === 'stake'"
				:href="getBuniLink"
				target="_blank"
				class="btn btn-secondary-active bg-secondary border-secondary bg-opacity-20"
			>
				Get {{ token }}
			</a>
			<button
				v-else
				class="btn btn-secondary-active bg-secondary border-secondary bg-opacity-20"
				@click="
					$nuxt.$emit('popups.stake.close');
					$nuxt.$emit('popups.stake.open', 'stake', contract);
				"
			>
				Stake {{ token }}
			</button>
		</div>
		<div v-else slot-scope="" class="p-4">
			<web3-form
				:is-disabled="isFormDisabled"
				:callback="
					() =>
						type === 'stake'
							? stake({ amount, isAutoCompound, contract })
							: unstake({ amount, isAutoCompound })
				"
				@success="$nuxt.$emit('popups.stake.close')"
			>
				<app-input
					:placeholder="type"
					:amount.sync="amount"
					:max-percent="percent"
					:title="type"
					:token="token"
					:token-case="tokenCase"
					:token-count="tokenCount"
					:is-disabled="isDisabled"
					:has-unlocked-tokens="!tokenAllowance.isZero()"
				/>

				<div class="text-center mt-3">
					<web3-button
						v-if="tokenAllowance.isZero()"
						:callback="unlockToken"
						class="btn bg-green bg-opacity-20 btn-green-active border-green"
					>
						Enable {{ token }}
					</web3-button>

					<button
						v-else
						type="submit"
						class="btn bg-green bg-opacity-20 btn-green-active border-green"
						:disabled="isFormDisabled"
					>
						Confirm
					</button>
				</div>
			</web3-form>
		</div>
	</popups-wrapper>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import { getBuniLink } from "@/helpers";

export default {
	data() {
		return {
			type: "",
			amount: null,
			percent: 0,
			contract: "staking",
			isDisabled: false,
			isAutoCompound: false,
		};
	},

	computed: {
		...mapGetters({
			data: "user/staking/data",
			allowance: "user/assets/allowance",
			balanceOf: "user/assets/balanceOf",
		}),

		isFormDisabled() {
			return +this.amount < this.minAmount
				|| +this.amount > this.maxAmount
				|| (this.contract === 'lp' && this.data.lpStakedTokens > 0)
		},
        getBuniLink() {
            return getBuniLink(this.$contracts.tokens.BUNI.options.address, this.tokenSymbol === "BUNI_BNB_LP");
        },
		token() {
			return this.contract === "lp" ? "BUNI-BNB LP" : "BUNI";
		},

		tokenSymbol() {
			return this.token.replaceAll(/( |-)/gi, "_");
		},

		tokenCase() {
			return this.type === "unstake" ? "in stake:" : `${this.token} Balance:`;
		},

		tokenStakes() {
			return this.contract === "lp"
				? this.data.lpStakedTokens
				: this.contract === "vault"
				? this.data.autoStakedTokens
				: this.data.stakedTokens;
		},

		tokenCount() {
			return this.type === "stake"
				? this.balanceOf(this.tokenSymbol).toNumber()
				: +this.tokenStakes;
		},

		minAmount() {
			return 0.01;
		},

		maxAmount() {
			return this.type === "stake"
				? this.balanceOf(this.tokenSymbol).toNumber()
				: this.tokenStakes;
		},

		tokenAllowance() {
			return this.allowance(
				this.tokenSymbol,
				this.$contracts[this.allowanceContract].options.address,
			);
		},

		allowanceContract() {
			return this.contract === "lp" ? "stakingLP" : "stakingBUNI";
		},
	},

	mounted() {
		this.$nuxt.$on("popups.stake.open", async (type, contract) => {
			this.type = type;
			this.contract = contract;
			this.isAutoCompound = contract === "vault";

			if (type === "unstake" && contract === "vault") {
				this.amount = await this.data.autoStakedTokens
					.toString()
					.match(/^-?\d+(?:\.\d{0,5})?/)[0];
				this.isDisabled = true;
				this.percent = 100;
			} else {
				this.isDisabled = false;
				this.percent = 0;
			}
		});
	},

	methods: {
		...mapActions({
			approve: "user/assets/approve",
			stake: "user/staking/stake",
			unstake: "user/staking/unstake",
		}),

		unlockToken() {
			return this.approve({
				token: this.tokenSymbol,
				spender: this.$contracts[this.allowanceContract].options.address,
			});
		},
	},
};
</script>
