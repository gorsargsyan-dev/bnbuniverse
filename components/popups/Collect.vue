<template>
	<popups-wrapper :title="'BUNI collect'" name="collect">
		<div slot-scope="" class="p-4 pt-3">
			<common-switcher-popup
				v-if="contract === 'staking'"
				v-model="activeTab"
				:tabs="['compound', 'harvest']"
			>
				<template #compound>
					<common-collect-type
					class="mt-4"
					:tab="activeTab"
					:contract="contract"
				/>
				</template>
				<template #harvest>
					<common-collect-type
					class="mt-4"
					:tab="activeTab"
					:contract="contract"
				/>
				</template>
			</common-switcher-popup>

			<common-collect-type
				v-else
				:contract="contract"
			/>
		</div>
	</popups-wrapper>
</template>

<script>
export default {
	data() {
		return {
			contract: "",
			activeTab: "compound",
		};
	},
	mounted() {
		this.$nuxt.$on("popups.collect.open", (contract) => {
			this.contract = contract;
		});
	},
};
</script>
