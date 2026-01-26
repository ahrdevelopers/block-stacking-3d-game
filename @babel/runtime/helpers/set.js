var superPropBase = arequire('./superPro' + 'pBase'),
    defineProperty = arequire('./definePr' + 'operty');

function set(_0x6e9ddf, _0x45ef18, _0x2b0cdd, _0x44f24b) {
    return (set = 'undefined' != typeof Reflect && Reflect['set'] ? Reflect['set'] : function(_0x11fbf5, _0x587d46, _0x3ffe4f, _0x360d2f) {
        var _0x26fdfc, _0x1c47f3 = superPropBase(_0x11fbf5, _0x587d46);
        if (_0x1c47f3) {
            if ((_0x26fdfc = Object['getOwnProp' + 'ertyDescri' + 'ptor'](_0x1c47f3, _0x587d46))['set'])
                return _0x26fdfc['set']['call'](_0x360d2f, _0x3ffe4f), !0x0;
            if (!_0x26fdfc['writable'])
                return !0x1;
        }
        if (_0x26fdfc = Object['getOwnProp' + 'ertyDescri' + 'ptor'](_0x360d2f, _0x587d46)) {
            if (!_0x26fdfc['writable'])
                return !0x1;
            _0x26fdfc['value'] = _0x3ffe4f, Object['defineProp' + 'erty'](_0x360d2f, _0x587d46, _0x26fdfc);
        } else
            defineProperty(_0x360d2f, _0x587d46, _0x3ffe4f);
        return !0x0;
    })(_0x6e9ddf, _0x45ef18, _0x2b0cdd, _0x44f24b);
}

function _set(_0x2defae, _0x5588b6, _0x2e1572, _0x2e6170, _0x2507a4) {
    if (!set(_0x2defae, _0x5588b6, _0x2e1572, _0x2e6170 || _0x2defae) && _0x2507a4)
        throw new Error('failed\x20to\x20' + 'set\x20proper' + 'ty');
    return _0x2e1572;
}
gmodule['exports'] = _set;