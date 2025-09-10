<template>
	<component
		:is="tag"
		class="
			d-flex
			p-2
			nft
			rounded
			border
			bg-opacity-20
			text-body-color text-decoration-none
		"
		:to="href || false"
		:class="`border-${color} bg-${color} border-${color}-active shadow-${color}`"
	>
		<div>
			<progressive-img
				class="rounded-1"
				:src="$ipfs.getLink(image)"
				:placeholder="$ipfs.getLink(image)"
				:blur="30"
                no-ratio
			/>
		</div>
		<div class="py-2 ps-3 w-100">
			<p class="fw-bolder fs-5 text-capitalize">{{ title }}</p>
			<slot name="input">
				<div class="d-flex justify-content-between">
					<div>
						<p class="fw-bold small-1 mb-1">
							{{ firstItemKey }}
							<app-count-up class="fs-4" :value="firstItemValue" />
							<span class="fs-4"> {{ percent }} </span>
						</p>

						<p class="fw-bold small-1 m-0">
							{{ secondItemKey }}
							<app-count-up class="fs-4" :value="secondItemValue" />
							<span class="fs-4"> {{ token }} </span>
						</p>
					</div>
					<p v-if="minute" class="m-0 align-self-end op-50 fs-5">
						{{ minute }} min left
					</p>
				</div>
			</slot>
		</div>
	</component>
</template>

<script>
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
		href: {
			type: String,
			default: "",
		},
		percent: {
			type: String,
			default: "",
		},
		token: {
			type: String,
			default: "",
		},
		minute: {
			type: Number,
			default: 0,
		},
		firstItemKey: {
			type: String,
			default: () => "",
		},
        firstItemValue: {
			type: Number,
			default: () => 0,
		},
		secondItemKey: {
			type: String,
			default: () => "",
		},
        secondItemValue: {
			type: Number,
			default: () => 0,
		},
	},
	computed: {
		tag() {
			return this.href ? "nuxt-link" : "div";
		},
	},
};
</script>
<style scope>
.progressive-image {
	width: 96px !important;
	height: 96px !important;
    display: block !important;
}
</style>
