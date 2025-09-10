<template>
	<div>
		<p class="mb-2 small fw-bold">{{ title }}</p>
		<div class="input-group shadow-light-blue mb-3 rounded border border-light-blue">
			<input
				ref="copyText"
				readonly
				type="text"
				class="
					form-control
					bg-transparent
					border-0
					shadow-none
					p-0
					pe-3
					rounded-0
					fs-5
					fw-bold
				"
				:value="inputValue"
			/>
			<button
				class="border-0 bg-transparent p-0"
				@click="copyLink()"
				@mouseover="isTooltipVisible = true"
				@mouseleave="isTooltipVisible = false"
			>
				<CopyIcon />
			</button>
			<span v-if="isTooltipVisible" class="tooltip op-100">
				{{ tooltipText }}
			</span>
		</div>
	</div>
</template>

<script>
import CopyIcon from "@/assets/images/icons/copy.svg?inline";

export default {
	components: { CopyIcon },
	props: {
		title: {
			type: String,
			default: "",
		},
		inputValue: {
			type: String,
			default: "",
		},
	},
	data() {
		return {
			tooltipText: "Copy",
			isTooltipVisible: false,
		};
	},
	methods: {
		copyLink() {
			this.$refs.copyText.select();
			try {
				document.execCommand("copy");
				this.tooltipText = "Copied";
			} catch (err) {
				alert("Oops, unable to copy");
			}
		},
	},
};
</script>

<style lang="scss" scoped>
.input {
	&-group {
		background: linear-gradient(0deg, $light, $light);
		padding: 10px 12px;
	}
}
.tooltip {
	top: -30px;
	right: -3px;
}
</style>
