<template>
	<transition name="modal">
		<div v-if="show" class="modal" :class="{ show }" @click.self="close">
			<div class="modal-dialog modal-dialog-centered m-auto" :class="modalWidth">
				<div class="modal-content border border-light-blue mx-auto">
					<div class="modal-header border-bottom border-light-blue bg-light shadow-light-blue">
						<h5 class="modal-title fs-4 fw-bolder text-capitalize">{{ title }}</h5>
						<button type="button" class="btn-close m-0 text-body-color" @click="close" />
					</div>
					<div class="modal-body p-0">
						<slot :close="close" />
					</div>
				</div>
			</div>
		</div>
	</transition>
</template>

<script>
import PopupsBase from "./_Base";

export default {
	extends: PopupsBase,
	props: {
		closable: {
			type: Boolean,
			default: true,
		},
		name: {
			type: String,
			required: true,
		},
		title: {
			type: String,
			default: null,
		},
		icon: {
			type: Boolean,
			default: false,
		},
		modalWidth: {
			type: String,
			default: "",
		},
	},
};
</script>

<style lang="scss" scoped>
.modal {
	&-header {
		padding: 19px 24px;
	}
	&-title {
		line-height: 20px;
	}
}

.btn {
	&-close {
		width: 14px;
		height: 14px;
	}
}
</style>
