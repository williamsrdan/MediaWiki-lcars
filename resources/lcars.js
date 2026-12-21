/* Elbow readout. Text comes from the wiki page MediaWiki:Lcars-readout (one entry per line). */
( function () {
	'use strict';
	var el = document.getElementById( 'lcars-readout' );
	if ( !el ) { return; }

	function code() {
		return ( '0' + Math.floor( Math.random() * 100 ) ).slice( -2 ) + '-' +
			( '000' + Math.floor( Math.random() * 10000 ) ).slice( -4 );
	}

	var raw = mw.message( 'lcars-readout' ).plain().trim();
	var items = raw === '-' ? [] : raw.split( '\n' ).map( function ( s ) { return s.trim(); } ).filter( Boolean );
	if ( !items.length ) { el.style.display = 'none'; return; }

	function show( i ) { el.textContent = items[ i ].replace( /%CODE%/g, code() ); }
	show( 0 );

	var calm = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	if ( items.length > 1 && !calm ) {
		var i = 0;
		setInterval( function () { i = ( i + 1 ) % items.length; show( i ); }, 3000 );
	}
}() );

/* Edit page: turn the WikiEditor toolbar's icon buttons into labelled text pills.
   The label comes from each button's tooltip, minus the keyboard shortcut. */
( function () {
	'use strict';
	var SHORT = {
		'Search and replace': 'Find & replace',
		'Images and media': 'Image',
		'Embedded file': 'Image',
		'Select files': 'Upload',
		'Bulleted list': 'Bullets',
		'Numbered list': 'Numbers',
		'Computer code': 'Code',
		'No wiki formatting': 'No wiki',
		'Picture gallery': 'Gallery'
	};
	function label( toolbar ) {
		var tools = toolbar.querySelectorAll( '.tool.oo-ui-buttonWidget:not(.lcars-texttool)' );
		Array.prototype.forEach.call( tools, function ( tool ) {
			var a = tool.querySelector( '.oo-ui-buttonElement-button' );
			var lab = tool.querySelector( '.oo-ui-labelElement-label' );
			if ( !a || !lab ) { return; }
			var name = ( a.getAttribute( 'title' ) || lab.textContent || '' ).replace( /\s*\[[^\]]*\]\s*$/, '' ).trim();
			if ( !name ) { return; }
			lab.textContent = SHORT[ name ] || name;
			tool.classList.add( 'lcars-texttool' );
		} );
	}
	mw.hook( 'wikiEditor.toolbarReady' ).add( function ( $textarea ) {
		var ui = $textarea.closest( '.wikiEditor-ui' ).get( 0 );
		var toolbar = ui && ui.querySelector( '.wikiEditor-ui-toolbar' );
		if ( !toolbar ) { return; }
		label( toolbar );
		/* the Advanced panel and extension buttons (Cite, MsUpload) can arrive later */
		new MutationObserver( function () { label( toolbar ); } ).observe( toolbar, { childList: true, subtree: true } );
	} );
}() );

/* ---------- Library page parts ----------
   Archive-notes switch, list filters, warp calculator and stardate converter. */
( function () {
	'use strict';

	function el( tag, attrs, text ) {
		var e = document.createElement( tag );
		Object.keys( attrs || {} ).forEach( function ( k ) { e.setAttribute( k, attrs[ k ] ); } );
		if ( text !== undefined ) { e.textContent = text; }
		return e;
	}

	/* ---------- Archive notes switch ---------- */
	function setupNotes() {
		if ( document.getElementById( 'notes-toggle' ) ) { return; }
		if ( !document.querySelector( '.ooc' ) ) { return; }
		var btn = el( 'button', { type: 'button', id: 'notes-toggle', 'class': 'notes-toggle', 'aria-pressed': 'false',
			title: 'Show where each record comes from (out-of-universe sources)' } );
		function set( on ) {
			document.body.classList.toggle( 'show-notes', on );
			btn.setAttribute( 'aria-pressed', on ? 'true' : 'false' );
			btn.textContent = 'Archive notes: ' + ( on ? 'on' : 'off' );
			try { localStorage.setItem( 'lcars-notes', on ? '1' : '0' ); } catch ( e ) {}
		}
		var saved = false;
		try { saved = localStorage.getItem( 'lcars-notes' ) === '1'; } catch ( e ) {}
		set( saved );
		btn.addEventListener( 'click', function () { set( !document.body.classList.contains( 'show-notes' ) ); } );
		var host = document.querySelector( '.lcars-tabs' ) || document.querySelector( '.mw-body-content' );
		if ( host ) { host.appendChild( btn ); }
	}

	/* ---------- Filter bars ---------- */
	function setupFilters( $content ) {
		$content[ 0 ].querySelectorAll( 'div.filters[data-filter]' ).forEach( function ( bar ) {
			if ( bar.dataset.ready ) { return; }
			bar.dataset.ready = '1';
			var list = document.getElementById( bar.dataset.filter );
			if ( !list ) { return; }
			var items = list.querySelectorAll( '[data-cat]' ), cat = 'all', q = '';
			function apply() {
				items.forEach( function ( it ) {
					var okCat = cat === 'all' || ( ' ' + it.dataset.cat + ' ' ).indexOf( ' ' + cat + ' ' ) > -1;
					var okQ = !q || it.textContent.toLowerCase().indexOf( q ) > -1;
					it.hidden = !( okCat && okQ );
				} );
			}
			( bar.dataset.cats || '' ).split( ';' ).forEach( function ( pair ) {
				var i = pair.indexOf( ':' ); if ( i < 0 ) { return; }
				var key = pair.slice( 0, i ), label = pair.slice( i + 1 );
				var b = el( 'button', { type: 'button', 'data-cat': key, 'aria-pressed': key === 'all' ? 'true' : 'false' }, label );
				b.addEventListener( 'click', function () {
					cat = key;
					bar.querySelectorAll( 'button' ).forEach( function ( x ) { x.setAttribute( 'aria-pressed', x === b ? 'true' : 'false' ); } );
					apply();
				} );
				bar.appendChild( b );
			} );
			var input = el( 'input', { type: 'search', placeholder: bar.dataset.placeholder || 'Search', 'aria-label': 'Search' } );
			input.addEventListener( 'input', function () { q = input.value.toLowerCase().trim(); apply(); } );
			bar.appendChild( input );
		} );
	}

	/* ---------- Warp calculator ---------- */
	var TNG_HIGH = [ [ 9, 1516 ], [ 9.2, 1649 ], [ 9.6, 1909 ], [ 9.9, 3053 ], [ 9.99, 7912 ], [ 9.9999, 199516 ] ];
	function tng( w ) {
		if ( w <= 0 ) { return 0; }
		if ( w <= 9 ) { return Math.pow( w, 10 / 3 ); }
		if ( w >= 10 ) { return Infinity; }
		for ( var k = 0; k < TNG_HIGH.length - 1; k++ ) {
			var a = TNG_HIGH[ k ], b = TNG_HIGH[ k + 1 ];
			if ( w <= b[ 0 ] ) {
				var xa = -Math.log( 10 - a[ 0 ] ), xb = -Math.log( 10 - b[ 0 ] ), x = -Math.log( 10 - w );
				var t = ( x - xa ) / ( xb - xa );
				return Math.exp( Math.log( a[ 1 ] ) + t * ( Math.log( b[ 1 ] ) - Math.log( a[ 1 ] ) ) );
			}
		}
		var last = TNG_HIGH[ TNG_HIGH.length - 1 ];
		return last[ 1 ] * Math.pow( ( 10 - last[ 0 ] ) / ( 10 - w ), 1.5 );
	}
	function fmtTime( years ) {
		if ( !isFinite( years ) ) { return 'instant (warp 10 is unreachable)'; }
		var h = years * 365.25 * 24;
		if ( h < 1 ) { return ( h * 60 ).toFixed( 1 ) + ' minutes'; }
		if ( h < 48 ) { return h.toFixed( 1 ) + ' hours'; }
		var d = h / 24;
		if ( d < 120 ) { return d.toFixed( 1 ) + ' days'; }
		if ( years < 3 ) { return ( d / 30.44 ).toFixed( 1 ) + ' months'; }
		return years.toLocaleString( undefined, { maximumFractionDigits: 1 } ) + ' years';
	}
	function setupWarp() {
		var box = document.getElementById( 'warp-calc' );
		if ( !box || box.dataset.ready ) { return; }
		box.dataset.ready = '1';
		box.innerHTML = '<div class="row"><div><label for="wc-warp">Warp factor</label><input id="wc-warp" type="number" step="0.01" min="0" max="9.9999" value="7.5"></div>' +
			'<div><label for="wc-dist">Distance (light-years)</label><input id="wc-dist" type="number" step="0.01" min="0" value="4.37"></div></div>' +
			'<div class="presets" id="wc-wp"></div><div class="presets" id="wc-dp"></div><div class="out" id="wc-out"></div>';
		var wIn = box.querySelector( '#wc-warp' ), dIn = box.querySelector( '#wc-dist' ), out = box.querySelector( '#wc-out' );
		[ 5, 6, 7.5, 8, 9, 9.6, 9.875, 9.975 ].forEach( function ( w ) {
			var b = el( 'button', { type: 'button' }, 'Warp ' + w );
			b.addEventListener( 'click', function () { wIn.value = w; run(); } );
			box.querySelector( '#wc-wp' ).appendChild( b );
		} );
		[ [ 'Alpha Centauri', 4.37 ], [ 'Wolf 359', 7.86 ], [ '40 Eridani', 16.3 ], [ 'Edge of galactic disk (north)', 1000 ],
			[ 'Galactic core', 26700 ], [ 'Voyager\'s journey', 70000 ], [ 'Across the galaxy', 100000 ], [ 'Andromeda', 2500000 ] ].forEach( function ( p ) {
			var b = el( 'button', { type: 'button' }, p[ 0 ] );
			b.addEventListener( 'click', function () { dIn.value = p[ 1 ]; run(); } );
			box.querySelector( '#wc-dp' ).appendChild( b );
		} );
		function run() {
			var w = parseFloat( wIn.value ), d = parseFloat( dIn.value );
			if ( isNaN( w ) || w <= 0 ) { out.textContent = 'Enter a warp factor above 0.'; return; }
			var v1 = tng( w ), v2 = Math.pow( w, 3 );
			var txt = 'Current scale: ' + ( isFinite( v1 ) ? Math.round( v1 ).toLocaleString() + ' × c' : 'infinite' ) +
				'  |  Older scale: ' + Math.round( v2 ).toLocaleString() + ' × c';
			if ( !isNaN( d ) && d > 0 ) {
				txt += '\nTravel time for ' + d.toLocaleString() + ' ly: ' + fmtTime( d / v1 ) + ' (current scale)  |  ' + fmtTime( d / v2 ) + ' (older scale)';
				txt += '\nAt light speed: ' + fmtTime( d );
			}
			out.style.whiteSpace = 'pre-line';
			out.textContent = txt;
		}
		wIn.addEventListener( 'input', run ); dIn.addEventListener( 'input', run ); run();
	}

	/* ---------- Stardate converter (stardate 0 = start of 2323, 1000 per year) ---------- */
	function setupStardate() {
		var box = document.getElementById( 'sd-calc' );
		if ( !box || box.dataset.ready ) { return; }
		box.dataset.ready = '1';
		box.innerHTML = '<div class="row"><div><label for="sd-date">Earth date (UTC)</label><input id="sd-date" type="datetime-local" value="2442-05-07T12:00"></div>' +
			'<div><label for="sd-num">Stardate</label><input id="sd-num" type="number" step="0.01" placeholder="e.g. 119345.5"></div></div>' +
			'<div class="out" id="sd-out">Enter a date or a stardate.</div>';
		var dateIn = box.querySelector( '#sd-date' ), sdIn = box.querySelector( '#sd-num' ), out = box.querySelector( '#sd-out' );
		function yearFrac( dt ) {
			var y = dt.getUTCFullYear(), s = Date.UTC( y, 0, 1 ), e = Date.UTC( y + 1, 0, 1 );
			return y + ( dt.getTime() - s ) / ( e - s );
		}
		dateIn.addEventListener( 'input', function () {
			var v = dateIn.value; if ( !v ) { return; }
			var p = v.split( 'T' ), d = p[ 0 ].split( '-' ), t = ( p[ 1 ] || '12:00' ).split( ':' );
			var dt = new Date( Date.UTC( +d[ 0 ], +d[ 1 ] - 1, +d[ 2 ], +t[ 0 ], +t[ 1 ] ) );
			out.textContent = 'Stardate ' + ( ( yearFrac( dt ) - 2323 ) * 1000 ).toFixed( 2 );
		} );
		sdIn.addEventListener( 'input', function () {
			var s = parseFloat( sdIn.value ); if ( isNaN( s ) ) { return; }
			var yf = 2323 + s / 1000, y = Math.floor( yf ), st = Date.UTC( y, 0, 1 ), en = Date.UTC( y + 1, 0, 1 );
			out.textContent = 'Earth date ' + new Date( st + ( yf - y ) * ( en - st ) ).toISOString().slice( 0, 16 ).replace( 'T', ' ' ) + ' UTC';
		} );
	}

	mw.hook( 'wikipage.content' ).add( function ( $content ) {
		setupNotes();
		setupFilters( $content );
		setupWarp();
		setupStardate();
	} );
}() );
