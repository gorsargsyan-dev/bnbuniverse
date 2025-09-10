<template>
	<div>
		<p class="fs-4">My {{ title }} requests ({{ count }})</p>
		<common-nft-block-small v-if="request[0]" :request="request" />
		<p v-else class="small">You do not have any {{ title }} requests.</p>
	</div>
</template>

<script>
export default {
	props: {
		title: {
			type: String,
			default: "",
		},
		request: {
			type: Array,
			default: null,
		},
	},
	computed: {
		count() {
			return this.request?.reduce((total, item) => total + item.quantity, 0);
		},
	},
};
</script>