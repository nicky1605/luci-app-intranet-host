'use strict';
'require view';
'require form';
'require uci';

return view.extend({
  load: function() {
    return uci.load('intranet_host');
  },

  render: function() {
    var m, s, t;

    m = new form.Map('intranet_host', _('Intranet Hosts'),
      _('Manage static intranet host records (name / MAC / IP) and optionally export to dnsmasq addnhosts.')
    );

    s = m.section(form.TypedSection, 'intranet_host', _('General'));
    s.anonymous = true;

    s.option(form.Flag, 'enabled', _('Enable'));
    s.option(form.Flag, 'apply_to_dnsmasq', _('Apply to dnsmasq (addnhosts)'));
    s.option(form.Value, 'output_file', _('Generated hosts file path'))
      .depends('apply_to_dnsmasq', '1');

    t = m.section(form.GridSection, 'host', _('Host entries'));
    t.anonymous = true;
    t.addremove = true;

    var o;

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

