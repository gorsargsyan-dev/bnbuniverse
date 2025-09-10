<template>
	<div
		ref="slider"
		class="request rounded border border-light-blue bg-light-blue bg-opacity-20 d-flex mb-4 m-n overflow-auto justify-content-start justify-content-lg-center"
		@mousedown="getClickedCord"
		@mousemove="getMovedDirection"
		@mouseleave="clickedCord = 0"
		@mouseup="clickedCord = 0"
	>
		<div class="d-flex">
			<div
				v-for="nft in nfts"
				:key="nft.color"
				class="request-item rounded bg-opacity-20 border"
				:class="`bg-${nft.color} border-${nft.color} shadow-${nft.color}`"
			>
				<div class="d-flex align-items-center position-relative">
					<div class="pe-2">
						<progressive-img
							class="rounded-1" 
							:src="$ipfs.getLink(nft.image)"
							:placeholder="$ipfs.getLink(nft.image)"
							:blur="30"
							no-ratio
						/>
					</div>
					<p class="m-0 fw-bolder fs-4">X{{ nft.amount }}</p>
					<div class="position-absolute w-100 h-100"></div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		nfts: {
			type: Array,
			default: null,
		},
	},

	data() {
		return {
			clickedCord: 0,
		};
	},
	methods: {
		getClickedCord(e) {
			this.clickedCord = e.clientX;
		},

		getMovedDirection(e) {
			const slider = this.$refs.slider;
			if (this.clickedCord) {
				this.clickedCord > e.clientX
					? (slider.scrollLeft += 2)
					: (slider.scrollLeft -= 2);
			}
		},
	},
};
</script>

<style lang="scss" scoped>
.progressive-image {
	width: 48px !important;
	height: 48px !important;
}

.request {
	// scroll-behavior: smooth;
	scrollbar-width: none;
	&::-webkit-scrollbar {
		width: 0;
		height: 0;
	}
	&-item {
		width: 120px;
		&:last-child {
			margin-right: 0;
		}
	}
	* {
		-webkit-touch-callout: none; /* iOS Safari */
		-webkit-user-select: none; /* Safari */
		-khtml-user-select: none; /* Konqueror HTML */
		-moz-user-select: none; /* Old versions of Firefox */
		-ms-user-select: none; /* Internet Explorer/Edge */
		user-select: none; /* Non-prefixed version, currently */
	}
}
</style>
