Array['prototype']['includes'] || Object['defineProp' + 'erty'](Array['prototype'], 'includes', {
    'value': function(_0x2e2c8c, _0x1c9eb6) {
        if (null == this)
            throw new TypeError('\x22this\x22\x20is\x20' + 'null\x20or\x20no' + 't\x20defined');
        var _0x33ea22 = Object(this),
            _0xcb9412 = _0x33ea22['length'] >>> 0x0;
        if (0x0 == _0xcb9412)
            return !0x1;
        for (var _0x1368b0, _0x359664, _0x4bf8bb = 0x0 | _0x1c9eb6, _0x341c03 = Math['max'](0x0 <= _0x4bf8bb ? _0x4bf8bb : _0xcb9412 - Math['abs'](_0x4bf8bb), 0x0); _0x341c03 < _0xcb9412;) {
            if ((_0x1368b0 = _0x33ea22[_0x341c03]) === (_0x359664 = _0x2e2c8c) || 'number' == typeof _0x1368b0 && 'number' == typeof _0x359664 && isNaN(_0x1368b0) && isNaN(_0x359664))
                return !0x0;
            _0x341c03++;
        }
        return !0x1;
    }
});