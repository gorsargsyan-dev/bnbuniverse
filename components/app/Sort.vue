<template>
	<div class="d-flex justify-content-end mt-3">
		<p class="m-0 fw-bold small op-50">SORT BY</p>
		<button
			class="border-0 bg-transparent m-0 ms-4 fw-bold small after"
			:class="{ 'after-open': !isOpen }"
		>
			{{ name }}
		</button>
	</div>
</template>

<script>
export default {
	props: {
		name: {
			type: String,
			default: "",
		},
		isOpen: {
			type: Boolean,
			default: false,
		},
	},
};
</script>

<style lang="scss" scoped>
.after {
	&::after {
		top: -4px;
		left: -13px;
	}
	&-open {
		&::after {
			top: 0;
		}
	}
}
</style>