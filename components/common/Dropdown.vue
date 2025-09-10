<template>
	<div class="dropdown-container" :class="{show}">
		<div class="dropdown-menu d-block border border-light-blue p-0">
			<component
				:is="item.disabled ? 'span' : 'nuxt-link'"
				v-for="(item, index) of menu"
				:key="item.title"
				class="dropdown-item py-3 px-4 align-items-center text-body-color"
				:to="item.path"
				:class="{ 'border-top border-light-blue': index === 1, disabled: item.disabled }"
				@click.native="$emit('click')"
			>
				{{ item.title }}
			</component>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		show: {
			type: Boolean,
			default: false,
		},
		menu: {
			type: Array,
			default: () => [],
		},
	},
};
</script>

<style lang="scss" scoped>
.show {
	display: block;
}
.dropdown {
	&-menu {
		visibility: visible;
	}
	&-container {
		height: 200px;
		width: 195px;
		left: -80px;
		top: -108px;
		visibility: visible;
		@include media-breakpoint-up(md) {
			left: 0;
			padding-top: 22px;
			top: 30px;
		}
	}

	.nuxt-link-active {
		background: rgba($body-color, 0.1);
	}
}
</style>
