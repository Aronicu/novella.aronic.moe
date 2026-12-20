var THEME_STORAGE_KEY = "novella-theme";

function readSavedTheme() {
	try {
		var saved = localStorage.getItem(THEME_STORAGE_KEY);
		if (saved === "latte" || saved === "mocha") {
			return saved;
		}
	} catch (e) {}
	return null;
}

function getSystemTheme() {
	if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
		return "latte";
	}
	return "mocha";
}

function getCurrentTheme() {
	var current = document.documentElement.getAttribute("data-theme");
	if (current === "latte" || current === "mocha") {
		return current;
	}
	var saved = readSavedTheme();
	if (saved) {
		return saved;
	}
	return getSystemTheme();
}

function updateThemeToggle(theme) {
	var toggle = document.getElementById("theme-toggle");
	if (!toggle) {
		return;
	}
	var isLight = theme === "latte";
	var actionLabel = isLight ? "Switch to dark mode (Catppuccin Mocha)" : "Switch to light mode (Catppuccin Latte)";
	toggle.setAttribute("aria-pressed", isLight ? "true" : "false");
	toggle.setAttribute("aria-label", actionLabel);
	toggle.setAttribute("title", actionLabel);
}

function applyTheme(theme, persist) {
	document.documentElement.setAttribute("data-theme", theme);
	if (persist) {
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch (e) {}
	}
	updateThemeToggle(theme);
}

function initTheme() {
	var toggle = document.getElementById("theme-toggle");
	applyTheme(getCurrentTheme(), false);

	if (toggle) {
		toggle.addEventListener("click", function () {
			var nextTheme = getCurrentTheme() === "latte" ? "mocha" : "latte";
			applyTheme(nextTheme, true);
		});
	}

	if (window.matchMedia) {
		var mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
		var onSystemThemeChange = function () {
			if (!readSavedTheme()) {
				applyTheme(getSystemTheme(), false);
			}
		};
		if (mediaQuery.addEventListener) {
			mediaQuery.addEventListener("change", onSystemThemeChange);
		} else if (mediaQuery.addListener) {
			mediaQuery.addListener(onSystemThemeChange);
		}
	}
}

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
	initTheme();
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
