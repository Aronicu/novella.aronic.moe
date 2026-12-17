var previewUrls = {
	library: "localhost:3000/",
	series: "localhost:3000/series/1",
	reader: "localhost:3000/read/1/4"
};

function setPreviewTab(name) {
	var tabs = document.querySelectorAll("[data-preview-tab]");
	var panes = document.querySelectorAll("[data-preview-pane]");
	var urlEl = document.getElementById("preview-url");
	var i;

	for (i = 0; i < tabs.length; i++) {
		var isMatch = tabs[i].getAttribute("data-preview-tab") === name;
		tabs[i].classList.toggle("is-active", isMatch);
		tabs[i].setAttribute("aria-selected", isMatch ? "true" : "false");
	}

	for (i = 0; i < panes.length; i++) {
		var paneMatch = panes[i].getAttribute("data-preview-pane") === name;
		panes[i].classList.toggle("is-active", paneMatch);
	}

	if (urlEl && previewUrls[name]) {
		urlEl.textContent = previewUrls[name];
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
	var previewTabs = document.querySelectorAll("[data-preview-tab]");
	var previewOpeners = document.querySelectorAll("[data-open-preview]");
	var installTabs = document.querySelectorAll("[data-install-tab]");
	var jumpLinks = document.querySelectorAll("[data-jump-install]");
	var copyButtons = document.querySelectorAll("[data-copy-target]");
	var tocToggle = document.getElementById("mock-toc-toggle");
	var tocDrawer = document.getElementById("mock-toc-drawer");
	var i;

	for (i = 0; i < previewTabs.length; i++) {
		previewTabs[i].addEventListener("click", function () {
			setPreviewTab(this.getAttribute("data-preview-tab"));
		});
	}

	for (i = 0; i < previewOpeners.length; i++) {
		previewOpeners[i].addEventListener("click", function () {
			setPreviewTab(this.getAttribute("data-open-preview"));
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

	if (tocToggle && tocDrawer) {
		tocToggle.addEventListener("click", function () {
			tocDrawer.hidden = !tocDrawer.hidden;
			tocToggle.setAttribute("aria-expanded", tocDrawer.hidden ? "false" : "true");
		});
	}
}

initSite();
