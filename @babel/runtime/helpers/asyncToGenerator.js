function asyncGeneratorStep(_0x52c479, _0x14e8c9, _0x49ba23, _0x4fda51, _0x7d215a, _0x30fcb2, _0xe68729) {
    try {
        var _0x30446e = _0x52c479[_0x30fcb2](_0xe68729),
            _0x57339f = _0x30446e['value'];
    } catch (_0x11bbdf) {
        return void _0x49ba23(_0x11bbdf);
    }
    _0x30446e['done'] ? _0x14e8c9(_0x57339f) : Promise['resolve'](_0x57339f)['then'](_0x4fda51, _0x7d215a);
}

function _asyncToGenerator(_0x3f2b34) {
    return function() {
        var _0x2b6adc = this,
            _0xc7284f = arguments;
        return new Promise(function(_0x39f3d4, _0x185fa0) {
            var _0xa07c66 = _0x3f2b34['apply'](_0x2b6adc, _0xc7284f);

            function _0x20f55b(_0x512663) {
                asyncGeneratorStep(_0xa07c66, _0x39f3d4, _0x185fa0, _0x20f55b, _0x206702, 'next', _0x512663);
            }

            function _0x206702(_0x58ea6a) {
                asyncGeneratorStep(_0xa07c66, _0x39f3d4, _0x185fa0, _0x20f55b, _0x206702, 'throw', _0x58ea6a);
            }
            _0x20f55b(void 0x0);
        });
    };
}
gmodule['exports'] = _asyncToGenerator;