<template>
	<div class="text-center text-lg-start">
		<button
			class="btn btn-green-active bg-green bg-opacity-20 fs-5 fw-bolder border-green me-3"
			:disabled="!address || !isSupportedChain"
			@click="$nuxt.$emit('popups.case.open', 'BUNI')"
		>
			OPEN with BUNI
		</button>
		<button
			class="btn btn-green-active bg-green bg-opacity-20 fs-5 fw-bolder border-green"
			:disabled="!address || !isSupportedChain"
			@click="$nuxt.$emit('popups.case.open', 'BUNI-BNB LP')"
		>
			OPEN with LP
		</button>
	</div>
</template>
<script>
import { mapGetters } from "vuex";
export default {
	props: {
		address: {
			type: String,
			default: "",
		},
	},
	computed: {
		...mapGetters({
			isSupportedChain: "web3/isSupportedChain",
		}),
	},
};
</script>
