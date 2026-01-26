var arrayLikeToArray = arequire('./arrayLik' + 'eToArray');

function _unsupportedIterableToArray(_0x481cec, _0x579dc0) {
    if (_0x481cec) {
        if ('string' == typeof _0x481cec)
            return arrayLikeToArray(_0x481cec, _0x579dc0);
        var _0x68a82f = Object['prototype']['toString']['call'](_0x481cec)['slice'](0x8, -0x1);
        return 'Object' === _0x68a82f && _0x481cec['constructo' + 'r'] && (_0x68a82f = _0x481cec['constructo' + 'r']['name']), 'Map' === _0x68a82f || 'Set' === _0x68a82f ? Array['from'](_0x481cec) : 'Arguments' === _0x68a82f || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/ ['test'](_0x68a82f) ? arrayLikeToArray(_0x481cec, _0x579dc0) : void 0x0;
    }
}
gmodule['exports'] = _unsupportedIterableToArray;