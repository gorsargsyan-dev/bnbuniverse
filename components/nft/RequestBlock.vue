<template>
	<div class="bg-light border border-light-blue rounded py-3">
		<div class="text-center pb-3 mb-3 border-bottom border-light-blue">
			<p class="fw-bold fs-5 mb-2">
				{{ buySell }} requests: <span class="fs-3">0</span>
			</p>
			<p class="fw-bold fs-5">Starting at: <span class="fs-3">0 BUNI</span></p>
			<slot />
		</div>
		<div class="text-center">
			<div class="d-flex justify-content-center">
				<p class="py-1 price mb-0 fw-bold bg-light">Price BUNI</p>
				<p class="py-1 quantity mb-0 fw-bold bg-light">Quantity</p>
			</div>
			<div
				v-for="(request, index) in requests"
				:key="request.id"
				class="d-flex justify-content-center pb-1"
			>
				<div class="d-flex justify-content-center bg-white">
					<p
						class="price mb-0 py-1 fw-bold small"
						:class="index % 2 === 1 ? 'bg-light' : 'bg-white'"
					>
						{{ request.price }}{{ requests.length === index + 1 ? or : "" }}
					</p>
					<p
						class="quantity mb-0 py-1 fw-bold small"
						:class="index % 2 === 1 ? 'bg-light' : 'bg-white'"
					>
						{{ request.quantity }}
					</p>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		requests: {
			type: Array,
			default: null,
		},
		buySell: {
			type: String,
			default: "",
		},
	},
	computed: {
		or() {
			return this.buySell === "Sell" ? " or more" : " or less";
		},
	},
};
</script>

<style lang="scss" scoped>
.price,
.quantity {
	width: 115px;
}
.price {
	margin-right: 6px;
}
</style>
