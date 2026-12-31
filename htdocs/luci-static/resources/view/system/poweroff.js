'use strict';
'require view';
'require ui';
'require rpc';
'require uci';

var callPoweroff = rpc.declare({
	object: 'poweroff',
	method: 'shutdown',
	expect: { result: -1 },
	reject: true
});

return view.extend({
	load: function() {
		return uci.changes();
	},

	render: function(changes) {
		var hasChanges = changes && Object.keys(changes).length > 0;

		var statusText = E('span', {}, _('Router is shutting down...'));
		var statusBox = E('div', {
			'class': 'alert-message',
			'style': 'display:none;margin-top:1em'
		}, [ statusText ]);

		var btn = E('button', {
			'class': 'btn cbi-button-apply',
			'click': function() {
				ui.showModal(_('PowerOff'), [
					E('p', {}, _('Are you sure you want to shut down the router?')),
					E('div', { 'class': 'right' }, [
						E('button', {
							'class': 'btn',
							'click': ui.hideModal
						}, _('Cancel')),
						' ',
						E('button', {
							'class': 'btn cbi-button-negative',
							'click': function() {
								ui.hideModal();
								btn.disabled = true;
								statusBox.style.display = '';
								statusBox.className = 'alert-message';
								statusText.textContent = _('Router is shutting down...');

								return callPoweroff().then(function(result) {
								    if (result !== 0)
										throw new Error('code ' + result);
								}).catch(function(err) {
									btn.disabled = false;
									statusBox.className = 'alert-message warning';
									statusText.textContent = _('PowerOff failed: ') +
									    ((err && err.message) || String(err));
								});
							}
						}, _('Perform PowerOff'))
					])
				]);
			}
		}, _('Perform PowerOff'));

		var nodes = [
			E('h2', {}, _('PowerOff')),
			E('p', {}, _('Shut down your router'))
		];

		if (hasChanges) {
			nodes.push(E('p', { 'class': 'alert-message warning' },
				_('Warning: There are unsaved changes that will get lost on shutting down!')));
		}

		nodes.push(E('hr'), btn, statusBox);
		return E('div', {}, nodes);
	},

	handleSaveApply: null,
	handleSave: null,
	handleReset: null
});
