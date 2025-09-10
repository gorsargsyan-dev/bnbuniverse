<script>
import { Line, mixins } from "vue-chartjs";
const { reactiveProp } = mixins;

export default {
	extends: Line,
	mixins: [reactiveProp],
	props: {
        chartData: {
            type: Object,
            required: true,
        },
		chartPointRadius: {
			type: Number,
			default: () => 5,
		},
		minVal: {
			type: Number,
			default: () => 0,
		},
	},
	data() {
		return {
			options: {
				responsive: true,
				maintainAspectRatio: false,
				pointLabels: {
					lineHeight: 10,
				},
				layout: {
					padding: 20,
				},
				scales: {
					xAxes: [
						{
							ticks: {
								fontFamily: "Kanit",
								fontWeight: 500,
								fontSize: 14,
								fontColor: "rgba(43, 46, 53, 0.5)",
								callback(value, index) {
									return index % 2 === 0 ? "" : value;
								},
							},
							gridLines: {
								display: false,
							},
						},
					],
					yAxes: [
						{
							color: "#2f366e",
							ticks: {
								min: this.minVal - 100,
								padding: 10,
								fontWeight: 500,
								fontSize: 12,
								fontFamily: "Kanit",
								fontColor: "rgba(43, 46, 53, 0.5)",
								callback(value) {
									return Intl.NumberFormat().format(value);
								},
							},
							gridLines: {
								display: false,
							},
						},
					],
				},
				legend: {
					display: false,
				},
				fill: false,
				radius: 0,
				tooltips: {
					intersect: true,
					mode: "nearest",
					padding: 10,
					cornerRadius: 4,
					boxWidth: 500,
					caretPadding: 20,
					titleFontFamily: "Kanit",
					titleFontSize: 14,
					titleFontColor: "#2b2e35",
					titleLineHeight: "1.6",
					borderColor: "rgba(78, 235, 75, 0.5)",
					borderWidth: 1,
					displayColors: false,
					backgroundColor: "#d6f5d5",
					callbacks: {
						title: (tooltipItem, data) => {
							return (
								tooltipItem[0].xLabel +
								"                \n" +
								tooltipItem[0].value +
								" BUNI" +
								"\n" +
								"12 Sold"
							);
						},
						label() {
							return false;
						},
					},
				},
			},
		};
	},
	watch: {
		chartData() {
			this.$data._chart.update();
		},
	},
	mounted() {
		this.addPlugin({
			id: "my-plugin",
			afterDraw(chart) {
				const ctx = chart.ctx;

				if (chart.tooltip._active && chart.tooltip._active.length) {
					ctx.beginPath();
					ctx.fillStyle = "#fff";
					ctx.arc(
						chart.tooltip._eventPosition.x,
						chart.tooltip._eventPosition.y,
						12,
						0,
						2 * Math.PI,
					);
					ctx.fill();
					ctx.lineWidth = 10;
					const grd = ctx.createRadialGradient(
						chart.tooltip._eventPosition.x,
						chart.tooltip._eventPosition.y,
						5,
						chart.tooltip._eventPosition.x + 3,
						chart.tooltip._eventPosition.y,
						20,
					);
					grd.addColorStop(0, "#4eeb4b");
					grd.addColorStop(0.5, "#4eeb4b30");
					grd.addColorStop(1, "#4eeb4b10");
					ctx.strokeStyle = grd;
					ctx.shadowOffsetY = 0;
					ctx.stroke();

					ctx.beginPath();
					ctx.fillStyle = "#4eeb4b";
					ctx.arc(
						chart.tooltip._eventPosition.x,
						chart.tooltip._eventPosition.y,
						8,
						0,
						2 * Math.PI,
					);
					ctx.fill();
					ctx.lineWidth = 5;
					ctx.strokeStyle = "#fff";
					ctx.stroke();

					ctx.closePath();
				}
			},
		});

		const gradientBackground = this.$refs.canvas
			.getContext("2d")
			.createLinearGradient(0, 400, 0, 120);

		gradientBackground.addColorStop(1, "rgba(78, 235, 75, 0.5)");
		gradientBackground.addColorStop(0.6, "rgba(255, 255, 255, 0.5)");
		gradientBackground.addColorStop(0, "rgba(255, 255, 255, 0.5)");

		this.$emit("gradientBg", gradientBackground);
		this.renderChart(this.chartData, this.options);
	},
};
</script>
