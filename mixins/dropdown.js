export default {
	data() {
		return {
			nuxtElement: document.getElementById("__nuxt"),
		};
	},
	mounted() {
		this.nuxtElement.addEventListener("scroll", this.closeDropdown);
	},
	beforeDestroy() {
		this.nuxtElement.removeEventListener("scroll", this.closeDropdown);
	},
	methods: {
		closeDropdown() {
			this.isDropdownActive = false;
		},
		toggle(event) {
			if (!this.isDropdownActive) {
				this.isDropdownActive = true;
				setTimeout(() => {
					const dropdown = document.getElementById("dropdown");
					const clickTarget = event.target;
					const clickTargetWidth = clickTarget.offsetWidth;
					const xCoordInClickTarget =
						event.clientX - clickTarget.getBoundingClientRect().left;

					dropdown.style.top = event.clientY + "px";

					if (clickTargetWidth / 2 > xCoordInClickTarget) {
						dropdown.style.left = event.clientX + "px";
					} else {
						dropdown.style.left = event.clientX - dropdown.clientWidth + "px";
					}
					dropdown.style.visibility = "visible";
				});
			}
		},
	},
};
