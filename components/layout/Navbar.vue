<template>
	<header class="py-1 bg-light fixed-top">
		<nav class="navbar my-0 mx-auto py-0 px-2">
			<nuxt-link
				v-intersect="{ true: ['animate__fadeInLeft'], disposeWhen: true }"
				class="
					animate__animated
					navbar-brand
					text-body-color
					p-0 me-5
					d-flex
					align-items-center
				"
				to="/"
			>
				<LogoIcon width="48" />
				<div class="fw-bolder ms-1">
					<p class="m-0 fs-3">BNB</p>
					<p class="m-0 small-2">Universe</p>
				</div>
			</nuxt-link>
			<div 
				v-intersect="{ true: ['animate__fadeInDown'], disposeWhen: true }"
				class="
					animate__animated
					fixed-bottom
					d-flex
					justify-content-between
					align-items-center
					me-md-auto
					text-center
					bg-light
					px-4 px-md-0
					bottom
				"
			>
				<component
					:is="tag(page.path)"
					v-for="(page, index) in pages"
					:key="page.title"
					v-click-outside="() => closeDropdown(index)"
					:to="page.path"
					:exact="!!page.path"
					:class="{
						'nuxt-link-active': $route.path.split('/')[1] === (page.submenu ? page.submenu[0].path.split('/')[1] : page.path.split('/')[1])
					}"
					class="
						d-md-flex justify-content-center align-items-center
						navbar-link rounded
						me-4 px-2
						text-body-color text-decoration-none
						border-0 position-relative bg-transparent"
					@click.self="activeDropdown = index"
				>
					<component
						:is="page.icon"
						class="d-block d-md-none m-auto"
						@click.self="activeDropdown = index"
					/>
					<p
						class="m-0 small-3 op-50 op-md-100 fs-md-6 text-uppercase"
						@click.self="activeDropdown = index"
					>
						{{ page.title }}
					</p>

					<common-dropdown
						v-if="page.submenu"
						:show="activeDropdown === index"
						:menu="page.submenu"
						@click="activeDropdown = null"
					/>
				</component>

				<common-menu class="navbar-link rounded" />
			</div>
			<div
				v-intersect="{ true: ['animate__fadeInRight'], disposeWhen: true }"
				class="animate__animated animated d-flex align-items-center"
			>
				<web3-connection-placeholder btn-class="btn-sm border-secondary-50">
					<p slot-scope="" class="mb-0">
						<app-dropdown />
					</p>
				</web3-connection-placeholder>
			</div>
		</nav>
	</header>
</template>
<script>
import LogoIcon from "@/assets/images/icons/logo.svg?inline";
import Dollar from "@/assets/images/icons/dollar.svg?inline";
import GiftCard from "@/assets/images/icons/gift_card.svg?inline";
import LockOpen from "@/assets/images/icons/lock_open.svg?inline";
import Dashboard from "@/assets/images/icons/dashboard.svg?inline";
export default {
	components: { Dollar, GiftCard, LockOpen, Dashboard, LogoIcon },
	data() {
		return {
			type: "",
			activeDropdown: null,
		};
	},
	computed: {
		pages() {
			return [
				{
					title: "buni",
					icon: Dollar,
					path: "/",
				},
				{
					title: "earn",
					icon: GiftCard,
					path: !this.$device.isMobile ? "/farms/nfts" : undefined,
					submenu:[
						{
							title: "NFT Farms",
							path: "/farms/nfts",
						},
						{
							title: "Token Farms",
							path: "/farms/tokens",
						},
					],
				},
				{
					title: "open",
					icon: LockOpen,
					path: "/case",
				},
				{
					title: "nft",
					icon: Dashboard,
					path: "/nfts/inventory",
					// submenu: [
					// 	{
					// 		title: "Market",
					// 		path: "/nfts/market",
					// 		disabled: true,
					// 	},
					// 	{
					// 		title: "Inventory",
					// 		path: "/nfts/inventory",
					// 	},
					// ],
				},
			];
		},
		routePath() {
			return this.$route.path;
		},
	},
	watch: {
		routePath() {
			this.activeDropdown = null;
		},
	},
	methods: {
		tag(path) {
			return path ? "nuxt-link" : "button";
		},
		closeDropdown(index) {
			if (this.activeDropdown === index) {
				this.activeDropdown = null;
			}
		},
	},
};
</script>

<style lang="scss" scoped>
.nav {
	&bar {
		max-width: 1389px;
		z-index: 999;
		&-link {
			@include media-breakpoint-up(md) {
				height: 48px;
			}

			&:hover {
				@include media-breakpoint-up(md) {
					background: rgba($light-blue, 0.2) !important;
				}
			}
		}
	}
}

.logo {
	margin-right: 12px;
}
.bottom {
	height: $footer-height;
	border-top: 1px solid $light-blue;
	@include media-breakpoint-up(md) {
		position: relative;
		border: 0;
	}

	.nuxt-link {
		&-active,
		&-exact-active {
			p {
				opacity: 1 !important;
					color: $primary !important;
			}
			svg {
				path {
					fill-opacity: 1 !important;
					fill: $primary !important;
				}
			}
		}
	}
}
</style>
