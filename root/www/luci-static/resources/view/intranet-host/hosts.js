'use strict';
'require view';
'require form';
'require uci';

return view.extend({
  load: function() {
    return uci.load('intranet_host');
  },

  render: function() {
    var m, s, t, o;

    m = new form.Map('intranet_host', _('Intranet Hosts'),
      _('Manage intranet host entries and generate a hosts file for dnsmasq (optional).')
    );

    s = m.section(form.TypedSection, 'intranet_host', _('General'));
    s.anonymous = true;

    o = s.option(form.Flag, 'enabled', _('Enable'));
    o.default = '0';

    o = s.option(form.Flag, 'apply_to_dnsmasq', _('Reload dnsmasq after generate'));
    o.default = '0';

    o = s.option(form.Value, 'output_file', _('Generated hosts file path'));
    o.placeholder = '/tmp/hosts/intranet_host.hosts';

    t = m.section(form.GridSection, 'host', _('Host entries'));
    t.anonymous = true;
    t.addremove = true;

    o = t.option(form.Flag, 'enabled', _('Enabled'));
    o.default = '1';

    o = t.option(form.Value, 'name', _('Hostname'));
    o.datatype = 'hostname';
    o.placeholder = 'nas';

    o = t.option(form.Value, 'mac', _('MAC'));
    o.datatype = 'macaddr';
    o.placeholder = 'AA:BB:CC:DD:EE:FF';

    o = t.option(form.Value, 'ip', _('IPv4'));
    o.datatype = 'ip4addr';
    o.placeholder = '192.168.1.10';

    o = t.option(form.Value, 'note', _('Note'));
    o.placeholder = 'optional';

    return m.render();
  }
});

