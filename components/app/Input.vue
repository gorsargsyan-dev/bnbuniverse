<template>
	<div>
		<div class="d-flex justify-content-between fs-5">
			<p class="fw-bold text-capitalize mb-2">{{ headerTitle }}:</p>
			<p class="fw-bolder mb-2">
				<app-count-up
					v-if="minPrice"
					:value="amount && minPrice ? minPrice.times(amount) : minPrice"
				/>

				<LogoIcon class="me-2 ms-3" width="24 " height="24" />
				{{ token }}
			</p>
		</div>
		<input
			:value="amount"
			type="text"
			:max="max"
			class="w-100 border border-light-blue rounded amount"
			:placeholder="placeholderText"
			:disabled="!hasUnlockedTokens"
			:readonly="isDisabled"
			@input="onInput"
		/>

		<p class="small text-end pb-3 text-capitalize">
			{{ tokenCase }}
			<i-count-up
				:delay="1000"
				:end-val="+tokenCount"
				:options="options"
				@ready="onReady"
			/>
		</p>
		<div v-if="hasUnlockedTokens" class="text-center">
			<div class="slider-content w-100 m-auto d-grid">
				<div class="position-absolute ms-n1 p-2 rounded-pill bg-light-blue"></div>
				<input
					id="range"
					v-model="percent"
					type="range"
					pattern="^-?\d*\.?\d*$"
					step="0.01"
					min="0"
					max="100"
					class="position-relative"
					:disabled="isDisabled"
					@change="countAmount"
				/>

				<div
					class="slider outer w-100 m-auto bg-light-blue bg-opacity-50 d-flex position-relative align-items-center"
				>
					<label
						:style="maxPercent ? { width: `${maxPercent}%` } : { width: `${percent}%` }"
						class="slider inner bg-light-blue position-absolute"
					>
					</label>
					<span
						class="emoji ms-n3 d-inline-block position-absolute"
						:style="{ left: `${getPlacement}%` }"
					>
						<label class="small-1">
							{{ maxPercent || Math.floor(percent) }}%
						</label>
					</span>
				</div>
			</div>
			<div class="d-flex justify-content-between mt-5 pb-3 mb-3">
				<button
					v-for="item in percents"
					:key="item"
					type="button"
					:disabled="isDisabled"
					class="btn btn-percent btn-secondary-active border-secondary-50 bg-secondary bg-opacity-20 fw-bolder p-0"
					@click="percentHandler(item)"
				>
					{{ item === "100" ? "Max" : item + "%" }}
				</button>
			</div>
		</div>
	</div>
</template>

<script>
import BigNumber from "bignumber.js";
import LogoIcon from "@/assets/images/icons/logo.svg?inline";

export default {
	components: {
		LogoIcon,
	},

	props: {
		hasUnlockedTokens: {
			type: Boolean,
			default: false,
		},

		isDisabled: {
			type: Boolean,
			default: false,
		},

		title: {
			type: String,
			default: "",
		},

		minPrice: {
			type: [Number, String, BigNumber],
			default: null,
		},

		maxPercent: {
			type: [Number, String],
			default: null,
		},

		amount: {
			type: [Number, String],
			default: null,
		},

		maxAmount: {
			type: [Number, String],
			default: null,
		},

		token: {
			type: String,
			default: "",
		},

		tokenCase: {
			type: String,
			default: "",
		},

		placeholder: {
			type: String,
			default: "",
		},

		tokenCount: {
			type: [Number, BigNumber],
			default: null,
		},

		shouldInputValueBeInt: {
			type: Boolean,
			default: false,
		},
	},

	data() {
		return {
			percent: 0,
			percents: ["25", "50", "75", "100"],
		};
	},

	computed: {
		placeholderText() {
			return this.hasUnlockedTokens
				? "Enter amount..."
				: `Unlock ${this.token} in order to ${this.placeholder}`;
		},

		getPlacement() {
			return this.maxPercent || this.percent;
		},

		headerTitle() {
			if (this.amount && this.amount > 1 && this.minPrice) {
				const str = this.title.split(" ");
				return this.title.replace(str[0], `${str[0]}s`);
			}
			return this.title;
		},

		options() {
			const numb = this.tokenCount.toString().split(".");

			return {
				separator: " ",
				decimalPlaces: numb[1] ? (numb[1].length < 5 ? numb[1].length : 5) : 0,
			};
		},

		max() {
			const tokenCount = this.minPrice
				? Math.floor(this.tokenCount / this.minPrice)
				: this.tokenCount;
			return this.maxAmount && this.maxAmount < tokenCount ? this.maxAmount : tokenCount;
		},
	},

	mounted() {
		this.resetData();

	},

	methods: {
		resetData() {
			this.percent = 0;
			this.$emit("update:amount", null);
		},
		formatNumber(num) {
			return num.toString().match(/^-?\d+(?:\.\d{0,5})?/)[0];
		},

		onReady(instance) {
			instance.update(this.formatNumber(this.tokenCount));
		},

		onInput(e) {
			let val = e.target.value;
			if (val > this.max) {
				val = this.max;
				this.$emit("update:amount", this.max);
			}

			const parts = e.target.value.split(".");
			if (!this.shouldInputValueBeInt) {
				if (parts.length === 2 && (parts[1].match(/[0]+$/) || !parts[1].length)) {
					if (parts[1][parts[1].length - 1] === "0") {
						this.$emit("update:amount", Number(val));
						return;
					}
					this.percent = 0;
					this.$emit("update:amount", val);
					return;
				}
			}
			
      		const value = new BigNumber(e.target.value);
			if (value.isNaN()) {
				e.target.value = null;
				this.percent = 0;

				this.$emit("update:amount", null);
				return;
			}
			this.percent = (val / this.max) * 100;
			this.$emit(
				"update:amount",
				this.shouldInputValueBeInt && val > 0 ? Math.floor(val) : +val,
			);
		},

		percentHandler(item) {
			this.percent = item;
			this.countAmount();
		},

		countAmount() {
			let val = (this.percent / 100) * this.max;
			val =
				this.shouldInputValueBeInt && val > 0 ? Math.floor(val) : this.formatNumber(val);
			this.$emit("update:amount", val);
		},
	},
};
</script>

<style lang="scss" scoped>
.amount {
	padding: 11px 18px;
	margin-bottom: 12px;
}

.slider-content {
	justify-content: stretch;

	.outer,
	input {
		grid-row: 2 / 3;
		grid-column: 1 / 2;
	}

	.outer {
		height: 2px;
		z-index: 0;
	}

	input {
		width: 100%;
		z-index: 1;
		opacity: 0;
		cursor: pointer;
	}

	label.inner {
		height: 6px;
	}

	.emoji {
		width: 32px;
		height: 32px;
		&::before {
			content: url("@/assets/images/icons/logo.svg");
		}
	}
}

.btn-percent {
	min-width: 77px;
	&:not(:last-child) {
		margin-right: 5px;
	}
}
</style>
