function _isNativeReflectConstruct() {
    if ('undefined' == typeof Reflect || !Reflect['construct'])
        return !0x1;
    if (Reflect['construct']['sham'])
        return !0x1;
    if ('function' == typeof Proxy)
        return !0x0;
    try {
        return Date['prototype']['toString']['call'](Reflect['construct'](Date, [], function() {})), !0x0;
    } catch (_0x28d9e7) {
        return !0x1;
    }
}
gmodule['exports'] = _isNativeReflectConstruct;