<template>
	<popups-wrapper title="Open Case" name="case">
		<div v-if="tokensAmount < minAmount" class="text-center p-4 pt-5">
			<p class="mb-5 fs-5 text-black">You don't have any {{ token }}...</p>
			<a
				:href="getBuniLink"
				target="_blank"
				class="btn btn-secondary-active bg-secondary border-secondary bg-opacity-20"
			>
				Get {{ token }}
			</a>
		</div>
		<div v-else slot-scope="" class="p-4">
			<web3-form
				:is-disabled="isFormDisabled"
				:callback="() => (token === 'BUNI' ? openCase(amount) : openCaseWithLp(amount))"
				@success="getNfts"
			>
				<app-input
					title="case price"
					should-input-value-be-int
					placeholder="open case"
					:amount.sync="amount"
					:max-amount="maxCasesQuantity"
					:max-percent="0"
					:min-price="minAmount"
					:token="token"
					:token-case="tokenCase"
					:token-count="tokensAmount"
					:has-unlocked-tokens="!tokenAllowance.isZero()"
				/>
				<div class="text-center">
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
			amount: null,
			token: "BUNI",
			maxCasesQuantity: 500,
		};
	},

	computed: {
		...mapGetters({
			stats: "stats/data",
			nfts: "user/assets/nfts",
			allowance: "user/assets/allowance",
			balanceOf: "user/assets/balanceOf",
		}),

		isFormDisabled() {
			return +this.amount < 1
				|| +this.amount > this.maxCasesQuantity
				|| this.amount * this.minAmount > this.tokensAmount
		},

        getBuniLink() {
            return getBuniLink(this.$contracts.tokens.BUNI.options.address, this.tokenSymbol === "BUNI_BNB_LP");
        },
		
		tokenCase() {
			return `${this.token} Balance:`;
		},

		tokensAmount() {
			return this.balanceOf(this.tokenSymbol).toNumber();
		},

		tokenSymbol() {
			return this.token.replaceAll(/( |-)/gi, "_");
		},

		minAmount() {
			return this.token === "BUNI"
				? this.stats.caseOpeningPrice
				: this.stats.caseOpeningPriceForLp;
		},

		tokenAllowance() {
			return this.allowance(
				this.tokenSymbol,
				this.$contracts.buniverse.options.address,
			);
		},
	},

	mounted() {
		this.$nuxt.$on("popups.case.open", (token) => {
			this.token = token;
		});
	},

	methods: {
		...mapActions({
			approve: "user/assets/approve",
			openCase: "user/staking/openCase",
			openCaseWithLp: "user/staking/openCaseWithLp",
		}),

		getNfts() {
			if (this.amount) {
				this.$nuxt.$emit("popups.transaction.close");
				this.$nuxt.$emit("popups.got-nft.open", this.tokenSymbol);
			}
		},

		unlockToken() {
			return this.approve({
				token: this.tokenSymbol,
				spender: this.$contracts.buniverse.options.address,
			});
		},
	},
};
</script>
