<template>
	<div>
		<div class="switcher-popup d-flex justify-content-center">
			<ul class="nav nav-pills border border-light-blue rounded">
				<li v-for="tab in tabs" :key="tab" class="nav-item">
					<a
						class="
							nav-link
							lh-base
							standart-animation
							text-body-color text-capitalize
							fw-bold
							small
							text-center
						"
						:class="{ active: tab === value }"
						aria-current="page"
						href="#"
						@click="$emit('input', tab)"
					>
						{{ tab }}
					</a>
				</li>
			</ul>
		</div>
		<div v-for="tab in tabs" :key="tab">
			<div v-if="tab === value" class="">
				<slot :name="tab.replace(/\s/g, '')" />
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
		value: {
			type: String,
			required: true,
		},
	},
};
</script>
<style lang="scss" scoped>
.switcher-popup {
    margin-bottom: 18px;
    .nav {
        &-link {
            min-width: 85px;
            padding: 6px 7px;
            &.active {
                background: rgba($light-blue, 0.2);
            }
        }
        &-item {
            &:first-child {
                border-right: 1px solid $light-blue;
                .nav-link {
                    border-radius: 0;
                    border-top-left-radius: $border-radius;
                    border-bottom-left-radius: $border-radius;
                }
            }
            &:last-child {
                .nav-link {
                    border-radius: 0;
                    border-top-right-radius: $border-radius;
                    border-bottom-right-radius: $border-radius;
                }
            }
        }
    }
}
</style>
