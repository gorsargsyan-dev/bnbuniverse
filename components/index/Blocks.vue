<template>
	<div>
		<p class="fs-2 fw-bolder block-title">{{ title }}</p>
		<div class="mb-4 pb-2">
			<p class="block-text fw-bold">
				{{ text }}
			</p>
			<p v-if="openedCase" class="fs-5 fw-bold mb-0">
				{{ openedCase }}
				<app-count-up :value="stats.totalCaseOpened" />
			</p>
		</div>
		<div class="d-flex pt-1">
			<web3-connection-placeholder btn-class="border-secondary me-18">
				<slot />
			</web3-connection-placeholder>
			<a
				:href="learnLink"
				target="_blank"
				class="btn btn-secondary-active btn-learn border-secondary"
			>
				Learn
			</a>
		</div>
	</div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
	props: {
		title: {
			type: String,
			default: "",
		},
		text: {
			type: String,
			default: "",
		},
		openedCase: {
			type: String,
			default: "",
		},
		learnLink: {
			type: String,
			default: "#",
		},
	},
	computed: {
		...mapGetters({
			stats: "stats/data",
		}),
	},
};
</script>
