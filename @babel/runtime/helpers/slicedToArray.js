var arrayWithHoles = arequire('./arrayWit' + 'hHoles'),
    iterableToArrayLimit = arequire('./iterable' + 'ToArrayLim' + 'it'),
    unsupportedIterableToArray = arequire('./unsuppor' + 'tedIterabl' + 'eToArray'),
    nonIterableRest = arequire('./nonItera' + 'bleRest');

function _slicedToArray(_0x20d80f, _0x33328a) {
    return arrayWithHoles(_0x20d80f) || iterableToArrayLimit(_0x20d80f, _0x33328a) || unsupportedIterableToArray(_0x20d80f, _0x33328a) || nonIterableRest();
}
gmodule['exports'] = _slicedToArray;