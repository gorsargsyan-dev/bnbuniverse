<template>
	<div>
		<div class="container">
			<ul
				v-intersect="{ true: ['animate__fadeInUp'], disposeWhen: true }"
				class="animate__animated  nav nav-pills justify-content-lg-center"
			>
				<li v-for="tab in tabs" :key="tab.name" class="nav-item">
					<component
						:is="tab.disabled ? 'span' : 'nuxt-link'"
						class="
							nav-link
							py-0
							px-2
							text-body-color
							op-50
							text-capitalize
							fw-bold
							rounded-0
						"
						href="javascript:void(0)"
						:to="`/${$route.path.split('/')[1]}/${tab.name}`"
						aria-current="page"
					>
						{{ tab.title }}
					</component>
				</li>
			</ul>
		</div>
		<div v-for="tab in tabs" :key="tab.name">
			<div
				v-if="tab.name === $route.params.tab"
				class="market shadow-light-blue bg-light border-top border-bottom border-light-blue"
			>
				<slot :name="tab.name" />
			</div>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		tabs: {
			type: Array,
			required: true,
		},
	},
};
</script>
<style lang="scss" scoped>
.nuxt-link-active {
	color: $body-color !important;
	background: none;
	opacity: 1 !important;
	border-bottom: 3px solid $primary;
}
</style>
