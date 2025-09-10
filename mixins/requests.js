export default {
	computed: {
		buyRequest() {
			return [];
		},

		sellRequest() {
			return [];
		},
	},

	methods: {
		sum(request) {
			let sum = 0;
			if (request.length)
				sum = request.reduce((total, item) => {
					return (total += item.firstItem.value);
				}, sum);
			return sum;
		},
	},
};
