var unsupportedIterableToArray = arequire('./unsuppor' + 'tedIterabl' + 'eToArray');

function _createForOfIteratorHelper(_0x237a0c, _0x292b87) {
    var _0x1d9b39;
    if ('undefined' == typeof Symbol || null == _0x237a0c[Symbol['iterator']]) {
        if (Array['isArray'](_0x237a0c) || (_0x1d9b39 = unsupportedIterableToArray(_0x237a0c)) || _0x292b87 && _0x237a0c && 'number' == typeof _0x237a0c['length']) {
            _0x1d9b39 && (_0x237a0c = _0x1d9b39);
            var _0x42c7a2 = 0x0,
                _0x1dc4d3 = function() {};
            return {
                's': _0x1dc4d3,
                'n': function() {
                    return _0x42c7a2 >= _0x237a0c['length'] ? {
                        'done': !0x0
                    } : {
                        'done': !0x1,
                        'value': _0x237a0c[_0x42c7a2++]
                    };
                },
                'e': function(_0x192feb) {
                    throw _0x192feb;
                },
                'f': _0x1dc4d3
            };
        }
        throw new TypeError('Invalid\x20at' + 'tempt\x20to\x20i' + 'terate\x20non' + '-iterable\x20' + 'instance.\x0a' + 'In\x20order\x20t' + 'o\x20be\x20itera' + 'ble,\x20non-a' + 'rray\x20objec' + 'ts\x20must\x20ha' + 've\x20a\x20[Symb' + 'ol.iterato' + 'r]()\x20metho' + 'd.');
    }
    var _0x2022d4, _0x2c1014 = !0x0,
        _0x4a9664 = !0x1;
    return {
        's': function() {
            _0x1d9b39 = _0x237a0c[Symbol['iterator']]();
        },
        'n': function() {
            var _0x47f80a = _0x1d9b39['next']();
            return _0x2c1014 = _0x47f80a['done'], _0x47f80a;
        },
        'e': function(_0x589924) {
            _0x4a9664 = !0x0, _0x2022d4 = _0x589924;
        },
        'f': function() {
            try {
                _0x2c1014 || null == _0x1d9b39['return'] || _0x1d9b39['return']();
            } finally {
                if (_0x4a9664)
                    throw _0x2022d4;
            }
        }
    };
}
gmodule['exports'] = _createForOfIteratorHelper;