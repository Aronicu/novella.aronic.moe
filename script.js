function setShowcaseTab(name) {
	var tabs = document.querySelectorAll("[data-showcase-tab]");
	var panes = document.querySelectorAll("[data-showcase-pane]");
	var i;

	for (i = 0; i < tabs.length; i++) {
		var isMatch = tabs[i].getAttribute("data-showcase-tab") === name;
		tabs[i].classList.toggle("is-active", isMatch);
		tabs[i].setAttribute("aria-selected", isMatch ? "true" : "false");
	}

	for (i = 0; i < panes.length; i++) {
		var paneMatch = panes[i].getAttribute("data-showcase-pane") === name;
		panes[i].classList.toggle("is-active", paneMatch);
	}
}

function setInstallTab(name) {
	var tabs = document.querySelectorAll("[data-install-tab]");
	var panes = document.querySelectorAll("[data-install-pane]");
	var i;

	for (i = 0; i < tabs.length; i++) {
		var isMatch = tabs[i].getAttribute("data-install-tab") === name;
		tabs[i].classList.toggle("is-active", isMatch);
		tabs[i].setAttribute("aria-selected", isMatch ? "true" : "false");
	}

	for (i = 0; i < panes.length; i++) {
		var paneMatch = panes[i].getAttribute("data-install-pane") === name;
		panes[i].classList.toggle("is-active", paneMatch);
	}
}

function copyCode(button) {
	var targetId = button.getAttribute("data-copy-target");
	var codeEl = document.getElementById(targetId);
	if (!codeEl) {
		return;
	}

	var text = codeEl.textContent;
	if (!navigator.clipboard) {
		return;
	}

	navigator.clipboard.writeText(text).then(function () {
		button.textContent = "Copied";
		button.classList.add("is-copied");
		setTimeout(function () {
			button.textContent = "Copy";
			button.classList.remove("is-copied");
		}, 1600);
	});
}

function initSite() {
	var showcaseTabs = document.querySelectorAll("[data-showcase-tab]");
	var installTabs = document.querySelectorAll("[data-install-tab]");
	var jumpLinks = document.querySelectorAll("[data-jump-install]");
	var copyButtons = document.querySelectorAll("[data-copy-target]");
	var i;

	for (i = 0; i < showcaseTabs.length; i++) {
		showcaseTabs[i].addEventListener("click", function () {
			setShowcaseTab(this.getAttribute("data-showcase-tab"));
		});
	}

	for (i = 0; i < installTabs.length; i++) {
		installTabs[i].addEventListener("click", function () {
			setInstallTab(this.getAttribute("data-install-tab"));
		});
	}

	for (i = 0; i < jumpLinks.length; i++) {
		jumpLinks[i].addEventListener("click", function () {
			setInstallTab(this.getAttribute("data-jump-install"));
		});
	}

	for (i = 0; i < copyButtons.length; i++) {
		copyButtons[i].addEventListener("click", function () {
			copyCode(this);
		});
	}
}

initSite();
