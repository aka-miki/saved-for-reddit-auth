// Reddit only redirects to http(s) URLs, so this page hands its query (code and state)
// to the plugin's obsidian:// handler. Nothing is stored or sent anywhere else.
(function () {
	var query = window.location.search.replace(/^\?/, "");
	var params = new URLSearchParams(query);
	var status = document.getElementById("status");
	if (!params.has("code") && !params.has("error")) {
		status.textContent = "This page finishes a Saved for Reddit sign-in. Start one from the plugin's settings in Obsidian.";
		return;
	}
	var target = "obsidian://reddit-oauth?" + query;
	var open = document.getElementById("open");
	open.href = target;
	open.hidden = false;
	document.getElementById("fallback").hidden = false;
	window.location.href = target;
})();
