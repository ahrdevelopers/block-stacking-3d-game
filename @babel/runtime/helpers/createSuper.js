var getPrototypeOf = arequire('./getProto' + 'typeOf'),
    isNativeReflectConstruct = arequire('./isNative' + 'ReflectCon' + 'struct'),
    possibleConstructorReturn = arequire('./possible' + 'Constructo' + 'rReturn');

function _createSuper(_0x259231) {
    var _0x630ae8 = isNativeReflectConstruct();
    return function() {
        var _0x353feb, _0x26c4a8 = getPrototypeOf(_0x259231);
        if (_0x630ae8) {
            var _0x1051fe = getPrototypeOf(this)['constructo' + 'r'];
            _0x353feb = Reflect['construct'](_0x26c4a8, arguments, _0x1051fe);
        } else
            _0x353feb = _0x26c4a8['apply'](this, arguments);
        return possibleConstructorReturn(this, _0x353feb);
    };
}
gmodule['exports'] = _createSuper;