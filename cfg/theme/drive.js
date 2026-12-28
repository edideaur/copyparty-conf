// default to breadcrumb mode instead of copyparty's auto-opening tree sidebar;
// users can still toggle the tree with B / the tree button
(function () {
	try {
		if (localStorage.getItem('entreed') === null)
			localStorage.setItem('entreed', 'na');
	} catch (e) { }
})();

// The stock control panel and error pages still mention login on public shares.
document.addEventListener('DOMContentLoaded', function () {
	var panel = document.querySelector('#ht_spl #wrap');
	if (!panel) return;

	var tools = panel.querySelector('#cc');
	if (tools) tools.textContent = 'Tools';

	var heading = panel.querySelector('#msg > :is(#p, #n)');
	var back = panel.querySelector('#msg > p > a');
	if (!heading || !back) return;

	heading.textContent = heading.id === 'p' ? '403 · Access denied' : '404 · Not found';
	back.textContent = 'Back to files';
	back.href = back.href.split('?')[0];
	back.parentNode.replaceChildren(back);
});

// marks copyparty's generated placeholder thumbnails so drive.css can recolor them;
// real thumbnails are left alone
(function () {
	var c = document.createElement('canvas');
	c.width = c.height = 1;
	var x = c.getContext('2d', { willReadFrequently: true });

	function check(img) {
		if (!img.naturalWidth) return;
		// placeholders have a flat background: one channel at 30%, one at zero
		x.clearRect(0, 0, 1, 1);
		x.drawImage(img, 1, 1, 1, 1, 0, 0, 1, 1);
		var p = x.getImageData(0, 0, 1, 1).data;
		var hi = Math.max(p[0], p[1], p[2]), lo = Math.min(p[0], p[1], p[2]);
		img.classList.toggle('ph', p[3] === 255 && Math.abs(hi - 76) < 5 && lo < 5);
	}

document.addEventListener('load', function (e) {
		var t = e.target;
		if (t.tagName === 'IMG' && t.closest('#ggrid')) check(t);
	}, true);
})();

// Copyparty draws the waveform image over the buffered track on the same canvas.
// Color the image white before the stylesheet recolors the green track.
document.addEventListener('DOMContentLoaded', function () {
	var canvas = document.getElementById('barbuf');
	var context = canvas && canvas.getContext('2d');
	if (!context) return;

	var drawImage = context.drawImage;
	context.drawImage = function () {
		if (!document.documentElement.classList.contains('f'))
			return drawImage.apply(this, arguments);

		this.save();
		try {
			this.filter = 'brightness(0) invert(1)';
			this.globalAlpha = 1;
			return drawImage.apply(this, arguments);
		} finally {
			this.restore();
		}
	};
});
