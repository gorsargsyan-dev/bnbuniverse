<template>
	<div>
		<common-nft-block
            :image="image"
            :title="title"
            :color="color"
            class="cursor-default"
		>
			<template #input>
				<input
					v-model.number="amount"
					type="number"
					class="rounded border nft-amount lh-base fw-bold fs-6"
					:class="`border-${color}`"
					placeholder="Enter amount..."
					:disabled="isInputDisabled"
				/>
			</template>
		</common-nft-block>
		<p class="text-end pt-2 mb-4 small">
			BUNI Balance:
			<app-count-up class="mt-1" :value="balanceOf('BUNI').toNumber()" />
		</p>
		<slot />
		<div class="text-center">
			<button
				type="submit"
				class="btn bg-green bg-opacity-20 btn-green-active border-green"
                :disabled="isFormDisabled"
			>
				Confirm
			</button>
		</div>
	</div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
	props: {
		image: {
			type: String,
			default: "",
		},
        title: {
			type: String,
			default: "",
		},
        color: {
			type: String,
			default: "",
		},
		isInputDisabled: {
			type: Boolean,
			default: false,
		},
	},
	data() {
		return {
			amount: null,
		};
	},
	computed: {
		...mapGetters({
			balanceOf: "user/assets/balanceOf",
		}),
        isFormDisabled() {
			return !this.amount
		},
	},
};
</script>

<style lang="scss" scoped>
.nft-amount {
	padding: 14px;
	&::placeholder {
		font-size: 14px;
		color: $body-color;
	}
}
</style>
