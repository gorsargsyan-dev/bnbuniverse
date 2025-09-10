<template>
	<div v-click-outside="closeMenu" class="dropdown">
		<button
			class="btn border-0 px-3 btn-globus d-inline-flex justify-content-center"
			type="button"
			@click="isDropdownActive = !isDropdownActive"
		>
			<div
				v-for="n in 3"
				:key="n"
				class="dot rounded-pill d-inline-block bg-body-color op-50 op-md-100"
			/>
		</button>

		<div
			v-if="isDropdownActive"
			class="dropdown-menu shadow-light-blue d-block border border-light-blue p-0"
		>
			<a
				v-for="(page, index) of pages"
				:key="page.title"
				target="_blank"
				class="dropdown-item py-3 px-4 align-items-center text-body-color"
				:href="page.path"
				:class="{ 'border-top border-light-blue': index === 1 }"
				@click="closeMenu"
			>
				{{ page.title }}
			</a>
		</div>
	</div>
</template>

<script>
export default {
	data() {
		return {
			isDropdownActive: false,
			pages: [
				{
					title: "Voting",
					path: "#",
				},
				{
					title: "Docs",
					path: "https://docs.bnbuniverse.finance/",
				},
			],
		};
	},

	methods: {
		closeMenu() {
			this.isDropdownActive = false;
		},
	},
};
</script>

<style lang="scss" scoped>
.dropdown {
	&-menu {
		top: -100px;
		right: -6px;
		visibility: visible;
		@include media-breakpoint-up(md) {
			left: 0;
			top: 52px;
		}
	}
}
.btn-globus {
	min-width: 32px;
	padding: 22px 0;
}
.dot {
	width: 4px;
	height: 4px;
	&:nth-child(2) {
		margin: 0 2px;
	}
}
</style>
