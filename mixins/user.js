import { mapGetters, mapActions, mapMutations } from "vuex";

export default {
	computed: {
		...mapGetters({
			address: "auth/address",
		}),
	},

	data() {
		return {
			accounts: [],
			accountsTimer: null,
		};
	},

	methods: {
		...mapActions({
			login: "auth/login",
			_loadUserData: "user/loadData",
			loadAllowance: "user/assets/loadAllowance",
			loadNftAllowance: "user/assets/loadNftAllowance",
			startQueryTimeout: 'web3/transactions/startQueryTimeout',
		}),

		...mapMutations({
			logout: "auth/LOGOUT",
		}),

		__loadUserData() {
			if (this.address) {
				try {
					this._loadUserData();
					this.loadAllowances();
				} catch (e) {
					console.error(e);
				}
			}
		},

		loadAllowances() {
			this.loadAllowance({
				token: "BUNI",
				spender: this.$contracts.stakingBUNI.options.address,
			});
			this.loadAllowance({
				token: "BUNI",
				spender: this.$contracts.buniverse.options.address,
			});
			this.loadAllowance({
				token: "BUNI_BNB_LP",
				spender: this.$contracts.stakingLP.options.address,
			});
			this.loadAllowance({
				token: "BUNI_BNB_LP",
				spender: this.$contracts.buniverse.options.address,
			});
			this.loadNftAllowance({
				token: "buniverseNFT",
				spender: this.$contracts.buniverseNFTStaking.options.address,
			});
		},

		async getAccounts() {
			this.accounts = await this.$web3().eth.getAccounts();
			clearTimeout(this.accountsTimer);
			this.accountsTimer = setTimeout(this.getAccounts, 1000);
		},
	},

	watch: {
		address(to) {
			if (to) {
				this.__loadUserData();
				this.$nextTick(() => {
					this.startQueryTimeout();
				});
			}
		},

		accounts(data) {
			if (!data.length) {
				this.logout();
				this.$localForage.removeItem("provider");
			}
		},
	},

	mounted() {
		this.__loadUserData();
	},

	destroyed() {
		clearTimeout(this.accountsTimer);
	},
};
