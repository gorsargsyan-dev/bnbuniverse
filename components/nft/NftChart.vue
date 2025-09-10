<template>
	<div id="nft-chart" class="nft-chart">
		<h5 class="nft-chart-title small op-50">Median Sale Prices</h5>
		<line-chart
			ref="canvas"
            :chart-data="{labels, datasets}"
			class="nft-line-chart"
			:min-val="minVal"
			:height="318"
			:chart-point-radius="chartPointRadius"
			@gradientBg="(par) => (gradient = par)"
		/>
		<h5 class="nft-chart-footer small text-end mt-1">
			<span class="m-1 op-50">Zoom graph</span>
			<span class="actiive m-1">Week</span>
			<span class="m-1 op-50">Month</span>
			<span class="m-1 op-50">Lifetime</span>
		</h5>
	</div>
</template>

<script>
import LineChart from "./Chartjs.vue";

export default {
	components: {
		LineChart,
	},
	data() {
		return {
            labels: [],
            datasets: [],
			gradient: {},
			data: [350, 370, 204, 250, 400, 380, 500, 350, 370, 204, 250, 400, 380, 500],
			chartPointRadius: 15,
			chartOptions: {
				responsive: true,
				maintainAspectRatio: false,
			},
		};
	},
	computed: {
		minVal() {
			return Math.min(...this.data);
		},
	},

	mounted() {
		if (innerWidth <= 523) {
			this.chartPointRadius = 7.5;
		} else {
			this.chartPointRadius = 15;
		}
		this.fillData();
	},
	methods: {
		fillData() {
            this.labels = [
                "Oct 10",
                "Oct 14",
                "Oct 17",
                "Oct 20",
                "Oct 24",
                "Oct 27",
                "Oct 31",
                "Nov 10",
                "Nov 12",
                "Nov 14",
                "Nov 17",
                "Nov 21",
                "Nov 25",
                "Nov 28",
            ];
            this.datasets = [
                {
                    label: "",
                    data: this.data,
                    backgroundColor: this.gradient,
                    strokeColor: "#ff6c23",
                    borderColor: ["#4eeb4b"],
                    borderWidth: 2,
                    hoverBorderWidth: 0.5,
                    pointStyle: "circle",
                    pointBorderColor: "#4eeb4b",
                    pointRadius: 1,
                    pointHitRadius: 5,
                },
            ];
		},
	},
};
</script>

<style lang="scss">
.nft-chart {
	position: relative;
	width: 100%;
	&-title {
		margin-bottom: 17px;
	}
	&-footer {
		span {
			cursor: pointer;
		}
	}
}
</style>
