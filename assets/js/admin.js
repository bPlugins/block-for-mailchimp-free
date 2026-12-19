// Copies a form's shortcode from the list screen when its field is clicked.
document.addEventListener('click', function (event) {
	var input = event.target.closest ? event.target.closest('.bpbfmFrontShortcode input') : null;
	if (!input) {
		return;
	}
	var tooltip = input.parentNode.querySelector('.tooltip');
	var __ = window.wp && wp.i18n ? wp.i18n.__ : function (text) { return text; };

	var done = function () {
		if (!tooltip) {
			return;
		}
		tooltip.textContent = __('Copied Successfully!', 'block-for-mailchimp');
		setTimeout(function () {
			tooltip.textContent = __('Copy To Clipboard', 'block-for-mailchimp');
		}, 1500);
	};

	if (navigator.clipboard && navigator.clipboard.writeText) {
		navigator.clipboard.writeText(input.value).then(done);
	} else {
		// Fallback for older browsers or insecure contexts
		input.select();
		input.setSelectionRange(0, input.value.length);
		document.execCommand('copy');
		done();
	}
});
