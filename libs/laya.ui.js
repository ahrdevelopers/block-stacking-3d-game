var _createForOfIteratorHelper2 = arequire('../@babel/' + 'runtime/he' + 'lpers/crea' + 'teForOfIte' + 'ratorHelpe' + 'r'),
    _assertThisInitialized2 = arequire('../@babel/' + 'runtime/he' + 'lpers/asse' + 'rtThisInit' + 'ialized'),
    _set2 = arequire('../@babel/' + 'runtime/he' + 'lpers/set'),
    _createClass2 = arequire('../@babel/' + 'runtime/he' + 'lpers/crea' + 'teClass'),
    _get2 = arequire('../@babel/' + 'runtime/he' + 'lpers/get'),
    _getPrototypeOf2 = arequire('../@babel/' + 'runtime/he' + 'lpers/getP' + 'rototypeOf'),
    _inherits2 = arequire('../@babel/' + 'runtime/he' + 'lpers/inhe' + 'rits'),
    _createSuper2 = arequire('../@babel/' + 'runtime/he' + 'lpers/crea' + 'teSuper'),
    _classCallCheck2 = arequire('../@babel/' + 'runtime/he' + 'lpers/clas' + 'sCallCheck');
! function(_0x7c9592, _0x421051) {
    'use strict';
    var _0x434987 = function _0x12c6a8() {
        _classCallCheck2(this, _0x12c6a8);
    };
    _0x434987['touchScrol' + 'lEnable'] = !0x0, _0x434987['mouseWheel' + 'Enable'] = !0x0, _0x434987['showButton' + 's'] = !0x0, _0x434987['popupBgCol' + 'or'] = '#000000', _0x434987['popupBgAlp' + 'ha'] = 0.5, _0x434987['closeDialo' + 'gOnSide'] = !0x0, window['UIConfig'] = _0x434987;
    var _0x557f21 = function _0x572d36() {
        _classCallCheck2(this, _0x572d36);
    };
    _0x557f21['defaultSiz' + 'eGrid'] = [
        0x4,
        0x4,
        0x4,
        0x4,
        0x0
    ], _0x557f21['labelColor'] = '#000000', _0x557f21['labelPaddi' + 'ng'] = [
        0x2,
        0x2,
        0x2,
        0x2
    ], _0x557f21['inputLabel' + 'Padding'] = [
        0x1,
        0x1,
        0x1,
        0x3
    ], _0x557f21['buttonStat' + 'eNum'] = 0x3, _0x557f21['buttonLabe' + 'lColors'] = [
        '#32556b',
        '#32cc6b',
        '#ff0000',
        '#C0C0C0'
    ], _0x557f21['comboBoxIt' + 'emColors'] = [
        '#5e95b6',
        '#ffffff',
        '#000000',
        '#8fa4b1',
        '#ffffff'
    ], _0x557f21['scrollBarM' + 'inNum'] = 0xf, _0x557f21['scrollBarD' + 'elayTime'] = 0x1f4;
    var _0x101929 = function(_0x5621b2) {
        _inherits2(_0xeba064, _0x5621b2);
        var _0x12e529 = _createSuper2(_0xeba064);

        function _0xeba064() {
            var _0x14eab8;
            return _classCallCheck2(this, _0xeba064), (_0x14eab8 = _0x12e529['apply'](this, arguments), _0x14eab8['autoCacheC' + 'md'] = !0x0, _0x14eab8['_width'] = 0x0, _0x14eab8['_height'] = 0x0, _0x14eab8['uv'] = null), _0x14eab8;
        }
        return _createClass2(_0xeba064, [{
                'key': 'destroy',
                'value': function _0x317580() {
                    _get2(_getPrototypeOf2(_0xeba064['prototype']), 'destroy', this)['call'](this), this['_source'] = null, this['_sizeGrid'] = null, this['_offset'] = null;
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x3dd0d2() {
                    return this['_sizeGrid'];
                },
                'set': function _0x1a2623(_0x2cbd77) {
                    this['_sizeGrid'] = _0x2cbd77['map'](function(_0x40ec2b) {
                        return +_0x40ec2b;
                    }), this['_setChange' + 'd']();
                }
            },
            {
                'key': 'width',
                'get': function _0xff781b() {
                    return this['_width'] ? this['_width'] : this['_source'] ? this['_source']['sourceWidt' + 'h'] : 0x0;
                },
                'set': function _0x4965b4(_0x3e71a0) {
                    this['_width'] != _0x3e71a0 && (this['_width'] = _0x3e71a0, this['_setChange' + 'd']());
                }
            },
            {
                'key': 'height',
                'get': function _0x41147b() {
                    return this['_height'] ? this['_height'] : this['_source'] ? this['_source']['sourceHeig' + 'ht'] : 0x0;
                },
                'set': function _0x3e231c(_0x416235) {
                    this['_height'] != _0x416235 && (this['_height'] = _0x416235, this['_setChange' + 'd']());
                }
            },
            {
                'key': 'source',
                'get': function _0x1dc216() {
                    return this['_source'];
                },
                'set': function _0x10533e(_0x5292ff) {
                    _0x5292ff ? (this['_source'] = _0x5292ff, this['_setChange' + 'd']()) : (this['_source'] = null, this['clear']());
                }
            },
            {
                'key': '_setChange' + 'd',
                'value': function _0x230cd7() {
                    this['_isChanged'] || (this['_isChanged'] = !0x0, _0x421051['ILaya']['timer']['callLater'](this, this['changeSour' + 'ce']));
                }
            },
            {
                'key': 'changeSour' + 'ce',
                'value': function _0x359d31() {
                    this['_isChanged'] = !0x1;
                    var _0x352db5 = this['_source'];
                    if (_0x352db5 && _0x352db5['bitmap']) {
                        var _0x50d30b = this['width'],
                            _0x20dfde = this['height'],
                            _0x577ca8 = this['_sizeGrid'],
                            _0x3894ab = _0x352db5['sourceWidt' + 'h'],
                            _0x2def61 = _0x352db5['sourceHeig' + 'ht'];
                        if (_0x577ca8 && (_0x3894ab !== _0x50d30b || _0x2def61 !== _0x20dfde))
                            return this['clear'](), this['draw9Grid'](_0x352db5, 0x0, 0x0, _0x50d30b, _0x20dfde, _0x577ca8), void this['_repaint']();
                        this['clear'](), this['drawTextur' + 'e'](_0x352db5, this['_offset'] ? this['_offset'][0x0] : 0x0, this['_offset'] ? this['_offset'][0x1] : 0x0, _0x50d30b, _0x20dfde, null, 0x1, null, null, this['uv']), this['_repaint']();
                    }
                }
            },
            {
                'key': 'drawBitmap',
                'value': function _0x23dd08(_0x506fbd, _0x36ae24, _0x4b6ce3, _0x458880) {
                    var _0x8dd968 = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : 0x0,
                        _0x2661f2 = arguments['length'] > 0x5 && arguments[0x5] !== undefined ? arguments[0x5] : 0x0;
                    _0x8dd968 < 0.1 || _0x2661f2 < 0.1 || (!_0x506fbd || _0x36ae24['width'] == _0x8dd968 && _0x36ae24['height'] == _0x2661f2 ? this['drawImage'](_0x36ae24, _0x4b6ce3, _0x458880, _0x8dd968, _0x2661f2) : this['fillTextur' + 'e'](_0x36ae24, _0x4b6ce3, _0x458880, _0x8dd968, _0x2661f2));
                }
            }
        ], [{
            'key': 'getTexture',
            'value': function _0x5d2dca(_0x862906, _0x1851ed, _0xb03b77, _0xd962dd, _0x409b1c) {
                var _0x3cd285;
                return _0xd962dd <= 0x0 && (_0xd962dd = 0x1), _0x409b1c <= 0x0 && (_0x409b1c = 0x1), _0x862906['$_GID'] || (_0x862906['$_GID'] = _0x421051['Utils']['getGID']()), _0x3cd285 && _0x3cd285['_getSource']() || (_0x3cd285 = _0x421051['Texture']['createFrom' + 'Texture'](_0x862906, _0x1851ed, _0xb03b77, _0xd962dd, _0x409b1c)), _0x3cd285;
            }
        }]), _0xeba064;
    }(_0x421051['Graphics']);
    _0x421051['ClassUtils']['regClass']('laya.ui.Au' + 'toBitmap', _0x101929), _0x421051['ClassUtils']['regClass']('Laya.AutoB' + 'itmap', _0x101929);
    var _0x4819db = function(_0x3d576f) {
        _inherits2(_0x57df50, _0x3d576f);
        var _0xb6e71c = _createSuper2(_0x57df50);

        function _0x57df50() {
            var _0x546818;
            return _classCallCheck2(this, _0x57df50), (_0x546818 = _0xb6e71c['apply'](this, arguments), _0x546818['_top'] = NaN, _0x546818['_bottom'] = NaN, _0x546818['_left'] = NaN, _0x546818['_right'] = NaN, _0x546818['_centerX'] = NaN, _0x546818['_centerY'] = NaN), _0x546818;
        }
        return _createClass2(_0x57df50, [{
                'key': 'onReset',
                'value': function _0x4f5250() {
                    this['_top'] = this['_bottom'] = this['_left'] = this['_right'] = this['_centerX'] = this['_centerY'] = NaN;
                }
            },
            {
                'key': '_onEnable',
                'value': function _0x73b02a() {
                    this['owner']['parent'] ? this['_onAdded']() : this['owner']['once'](_0x421051['Event']['ADDED'], this, this['_onAdded']);
                }
            },
            {
                'key': '_onDisable',
                'value': function _0x2c470b() {
                    this['owner']['off'](_0x421051['Event']['ADDED'], this, this['_onAdded']), this['owner']['parent'] && this['owner']['parent']['off'](_0x421051['Event']['RESIZE'], this, this['_onParentR' + 'esize']);
                }
            },
            {
                'key': '_onAdded',
                'value': function _0x4910e3() {
                    this['owner']['parent'] && this['owner']['parent']['on'](_0x421051['Event']['RESIZE'], this, this['_onParentR' + 'esize']), this['resetLayou' + 'tX'](), this['resetLayou' + 'tY']();
                }
            },
            {
                'key': '_onParentR' + 'esize',
                'value': function _0xa960a6() {
                    var _0x265c60 = this['resetLayou' + 'tX'](),
                        _0x9c8223 = this['resetLayou' + 'tY']();
                    (_0x265c60 || _0x9c8223) && this['owner']['event'](_0x421051['Event']['RESIZE']);
                }
            },
            {
                'key': 'resetLayou' + 'tX',
                'value': function _0x452806() {
                    var _0x4d55ed = this['owner'];
                    if (!_0x4d55ed)
                        return !0x1;
                    var _0x4debc2 = _0x4d55ed['parent'];
                    if (_0x4debc2) {
                        if (isNaN(this['centerX'])) {
                            if (isNaN(this['left']))
                                isNaN(this['right']) || (_0x4d55ed['x'] = Math['round'](_0x4debc2['width'] - _0x4d55ed['displayWid' + 'th'] - this['right'] + _0x4d55ed['pivotX'] * _0x4d55ed['scaleX']));
                            else {
                                if (_0x4d55ed['x'] = Math['round'](this['left'] + _0x4d55ed['pivotX'] * _0x4d55ed['scaleX']), !isNaN(this['right'])) {
                                    var _0x271e3e = (_0x4debc2['_width'] - this['left'] - this['right']) / (_0x4d55ed['scaleX'] || 0.01);
                                    if (_0x271e3e != _0x4d55ed['width'])
                                        return _0x4d55ed['width'] = _0x271e3e, !0x0;
                                }
                            }
                        } else
                            _0x4d55ed['x'] = Math['round'](0.5 * (_0x4debc2['width'] - _0x4d55ed['displayWid' + 'th']) + this['centerX'] + _0x4d55ed['pivotX'] * _0x4d55ed['scaleX']);
                    }
                    return !0x1;
                }
            },
            {
                'key': 'resetLayou' + 'tY',
                'value': function _0xab3210() {
                    var _0x462536 = this['owner'];
                    if (!_0x462536)
                        return !0x1;
                    var _0x40456 = _0x462536['parent'];
                    if (_0x40456) {
                        if (isNaN(this['centerY'])) {
                            if (isNaN(this['top']))
                                isNaN(this['bottom']) || (_0x462536['y'] = Math['round'](_0x40456['height'] - _0x462536['displayHei' + 'ght'] - this['bottom'] + _0x462536['pivotY'] * _0x462536['scaleY']));
                            else {
                                if (_0x462536['y'] = Math['round'](this['top'] + _0x462536['pivotY'] * _0x462536['scaleY']), !isNaN(this['bottom'])) {
                                    var _0x11f54e = (_0x40456['_height'] - this['top'] - this['bottom']) / (_0x462536['scaleY'] || 0.01);
                                    if (_0x11f54e != _0x462536['height'])
                                        return _0x462536['height'] = _0x11f54e, !0x0;
                                }
                            }
                        } else
                            _0x462536['y'] = Math['round'](0.5 * (_0x40456['height'] - _0x462536['displayHei' + 'ght']) + this['centerY'] + _0x462536['pivotY'] * _0x462536['scaleY']);
                    }
                    return !0x1;
                }
            },
            {
                'key': 'resetLayou' + 't',
                'value': function _0x2c8b0f() {
                    this['owner'] && (this['resetLayou' + 'tX'](), this['resetLayou' + 'tY']());
                }
            },
            {
                'key': 'top',
                'get': function _0x51bc40() {
                    return this['_top'];
                },
                'set': function _0x5e8cf0(_0x53b3bc) {
                    this['_top'] != _0x53b3bc && (this['_top'] = _0x53b3bc, this['resetLayou' + 'tY']());
                }
            },
            {
                'key': 'bottom',
                'get': function _0x6e3d20() {
                    return this['_bottom'];
                },
                'set': function _0x5847b5(_0x8bef4d) {
                    this['_bottom'] != _0x8bef4d && (this['_bottom'] = _0x8bef4d, this['resetLayou' + 'tY']());
                }
            },
            {
                'key': 'left',
                'get': function _0x1e32a8() {
                    return this['_left'];
                },
                'set': function _0x21893b(_0x702194) {
                    this['_left'] != _0x702194 && (this['_left'] = _0x702194, this['resetLayou' + 'tX']());
                }
            },
            {
                'key': 'right',
                'get': function _0x352252() {
                    return this['_right'];
                },
                'set': function _0x561d4c(_0x479e48) {
                    this['_right'] != _0x479e48 && (this['_right'] = _0x479e48, this['resetLayou' + 'tX']());
                }
            },
            {
                'key': 'centerX',
                'get': function _0x2b75ba() {
                    return this['_centerX'];
                },
                'set': function _0x13b5f6(_0x9e14e5) {
                    this['_centerX'] != _0x9e14e5 && (this['_centerX'] = _0x9e14e5, this['resetLayou' + 'tX']());
                }
            },
            {
                'key': 'centerY',
                'get': function _0x1f4123() {
                    return this['_centerY'];
                },
                'set': function _0x3cfbd2(_0x168c3c) {
                    this['_centerY'] != _0x168c3c && (this['_centerY'] = _0x168c3c, this['resetLayou' + 'tY']());
                }
            }
        ]), _0x57df50;
    }(_0x421051['Component']);
    _0x4819db['EMPTY'] = null, _0x421051['ILaya']['regClass'](_0x4819db), _0x4819db['EMPTY'] = new _0x4819db(), _0x421051['ClassUtils']['regClass']('laya.ui.Wi' + 'dget', _0x4819db), _0x421051['ClassUtils']['regClass']('Laya.Widge' + 't', _0x4819db);
    var _0xc45ef6 = function(_0x52740c) {
        _inherits2(_0x37b6a5, _0x52740c);
        var _0x540a36 = _createSuper2(_0x37b6a5);

        function _0x37b6a5() {
            return _classCallCheck2(this, _0x37b6a5), _0x540a36['apply'](this, arguments);
        }
        return _0x37b6a5;
    }(_0x421051['Event']);
    _0xc45ef6['SHOW_TIP'] = 'showtip', _0xc45ef6['HIDE_TIP'] = 'hidetip', _0x421051['ILaya']['regClass'](_0xc45ef6), _0x421051['ClassUtils']['regClass']('laya.ui.UI' + 'Event', _0xc45ef6), _0x421051['ClassUtils']['regClass']('Laya.UIEve' + 'nt', _0xc45ef6);
    var _0x272176 = function() {
        function _0x4ab4e3() {
            _classCallCheck2(this, _0x4ab4e3);
        }
        return _createClass2(_0x4ab4e3, null, [{
                'key': 'fillArray',
                'value': function _0x2cbb28(_0x194f88, _0x5b5525) {
                    var _0x3c4fb1 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : null,
                        _0x5b077f = _0x194f88['concat']();
                    if (_0x5b5525)
                        for (var _0x218a9c = _0x5b5525['split'](','), _0x4527f5 = 0x0, _0x47b873 = Math['min'](_0x5b077f['length'], _0x218a9c['length']); _0x4527f5 < _0x47b873; _0x4527f5++) {
                            var _0x1e7bc1 = _0x218a9c[_0x4527f5];
                            _0x5b077f[_0x4527f5] = 'true' == _0x1e7bc1 || 'false' != _0x1e7bc1 && _0x1e7bc1, null != _0x3c4fb1 && (_0x5b077f[_0x4527f5] = _0x3c4fb1(_0x1e7bc1));
                        }
                    return _0x5b077f;
                }
            },
            {
                'key': 'toColor',
                'value': function _0x111299(_0x528861) {
                    return _0x421051['Utils']['toHexColor'](_0x528861);
                }
            },
            {
                'key': 'gray',
                'value': function _0x2f9623(_0x316615) {
                    var _0x4a0408 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x0;
                    _0x4a0408 ? _0x4ab4e3['addFilter'](_0x316615, _0x4ab4e3['grayFilter']) : _0x4ab4e3['clearFilte' + 'r'](_0x316615, _0x421051['ColorFilte' + 'r']);
                }
            },
            {
                'key': 'addFilter',
                'value': function _0xb44e74(_0x458497, _0x35a82d) {
                    var _0x116ce0 = _0x458497['filters'] || [];
                    _0x116ce0['push'](_0x35a82d), _0x458497['filters'] = _0x116ce0;
                }
            },
            {
                'key': 'clearFilte' + 'r',
                'value': function _0x2b0979(_0x1a86f4, _0x4aad04) {
                    var _0x2ff455 = _0x1a86f4['filters'];
                    if (null != _0x2ff455 && _0x2ff455['length'] > 0x0) {
                        for (var _0x3f70a5 = _0x2ff455['length'] - 0x1; _0x3f70a5 > -0x1; _0x3f70a5--) {
                            _0x2ff455[_0x3f70a5] instanceof _0x4aad04 && _0x2ff455['splice'](_0x3f70a5, 0x1);
                        }
                        _0x1a86f4['filters'] = _0x2ff455;
                    }
                }
            },
            {
                'key': '_getReplac' + 'eStr',
                'value': function _0x2f8cb2(_0x38d4a3) {
                    return _0x4ab4e3['escapeSequ' + 'ence'][_0x38d4a3];
                }
            },
            {
                'key': 'adptString',
                'value': function _0x4212a7(_0x391938) {
                    return _0x391938['replace'](/\\(\w)/g, _0x4ab4e3['_getReplac' + 'eStr']);
                }
            },
            {
                'key': 'getBindFun',
                'value': function _0x4c17da(_0x38505f) {
                    _0x4ab4e3['_funMap'] || (_0x4ab4e3['_funMap'] = new _0x421051['WeakObject']());
                    var _0x570760 = _0x4ab4e3['_funMap']['get'](_0x38505f);
                    if (null == _0x570760) {
                        var _0x19b267 = '\x22' + _0x38505f + '\x22',
                            _0x864a12 = '(function(' + 'data){if(d' + 'ata==null)' + 'return;wit' + 'h(data){tr' + 'y{\x0areturn\x20' + (_0x19b267 = _0x19b267['replace'](/^"\${|}"$/g, '')['replace'](/\${/g, '\x22+')['replace'](/}/g, '+\x22')) + ('\x0a}catch(e)' + '{}}})');
                        _0x570760 = window['Laya']['_runScript'](_0x864a12), _0x4ab4e3['_funMap']['set'](_0x38505f, _0x570760);
                    }
                    return _0x570760;
                }
            }
        ]), _0x4ab4e3;
    }();
    _0x272176['grayFilter'] = new _0x421051['ColorFilte' + 'r']([
        0.3086,
        0.6094,
        0.082,
        0x0,
        0x0,
        0.3086,
        0.6094,
        0.082,
        0x0,
        0x0,
        0.3086,
        0.6094,
        0.082,
        0x0,
        0x0,
        0x0,
        0x0,
        0x0,
        0x1,
        0x0
    ]), _0x272176['escapeSequ' + 'ence'] = {
        '\x5cn': '\x0a',
        '\x5ct': '\x09'
    }, _0x272176['_funMap'] = null, _0x421051['ClassUtils']['regClass']('laya.ui.UI' + 'Utils', _0x272176), _0x421051['ClassUtils']['regClass']('Laya.UIUti' + 'ls', _0x272176);
    var _0xb85ca9 = function(_0x219e26) {
        _inherits2(_0x1dd27e, _0x219e26);
        var _0x2a0336 = _createSuper2(_0x1dd27e);

        function _0x1dd27e() {
            var _0x1ea019, _0x4329ce = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
            return _classCallCheck2(this, _0x1dd27e), (_0x1ea019 = _0x2a0336['call'](this), _0x1ea019['_anchorX'] = NaN, _0x1ea019['_anchorY'] = NaN, _0x1ea019['_widget'] = _0x4819db['EMPTY'], _0x4329ce && (_0x1ea019['preinitial' + 'ize'](), _0x1ea019['createChil' + 'dren'](), _0x1ea019['initialize']())), _0x1ea019;
        }
        return _createClass2(_0x1dd27e, [{
                'key': 'destroy',
                'value': function _0x39c7f5() {
                    var _0x1b1994 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'destroy', this)['call'](this, _0x1b1994), this['_dataSourc' + 'e'] = null, this['_tag'] = null, this['_toolTip'] = null;
                }
            },
            {
                'key': 'preinitial' + 'ize',
                'value': function _0x31e855() {}
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x363083() {}
            },
            {
                'key': 'initialize',
                'value': function _0x2c0ef2() {}
            },
            {
                'key': 'width',
                'get': function _0x2398fa() {
                    return this['get_width']();
                },
                'set': function _0x3968d6(_0xe8383e) {
                    this['set_width'](_0xe8383e);
                }
            },
            {
                'key': 'get_width',
                'value': function _0x593ac2() {
                    return this['_width'] ? this['_width'] : this['measureWid' + 'th']();
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x2266f5() {
                    var _0x3d124b = 0x0;
                    this['commitMeas' + 'ure']();
                    for (var _0x196e7e = this['numChildre' + 'n'] - 0x1; _0x196e7e > -0x1; _0x196e7e--) {
                        var _0x53a2e7 = this['getChildAt'](_0x196e7e);
                        _0x53a2e7['_visible'] && (_0x3d124b = Math['max'](_0x53a2e7['_x'] + _0x53a2e7['width'] * _0x53a2e7['scaleX'], _0x3d124b));
                    }
                    return _0x3d124b;
                }
            },
            {
                'key': 'commitMeas' + 'ure',
                'value': function _0xc72572() {}
            },
            {
                'key': 'height',
                'get': function _0x44a606() {
                    return this['get_height']();
                },
                'set': function _0x3efed8(_0x43181c) {
                    this['set_height'](_0x43181c);
                }
            },
            {
                'key': 'get_height',
                'value': function _0x589e03() {
                    return this['_height'] ? this['_height'] : this['measureHei' + 'ght']();
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x3c4b9e() {
                    var _0x311876 = 0x0;
                    this['commitMeas' + 'ure']();
                    for (var _0x7c30a = this['numChildre' + 'n'] - 0x1; _0x7c30a > -0x1; _0x7c30a--) {
                        var _0x12f26a = this['getChildAt'](_0x7c30a);
                        _0x12f26a['_visible'] && (_0x311876 = Math['max'](_0x12f26a['_y'] + _0x12f26a['height'] * _0x12f26a['scaleY'], _0x311876));
                    }
                    return _0x311876;
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x19c6bc() {
                    return this['get_dataSo' + 'urce']();
                },
                'set': function _0x4cfa6f(_0x400563) {
                    this['set_dataSo' + 'urce'](_0x400563);
                }
            },
            {
                'key': 'get_dataSo' + 'urce',
                'value': function _0x2370d9() {
                    return this['_dataSourc' + 'e'];
                }
            },
            {
                'key': 'set_dataSo' + 'urce',
                'value': function _0x12a028(_0x208f1d) {
                    for (var _0xb9c5fb in (this['_dataSourc' + 'e'] = _0x208f1d, this['_dataSourc' + 'e'])) {
                        _0xb9c5fb in this && 'function' != typeof this[_0xb9c5fb] && (this[_0xb9c5fb] = this['_dataSourc' + 'e'][_0xb9c5fb]);
                    }
                }
            },
            {
                'key': 'top',
                'get': function _0x1d30a5() {
                    return this['get_top']();
                },
                'set': function _0x33b474(_0x104180) {
                    this['set_top'](_0x104180);
                }
            },
            {
                'key': 'get_top',
                'value': function _0x208edb() {
                    return this['_widget']['top'];
                }
            },
            {
                'key': 'set_top',
                'value': function _0x1e7288(_0xed4e9c) {
                    _0xed4e9c != this['_widget']['top'] && (this['_getWidget']()['top'] = _0xed4e9c);
                }
            },
            {
                'key': 'bottom',
                'get': function _0x23af79() {
                    return this['get_bottom']();
                },
                'set': function _0x63270e(_0xdcca66) {
                    this['set_bottom'](_0xdcca66);
                }
            },
            {
                'key': 'get_bottom',
                'value': function _0x48eff1() {
                    return this['_widget']['bottom'];
                }
            },
            {
                'key': 'set_bottom',
                'value': function _0x4b8e4c(_0x17396d) {
                    _0x17396d != this['_widget']['bottom'] && (this['_getWidget']()['bottom'] = _0x17396d);
                }
            },
            {
                'key': 'left',
                'get': function _0x1bc15a() {
                    return this['_widget']['left'];
                },
                'set': function _0x128f41(_0x2a8e0d) {
                    _0x2a8e0d != this['_widget']['left'] && (this['_getWidget']()['left'] = _0x2a8e0d);
                }
            },
            {
                'key': 'right',
                'get': function _0x1368cc() {
                    return this['_widget']['right'];
                },
                'set': function _0x37e7e4(_0x1035d5) {
                    _0x1035d5 != this['_widget']['right'] && (this['_getWidget']()['right'] = _0x1035d5);
                }
            },
            {
                'key': 'centerX',
                'get': function _0xf90f7b() {
                    return this['_widget']['centerX'];
                },
                'set': function _0x33dbf2(_0x5dd8a4) {
                    _0x5dd8a4 != this['_widget']['centerX'] && (this['_getWidget']()['centerX'] = _0x5dd8a4);
                }
            },
            {
                'key': 'centerY',
                'get': function _0x3de08d() {
                    return this['_widget']['centerY'];
                },
                'set': function _0x4c2158(_0x4f7490) {
                    _0x4f7490 != this['_widget']['centerY'] && (this['_getWidget']()['centerY'] = _0x4f7490);
                }
            },
            {
                'key': '_sizeChang' + 'ed',
                'value': function _0x139859() {
                    isNaN(this['_anchorX']) || (this['pivotX'] = this['anchorX'] * this['width']), isNaN(this['_anchorY']) || (this['pivotY'] = this['anchorY'] * this['height']), this['event'](_0x421051['Event']['RESIZE']), this['_widget'] !== _0x4819db['EMPTY'] && this['_widget']['resetLayou' + 't']();
                }
            },
            {
                'key': 'tag',
                'get': function _0x57958b() {
                    return this['_tag'];
                },
                'set': function _0x46a49b(_0x2554d1) {
                    this['_tag'] = _0x2554d1;
                }
            },
            {
                'key': 'toolTip',
                'get': function _0x56fd04() {
                    return this['_toolTip'];
                },
                'set': function _0x5a5c9f(_0x3540ea) {
                    this['_toolTip'] != _0x3540ea && (this['_toolTip'] = _0x3540ea, null != _0x3540ea ? (this['on'](_0x421051['Event']['MOUSE_OVER'], this, this['onMouseOve' + 'r']), this['on'](_0x421051['Event']['MOUSE_OUT'], this, this['onMouseOut'])) : (this['off'](_0x421051['Event']['MOUSE_OVER'], this, this['onMouseOve' + 'r']), this['off'](_0x421051['Event']['MOUSE_OUT'], this, this['onMouseOut'])));
                }
            },
            {
                'key': 'onMouseOve' + 'r',
                'value': function _0x18364e(_0x3869af) {
                    _0x421051['ILaya']['stage']['event'](_0xc45ef6['SHOW_TIP'], this['_toolTip']);
                }
            },
            {
                'key': 'onMouseOut',
                'value': function _0x4ecfc8(_0x1c3df6) {
                    _0x421051['ILaya']['stage']['event'](_0xc45ef6['HIDE_TIP'], this['_toolTip']);
                }
            },
            {
                'key': 'gray',
                'get': function _0x5b3e24() {
                    return this['_gray'];
                },
                'set': function _0x361459(_0x3a0659) {
                    _0x3a0659 !== this['_gray'] && (this['_gray'] = _0x3a0659, _0x272176['gray'](this, _0x3a0659));
                }
            },
            {
                'key': 'disabled',
                'get': function _0x4d78d8() {
                    return this['_disabled'];
                },
                'set': function _0xfe3b7d(_0x44eeb2) {
                    _0x44eeb2 !== this['_disabled'] && (this['gray'] = this['_disabled'] = _0x44eeb2, this['mouseEnabl' + 'ed'] = !_0x44eeb2);
                }
            },
            {
                'key': '_getWidget',
                'value': function _0x226e0b() {
                    return this['_widget'] === _0x4819db['EMPTY'] && (this['_widget'] = this['addCompone' + 'nt'](_0x4819db)), this['_widget'];
                }
            },
            {
                'key': 'scaleX',
                'get': function _0x4f13a7() {
                    return _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'scaleX', this);
                },
                'set': function _0x2a2070(_0x3758c2) {
                    this['set_scaleX'](_0x3758c2);
                }
            },
            {
                'key': 'set_scaleX',
                'value': function _0x1472be(_0x5a224d) {
                    _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'get_scaleX', this)['call'](this) != _0x5a224d && (_get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'set_scaleX', this)['call'](this, _0x5a224d), this['event'](_0x421051['Event']['RESIZE']));
                }
            },
            {
                'key': 'scaleY',
                'get': function _0x41c697() {
                    return _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'scaleY', this);
                },
                'set': function _0xca5627(_0x1463f0) {
                    this['set_scaleY'](_0x1463f0);
                }
            },
            {
                'key': 'set_scaleY',
                'value': function _0x3d95df(_0x10d740) {
                    _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'get_scaleY', this)['call'](this) != _0x10d740 && (_get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'set_scaleY', this)['call'](this, _0x10d740), this['event'](_0x421051['Event']['RESIZE']));
                }
            },
            {
                'key': 'onCompResi' + 'ze',
                'value': function _0x58987a() {
                    this['_sizeChang' + 'ed']();
                }
            },
            {
                'key': 'set_width',
                'value': function _0x1df79e(_0x55ebf2) {
                    _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'get_width', this)['call'](this) != _0x55ebf2 && (_get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'set_width', this)['call'](this, _0x55ebf2), this['callLater'](this['_sizeChang' + 'ed']));
                }
            },
            {
                'key': 'set_height',
                'value': function _0x54d4f1(_0x413b7a) {
                    _get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'get_height', this)['call'](this) != _0x413b7a && (_get2(_getPrototypeOf2(_0x1dd27e['prototype']), 'set_height', this)['call'](this, _0x413b7a), this['callLater'](this['_sizeChang' + 'ed']));
                }
            },
            {
                'key': 'anchorX',
                'get': function _0x52f048() {
                    return this['get_anchor' + 'X']();
                },
                'set': function _0x26282c(_0x548a9d) {
                    this['set_anchor' + 'X'](_0x548a9d);
                }
            },
            {
                'key': 'get_anchor' + 'X',
                'value': function _0x4d3bb3() {
                    return this['_anchorX'];
                }
            },
            {
                'key': 'set_anchor' + 'X',
                'value': function _0x18f13d(_0x3ba36b) {
                    this['_anchorX'] != _0x3ba36b && (this['_anchorX'] = _0x3ba36b, this['callLater'](this['_sizeChang' + 'ed']));
                }
            },
            {
                'key': 'anchorY',
                'get': function _0x3e3fd9() {
                    return this['get_anchor' + 'Y']();
                },
                'set': function _0x4ab1fe(_0x4235e0) {
                    this['set_anchor' + 'Y'](_0x4235e0);
                }
            },
            {
                'key': 'get_anchor' + 'Y',
                'value': function _0x5601fc() {
                    return this['_anchorY'];
                }
            },
            {
                'key': 'set_anchor' + 'Y',
                'value': function _0x2a8129(_0x5c6268) {
                    this['_anchorY'] != _0x5c6268 && (this['_anchorY'] = _0x5c6268, this['callLater'](this['_sizeChang' + 'ed']));
                }
            },
            {
                'key': '_childChan' + 'ged',
                'value': function _0x1393ef() {
                    var _0xe0cde7 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                    this['callLater'](this['_sizeChang' + 'ed']), _get2(_getPrototypeOf2(_0x1dd27e['prototype']), '_childChan' + 'ged', this)['call'](this, _0xe0cde7);
                }
            }
        ]), _0x1dd27e;
    }(_0x421051['Sprite']);
    _0x421051['ILaya']['regClass'](_0xb85ca9), _0x421051['ClassUtils']['regClass']('laya.ui.UI' + 'Component', _0xb85ca9), _0x421051['ClassUtils']['regClass']('Laya.UICom' + 'ponent', _0xb85ca9);
    var _0x60b87b = function(_0x6017b8) {
        _inherits2(_0x289d2e, _0x6017b8);
        var _0x17ef67 = _createSuper2(_0x289d2e);

        function _0x289d2e() {
            var _0x18b5d4, _0x328611 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
            return _classCallCheck2(this, _0x289d2e), (_0x18b5d4 = _0x17ef67['call'](this), _0x18b5d4['skin'] = _0x328611), _0x18b5d4;
        }
        return _createClass2(_0x289d2e, [{
                'key': 'destroy',
                'value': function _0x2ab1ef() {
                    var _0x1b72bb = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x289d2e['prototype']), 'destroy', this)['call'](this, !0x0), this['_bitmap'] && this['_bitmap']['destroy'](), this['_bitmap'] = null;
                }
            },
            {
                'key': 'dispose',
                'value': function _0x4f05ad() {
                    this['destroy'](!0x0), _0x421051['ILaya']['loader']['clearRes'](this['_skin']);
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x21f75c() {
                    this['graphics'] = this['_bitmap'] = new _0x101929(), this['_bitmap']['autoCacheC' + 'md'] = !0x1;
                }
            },
            {
                'key': 'skin',
                'get': function _0x4517af() {
                    return this['_skin'];
                },
                'set': function _0xf3221f(_0x5d364c) {
                    if (this['_skin'] != _0x5d364c) {
                        if (this['_skin'] = _0x5d364c, _0x5d364c) {
                            var _0x1cec31 = _0x421051['Loader']['getRes'](_0x5d364c);
                            _0x1cec31 ? (this['source'] = _0x1cec31, this['onCompResi' + 'ze']()) : _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['setSource'], [this['_skin']]), null, _0x421051['Loader']['IMAGE'], 0x1, !0x0, this['_group']);
                        } else
                            this['source'] = null;
                    }
                }
            },
            {
                'key': 'source',
                'get': function _0x1ff420() {
                    return this['_bitmap']['source'];
                },
                'set': function _0x25f7e0(_0x4017a1) {
                    this['_bitmap'] && (this['_bitmap']['source'] = _0x4017a1, this['event'](_0x421051['Event']['LOADED']), this['repaint']());
                }
            },
            {
                'key': 'group',
                'get': function _0x36d19b() {
                    return this['_group'];
                },
                'set': function _0x48b075(_0xe83b94) {
                    _0xe83b94 && this['_skin'] && _0x421051['Loader']['setGroup'](this['_skin'], _0xe83b94), this['_group'] = _0xe83b94;
                }
            },
            {
                'key': 'setSource',
                'value': function _0x30f5f6(_0x4ee252) {
                    var _0xf4a5c8 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : null;
                    _0x4ee252 === this['_skin'] && _0xf4a5c8 && (this['source'] = _0xf4a5c8, this['onCompResi' + 'ze']());
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x6771f6() {
                    return this['_bitmap']['width'];
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x131ba6() {
                    return this['_bitmap']['height'];
                }
            },
            {
                'key': 'width',
                'get': function _0x3ca9b7() {
                    return _get2(_getPrototypeOf2(_0x289d2e['prototype']), 'width', this);
                },
                'set': function _0xfaafd(_0x3a8d26) {
                    _set2(_getPrototypeOf2(_0x289d2e['prototype']), 'width', _0x3a8d26, this, !![]), this['_bitmap']['width'] = 0x0 == _0x3a8d26 ? 1e-7 : _0x3a8d26;
                }
            },
            {
                'key': 'height',
                'get': function _0x2f0c81() {
                    return _get2(_getPrototypeOf2(_0x289d2e['prototype']), 'height', this);
                },
                'set': function _0xb7daf2(_0x1af55e) {
                    _set2(_getPrototypeOf2(_0x289d2e['prototype']), 'height', _0x1af55e, this, !![]), this['_bitmap']['height'] = 0x0 == _0x1af55e ? 1e-7 : _0x1af55e;
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x481d0e() {
                    return this['_bitmap']['sizeGrid'] ? this['_bitmap']['sizeGrid']['join'](',') : null;
                },
                'set': function _0x37e042(_0x586918) {
                    this['_bitmap']['sizeGrid'] = _0x272176['fillArray'](_0x557f21['defaultSiz' + 'eGrid'], _0x586918, Number);
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x59d140() {
                    return _get2(_getPrototypeOf2(_0x289d2e['prototype']), 'dataSource', this);
                },
                'set': function _0x311833(_0x39bfaa) {
                    this['_dataSourc' + 'e'] = _0x39bfaa, 'string' == typeof _0x39bfaa ? this['skin'] = _0x39bfaa : _set2(_getPrototypeOf2(_0x289d2e['prototype']), 'dataSource', _0x39bfaa, this, !![]);
                }
            }
        ]), _0x289d2e;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x60b87b), _0x421051['ClassUtils']['regClass']('laya.ui.Im' + 'age', _0x60b87b), _0x421051['ClassUtils']['regClass']('Laya.Image', _0x60b87b);
    var _0x2661ad = function(_0x32dc5d) {
        _inherits2(_0xf03ea5, _0x32dc5d);
        var _0x260072 = _createSuper2(_0xf03ea5);

        function _0xf03ea5() {
            var _0x1a0b70, _0x4486f3 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
            return _classCallCheck2(this, _0xf03ea5), (_0x1a0b70 = _0x260072['call'](this), _0x1a0b70['advsListAr' + 'r'] = [], _0x1a0b70['resUrl'] = 'https://un' + 'ioncdn.lay' + 'abox.com/c' + 'onfig/icon' + 'list.json', _0x1a0b70['_http'] = new _0x421051['Browser']['window']['XMLHttpReq' + 'uest'](), _0x1a0b70['_data'] = [], _0x1a0b70['_resquestT' + 'ime'] = 0x57e40, _0x1a0b70['_playIndex'] = 0x0, _0x1a0b70['_lunboTime'] = 0x1388, _0x1a0b70['skin'] = _0x4486f3, _0x1a0b70['setLoadUrl'](), _0x1a0b70['init'](), _0x1a0b70['size'](0x78, 0x78)), _0x1a0b70;
        }
        return _createClass2(_0xf03ea5, [{
                'key': 'setLoadUrl',
                'value': function _0x1dedf3() {}
            },
            {
                'key': 'init',
                'value': function _0x4485af() {
                    this['isSupportJ' + 'ump']() ? ((_0x421051['Browser']['onMiniGame'] || _0x421051['Browser']['onBDMiniGa' + 'me']) && _0x421051['ILaya']['timer']['loop'](this['_resquestT' + 'ime'], this, this['onGetAdvsL' + 'istData']), this['onGetAdvsL' + 'istData'](), this['initEvent']()) : this['visible'] = !0x1;
                }
            },
            {
                'key': 'initEvent',
                'value': function _0x4d7976() {
                    this['on'](_0x421051['Event']['CLICK'], this, this['onAdvsImgC' + 'lick']);
                }
            },
            {
                'key': 'onAdvsImgC' + 'lick',
                'value': function _0x40279c() {
                    this['getCurrent' + 'AppidObj']() && this['jumptoGame']();
                }
            },
            {
                'key': 'revertAdvs' + 'Data',
                'value': function _0x482161() {
                    this['advsListAr' + 'r'][this['_playIndex']] && (this['visible'] = !0x0, this['skin'] = this['advsListAr' + 'r'][this['_playIndex']]);
                }
            },
            {
                'key': 'isSupportJ' + 'ump',
                'value': function _0x22377e() {
                    return _0x421051['Browser']['onMiniGame'] ? window['wx']['navigateTo' + 'MiniProgra' + 'm'] instanceof Function : !!_0x421051['Browser']['onBDMiniGa' + 'me'];
                }
            },
            {
                'key': 'jumptoGame',
                'value': function _0x4cc287() {
                    var _0x5b556d = this['advsListAr' + 'r'][this['_playIndex']];
                    parseInt(_0x5b556d['gameid']), _0x5b556d['extendInfo'], _0x5b556d['path'], _0x421051['Browser']['onMiniGame'] ? this['isSupportJ' + 'ump']() && window['wx']['navigateTo' + 'MiniProgra' + 'm']({
                        'appId': this['_appid'],
                        'path': '',
                        'extraData': '',
                        'envVersion': 'release',
                        'success': function _0x7fb638() {
                            console['log']('----------' + '---跳转成功---' + '----------' + '-');
                        },
                        'fail': function _0x56469f() {
                            console['log']('----------' + '---跳转失败---' + '----------' + '-');
                        },
                        'complete': function() {
                            console['log']('----------' + '---跳转接口调用成' + '功---------' + '-----'), this['updateAdvs' + 'Info']();
                        }['bind'](this)
                    }) : _0x421051['Browser']['onBDMiniGa' + 'me'] || (this['visible'] = !0x1);
                }
            },
            {
                'key': 'updateAdvs' + 'Info',
                'value': function _0x171a9f() {
                    this['visible'] = !0x1, this['onLunbo'](), _0x421051['ILaya']['timer']['loop'](this['_lunboTime'], this, this['onLunbo']);
                }
            },
            {
                'key': 'onLunbo',
                'value': function _0x899f0e() {
                    this['_playIndex'] >= this['advsListAr' + 'r']['length'] - 0x1 ? this['_playIndex'] = 0x0 : this['_playIndex'] += 0x1, this['visible'] = !0x0, this['revertAdvs' + 'Data']();
                }
            },
            {
                'key': 'getCurrent' + 'AppidObj',
                'value': function _0x1dd3b4() {
                    return this['advsListAr' + 'r'][this['_playIndex']];
                }
            },
            {
                'key': 'onGetAdvsL' + 'istData',
                'value': function _0x5a80e0() {
                    var _0x305bb0 = this,
                        _0x4e0f16 = _0xf03ea5['randRange'](0x2710, 0xf4240),
                        _0x4d3a35 = this['resUrl'] + '?' + _0x4e0f16;
                    this['_http']['open']('get', _0x4d3a35, !0x0), this['_http']['setRequest' + 'Header']('Content-Ty' + 'pe', 'applicatio' + 'n/x-www-fo' + 'rm-urlenco' + 'ded'), this['_http']['responseTy' + 'pe'] = 'text', this['_http']['onerror'] = function(_0x2af72f) {
                        _0x305bb0['_onError'](_0x2af72f);
                    }, this['_http']['onload'] = function(_0x25d7fc) {
                        _0x305bb0['_onLoad'](_0x25d7fc);
                    }, this['_http']['send'](null);
                }
            },
            {
                'key': '_onError',
                'value': function _0x463fb6(_0x454321) {
                    this['error']('Request\x20fa' + 'iled\x20Statu' + 's:' + this['_http']['status'] + '\x20text:' + this['_http']['statusText']);
                }
            },
            {
                'key': '_onLoad',
                'value': function _0x25898d(_0x19a5a5) {
                    var _0x5dfc04 = this['_http'],
                        _0x3de171 = void 0x0 !== _0x5dfc04['status'] ? _0x5dfc04['status'] : 0xc8;
                    0xc8 === _0x3de171 || 0xcc === _0x3de171 || 0x0 === _0x3de171 ? this['complete']() : this['error']('[' + _0x5dfc04['status'] + ']' + _0x5dfc04['statusText'] + ':' + _0x5dfc04['responseUR' + 'L']);
                }
            },
            {
                'key': 'error',
                'value': function _0x445f34(_0x2d9bfa) {
                    this['event'](_0x421051['Event']['ERROR'], _0x2d9bfa);
                }
            },
            {
                'key': 'complete',
                'value': function _0x64d85b() {
                    try {
                        this['_data'] = this['_http']['response'] || this['_http']['responseTe' + 'xt'], this['_data'] = JSON['parse'](this['_data']), this['advsListAr' + 'r'] = this['_data']['list'], this['_appid'] = this['_data']['appid'], this['updateAdvs' + 'Info'](), this['revertAdvs' + 'Data']();
                    } catch (_0x505259) {
                        this['error'](_0x505259['message']);
                    }
                }
            },
            {
                'key': 'getAdvsQAr' + 'r',
                'value': function _0x4fbe91(_0x276d07) {
                    var _0x1de7a6 = [],
                        _0x4b8e89 = _0x421051['LocalStora' + 'ge']['getJSON']('gameObj');
                    for (var _0x507dcd in _0x276d07) {
                        var _0x83fdab = _0x276d07[_0x507dcd];
                        _0x4b8e89 && _0x4b8e89[_0x83fdab['gameid']] && !_0x83fdab['isQiangZhi'] || _0x1de7a6['push'](_0x83fdab);
                    }
                    return _0x1de7a6;
                }
            },
            {
                'key': 'clear',
                'value': function _0x13b83a() {
                    var _0x11728d = this['_http'];
                    _0x11728d['onerror'] = _0x11728d['onabort'] = _0x11728d['onprogress'] = _0x11728d['onload'] = null;
                }
            },
            {
                'key': 'destroy',
                'value': function _0x3bc1a9() {
                    var _0x3088eb = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _0x421051['ILaya']['timer']['clear'](this, this['onLunbo']), _get2(_getPrototypeOf2(_0xf03ea5['prototype']), 'destroy', this)['call'](this, !0x0), this['clear'](), _0x421051['ILaya']['timer']['clear'](this, this['onGetAdvsL' + 'istData']);
                }
            }
        ], [{
            'key': 'randRange',
            'value': function _0x48fa8e(_0x1f4f9b, _0x22cceb) {
                return Math['floor'](Math['random']() * (_0x22cceb - _0x1f4f9b + 0x1)) + _0x1f4f9b;
            }
        }]), _0xf03ea5;
    }(_0x60b87b);
    _0x421051['ClassUtils']['regClass']('laya.ui.Ad' + 'vImage', _0x2661ad), _0x421051['ClassUtils']['regClass']('Laya.AdvIm' + 'age', _0x2661ad);
    var _0x1dd71b = function(_0x3e0612) {
        _inherits2(_0x3e86c7, _0x3e0612);
        var _0x5deb31 = _createSuper2(_0x3e86c7);

        function _0x3e86c7() {
            return _classCallCheck2(this, _0x3e86c7), _0x5deb31['apply'](this, arguments);
        }
        return _createClass2(_0x3e86c7, [{
                'key': 'dataSource',
                'get': function _0x5eb218() {
                    return _get2(_getPrototypeOf2(_0x3e86c7['prototype']), 'dataSource', this);
                },
                'set': function _0x5a9d96(_0x4df54e) {
                    for (var _0x504818 in (this['_dataSourc' + 'e'] = _0x4df54e, _0x4df54e)) {
                        var _0x2dac4f = this['getChildBy' + 'Name'](_0x504818);
                        _0x2dac4f ? _0x2dac4f['dataSource'] = _0x4df54e[_0x504818] : _0x504818 in this && !(this[_0x504818] instanceof Function) && (this[_0x504818] = _0x4df54e[_0x504818]);
                    }
                }
            },
            {
                'key': 'bgColor',
                'get': function _0x1820b8() {
                    return this['_bgColor'];
                },
                'set': function _0x4b2d98(_0x5274a7) {
                    this['_bgColor'] = _0x5274a7, _0x5274a7 ? (this['_onResize'](null), this['on'](_0x421051['Event']['RESIZE'], this, this['_onResize'])) : (this['graphics']['clear'](), this['off'](_0x421051['Event']['RESIZE'], this, this['_onResize']));
                }
            },
            {
                'key': '_onResize',
                'value': function _0x290c58(_0x3e3c93) {
                    this['graphics']['clear'](), this['graphics']['drawRect'](0x0, 0x0, this['width'], this['height'], this['_bgColor']);
                }
            }
        ]), _0x3e86c7;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x1dd71b), _0x421051['ClassUtils']['regClass']('laya.ui.Bo' + 'x', _0x1dd71b), _0x421051['ClassUtils']['regClass']('Laya.Box', _0x1dd71b);
    var _0x19a9b1 = function(_0x2fada8) {
        _inherits2(_0x458a84, _0x2fada8);
        var _0x2e66bb = _createSuper2(_0x458a84);

        function _0x458a84() {
            var _0x568d09, _0x49ce2d = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x21d954 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : '';
            return _classCallCheck2(this, _0x458a84), (_0x568d09 = _0x2e66bb['call'](this), _0x568d09['_labelColo' + 'rs'] = _0x557f21['buttonLabe' + 'lColors'], _0x568d09['_state'] = 0x0, _0x568d09['_autoSize'] = !0x0, _0x568d09['_stateNum'] = _0x557f21['buttonStat' + 'eNum'], _0x568d09['_stateChan' + 'ged'] = !0x1, _0x568d09['skin'] = _0x49ce2d, _0x568d09['label'] = _0x21d954), _0x568d09;
        }
        return _createClass2(_0x458a84, [{
                'key': 'destroy',
                'value': function _0x3115ea() {
                    var _0x3911cd = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x458a84['prototype']), 'destroy', this)['call'](this, _0x3911cd), this['_bitmap'] && this['_bitmap']['destroy'](), this['_text'] && this['_text']['destroy'](_0x3911cd), this['_bitmap'] = null, this['_text'] = null, this['_clickHand' + 'ler'] = null, this['_labelColo' + 'rs'] = this['_sources'] = this['_strokeCol' + 'ors'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x14a099() {
                    this['graphics'] = this['_bitmap'] = new _0x101929();
                }
            },
            {
                'key': 'createText',
                'value': function _0x2cc318() {
                    this['_text'] || (this['_text'] = new _0x421051['Text'](), this['_text']['overflow'] = _0x421051['Text']['HIDDEN'], this['_text']['align'] = 'center', this['_text']['valign'] = 'middle', this['_text']['width'] = this['_width'], this['_text']['height'] = this['_height']);
                }
            },
            {
                'key': 'initialize',
                'value': function _0x378d96() {
                    0x1 !== this['_mouseStat' + 'e'] && (this['mouseEnabl' + 'ed'] = !0x0, this['_setBit'](_0x421051['Const']['HAS_MOUSE'], !0x0)), this['_createLis' + 'tener'](_0x421051['Event']['MOUSE_OVER'], this, this['onMouse'], null, !0x1, !0x1), this['_createLis' + 'tener'](_0x421051['Event']['MOUSE_OUT'], this, this['onMouse'], null, !0x1, !0x1), this['_createLis' + 'tener'](_0x421051['Event']['MOUSE_DOWN'], this, this['onMouse'], null, !0x1, !0x1), this['_createLis' + 'tener'](_0x421051['Event']['MOUSE_UP'], this, this['onMouse'], null, !0x1, !0x1), this['_createLis' + 'tener'](_0x421051['Event']['CLICK'], this, this['onMouse'], null, !0x1, !0x1);
                }
            },
            {
                'key': 'onMouse',
                'value': function _0x231790(_0x1cd4c0) {
                    if (!0x1 !== this['toggle'] || !this['_selected'])
                        return _0x1cd4c0['type'] === _0x421051['Event']['CLICK'] ? (this['toggle'] && (this['selected'] = !this['_selected']), void(this['_clickHand' + 'ler'] && this['_clickHand' + 'ler']['run']())) : void(!this['_selected'] && (this['state'] = _0x458a84['stateMap'][_0x1cd4c0['type']]));
                }
            },
            {
                'key': 'skin',
                'get': function _0x346c8c() {
                    return this['_skin'];
                },
                'set': function _0x513813(_0x2e6755) {
                    this['_skin'] != _0x2e6755 && (this['_skin'] = _0x2e6755, _0x2e6755 ? _0x421051['Loader']['getRes'](_0x2e6755) ? this['_skinLoade' + 'd']() : _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd']), null, _0x421051['Loader']['IMAGE'], 0x1) : this['_skinLoade' + 'd']());
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x4a2a1a() {
                    this['callLater'](this['changeClip' + 's']), this['_setStateC' + 'hanged'](), this['_sizeChang' + 'ed'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'stateNum',
                'get': function _0x4b698f() {
                    return this['_stateNum'];
                },
                'set': function _0x297d6e(_0x52a596) {
                    'string' == typeof _0x52a596 && (_0x52a596 = parseInt(_0x52a596)), this['_stateNum'] != _0x52a596 && (this['_stateNum'] = _0x52a596 < 0x1 ? 0x1 : _0x52a596 > 0x3 ? 0x3 : _0x52a596, this['callLater'](this['changeClip' + 's']));
                }
            },
            {
                'key': 'changeClip' + 's',
                'value': function _0x57677() {
                    var _0x377c62 = _0x421051['Loader']['getRes'](this['_skin']);
                    if (_0x377c62) {
                        var _0x577531 = _0x377c62['sourceWidt' + 'h'],
                            _0x109472 = _0x377c62['sourceHeig' + 'ht'] / this['_stateNum'];
                        _0x377c62['$_GID'] || (_0x377c62['$_GID'] = _0x421051['Utils']['getGID']());
                        var _0x48d311 = _0x377c62['$_GID'] + '-' + this['_stateNum'],
                            _0x2b36fd = _0x421051['WeakObject']['I']['get'](_0x48d311);
                        if (_0x421051['Utils']['isOkTextur' + 'eList'](_0x2b36fd) || (_0x2b36fd = null), _0x2b36fd)
                            this['_sources'] = _0x2b36fd;
                        else {
                            if (this['_sources'] = [], 0x1 === this['_stateNum'])
                                this['_sources']['push'](_0x377c62);
                            else
                                for (var _0x2955b1 = 0x0; _0x2955b1 < this['_stateNum']; _0x2955b1++) {
                                    this['_sources']['push'](_0x421051['Texture']['createFrom' + 'Texture'](_0x377c62, 0x0, _0x109472 * _0x2955b1, _0x577531, _0x109472));
                                }
                            _0x421051['WeakObject']['I']['set'](_0x48d311, this['_sources']);
                        }
                        this['_autoSize'] ? (this['_bitmap']['width'] = this['_width'] || _0x577531, this['_bitmap']['height'] = this['_height'] || _0x109472, this['_text'] && (this['_text']['width'] = this['_bitmap']['width'], this['_text']['height'] = this['_bitmap']['height'])) : this['_text'] && (this['_text']['x'] = _0x577531);
                    } else
                        console['log']('lose\x20skin', this['_skin']);
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x38da2c() {
                    return this['runCallLat' + 'er'](this['changeClip' + 's']), this['_autoSize'] ? this['_bitmap']['width'] : (this['runCallLat' + 'er'](this['changeStat' + 'e']), this['_bitmap']['width'] + (this['_text'] ? this['_text']['width'] : 0x0));
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x2b7285() {
                    return this['runCallLat' + 'er'](this['changeClip' + 's']), this['_text'] ? Math['max'](this['_bitmap']['height'], this['_text']['height']) : this['_bitmap']['height'];
                }
            },
            {
                'key': 'label',
                'get': function _0x5c0385() {
                    return this['_text'] ? this['_text']['text'] : null;
                },
                'set': function _0x43819a(_0x3461dc) {
                    (this['_text'] || _0x3461dc) && (this['createText'](), this['_text']['text'] != _0x3461dc && (_0x3461dc && !this['_text']['parent'] && this['addChild'](this['_text']), this['_text']['text'] = (_0x3461dc + '')['replace'](/\\n/g, '\x0a'), this['_setStateC' + 'hanged']()));
                }
            },
            {
                'key': 'selected',
                'get': function _0x429da8() {
                    return this['_selected'];
                },
                'set': function _0x35b290(_0x248dbf) {
                    this['_selected'] != _0x248dbf && (this['_selected'] = _0x248dbf, this['state'] = this['_selected'] ? 0x2 : 0x0, this['event'](_0x421051['Event']['CHANGE']));
                }
            },
            {
                'key': 'state',
                'get': function _0x111086() {
                    return this['_state'];
                },
                'set': function _0x2d55a2(_0x214e53) {
                    this['_state'] != _0x214e53 && (this['_state'] = _0x214e53, this['_setStateC' + 'hanged']());
                }
            },
            {
                'key': 'changeStat' + 'e',
                'value': function _0x48eeed() {
                    this['_stateChan' + 'ged'] = !0x1, this['runCallLat' + 'er'](this['changeClip' + 's']);
                    var _0x2b74bb = this['_state'] < this['_stateNum'] ? this['_state'] : this['_stateNum'] - 0x1;
                    this['_sources'] && (this['_bitmap']['source'] = this['_sources'][_0x2b74bb]), this['label'] && (this['_text']['color'] = this['_labelColo' + 'rs'][_0x2b74bb], this['_strokeCol' + 'ors'] && (this['_text']['strokeColo' + 'r'] = this['_strokeCol' + 'ors'][_0x2b74bb]));
                }
            },
            {
                'key': 'labelColor' + 's',
                'get': function _0x365a58() {
                    return this['_labelColo' + 'rs']['join'](',');
                },
                'set': function _0x5586eb(_0x5ce0f9) {
                    this['_labelColo' + 'rs'] = _0x272176['fillArray'](_0x557f21['buttonLabe' + 'lColors'], _0x5ce0f9, String), this['_setStateC' + 'hanged']();
                }
            },
            {
                'key': 'strokeColo' + 'rs',
                'get': function _0x3a5197() {
                    return this['_strokeCol' + 'ors'] ? this['_strokeCol' + 'ors']['join'](',') : '';
                },
                'set': function _0x5a6770(_0x540f83) {
                    this['_strokeCol' + 'ors'] = _0x272176['fillArray'](_0x557f21['buttonLabe' + 'lColors'], _0x540f83, String), this['_setStateC' + 'hanged']();
                }
            },
            {
                'key': 'labelPaddi' + 'ng',
                'get': function _0x52522c() {
                    return this['createText'](), this['_text']['padding']['join'](',');
                },
                'set': function _0x534e22(_0x2e59d3) {
                    this['createText'](), this['_text']['padding'] = _0x272176['fillArray'](_0x557f21['labelPaddi' + 'ng'], _0x2e59d3, Number);
                }
            },
            {
                'key': 'labelSize',
                'get': function _0x13e0e2() {
                    return this['createText'](), this['_text']['fontSize'];
                },
                'set': function _0x5a7df4(_0x518cb0) {
                    this['createText'](), this['_text']['fontSize'] = _0x518cb0;
                }
            },
            {
                'key': 'labelStrok' + 'e',
                'get': function _0xe103e0() {
                    return this['createText'](), this['_text']['stroke'];
                },
                'set': function _0x1c2e9b(_0x302083) {
                    this['createText'](), this['_text']['stroke'] = _0x302083;
                }
            },
            {
                'key': 'labelStrok' + 'eColor',
                'get': function _0x581cb6() {
                    return this['createText'](), this['_text']['strokeColo' + 'r'];
                },
                'set': function _0x9cfc2e(_0x102e5a) {
                    this['createText'](), this['_text']['strokeColo' + 'r'] = _0x102e5a;
                }
            },
            {
                'key': 'labelBold',
                'get': function _0x3f32dd() {
                    return this['createText'](), this['_text']['bold'];
                },
                'set': function _0x383496(_0x2c64db) {
                    this['createText'](), this['_text']['bold'] = _0x2c64db;
                }
            },
            {
                'key': 'labelFont',
                'get': function _0x7afa4f() {
                    return this['createText'](), this['_text']['font'];
                },
                'set': function _0x22609f(_0x3ff816) {
                    this['createText'](), this['_text']['font'] = _0x3ff816;
                }
            },
            {
                'key': 'labelAlign',
                'get': function _0x12b1e1() {
                    return this['createText'](), this['_text']['align'];
                },
                'set': function _0x4ecd91(_0x3da6eb) {
                    this['createText'](), this['_text']['align'] = _0x3da6eb;
                }
            },
            {
                'key': 'clickHandl' + 'er',
                'get': function _0x56e6df() {
                    return this['_clickHand' + 'ler'];
                },
                'set': function _0x11e324(_0xc43363) {
                    this['_clickHand' + 'ler'] = _0xc43363;
                }
            },
            {
                'key': 'text',
                'get': function _0x3fc4f0() {
                    return this['createText'](), this['_text'];
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x2a6086() {
                    return this['_bitmap']['sizeGrid'] ? this['_bitmap']['sizeGrid']['join'](',') : null;
                },
                'set': function _0xa10b77(_0x1412d3) {
                    this['_bitmap']['sizeGrid'] = _0x272176['fillArray'](_0x557f21['defaultSiz' + 'eGrid'], _0x1412d3, Number);
                }
            },
            {
                'key': 'width',
                'get': function _0x3ad403() {
                    return _get2(_getPrototypeOf2(_0x458a84['prototype']), 'get_width', this)['call'](this);
                },
                'set': function _0x1093d9(_0x1d6d1c) {
                    _get2(_getPrototypeOf2(_0x458a84['prototype']), 'set_width', this)['call'](this, _0x1d6d1c), this['_autoSize'] && (this['_bitmap']['width'] = _0x1d6d1c, this['_text'] && (this['_text']['width'] = _0x1d6d1c));
                }
            },
            {
                'key': 'height',
                'get': function _0x23b7a2() {
                    return _get2(_getPrototypeOf2(_0x458a84['prototype']), 'get_height', this)['call'](this);
                },
                'set': function _0x3dedc3(_0x4343be) {
                    _get2(_getPrototypeOf2(_0x458a84['prototype']), 'set_height', this)['call'](this, _0x4343be), this['_autoSize'] && (this['_bitmap']['height'] = _0x4343be, this['_text'] && (this['_text']['height'] = _0x4343be));
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x4d271b() {
                    return _get2(_getPrototypeOf2(_0x458a84['prototype']), 'get_dataSo' + 'urce', this)['call'](this);
                },
                'set': function _0xb8ae41(_0x298578) {
                    this['_dataSourc' + 'e'] = _0x298578, 'number' == typeof _0x298578 || 'string' == typeof _0x298578 ? this['label'] = _0x298578 + '' : _get2(_getPrototypeOf2(_0x458a84['prototype']), 'set_dataSo' + 'urce', this)['call'](this, _0x298578);
                }
            },
            {
                'key': 'iconOffset',
                'get': function _0x1efde7() {
                    return this['_bitmap']['_offset'] ? this['_bitmap']['_offset']['join'](',') : null;
                },
                'set': function _0x407a61(_0x2ee441) {
                    this['_bitmap']['_offset'] = _0x2ee441 ? _0x272176['fillArray']([
                        0x1,
                        0x1
                    ], _0x2ee441, Number) : [];
                }
            },
            {
                'key': '_setStateC' + 'hanged',
                'value': function _0x24d08f() {
                    this['_stateChan' + 'ged'] || (this['_stateChan' + 'ged'] = !0x0, this['callLater'](this['changeStat' + 'e']));
                }
            }
        ]), _0x458a84;
    }(_0xb85ca9);
    _0x19a9b1['stateMap'] = {
        'mouseup': 0x0,
        'mouseover': 0x1,
        'mousedown': 0x2,
        'mouseout': 0x0
    }, _0x421051['ILaya']['regClass'](_0x19a9b1), _0x421051['ClassUtils']['regClass']('laya.ui.Bu' + 'tton', _0x19a9b1), _0x421051['ClassUtils']['regClass']('Laya.Butto' + 'n', _0x19a9b1);
    var _0x2aa154 = function(_0x1a9843) {
        _inherits2(_0x23d44d, _0x1a9843);
        var _0x241246 = _createSuper2(_0x23d44d);

        function _0x23d44d() {
            var _0x1be625, _0x536bb1 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x533dc5 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : '';
            return _classCallCheck2(this, _0x23d44d), (_0x1be625 = _0x241246['call'](this, _0x536bb1, _0x533dc5), _0x1be625['toggle'] = !0x0, _0x1be625['_autoSize'] = !0x1), _0x1be625;
        }
        return _createClass2(_0x23d44d, [{
                'key': 'preinitial' + 'ize',
                'value': function _0x2fa928() {
                    _get2(_getPrototypeOf2(_0x23d44d['prototype']), 'preinitial' + 'ize', this)['call'](this), this['toggle'] = !0x0, this['_autoSize'] = !0x1;
                }
            },
            {
                'key': 'initialize',
                'value': function _0x11d09b() {
                    _get2(_getPrototypeOf2(_0x23d44d['prototype']), 'initialize', this)['call'](this), this['createText'](), this['_text']['align'] = 'left', this['_text']['valign'] = 'top', this['_text']['width'] = 0x0;
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x5aef38() {
                    return _get2(_getPrototypeOf2(_0x23d44d['prototype']), 'dataSource', this);
                },
                'set': function _0x583e95(_0x3f3362) {
                    this['_dataSourc' + 'e'] = _0x3f3362, _0x3f3362 instanceof Boolean ? this['selected'] = _0x3f3362 : 'string' == typeof _0x3f3362 ? this['selected'] = 'true' === _0x3f3362 : _set2(_getPrototypeOf2(_0x23d44d['prototype']), 'dataSource', _0x3f3362, this, !![]);
                }
            }
        ]), _0x23d44d;
    }(_0x19a9b1);
    _0x421051['ILaya']['regClass'](_0x2aa154), _0x421051['ClassUtils']['regClass']('laya.ui.Ch' + 'eckBox', _0x2aa154), _0x421051['ClassUtils']['regClass']('Laya.Check' + 'Box', _0x2aa154);
    var _0x1998a4 = function(_0x3c20d3) {
        _inherits2(_0x330740, _0x3c20d3);
        var _0x6934e0 = _createSuper2(_0x330740);

        function _0x330740() {
            var _0x5ae5b8, _0x8811f8 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x35573e = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x1,
                _0x2f6edd = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0x1;
            return _classCallCheck2(this, _0x330740), (_0x5ae5b8 = _0x6934e0['call'](this), _0x5ae5b8['_clipX'] = 0x1, _0x5ae5b8['_clipY'] = 0x1, _0x5ae5b8['_clipWidth'] = 0x0, _0x5ae5b8['_clipHeigh' + 't'] = 0x0, _0x5ae5b8['_interval'] = 0x32, _0x5ae5b8['_index'] = 0x0, _0x5ae5b8['_toIndex'] = -0x1, _0x5ae5b8['_clipX'] = _0x35573e, _0x5ae5b8['_clipY'] = _0x2f6edd, _0x5ae5b8['skin'] = _0x8811f8), _0x5ae5b8;
        }
        return _createClass2(_0x330740, [{
                'key': 'destroy',
                'value': function _0x1ef533() {
                    var _0x44c16a = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x330740['prototype']), 'destroy', this)['call'](this, !0x0), this['_bitmap'] && this['_bitmap']['destroy'](), this['_bitmap'] = null, this['_sources'] = null;
                }
            },
            {
                'key': 'dispose',
                'value': function _0x47cbcb() {
                    this['destroy'](!0x0), _0x421051['ILaya']['loader']['clearRes'](this['_skin']);
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x557b83() {
                    this['graphics'] = this['_bitmap'] = new _0x101929();
                }
            },
            {
                'key': '_onDisplay',
                'value': function _0x123a21(_0x3433a4) {
                    this['_isPlaying'] ? this['_getBit'](_0x421051['Const']['DISPLAYED_' + 'INSTAGE']) ? this['play']() : this['stop']() : this['_autoPlay'] && this['play']();
                }
            },
            {
                'key': 'skin',
                'get': function _0x584c05() {
                    return this['_skin'];
                },
                'set': function _0x14fbe2(_0x775735) {
                    this['_skin'] != _0x775735 && (this['_skin'] = _0x775735, _0x775735 ? _0x421051['Loader']['getRes'](_0x775735) ? this['_skinLoade' + 'd']() : _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd']), null, _0x421051['Loader']['IMAGE'], 0x1) : this['_bitmap']['source'] = null);
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x30904e() {
                    this['_setClipCh' + 'anged'](), this['_sizeChang' + 'ed'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'clipX',
                'get': function _0xf2154e() {
                    return this['_clipX'];
                },
                'set': function _0x5b4fc3(_0x252c23) {
                    this['_clipX'] = _0x252c23 || 0x1, this['_setClipCh' + 'anged']();
                }
            },
            {
                'key': 'clipY',
                'get': function _0x166909() {
                    return this['_clipY'];
                },
                'set': function _0x30f17a(_0x152202) {
                    this['_clipY'] = _0x152202 || 0x1, this['_setClipCh' + 'anged']();
                }
            },
            {
                'key': 'clipWidth',
                'get': function _0x20dd56() {
                    return this['_clipWidth'];
                },
                'set': function _0xb3eb54(_0x52267e) {
                    this['_clipWidth'] = _0x52267e, this['_setClipCh' + 'anged']();
                }
            },
            {
                'key': 'clipHeight',
                'get': function _0x33e941() {
                    return this['_clipHeigh' + 't'];
                },
                'set': function _0x39d90b(_0x5109ae) {
                    this['_clipHeigh' + 't'] = _0x5109ae, this['_setClipCh' + 'anged']();
                }
            },
            {
                'key': 'changeClip',
                'value': function _0x18f11d() {
                    if (this['_clipChang' + 'ed'] = !0x1, this['_skin']) {
                        var _0x58cecd = _0x421051['Loader']['getRes'](this['_skin']);
                        _0x58cecd ? this['loadComple' + 'te'](this['_skin'], _0x58cecd) : _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['loadComple' + 'te'], [this['_skin']]));
                    }
                }
            },
            {
                'key': 'loadComple' + 'te',
                'value': function _0xdd3ce8(_0x523c50, _0x987eb) {
                    if (_0x523c50 === this['_skin'] && _0x987eb) {
                        var _0x150472 = this['_clipWidth'] || Math['ceil'](_0x987eb['sourceWidt' + 'h'] / this['_clipX']),
                            _0x524c05 = this['_clipHeigh' + 't'] || Math['ceil'](_0x987eb['sourceHeig' + 'ht'] / this['_clipY']),
                            _0x2b584a = this['_skin'] + _0x150472 + _0x524c05,
                            _0x3c40a6 = _0x421051['WeakObject']['I']['get'](_0x2b584a);
                        if (_0x421051['Utils']['isOkTextur' + 'eList'](_0x3c40a6) || (_0x3c40a6 = null), _0x3c40a6)
                            this['_sources'] = _0x3c40a6;
                        else {
                            this['_sources'] = [];
                            for (var _0x427b0b = 0x0; _0x427b0b < this['_clipY']; _0x427b0b++) {
                                for (var _0x52b6d9 = 0x0; _0x52b6d9 < this['_clipX']; _0x52b6d9++) {
                                    this['_sources']['push'](_0x421051['Texture']['createFrom' + 'Texture'](_0x987eb, _0x150472 * _0x52b6d9, _0x524c05 * _0x427b0b, _0x150472, _0x524c05));
                                }
                            }
                            _0x421051['WeakObject']['I']['set'](_0x2b584a, this['_sources']);
                        }
                        this['index'] = this['_index'], this['event'](_0x421051['Event']['LOADED']), this['onCompResi' + 'ze']();
                    }
                }
            },
            {
                'key': 'sources',
                'get': function _0x35f4c8() {
                    return this['_sources'];
                },
                'set': function _0x18354b(_0x1a1cd2) {
                    this['_sources'] = _0x1a1cd2, this['index'] = this['_index'], this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'group',
                'get': function _0x59ebbc() {
                    return this['_group'];
                },
                'set': function _0x28c0c8(_0x561e9a) {
                    _0x561e9a && this['_skin'] && _0x421051['Loader']['setGroup'](this['_skin'], _0x561e9a), this['_group'] = _0x561e9a;
                }
            },
            {
                'key': 'width',
                'get': function _0x14186a() {
                    return _get2(_getPrototypeOf2(_0x330740['prototype']), 'width', this);
                },
                'set': function _0x1203c7(_0x345c52) {
                    _set2(_getPrototypeOf2(_0x330740['prototype']), 'width', _0x345c52, this, !![]), this['_bitmap']['width'] = _0x345c52;
                }
            },
            {
                'key': 'height',
                'get': function _0x1a3390() {
                    return _get2(_getPrototypeOf2(_0x330740['prototype']), 'height', this);
                },
                'set': function _0x28915d(_0x270991) {
                    _set2(_getPrototypeOf2(_0x330740['prototype']), 'height', _0x270991, this, !![]), this['_bitmap']['height'] = _0x270991;
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x35e5b0() {
                    return this['runCallLat' + 'er'](this['changeClip']), this['_bitmap']['width'];
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x257c1d() {
                    return this['runCallLat' + 'er'](this['changeClip']), this['_bitmap']['height'];
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x425a07() {
                    return this['_bitmap']['sizeGrid'] ? this['_bitmap']['sizeGrid']['join'](',') : null;
                },
                'set': function _0x3bf7ac(_0xdadea) {
                    this['_bitmap']['sizeGrid'] = _0x272176['fillArray'](_0x557f21['defaultSiz' + 'eGrid'], _0xdadea, Number);
                }
            },
            {
                'key': 'index',
                'get': function _0x6edb05() {
                    return this['_index'];
                },
                'set': function _0x2dace9(_0x3139de) {
                    this['_index'] = _0x3139de, this['_bitmap'] && this['_sources'] && (this['_bitmap']['source'] = this['_sources'][_0x3139de]), this['event'](_0x421051['Event']['CHANGE']);
                }
            },
            {
                'key': 'total',
                'get': function _0x5cfaaf() {
                    return this['runCallLat' + 'er'](this['changeClip']), this['_sources'] ? this['_sources']['length'] : 0x0;
                }
            },
            {
                'key': 'autoPlay',
                'get': function _0x3f7ea5() {
                    return this['_autoPlay'];
                },
                'set': function _0x2f10fe(_0xb68ca6) {
                    this['_autoPlay'] != _0xb68ca6 && (this['_autoPlay'] = _0xb68ca6, _0xb68ca6 ? this['play']() : this['stop']());
                }
            },
            {
                'key': 'interval',
                'get': function _0x1cbffe() {
                    return this['_interval'];
                },
                'set': function _0x138a5a(_0x276161) {
                    this['_interval'] != _0x276161 && (this['_interval'] = _0x276161, this['_isPlaying'] && this['play']());
                }
            },
            {
                'key': 'isPlaying',
                'get': function _0x27f97a() {
                    return this['_isPlaying'];
                },
                'set': function _0x3c276b(_0x5a4eb1) {
                    this['_isPlaying'] = _0x5a4eb1;
                }
            },
            {
                'key': 'play',
                'value': function _0x12613b() {
                    var _0x4c31a2 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0x0,
                        _0x808986 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : -0x1;
                    this['_isPlaying'] = !0x0, this['index'] = _0x4c31a2, this['_toIndex'] = _0x808986, this['_index']++, _0x421051['ILaya']['timer']['loop'](this['interval'], this, this['_loop']), this['on'](_0x421051['Event']['DISPLAY'], this, this['_onDisplay']), this['on'](_0x421051['Event']['UNDISPLAY'], this, this['_onDisplay']);
                }
            },
            {
                'key': '_loop',
                'value': function _0x236e00() {
                    this['_visible'] && this['_sources'] && (this['_index']++, this['_toIndex'] > -0x1 && this['_index'] >= this['_toIndex'] ? this['stop']() : this['_index'] >= this['_sources']['length'] && (this['_index'] = 0x0), this['index'] = this['_index']);
                }
            },
            {
                'key': 'stop',
                'value': function _0x5a5cd6() {
                    this['_isPlaying'] = !0x1, _0x421051['ILaya']['timer']['clear'](this, this['_loop']), this['event'](_0x421051['Event']['COMPLETE']);
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x8d55c9() {
                    return _get2(_getPrototypeOf2(_0x330740['prototype']), 'dataSource', this);
                },
                'set': function _0x5710aa(_0x2f26fe) {
                    this['_dataSourc' + 'e'] = _0x2f26fe, 'number' == typeof _0x2f26fe || 'string' == typeof _0x2f26fe ? this['index'] = parseInt(_0x2f26fe) : _set2(_getPrototypeOf2(_0x330740['prototype']), 'dataSource', _0x2f26fe, this, !![]);
                }
            },
            {
                'key': 'bitmap',
                'get': function _0x40490e() {
                    return this['_bitmap'];
                }
            },
            {
                'key': '_setClipCh' + 'anged',
                'value': function _0x3c4a5a() {
                    this['_clipChang' + 'ed'] || (this['_clipChang' + 'ed'] = !0x0, this['callLater'](this['changeClip']));
                }
            }
        ]), _0x330740;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x1998a4), _0x421051['ClassUtils']['regClass']('laya.ui.Cl' + 'ip', _0x1998a4), _0x421051['ClassUtils']['regClass']('Laya.Clip', _0x1998a4);
    var _0x3afaff = function(_0x24b7c4) {
        _inherits2(_0x5e6949, _0x24b7c4);
        var _0x5eb77b = _createSuper2(_0x5e6949);

        function _0x5e6949() {
            var _0x33de9d;
            return _classCallCheck2(this, _0x5e6949), (_0x33de9d = _0x5eb77b['apply'](this, arguments), _0x33de9d['_gridSize'] = 0xb, _0x33de9d['_bgColor'] = '#ffffff', _0x33de9d['_borderCol' + 'or'] = '#000000', _0x33de9d['_inputColo' + 'r'] = '#000000', _0x33de9d['_inputBgCo' + 'lor'] = '#efefef', _0x33de9d['_colors'] = [], _0x33de9d['_selectedC' + 'olor'] = '#000000'), _0x33de9d;
        }
        return _createClass2(_0x5e6949, [{
                'key': 'destroy',
                'value': function _0x4609fc() {
                    var _0x39f457 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x5e6949['prototype']), 'destroy', this)['call'](this, _0x39f457), this['_colorPane' + 'l'] && this['_colorPane' + 'l']['destroy'](_0x39f457), this['_colorButt' + 'on'] && this['_colorButt' + 'on']['destroy'](_0x39f457), this['_colorPane' + 'l'] = null, this['_colorTile' + 's'] = null, this['_colorBloc' + 'k'] = null, this['_colorInpu' + 't'] = null, this['_colorButt' + 'on'] = null, this['_colors'] = null, this['changeHand' + 'ler'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x1342ca() {
                    this['addChild'](this['_colorButt' + 'on'] = new _0x19a9b1()), this['_colorPane' + 'l'] = new _0x1dd71b(), this['_colorPane' + 'l']['size'](0xe6, 0xa6), this['_colorPane' + 'l']['addChild'](this['_colorTile' + 's'] = new _0x421051['Sprite']()), this['_colorPane' + 'l']['addChild'](this['_colorBloc' + 'k'] = new _0x421051['Sprite']()), this['_colorPane' + 'l']['addChild'](this['_colorInpu' + 't'] = new _0x421051['Input']());
                }
            },
            {
                'key': 'initialize',
                'value': function _0x3c1b10() {
                    this['_colorButt' + 'on']['on'](_0x421051['Event']['CLICK'], this, this['onColorBut' + 'tonClick']), this['_colorBloc' + 'k']['pos'](0x5, 0x5), this['_colorInpu' + 't']['pos'](0x3c, 0x5), this['_colorInpu' + 't']['size'](0x3c, 0x14), this['_colorInpu' + 't']['on'](_0x421051['Event']['CHANGE'], this, this['onColorInp' + 'utChange']), this['_colorInpu' + 't']['on'](_0x421051['Event']['KEY_DOWN'], this, this['onColorFie' + 'ldKeyDown']), this['_colorTile' + 's']['pos'](0x5, 0x1e), this['_colorTile' + 's']['on'](_0x421051['Event']['MOUSE_MOVE'], this, this['onColorTil' + 'esMouseMov' + 'e']), this['_colorTile' + 's']['on'](_0x421051['Event']['CLICK'], this, this['onColorTil' + 'esClick']), this['_colorTile' + 's']['size'](0x14 * this['_gridSize'], 0xc * this['_gridSize']), this['_colorPane' + 'l']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onPanelMou' + 'seDown']), this['bgColor'] = this['_bgColor'];
                }
            },
            {
                'key': 'onPanelMou' + 'seDown',
                'value': function _0x560eaa(_0xe758b6) {
                    _0xe758b6['stopPropag' + 'ation']();
                }
            },
            {
                'key': 'changePane' + 'l',
                'value': function _0x58e12a() {
                    this['_panelChan' + 'ged'] = !0x1;
                    var _0x34af6d = this['_colorPane' + 'l']['graphics'];
                    _0x34af6d['clear'](!0x0), _0x34af6d['drawRect'](0x0, 0x0, 0xe6, 0xa6, this['_bgColor'], this['_borderCol' + 'or']), this['drawBlock'](this['_selectedC' + 'olor']), this['_colorInpu' + 't']['borderColo' + 'r'] = this['_borderCol' + 'or'], this['_colorInpu' + 't']['bgColor'] = this['_inputBgCo' + 'lor'], this['_colorInpu' + 't']['color'] = this['_inputColo' + 'r'], (_0x34af6d = this['_colorTile' + 's']['graphics'])['clear'](!0x0);
                    for (var _0x229c5c = [
                            0x0,
                            0x333333,
                            0x666666,
                            0x999999,
                            0xcccccc,
                            0xffffff,
                            0xff0000,
                            0xff00,
                            0xff,
                            0xffff00,
                            0xffff,
                            0xff00ff
                        ], _0x6f03a1 = 0x0; _0x6f03a1 < 0xc; _0x6f03a1++) {
                        for (var _0x46e7d6 = 0x0; _0x46e7d6 < 0x14; _0x46e7d6++) {
                            var _0x83bcdc;
                            _0x83bcdc = 0x0 === _0x46e7d6 ? _0x229c5c[_0x6f03a1] : 0x1 === _0x46e7d6 ? 0x0 : 0x33 * (((0x3 * _0x6f03a1 + _0x46e7d6 / 0x6) % 0x3 << 0x0) + 0x3 * (_0x6f03a1 / 0x6 << 0x0)) << 0x10 | _0x46e7d6 % 0x6 * 0x33 << 0x8 | (_0x6f03a1 << 0x0) % 0x6 * 0x33;
                            var _0x1bfa2e = _0x272176['toColor'](_0x83bcdc);
                            this['_colors']['push'](_0x1bfa2e);
                            var _0x47cc8f = _0x46e7d6 * this['_gridSize'],
                                _0x2b2f69 = _0x6f03a1 * this['_gridSize'];
                            _0x34af6d['drawRect'](_0x47cc8f, _0x2b2f69, this['_gridSize'], this['_gridSize'], _0x1bfa2e, '#000000');
                        }
                    }
                }
            },
            {
                'key': 'onColorBut' + 'tonClick',
                'value': function _0x30502a(_0x383d8a) {
                    this['_colorPane' + 'l']['parent'] ? this['close']() : this['open']();
                }
            },
            {
                'key': 'open',
                'value': function _0x51ebc9() {
                    var _0x20b4f3 = _0x421051['ILaya']['stage'],
                        _0x2a0eec = this['localToGlo' + 'bal'](new _0x421051['Point']()),
                        _0x23728e = _0x2a0eec['x'] + this['_colorPane' + 'l']['width'] <= _0x20b4f3['width'] ? _0x2a0eec['x'] : _0x20b4f3['width'] - this['_colorPane' + 'l']['width'],
                        _0x7e6b15 = _0x2a0eec['y'] + this['_colorButt' + 'on']['height'];
                    _0x7e6b15 = _0x7e6b15 + this['_colorPane' + 'l']['height'] <= _0x20b4f3['height'] ? _0x7e6b15 : _0x2a0eec['y'] - this['_colorPane' + 'l']['height'], this['_colorPane' + 'l']['pos'](_0x23728e, _0x7e6b15), this['_colorPane' + 'l']['zOrder'] = 0x3e9, _0x20b4f3['addChild'](this['_colorPane' + 'l']), _0x20b4f3['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['removeColo' + 'rBox']);
                }
            },
            {
                'key': 'close',
                'value': function _0x449fc7() {
                    _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_DOWN'], this, this['removeColo' + 'rBox']), this['_colorPane' + 'l']['removeSelf']();
                }
            },
            {
                'key': 'removeColo' + 'rBox',
                'value': function _0x482ab2() {
                    var _0x306841 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                    this['close']();
                }
            },
            {
                'key': 'onColorFie' + 'ldKeyDown',
                'value': function _0x171ed8(_0x1a39f1) {
                    0xd == _0x1a39f1['keyCode'] && (this['_colorInpu' + 't']['text'] ? this['selectedCo' + 'lor'] = this['_colorInpu' + 't']['text'] : this['selectedCo' + 'lor'] = null, this['close'](), _0x1a39f1['stopPropag' + 'ation']());
                }
            },
            {
                'key': 'onColorInp' + 'utChange',
                'value': function _0x24d250() {
                    var _0x5e2db6 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                    this['_colorInpu' + 't']['text'] ? this['drawBlock'](this['_colorInpu' + 't']['text']) : this['drawBlock']('#FFFFFF');
                }
            },
            {
                'key': 'onColorTil' + 'esClick',
                'value': function _0x23dbd7(_0x37fb25) {
                    this['selectedCo' + 'lor'] = this['getColorBy' + 'Mouse'](), this['close']();
                }
            },
            {
                'key': 'onColorTil' + 'esMouseMov' + 'e',
                'value': function _0x5a3e05(_0x4492c6) {
                    this['_colorInpu' + 't']['focus'] = !0x1;
                    var _0x47e3d4 = this['getColorBy' + 'Mouse']();
                    this['_colorInpu' + 't']['text'] = _0x47e3d4, this['drawBlock'](_0x47e3d4);
                }
            },
            {
                'key': 'getColorBy' + 'Mouse',
                'value': function _0x5883f3() {
                    var _0x1896d0 = this['_colorTile' + 's']['getMousePo' + 'int'](),
                        _0x426396 = Math['floor'](_0x1896d0['x'] / this['_gridSize']),
                        _0x344e3d = Math['floor'](_0x1896d0['y'] / this['_gridSize']);
                    return this['_colors'][0x14 * _0x344e3d + _0x426396];
                }
            },
            {
                'key': 'drawBlock',
                'value': function _0x4efe45(_0x76451c) {
                    var _0x3702f9 = this['_colorBloc' + 'k']['graphics'];
                    _0x3702f9['clear'](!0x0);
                    var _0x531f15 = _0x76451c || '#ffffff';
                    _0x3702f9['drawRect'](0x0, 0x0, 0x32, 0x14, _0x531f15, this['_borderCol' + 'or']), _0x76451c || _0x3702f9['drawLine'](0x0, 0x0, 0x32, 0x14, '#ff0000');
                }
            },
            {
                'key': 'selectedCo' + 'lor',
                'get': function _0x1c946d() {
                    return this['_selectedC' + 'olor'];
                },
                'set': function _0x5ea21f(_0x2de003) {
                    this['_selectedC' + 'olor'] != _0x2de003 && (this['_selectedC' + 'olor'] = this['_colorInpu' + 't']['text'] = _0x2de003, this['drawBlock'](_0x2de003), this['changeColo' + 'r'](), this['changeHand' + 'ler'] && this['changeHand' + 'ler']['runWith'](this['_selectedC' + 'olor']), this['event'](_0x421051['Event']['CHANGE'], _0x421051['Event']['EMPTY']['setTo'](_0x421051['Event']['CHANGE'], this, this)));
                }
            },
            {
                'key': 'skin',
                'get': function _0x1a05ed() {
                    return this['_colorButt' + 'on']['skin'];
                },
                'set': function _0x4eece5(_0x4216cc) {
                    this['_colorButt' + 'on']['once'](_0x421051['Event']['LOADED'], this, this['changeColo' + 'r']), this['_colorButt' + 'on']['skin'] = _0x4216cc;
                }
            },
            {
                'key': 'changeColo' + 'r',
                'value': function _0x304481() {
                    var _0x16cf40 = this['graphics'];
                    _0x16cf40['clear'](!0x0);
                    var _0x6d7ef0 = this['_selectedC' + 'olor'] || '#000000';
                    _0x16cf40['drawRect'](0x0, 0x0, this['_colorButt' + 'on']['width'], this['_colorButt' + 'on']['height'], _0x6d7ef0);
                }
            },
            {
                'key': 'bgColor',
                'get': function _0x13f14f() {
                    return this['_bgColor'];
                },
                'set': function _0x5a5b12(_0x491cfe) {
                    this['_bgColor'] = _0x491cfe, this['_setPanelC' + 'hanged']();
                }
            },
            {
                'key': 'borderColo' + 'r',
                'get': function _0xf5621c() {
                    return this['_borderCol' + 'or'];
                },
                'set': function _0x39a838(_0x46b394) {
                    this['_borderCol' + 'or'] = _0x46b394, this['_setPanelC' + 'hanged']();
                }
            },
            {
                'key': 'inputColor',
                'get': function _0x5ad57d() {
                    return this['_inputColo' + 'r'];
                },
                'set': function _0x354df6(_0x2903dc) {
                    this['_inputColo' + 'r'] = _0x2903dc, this['_setPanelC' + 'hanged']();
                }
            },
            {
                'key': 'inputBgCol' + 'or',
                'get': function _0xbaeaa5() {
                    return this['_inputBgCo' + 'lor'];
                },
                'set': function _0x2448d2(_0x37f264) {
                    this['_inputBgCo' + 'lor'] = _0x37f264, this['_setPanelC' + 'hanged']();
                }
            },
            {
                'key': '_setPanelC' + 'hanged',
                'value': function _0x5a7cfa() {
                    this['_panelChan' + 'ged'] || (this['_panelChan' + 'ged'] = !0x0, this['callLater'](this['changePane' + 'l']));
                }
            }
        ]), _0x5e6949;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x3afaff), _0x421051['ClassUtils']['regClass']('laya.ui.Co' + 'lorPicker', _0x3afaff), _0x421051['ClassUtils']['regClass']('Laya.Color' + 'Picker', _0x3afaff);
    var _0x41cbea = function(_0x5ddc3f) {
        _inherits2(_0xc41c73, _0x5ddc3f);
        var _0x55bea4 = _createSuper2(_0xc41c73);

        function _0xc41c73() {
            var _0x3423e2, _0x55b1c9 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : '';
            return _classCallCheck2(this, _0xc41c73), (_0x3423e2 = _0x55bea4['call'](this), _0x3423e2['text'] = _0x55b1c9), _0x3423e2;
        }
        return _createClass2(_0xc41c73, [{
                'key': 'destroy',
                'value': function _0x466b4f() {
                    var _0x219fa1 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0xc41c73['prototype']), 'destroy', this)['call'](this, _0x219fa1), this['_tf'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x13ca3b() {
                    this['addChild'](this['_tf'] = new _0x421051['Text']());
                }
            },
            {
                'key': 'text',
                'get': function _0x305e17() {
                    return this['_tf']['text'];
                },
                'set': function _0x266da2(_0x5dd1ef) {
                    this['_tf']['text'] != _0x5dd1ef && (_0x5dd1ef && (_0x5dd1ef = _0x272176['adptString'](_0x5dd1ef + '')), this['_tf']['text'] = _0x5dd1ef, this['event'](_0x421051['Event']['CHANGE']), this['_width'] && this['_height'] || this['onCompResi' + 'ze']());
                }
            },
            {
                'key': 'changeText',
                'value': function _0x34f4bc(_0x112fc7) {
                    this['_tf']['changeText'](_0x112fc7);
                }
            },
            {
                'key': 'wordWrap',
                'get': function _0x46899e() {
                    return this['_tf']['wordWrap'];
                },
                'set': function _0x40eab7(_0x52544b) {
                    this['_tf']['wordWrap'] = _0x52544b;
                }
            },
            {
                'key': 'color',
                'get': function _0x268efc() {
                    return this['_tf']['color'];
                },
                'set': function _0x44710b(_0x589f71) {
                    this['_tf']['color'] = _0x589f71;
                }
            },
            {
                'key': 'font',
                'get': function _0x43e839() {
                    return this['_tf']['font'];
                },
                'set': function _0x4b2664(_0x22e31c) {
                    this['_tf']['font'] = _0x22e31c;
                }
            },
            {
                'key': 'align',
                'get': function _0x5c19bf() {
                    return this['_tf']['align'];
                },
                'set': function _0x5c100e(_0x131191) {
                    this['_tf']['align'] = _0x131191;
                }
            },
            {
                'key': 'valign',
                'get': function _0x1bd255() {
                    return this['_tf']['valign'];
                },
                'set': function _0x98b103(_0x4c467d) {
                    this['_tf']['valign'] = _0x4c467d;
                }
            },
            {
                'key': 'bold',
                'get': function _0x1e7d0b() {
                    return this['_tf']['bold'];
                },
                'set': function _0x208b91(_0x2d8319) {
                    this['_tf']['bold'] = _0x2d8319;
                }
            },
            {
                'key': 'italic',
                'get': function _0x4a54bc() {
                    return this['_tf']['italic'];
                },
                'set': function _0x34266e(_0x3f49b5) {
                    this['_tf']['italic'] = _0x3f49b5;
                }
            },
            {
                'key': 'leading',
                'get': function _0x23c1dd() {
                    return this['_tf']['leading'];
                },
                'set': function _0x1ed223(_0x3adf60) {
                    this['_tf']['leading'] = _0x3adf60;
                }
            },
            {
                'key': 'fontSize',
                'get': function _0x1716f4() {
                    return this['_tf']['fontSize'];
                },
                'set': function _0x38269d(_0x1b8e9f) {
                    this['_tf']['fontSize'] = _0x1b8e9f;
                }
            },
            {
                'key': 'padding',
                'get': function _0x29f8a1() {
                    return this['_tf']['padding']['join'](',');
                },
                'set': function _0x465abd(_0x6e7601) {
                    this['_tf']['padding'] = _0x272176['fillArray'](_0x557f21['labelPaddi' + 'ng'], _0x6e7601, Number);
                }
            },
            {
                'key': 'bgColor',
                'get': function _0x186ada() {
                    return this['_tf']['bgColor'];
                },
                'set': function _0x1f8fab(_0x33c2a0) {
                    this['_tf']['bgColor'] = _0x33c2a0;
                }
            },
            {
                'key': 'borderColo' + 'r',
                'get': function _0x21c9b3() {
                    return this['_tf']['borderColo' + 'r'];
                },
                'set': function _0x199352(_0x4b3865) {
                    this['_tf']['borderColo' + 'r'] = _0x4b3865;
                }
            },
            {
                'key': 'stroke',
                'get': function _0x396370() {
                    return this['_tf']['stroke'];
                },
                'set': function _0x1af322(_0x492e0a) {
                    this['_tf']['stroke'] = _0x492e0a;
                }
            },
            {
                'key': 'strokeColo' + 'r',
                'get': function _0x30b269() {
                    return this['_tf']['strokeColo' + 'r'];
                },
                'set': function _0x2579dc(_0x4d6627) {
                    this['_tf']['strokeColo' + 'r'] = _0x4d6627;
                }
            },
            {
                'key': 'textField',
                'get': function _0x18196e() {
                    return this['_tf'];
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x30e7b6() {
                    return this['_tf']['width'];
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x249d03() {
                    return this['_tf']['height'];
                }
            },
            {
                'key': 'width',
                'get': function _0x25f6c2() {
                    return this['_width'] || this['_tf']['text'] ? _get2(_getPrototypeOf2(_0xc41c73['prototype']), 'width', this) : 0x0;
                },
                'set': function _0x1404cf(_0x2d87b9) {
                    _set2(_getPrototypeOf2(_0xc41c73['prototype']), 'width', _0x2d87b9, this, !![]), this['_tf']['width'] = _0x2d87b9;
                }
            },
            {
                'key': 'height',
                'get': function _0x415178() {
                    return this['_height'] || this['_tf']['text'] ? _get2(_getPrototypeOf2(_0xc41c73['prototype']), 'height', this) : 0x0;
                },
                'set': function _0x3046bd(_0x21ea8a) {
                    _set2(_getPrototypeOf2(_0xc41c73['prototype']), 'height', _0x21ea8a, this, !![]), this['_tf']['height'] = _0x21ea8a;
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x431c90() {
                    return _get2(_getPrototypeOf2(_0xc41c73['prototype']), 'dataSource', this);
                },
                'set': function _0x2a1871(_0x2017ce) {
                    this['_dataSourc' + 'e'] = _0x2017ce, 'number' == typeof _0x2017ce || 'string' == typeof _0x2017ce ? this['text'] = _0x2017ce + '' : _set2(_getPrototypeOf2(_0xc41c73['prototype']), 'dataSource', _0x2017ce, this, !![]);
                }
            },
            {
                'key': 'overflow',
                'get': function _0x2a3245() {
                    return this['_tf']['overflow'];
                },
                'set': function _0x41fa92(_0x1097e3) {
                    this['_tf']['overflow'] = _0x1097e3;
                }
            },
            {
                'key': 'underline',
                'get': function _0x26fae9() {
                    return this['_tf']['underline'];
                },
                'set': function _0x1b4a56(_0xcc3076) {
                    this['_tf']['underline'] = _0xcc3076;
                }
            },
            {
                'key': 'underlineC' + 'olor',
                'get': function _0x521f2e() {
                    return this['_tf']['underlineC' + 'olor'];
                },
                'set': function _0x2a7ff2(_0x2ccb2e) {
                    this['_tf']['underlineC' + 'olor'] = _0x2ccb2e;
                }
            }
        ]), _0xc41c73;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x41cbea), _0x421051['ClassUtils']['regClass']('laya.ui.La' + 'bel', _0x41cbea), _0x421051['ClassUtils']['regClass']('Laya.Label', _0x41cbea);
    var _0x338786 = function(_0x5b8b7c) {
        _inherits2(_0x55460a, _0x5b8b7c);
        var _0x5d89f2 = _createSuper2(_0x55460a);

        function _0x55460a() {
            var _0x568f5a, _0x1161ed = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
            return _classCallCheck2(this, _0x55460a), (_0x568f5a = _0x5d89f2['call'](this), _0x568f5a['isVertical'] = !0x0, _0x568f5a['showLabel'] = !0x0, _0x568f5a['_max'] = 0x64, _0x568f5a['_min'] = 0x0, _0x568f5a['_tick'] = 0x1, _0x568f5a['_value'] = 0x0, _0x55460a['label'] || (_0x55460a['label'] = new _0x41cbea()), _0x568f5a['skin'] = _0x1161ed), _0x568f5a;
        }
        return _createClass2(_0x55460a, [{
                'key': 'destroy',
                'value': function _0x5d4e1() {
                    var _0x20c93d = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x55460a['prototype']), 'destroy', this)['call'](this, _0x20c93d), this['_bg'] && this['_bg']['destroy'](_0x20c93d), this['_bar'] && this['_bar']['destroy'](_0x20c93d), this['_progress'] && this['_progress']['destroy'](_0x20c93d), this['_bg'] = null, this['_bar'] = null, this['_progress'] = null, this['changeHand' + 'ler'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x2906a1() {
                    this['addChild'](this['_bg'] = new _0x60b87b()), this['addChild'](this['_bar'] = new _0x19a9b1());
                }
            },
            {
                'key': 'initialize',
                'value': function _0x50c44f() {
                    this['_bar']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onBarMouse' + 'Down']), this['_bg']['sizeGrid'] = this['_bar']['sizeGrid'] = '4,4,4,4,0', this['_progress'] && (this['_progress']['sizeGrid'] = this['_bar']['sizeGrid']), this['allowClick' + 'Back'] = !0x0;
                }
            },
            {
                'key': 'onBarMouse' + 'Down',
                'value': function _0x29b2f7(_0x55f682) {
                    var _0x343fbc = _0x421051['ILaya'];
                    this['_globalSac' + 'le'] || (this['_globalSac' + 'le'] = new _0x421051['Point']()), this['_globalSac' + 'le']['setTo'](this['globalScal' + 'eX'] || 0.01, this['globalScal' + 'eY'] || 0.01), this['_maxMove'] = this['isVertical'] ? this['height'] - this['_bar']['height'] : this['width'] - this['_bar']['width'], this['_tx'] = _0x343fbc['stage']['mouseX'], this['_ty'] = _0x343fbc['stage']['mouseY'], _0x343fbc['stage']['on'](_0x421051['Event']['MOUSE_MOVE'], this, this['mouseMove']), _0x343fbc['stage']['once'](_0x421051['Event']['MOUSE_UP'], this, this['mouseUp']), _0x343fbc['stage']['once'](_0x421051['Event']['MOUSE_OUT'], this, this['mouseUp']), this['showValueT' + 'ext']();
                }
            },
            {
                'key': 'showValueT' + 'ext',
                'value': function _0x1e4892() {
                    if (this['showLabel']) {
                        var _0x1952e4 = _0x55460a['label'];
                        this['addChild'](_0x1952e4), _0x1952e4['textField']['changeText'](this['_value'] + ''), this['isVertical'] ? (_0x1952e4['x'] = this['_bar']['_x'] + 0x14, _0x1952e4['y'] = 0.5 * (this['_bar']['height'] - _0x1952e4['height']) + this['_bar']['_y']) : (_0x1952e4['y'] = this['_bar']['_y'] - 0x14, _0x1952e4['x'] = 0.5 * (this['_bar']['width'] - _0x1952e4['width']) + this['_bar']['_x']);
                    }
                }
            },
            {
                'key': 'hideValueT' + 'ext',
                'value': function _0x562637() {
                    _0x55460a['label'] && _0x55460a['label']['removeSelf']();
                }
            },
            {
                'key': 'mouseUp',
                'value': function _0x511131(_0x3d4d25) {
                    var _0xaab077 = _0x421051['ILaya']['stage'];
                    _0xaab077['off'](_0x421051['Event']['MOUSE_MOVE'], this, this['mouseMove']), _0xaab077['off'](_0x421051['Event']['MOUSE_UP'], this, this['mouseUp']), _0xaab077['off'](_0x421051['Event']['MOUSE_OUT'], this, this['mouseUp']), this['sendChange' + 'Event'](_0x421051['Event']['CHANGED']), this['hideValueT' + 'ext']();
                }
            },
            {
                'key': 'mouseMove',
                'value': function _0x5f4a66(_0xc91f57) {
                    var _0x4eb2de = _0x421051['ILaya']['stage'],
                        _0x524298 = this['_value'];
                    if (this['isVertical'] ? (this['_bar']['y'] += (_0x4eb2de['mouseY'] - this['_ty']) / this['_globalSac' + 'le']['y'], this['_bar']['_y'] > this['_maxMove'] ? this['_bar']['y'] = this['_maxMove'] : this['_bar']['_y'] < 0x0 && (this['_bar']['y'] = 0x0), this['_value'] = this['_bar']['_y'] / this['_maxMove'] * (this['_max'] - this['_min']) + this['_min'], this['_progress'] && (this['_progress']['height'] = this['_bar']['_y'] + 0.5 * this['_bar']['height'])) : (this['_bar']['x'] += (_0x4eb2de['mouseX'] - this['_tx']) / this['_globalSac' + 'le']['x'], this['_bar']['_x'] > this['_maxMove'] ? this['_bar']['x'] = this['_maxMove'] : this['_bar']['_x'] < 0x0 && (this['_bar']['x'] = 0x0), this['_value'] = this['_bar']['_x'] / this['_maxMove'] * (this['_max'] - this['_min']) + this['_min'], this['_progress'] && (this['_progress']['width'] = this['_bar']['_x'] + 0.5 * this['_bar']['width'])), this['_tx'] = _0x4eb2de['mouseX'], this['_ty'] = _0x4eb2de['mouseY'], 0x0 != this['_tick']) {
                        var _0x1937ec = Math['pow'](0xa, (this['_tick'] + '')['length'] - 0x1);
                        this['_value'] = Math['round'](Math['round'](this['_value'] / this['_tick']) * this['_tick'] * _0x1937ec) / _0x1937ec;
                    }
                    this['_value'] != _0x524298 && this['sendChange' + 'Event'](), this['showValueT' + 'ext']();
                }
            },
            {
                'key': 'sendChange' + 'Event',
                'value': function _0x840bfd() {
                    var _0x1753f3 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : _0x421051['Event']['CHANGE'];
                    this['event'](_0x1753f3), this['changeHand' + 'ler'] && this['changeHand' + 'ler']['runWith'](this['_value']);
                }
            },
            {
                'key': 'skin',
                'get': function _0x5ac820() {
                    return this['_skin'];
                },
                'set': function _0x3270ac(_0x2683c0) {
                    this['_skin'] != _0x2683c0 && (this['_skin'] = _0x2683c0, this['_skin'] && !_0x421051['Loader']['getRes'](this['_skin']) ? _0x421051['ILaya']['loader']['load']([
                        this['_skin'],
                        this['_skin']['replace']('.png', '$bar.png')
                    ], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd'])) : this['_skinLoade' + 'd']());
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x1d8870() {
                    this['_bg']['skin'] = this['_skin'], this['_bar']['skin'] = this['_skin']['replace']('.png', '$bar.png');
                    var _0x40d91e = this['_skin']['replace']('.png', '$progress.' + 'png');
                    _0x421051['Loader']['getRes'](_0x40d91e) && (this['_progress'] || (this['addChild'](this['_progress'] = new _0x60b87b()), this['_progress']['sizeGrid'] = this['_bar']['sizeGrid'], this['setChildIn' + 'dex'](this['_progress'], 0x1)), this['_progress']['skin'] = _0x40d91e), this['setBarPoin' + 't'](), this['callLater'](this['changeValu' + 'e']), this['_sizeChang' + 'ed'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'setBarPoin' + 't',
                'value': function _0x4ffae4() {
                    this['isVertical'] ? this['_bar']['x'] = Math['round'](0.5 * (this['_bg']['width'] - this['_bar']['width'])) : this['_bar']['y'] = Math['round'](0.5 * (this['_bg']['height'] - this['_bar']['height']));
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x37f9fd() {
                    return Math['max'](this['_bg']['width'], this['_bar']['width']);
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x1e5d99() {
                    return Math['max'](this['_bg']['height'], this['_bar']['height']);
                }
            },
            {
                'key': '_sizeChang' + 'ed',
                'value': function _0x38a921() {
                    _get2(_getPrototypeOf2(_0x55460a['prototype']), '_sizeChang' + 'ed', this)['call'](this), this['isVertical'] ? this['_bg']['height'] = this['height'] : this['_bg']['width'] = this['width'], this['setBarPoin' + 't'](), this['changeValu' + 'e']();
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x189959() {
                    return this['_bg']['sizeGrid'];
                },
                'set': function _0x3b5c42(_0x3f47bb) {
                    this['_bg']['sizeGrid'] = _0x3f47bb, this['_bar']['sizeGrid'] = _0x3f47bb, this['_progress'] && (this['_progress']['sizeGrid'] = this['_bar']['sizeGrid']);
                }
            },
            {
                'key': 'setSlider',
                'value': function _0x3e48ac(_0x50e6dd, _0x230505, _0x4ea51e) {
                    this['_value'] = -0x1, this['_min'] = _0x50e6dd, this['_max'] = _0x230505 > _0x50e6dd ? _0x230505 : _0x50e6dd, this['value'] = _0x4ea51e < _0x50e6dd ? _0x50e6dd : _0x4ea51e > _0x230505 ? _0x230505 : _0x4ea51e;
                }
            },
            {
                'key': 'tick',
                'get': function _0x2aef34() {
                    return this['_tick'];
                },
                'set': function _0xdc3f6a(_0x1e9a62) {
                    this['_tick'] != _0x1e9a62 && (this['_tick'] = _0x1e9a62, this['callLater'](this['changeValu' + 'e']));
                }
            },
            {
                'key': 'changeValu' + 'e',
                'value': function _0x4881bd() {
                    if (0x0 != this['tick']) {
                        var _0x495c40 = Math['pow'](0xa, (this['_tick'] + '')['length'] - 0x1);
                        this['_value'] = Math['round'](Math['round'](this['_value'] / this['_tick']) * this['_tick'] * _0x495c40) / _0x495c40;
                    }
                    this['_value'] = this['_value'] > this['_max'] ? this['_max'] : this['_value'] < this['_min'] ? this['_min'] : this['_value'];
                    var _0x5d12f3 = this['_max'] - this['_min'];
                    0x0 === _0x5d12f3 && (_0x5d12f3 = 0x1), this['isVertical'] ? (this['_bar']['y'] = (this['_value'] - this['_min']) / _0x5d12f3 * (this['height'] - this['_bar']['height']), this['_progress'] && (this['_progress']['height'] = this['_bar']['_y'] + 0.5 * this['_bar']['height'])) : (this['_bar']['x'] = (this['_value'] - this['_min']) / _0x5d12f3 * (this['width'] - this['_bar']['width']), this['_progress'] && (this['_progress']['width'] = this['_bar']['_x'] + 0.5 * this['_bar']['width']));
                }
            },
            {
                'key': 'max',
                'get': function _0x235c4e() {
                    return this['_max'];
                },
                'set': function _0xbb1c26(_0x16e176) {
                    this['_max'] != _0x16e176 && (this['_max'] = _0x16e176, this['callLater'](this['changeValu' + 'e']));
                }
            },
            {
                'key': 'min',
                'get': function _0x3f4e97() {
                    return this['_min'];
                },
                'set': function _0x2f3d2d(_0x187081) {
                    this['_min'] != _0x187081 && (this['_min'] = _0x187081, this['callLater'](this['changeValu' + 'e']));
                }
            },
            {
                'key': 'value',
                'get': function _0x1054e4() {
                    return this['_value'];
                },
                'set': function _0x503a06(_0x167a7f) {
                    if (this['_value'] != _0x167a7f) {
                        var _0x497fbf = this['_value'];
                        this['_value'] = _0x167a7f, this['changeValu' + 'e'](), this['_value'] != _0x497fbf && this['sendChange' + 'Event']();
                    }
                }
            },
            {
                'key': 'allowClick' + 'Back',
                'get': function _0x3871bb() {
                    return this['_allowClic' + 'kBack'];
                },
                'set': function _0x569485(_0x3730fd) {
                    this['_allowClic' + 'kBack'] != _0x3730fd && (this['_allowClic' + 'kBack'] = _0x3730fd, _0x3730fd ? this['_bg']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onBgMouseD' + 'own']) : this['_bg']['off'](_0x421051['Event']['MOUSE_DOWN'], this, this['onBgMouseD' + 'own']));
                }
            },
            {
                'key': 'onBgMouseD' + 'own',
                'value': function _0x40184a(_0x1edcf2) {
                    var _0x529c15 = this['_bg']['getMousePo' + 'int']();
                    this['isVertical'] ? this['value'] = _0x529c15['y'] / (this['height'] - this['_bar']['height']) * (this['_max'] - this['_min']) + this['_min'] : this['value'] = _0x529c15['x'] / (this['width'] - this['_bar']['width']) * (this['_max'] - this['_min']) + this['_min'];
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x20dc13() {
                    return _get2(_getPrototypeOf2(_0x55460a['prototype']), 'dataSource', this);
                },
                'set': function _0x4431a4(_0x4a5db4) {
                    this['_dataSourc' + 'e'] = _0x4a5db4, 'number' == typeof _0x4a5db4 || 'string' == typeof _0x4a5db4 ? this['value'] = Number(_0x4a5db4) : _set2(_getPrototypeOf2(_0x55460a['prototype']), 'dataSource', _0x4a5db4, this, !![]);
                }
            },
            {
                'key': 'bar',
                'get': function _0x492bec() {
                    return this['_bar'];
                }
            }
        ]), _0x55460a;
    }(_0xb85ca9);
    _0x338786['label'] = null, _0x421051['ILaya']['regClass'](_0x338786), _0x421051['ClassUtils']['regClass']('laya.ui.Sl' + 'ider', _0x338786), _0x421051['ClassUtils']['regClass']('Laya.Slide' + 'r', _0x338786);
    var _0x420c6a = function(_0x9fed6c) {
        _inherits2(_0x2976cc, _0x9fed6c);
        var _0x832f85 = _createSuper2(_0x2976cc);

        function _0x2976cc() {
            var _0x497038, _0x305d0a = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
            return _classCallCheck2(this, _0x2976cc), (_0x497038 = _0x832f85['call'](this), _0x497038['rollRatio'] = 0.97, _0x497038['scaleBar'] = !0x0, _0x497038['autoHide'] = !0x1, _0x497038['elasticDis' + 'tance'] = 0x0, _0x497038['elasticBac' + 'kTime'] = 0x1f4, _0x497038['_showButto' + 'ns'] = _0x434987['showButton' + 's'], _0x497038['_scrollSiz' + 'e'] = 0x1, _0x497038['_thumbPerc' + 'ent'] = 0x1, _0x497038['_lastOffse' + 't'] = 0x0, _0x497038['_checkElas' + 'tic'] = !0x1, _0x497038['_isElastic'] = !0x1, _0x497038['_hide'] = !0x1, _0x497038['_clickOnly'] = !0x0, _0x497038['_touchScro' + 'llEnable'] = _0x434987['touchScrol' + 'lEnable'], _0x497038['_mouseWhee' + 'lEnable'] = _0x434987['mouseWheel' + 'Enable'], _0x497038['skin'] = _0x305d0a, _0x497038['max'] = 0x1), _0x497038;
        }
        return _createClass2(_0x2976cc, [{
                'key': 'destroy',
                'value': function _0x17d926() {
                    var _0x56632c = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    this['stopScroll'](), this['target'] = null, _get2(_getPrototypeOf2(_0x2976cc['prototype']), 'destroy', this)['call'](this, _0x56632c), this['upButton'] && this['upButton']['destroy'](_0x56632c), this['downButton'] && this['downButton']['destroy'](_0x56632c), this['slider'] && this['slider']['destroy'](_0x56632c), this['upButton'] = this['downButton'] = null, this['slider'] = null, this['changeHand' + 'ler'] = null, this['_offsets'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x57091d() {
                    this['addChild'](this['slider'] = new _0x338786()), this['addChild'](this['upButton'] = new _0x19a9b1()), this['addChild'](this['downButton'] = new _0x19a9b1());
                }
            },
            {
                'key': 'initialize',
                'value': function _0x51d7b7() {
                    this['slider']['showLabel'] = !0x1, this['slider']['tick'] = 0x0, this['slider']['on'](_0x421051['Event']['CHANGE'], this, this['onSliderCh' + 'ange']), this['slider']['setSlider'](0x0, 0x0, 0x0), this['upButton']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onButtonMo' + 'useDown']), this['downButton']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onButtonMo' + 'useDown']);
                }
            },
            {
                'key': 'onSliderCh' + 'ange',
                'value': function _0x261a4d() {
                    this['_value'] != this['slider']['value'] && (this['value'] = this['slider']['value']);
                }
            },
            {
                'key': 'onButtonMo' + 'useDown',
                'value': function _0x2ef940(_0x231ded) {
                    var _0x3fcf4d = _0x231ded['currentTar' + 'get'] === this['upButton'];
                    this['slide'](_0x3fcf4d), _0x421051['ILaya']['timer']['once'](_0x557f21['scrollBarD' + 'elayTime'], this, this['startLoop'], [_0x3fcf4d]), _0x421051['ILaya']['stage']['once'](_0x421051['Event']['MOUSE_UP'], this, this['onStageMou' + 'seUp']);
                }
            },
            {
                'key': 'startLoop',
                'value': function _0x257e79(_0x77b3b9) {
                    _0x421051['ILaya']['timer']['frameLoop'](0x1, this, this['slide'], [_0x77b3b9]);
                }
            },
            {
                'key': 'slide',
                'value': function _0x1eb0a5(_0x1b7a41) {
                    _0x1b7a41 ? this['value'] -= this['_scrollSiz' + 'e'] : this['value'] += this['_scrollSiz' + 'e'];
                }
            },
            {
                'key': 'onStageMou' + 'seUp',
                'value': function _0x519e30(_0x12258a) {
                    _0x421051['ILaya']['timer']['clear'](this, this['startLoop']), _0x421051['ILaya']['timer']['clear'](this, this['slide']);
                }
            },
            {
                'key': 'skin',
                'get': function _0x5f4ae1() {
                    return this['_skin'];
                },
                'set': function _0x464b20(_0x37cb1f) {
                    '\x20' != _0x37cb1f && this['_skin'] != _0x37cb1f && (this['_skin'] = _0x37cb1f, this['_skin'] && !_0x421051['Loader']['getRes'](this['_skin']) ? _0x421051['ILaya']['loader']['load']([
                        this['_skin'],
                        this['_skin']['replace']('.png', '$up.png'),
                        this['_skin']['replace']('.png', '$down.png'),
                        this['_skin']['replace']('.png', '$bar.png')
                    ], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd'])) : this['_skinLoade' + 'd']());
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x2bc9a3() {
                    this['slider']['skin'] = this['_skin'], this['callLater'](this['changeScro' + 'llBar']), this['_sizeChang' + 'ed'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'changeScro' + 'llBar',
                'value': function _0x2f98b5() {
                    this['upButton']['visible'] = this['_showButto' + 'ns'], this['downButton']['visible'] = this['_showButto' + 'ns'], this['_showButto' + 'ns'] && (this['upButton']['skin'] = this['_skin']['replace']('.png', '$up.png'), this['downButton']['skin'] = this['_skin']['replace']('.png', '$down.png')), this['slider']['isVertical'] ? this['slider']['y'] = this['_showButto' + 'ns'] ? this['upButton']['height'] : 0x0 : this['slider']['x'] = this['_showButto' + 'ns'] ? this['upButton']['width'] : 0x0, this['resetPosit' + 'ions'](), this['repaint']();
                }
            },
            {
                'key': '_sizeChang' + 'ed',
                'value': function _0x345e3c() {
                    _get2(_getPrototypeOf2(_0x2976cc['prototype']), '_sizeChang' + 'ed', this)['call'](this), this['repaint'](), this['resetPosit' + 'ions'](), this['event'](_0x421051['Event']['CHANGE']), this['changeHand' + 'ler'] && this['changeHand' + 'ler']['runWith'](this['value']);
                }
            },
            {
                'key': 'resetPosit' + 'ions',
                'value': function _0x4b28d2() {
                    this['slider']['isVertical'] ? this['slider']['height'] = this['height'] - (this['_showButto' + 'ns'] ? this['upButton']['height'] + this['downButton']['height'] : 0x0) : this['slider']['width'] = this['width'] - (this['_showButto' + 'ns'] ? this['upButton']['width'] + this['downButton']['width'] : 0x0), this['resetButto' + 'nPosition']();
                }
            },
            {
                'key': 'resetButto' + 'nPosition',
                'value': function _0x51e64a() {
                    this['slider']['isVertical'] ? this['downButton']['y'] = this['slider']['_y'] + this['slider']['height'] : this['downButton']['x'] = this['slider']['_x'] + this['slider']['width'];
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x5f0200() {
                    return this['slider']['isVertical'] ? this['slider']['width'] : 0x64;
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x452680() {
                    return this['slider']['isVertical'] ? 0x64 : this['slider']['height'];
                }
            },
            {
                'key': 'setScroll',
                'value': function _0x51231b(_0x2cfccc, _0x423520, _0x4085d4) {
                    this['runCallLat' + 'er'](this['_sizeChang' + 'ed']), this['slider']['setSlider'](_0x2cfccc, _0x423520, _0x4085d4), this['slider']['bar']['visible'] = _0x423520 > 0x0, !this['_hide'] && this['autoHide'] && (this['visible'] = !0x1);
                }
            },
            {
                'key': 'max',
                'get': function _0x1b1cd4() {
                    return this['slider']['max'];
                },
                'set': function _0x193f04(_0x57e7eb) {
                    this['slider']['max'] = _0x57e7eb;
                }
            },
            {
                'key': 'min',
                'get': function _0x41582a() {
                    return this['slider']['min'];
                },
                'set': function _0x95e175(_0xc2c375) {
                    this['slider']['min'] = _0xc2c375;
                }
            },
            {
                'key': 'value',
                'get': function _0x4deb5f() {
                    return this['_value'];
                },
                'set': function _0x2ee76a(_0x54e580) {
                    _0x54e580 !== this['_value'] && (this['_value'] = _0x54e580, this['_isElastic'] || (this['slider']['_value'] != _0x54e580 && (this['slider']['_value'] = _0x54e580, this['slider']['changeValu' + 'e']()), this['_value'] = this['slider']['_value']), this['event'](_0x421051['Event']['CHANGE']), this['changeHand' + 'ler'] && this['changeHand' + 'ler']['runWith'](this['_value']));
                }
            },
            {
                'key': 'isVertical',
                'get': function _0x298eff() {
                    return this['slider']['isVertical'];
                },
                'set': function _0x4d9b5a(_0x398aae) {
                    this['slider']['isVertical'] = _0x398aae;
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x5eda85() {
                    return this['slider']['sizeGrid'];
                },
                'set': function _0x150363(_0x54d92a) {
                    this['slider']['sizeGrid'] = _0x54d92a;
                }
            },
            {
                'key': 'scrollSize',
                'get': function _0x1d9bc7() {
                    return this['_scrollSiz' + 'e'];
                },
                'set': function _0x535587(_0x406562) {
                    this['_scrollSiz' + 'e'] = _0x406562;
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x4d3693() {
                    return _get2(_getPrototypeOf2(_0x2976cc['prototype']), 'dataSource', this);
                },
                'set': function _0x48f109(_0x36cf80) {
                    this['_dataSourc' + 'e'] = _0x36cf80, 'number' == typeof _0x36cf80 || 'string' == typeof _0x36cf80 ? this['value'] = Number(_0x36cf80) : _set2(_getPrototypeOf2(_0x2976cc['prototype']), 'dataSource', _0x36cf80, this, !![]);
                }
            },
            {
                'key': 'thumbPerce' + 'nt',
                'get': function _0x2527b0() {
                    return this['_thumbPerc' + 'ent'];
                },
                'set': function _0x550eee(_0x2bb431) {
                    this['runCallLat' + 'er'](this['changeScro' + 'llBar']), this['runCallLat' + 'er'](this['_sizeChang' + 'ed']), _0x2bb431 = _0x2bb431 >= 0x1 ? 0.99 : _0x2bb431, this['_thumbPerc' + 'ent'] = _0x2bb431, this['scaleBar'] && (this['slider']['isVertical'] ? this['slider']['bar']['height'] = Math['max'](this['slider']['height'] * _0x2bb431, _0x557f21['scrollBarM' + 'inNum']) : this['slider']['bar']['width'] = Math['max'](this['slider']['width'] * _0x2bb431, _0x557f21['scrollBarM' + 'inNum']));
                }
            },
            {
                'key': 'target',
                'get': function _0x25d40f() {
                    return this['_target'];
                },
                'set': function _0x5a2e07(_0x2e87c7) {
                    this['_target'] && (this['_target']['off'](_0x421051['Event']['MOUSE_WHEE' + 'L'], this, this['onTargetMo' + 'useWheel']), this['_target']['off'](_0x421051['Event']['MOUSE_DOWN'], this, this['onTargetMo' + 'useDown'])), this['_target'] = _0x2e87c7, _0x2e87c7 && (this['_mouseWhee' + 'lEnable'] && this['_target']['on'](_0x421051['Event']['MOUSE_WHEE' + 'L'], this, this['onTargetMo' + 'useWheel']), this['_touchScro' + 'llEnable'] && this['_target']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onTargetMo' + 'useDown']));
                }
            },
            {
                'key': 'hide',
                'get': function _0x1e1130() {
                    return this['_hide'];
                },
                'set': function _0x3532db(_0x33be45) {
                    this['_hide'] = _0x33be45, this['visible'] = !_0x33be45;
                }
            },
            {
                'key': 'showButton' + 's',
                'get': function _0x1399b5() {
                    return this['_showButto' + 'ns'];
                },
                'set': function _0x13bdd0(_0x597e64) {
                    this['_showButto' + 'ns'] = _0x597e64, this['callLater'](this['changeScro' + 'llBar']);
                }
            },
            {
                'key': 'touchScrol' + 'lEnable',
                'get': function _0x102afc() {
                    return this['_touchScro' + 'llEnable'];
                },
                'set': function _0x289d08(_0x3eab5f) {
                    this['_touchScro' + 'llEnable'] = _0x3eab5f, this['target'] = this['_target'];
                }
            },
            {
                'key': 'mouseWheel' + 'Enable',
                'get': function _0x32256() {
                    return this['_mouseWhee' + 'lEnable'];
                },
                'set': function _0x2c9511(_0x55a4cb) {
                    this['_mouseWhee' + 'lEnable'] = _0x55a4cb, this['target'] = this['_target'];
                }
            },
            {
                'key': 'onTargetMo' + 'useWheel',
                'value': function _0x2e8640(_0x23a3a9) {
                    this['value'] -= _0x23a3a9['delta'] * this['_scrollSiz' + 'e'], this['target'] = this['_target'];
                }
            },
            {
                'key': 'onTargetMo' + 'useDown',
                'value': function _0x548f9b(_0x31555b) {
                    this['isLockedFu' + 'n'] && !this['isLockedFu' + 'n'](_0x31555b) || (this['event'](_0x421051['Event']['END']), this['_clickOnly'] = !0x0, this['_lastOffse' + 't'] = 0x0, this['_checkElas' + 'tic'] = !0x1, this['_lastPoint'] || (this['_lastPoint'] = new _0x421051['Point']()), this['_lastPoint']['setTo'](_0x421051['ILaya']['stage']['mouseX'], _0x421051['ILaya']['stage']['mouseY']), _0x421051['ILaya']['timer']['clear'](this, this['tweenMove']), _0x421051['Tween']['clearTween'](this), _0x421051['ILaya']['stage']['once'](_0x421051['Event']['MOUSE_UP'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['stage']['once'](_0x421051['Event']['MOUSE_OUT'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['timer']['frameLoop'](0x1, this, this['loop']));
                }
            },
            {
                'key': 'startDragF' + 'orce',
                'value': function _0x3eb865() {
                    this['_clickOnly'] = !0x0, this['_lastOffse' + 't'] = 0x0, this['_checkElas' + 'tic'] = !0x1, this['_lastPoint'] || (this['_lastPoint'] = new _0x421051['Point']()), this['_lastPoint']['setTo'](_0x421051['ILaya']['stage']['mouseX'], _0x421051['ILaya']['stage']['mouseY']), _0x421051['ILaya']['timer']['clear'](this, this['tweenMove']), _0x421051['Tween']['clearTween'](this), _0x421051['ILaya']['stage']['once'](_0x421051['Event']['MOUSE_UP'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['stage']['once'](_0x421051['Event']['MOUSE_OUT'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['timer']['frameLoop'](0x1, this, this['loop']);
                }
            },
            {
                'key': 'cancelDrag' + 'Op',
                'value': function _0x4579d1() {
                    _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_UP'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_OUT'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['timer']['clear'](this, this['tweenMove']), _0x421051['ILaya']['timer']['clear'](this, this['loop']), this['_target']['mouseEnabl' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'checkTrigg' + 'ers',
                'value': function _0x53e0ef() {
                    var _0x576366 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x1;
                    return this['value'] >= 0x0 && this['value'] - this['_lastOffse' + 't'] <= 0x0 && this['triggerDow' + 'nDragLimit'] && this['triggerDow' + 'nDragLimit'](_0x576366) ? (this['cancelDrag' + 'Op'](), this['value'] = 0x0, !0x0) : !!(this['value'] <= this['max'] && this['value'] - this['_lastOffse' + 't'] >= this['max'] && this['triggerUpD' + 'ragLimit'] && this['triggerUpD' + 'ragLimit'](_0x576366)) && (this['cancelDrag' + 'Op'](), this['value'] = this['max'], !0x0);
                }
            },
            {
                'key': 'lastOffset',
                'get': function _0x1d6135() {
                    return this['_lastOffse' + 't'];
                }
            },
            {
                'key': 'startTween' + 'MoveForce',
                'value': function _0x4793da(_0xe64ed0) {
                    this['_lastOffse' + 't'] = _0xe64ed0, _0x421051['ILaya']['timer']['frameLoop'](0x1, this, this['tweenMove'], [0xc8]);
                }
            },
            {
                'key': 'loop',
                'value': function _0x1733a0() {
                    var _0x13edb4 = _0x421051['ILaya']['stage']['mouseY'],
                        _0x32e095 = _0x421051['ILaya']['stage']['mouseX'];
                    if (this['_lastOffse' + 't'] = this['isVertical'] ? _0x13edb4 - this['_lastPoint']['y'] : _0x32e095 - this['_lastPoint']['x'], this['_clickOnly']) {
                        if (!(Math['abs'](this['_lastOffse' + 't'] * (this['isVertical'] ? _0x421051['ILaya']['stage']['_canvasTra' + 'nsform']['getScaleY']() : _0x421051['ILaya']['stage']['_canvasTra' + 'nsform']['getScaleX']())) > 0x1))
                            return;
                        if (this['_clickOnly'] = !0x1, this['checkTrigg' + 'ers']())
                            return;
                        this['_offsets'] || (this['_offsets'] = []), this['_offsets']['length'] = 0x0, this['_target']['mouseEnabl' + 'ed'] = !0x1, !this['hide'] && this['autoHide'] && (this['alpha'] = 0x1, this['visible'] = !0x0), this['event'](_0x421051['Event']['START']);
                    } else {
                        if (this['checkTrigg' + 'ers']())
                            return;
                    }
                    this['_offsets']['push'](this['_lastOffse' + 't']), this['_lastPoint']['x'] = _0x32e095, this['_lastPoint']['y'] = _0x13edb4, 0x0 !== this['_lastOffse' + 't'] && (this['_checkElas' + 'tic'] || (this['elasticDis' + 'tance'] > 0x0 ? this['_checkElas' + 'tic'] || 0x0 == this['_lastOffse' + 't'] || (this['_lastOffse' + 't'] > 0x0 && this['_value'] <= this['min'] || this['_lastOffse' + 't'] < 0x0 && this['_value'] >= this['max'] ? (this['_isElastic'] = !0x0, this['_checkElas' + 'tic'] = !0x0) : this['_isElastic'] = !0x1) : this['_checkElas' + 'tic'] = !0x0), this['_isElastic'] ? this['_value'] <= this['min'] ? this['_lastOffse' + 't'] > 0x0 ? this['value'] -= this['_lastOffse' + 't'] * Math['max'](0x0, 0x1 - (this['min'] - this['_value']) / this['elasticDis' + 'tance']) : (this['value'] -= 0.5 * this['_lastOffse' + 't'], this['_value'] >= this['min'] && (this['_checkElas' + 'tic'] = !0x1)) : this['_value'] >= this['max'] && (this['_lastOffse' + 't'] < 0x0 ? this['value'] -= this['_lastOffse' + 't'] * Math['max'](0x0, 0x1 - (this['_value'] - this['max']) / this['elasticDis' + 'tance']) : (this['value'] -= 0.5 * this['_lastOffse' + 't'], this['_value'] <= this['max'] && (this['_checkElas' + 'tic'] = !0x1))) : this['value'] -= this['_lastOffse' + 't']);
                }
            },
            {
                'key': 'onStageMou' + 'seUp2',
                'value': function _0x7215d3(_0x4a8b4f) {
                    if (_0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_UP'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_OUT'], this, this['onStageMou' + 'seUp2']), _0x421051['ILaya']['timer']['clear'](this, this['loop']), !(this['_clickOnly'] && this['_value'] >= this['min'] && this['_value'] <= this['max'])) {
                        if (this['_target']['mouseEnabl' + 'ed'] = !0x0, this['_isElastic'])
                            this['_value'] < this['min'] ? _0x421051['Tween']['to'](this, {
                                'value': this['min']
                            }, this['elasticBac' + 'kTime'], _0x421051['Ease']['sineOut'], _0x421051['Handler']['create'](this, this['elasticOve' + 'r'])) : this['_value'] > this['max'] && _0x421051['Tween']['to'](this, {
                                'value': this['max']
                            }, this['elasticBac' + 'kTime'], _0x421051['Ease']['sineOut'], _0x421051['Handler']['create'](this, this['elasticOve' + 'r']));
                        else {
                            if (!this['_offsets'])
                                return;
                            this['_offsets']['length'] < 0x1 && (this['_offsets'][0x0] = this['isVertical'] ? _0x421051['ILaya']['stage']['mouseY'] - this['_lastPoint']['y'] : _0x421051['ILaya']['stage']['mouseX'] - this['_lastPoint']['x']);
                            for (var _0x3a05fb = 0x0, _0x4036e7 = Math['min'](this['_offsets']['length'], 0x3), _0x7da51c = 0x0; _0x7da51c < _0x4036e7; _0x7da51c++) {
                                _0x3a05fb += this['_offsets'][this['_offsets']['length'] - 0x1 - _0x7da51c];
                            }
                            if (this['_lastOffse' + 't'] = _0x3a05fb / _0x4036e7, (_0x3a05fb = Math['abs'](this['_lastOffse' + 't'])) < 0x2)
                                return void this['event'](_0x421051['Event']['END']);
                            _0x3a05fb > 0xfa && (this['_lastOffse' + 't'] = this['_lastOffse' + 't'] > 0x0 ? 0xfa : -0xfa);
                            var _0x4ef90d = Math['round'](Math['abs'](this['elasticDis' + 'tance'] * (this['_lastOffse' + 't'] / 0x96)));
                            _0x421051['ILaya']['timer']['frameLoop'](0x1, this, this['tweenMove'], [_0x4ef90d]);
                        }
                    }
                }
            },
            {
                'key': 'elasticOve' + 'r',
                'value': function _0xd4d24b() {
                    this['_isElastic'] = !0x1, !this['hide'] && this['autoHide'] && _0x421051['Tween']['to'](this, {
                        'alpha': 0x0
                    }, 0x1f4), this['event'](_0x421051['Event']['END']);
                }
            },
            {
                'key': 'tweenMove',
                'value': function _0x268307(_0x2ff8fd) {
                    var _0x312ce2;
                    if ((this['_lastOffse' + 't'] *= this['rollRatio'], !this['checkTrigg' + 'ers'](!0x0)) && (_0x2ff8fd > 0x0 && (this['_lastOffse' + 't'] > 0x0 && this['value'] <= this['min'] ? (this['_isElastic'] = !0x0, _0x312ce2 = 0.5 * -(this['min'] - _0x2ff8fd - this['value']), this['_lastOffse' + 't'] > _0x312ce2 && (this['_lastOffse' + 't'] = _0x312ce2)) : this['_lastOffse' + 't'] < 0x0 && this['value'] >= this['max'] && (this['_isElastic'] = !0x0, _0x312ce2 = 0.5 * -(this['max'] + _0x2ff8fd - this['value']), this['_lastOffse' + 't'] < _0x312ce2 && (this['_lastOffse' + 't'] = _0x312ce2))), this['value'] -= this['_lastOffse' + 't'], Math['abs'](this['_lastOffse' + 't']) < 0.1)) {
                        if (_0x421051['ILaya']['timer']['clear'](this, this['tweenMove']), this['_isElastic'])
                            return void(this['_value'] < this['min'] ? _0x421051['Tween']['to'](this, {
                                'value': this['min']
                            }, this['elasticBac' + 'kTime'], _0x421051['Ease']['sineOut'], _0x421051['Handler']['create'](this, this['elasticOve' + 'r'])) : this['_value'] > this['max'] ? _0x421051['Tween']['to'](this, {
                                'value': this['max']
                            }, this['elasticBac' + 'kTime'], _0x421051['Ease']['sineOut'], _0x421051['Handler']['create'](this, this['elasticOve' + 'r'])) : this['elasticOve' + 'r']());
                        this['event'](_0x421051['Event']['END']), !this['hide'] && this['autoHide'] && _0x421051['Tween']['to'](this, {
                            'alpha': 0x0
                        }, 0x1f4);
                    }
                }
            },
            {
                'key': 'stopScroll',
                'value': function _0x37b8b8() {
                    this['onStageMou' + 'seUp2'](null), _0x421051['ILaya']['timer']['clear'](this, this['tweenMove']), _0x421051['Tween']['clearTween'](this);
                }
            },
            {
                'key': 'tick',
                'get': function _0x3288d1() {
                    return this['slider']['tick'];
                },
                'set': function _0x33bc2a(_0x2e35fa) {
                    this['slider']['tick'] = _0x2e35fa;
                }
            }
        ]), _0x2976cc;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x420c6a), _0x421051['ClassUtils']['regClass']('laya.ui.Sc' + 'rollBar', _0x420c6a), _0x421051['ClassUtils']['regClass']('Laya.Scrol' + 'lBar', _0x420c6a);
    var _0x3bbb32 = function(_0x2173ae) {
        _inherits2(_0x346485, _0x2173ae);
        var _0x291027 = _createSuper2(_0x346485);

        function _0x346485() {
            return _classCallCheck2(this, _0x346485), _0x291027['apply'](this, arguments);
        }
        return _0x346485;
    }(_0x420c6a);
    _0x421051['ILaya']['regClass'](_0x3bbb32), _0x421051['ClassUtils']['regClass']('laya.ui.VS' + 'crollBar', _0x3bbb32), _0x421051['ClassUtils']['regClass']('Laya.VScro' + 'llBar', _0x3bbb32);
    var _0x4d9fe6 = function(_0x2a18a1) {
        _inherits2(_0x3425ad, _0x2a18a1);
        var _0x494981 = _createSuper2(_0x3425ad);

        function _0x3425ad() {
            return _classCallCheck2(this, _0x3425ad), _0x494981['apply'](this, arguments);
        }
        return _createClass2(_0x3425ad, [{
            'key': 'initialize',
            'value': function _0x2b4690() {
                _get2(_getPrototypeOf2(_0x3425ad['prototype']), 'initialize', this)['call'](this), this['slider']['isVertical'] = !0x1;
            }
        }]), _0x3425ad;
    }(_0x420c6a);
    _0x421051['ILaya']['regClass'](_0x4d9fe6), _0x421051['ClassUtils']['regClass']('laya.ui.HS' + 'crollBar', _0x4d9fe6), _0x421051['ClassUtils']['regClass']('Laya.HScro' + 'llBar', _0x4d9fe6);
    var _0x2ff7f7 = function(_0x398f74) {
        _inherits2(_0x1ab808, _0x398f74);
        var _0xc3b630 = _createSuper2(_0x1ab808);

        function _0x1ab808() {
            var _0x31c379;
            return _classCallCheck2(this, _0x1ab808), (_0x31c379 = _0xc3b630['apply'](this, arguments), _0x31c379['selectEnab' + 'le'] = !0x1, _0x31c379['totalPage'] = 0x0, _0x31c379['_$componen' + 'tType'] = 'List', _0x31c379['_repeatX'] = 0x0, _0x31c379['_repeatY'] = 0x0, _0x31c379['_repeatX2'] = 0x0, _0x31c379['_repeatY2'] = 0x0, _0x31c379['_spaceX'] = 0x0, _0x31c379['_spaceY'] = 0x0, _0x31c379['_cells'] = [], _0x31c379['_startInde' + 'x'] = 0x0, _0x31c379['_selectedI' + 'ndex'] = -0x1, _0x31c379['_page'] = 0x0, _0x31c379['_isVertica' + 'l'] = !0x0, _0x31c379['_cellSize'] = 0x14, _0x31c379['_cellOffse' + 't'] = 0x0, _0x31c379['_createdLi' + 'ne'] = 0x0, _0x31c379['_offset'] = new _0x421051['Point'](), _0x31c379['_usedCache'] = null, _0x31c379['_elasticEn' + 'abled'] = !0x1, _0x31c379['_preLen'] = 0x0), _0x31c379;
        }
        return _createClass2(_0x1ab808, [{
                'key': 'destroy',
                'value': function _0xd7c9b2() {
                    var _0x3db457 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    this['_content'] && this['_content']['destroy'](_0x3db457), this['_scrollBar'] && this['_scrollBar']['destroy'](_0x3db457), _get2(_getPrototypeOf2(_0x1ab808['prototype']), 'destroy', this)['call'](this, _0x3db457), this['_content'] = null, this['_scrollBar'] = null, this['_itemRende' + 'r'] = null, this['_cells'] = null, this['_array'] = null, this['selectHand' + 'ler'] = this['renderHand' + 'ler'] = this['mouseHandl' + 'er'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x572b96() {
                    this['addChild'](this['_content'] = new _0x1dd71b());
                }
            },
            {
                'key': 'cacheAs',
                'get': function _0x4e6a9f() {
                    return _get2(_getPrototypeOf2(_0x1ab808['prototype']), 'cacheAs', this);
                },
                'set': function _0x5e293f(_0x4b9a44) {
                    _set2(_getPrototypeOf2(_0x1ab808['prototype']), 'cacheAs', _0x4b9a44, this, !![]), this['_scrollBar'] && (this['_usedCache'] = null, 'none' !== _0x4b9a44 ? this['_scrollBar']['on'](_0x421051['Event']['START'], this, this['onScrollSt' + 'art']) : this['_scrollBar']['off'](_0x421051['Event']['START'], this, this['onScrollSt' + 'art']));
                }
            },
            {
                'key': 'onScrollSt' + 'art',
                'value': function _0x41f5ab() {
                    this['_usedCache'] || (this['_usedCache'] = _get2(_getPrototypeOf2(_0x1ab808['prototype']), 'cacheAs', this)), _set2(_getPrototypeOf2(_0x1ab808['prototype']), 'cacheAs', 'none', this, !![]), this['_scrollBar']['once'](_0x421051['Event']['END'], this, this['onScrollEn' + 'd']);
                }
            },
            {
                'key': 'onScrollEn' + 'd',
                'value': function _0x230544() {
                    _set2(_getPrototypeOf2(_0x1ab808['prototype']), 'cacheAs', this['_usedCache'], this, !![]);
                }
            },
            {
                'key': 'content',
                'get': function _0x1d264e() {
                    return this['_content'];
                }
            },
            {
                'key': 'vScrollBar' + 'Skin',
                'get': function _0x389a1b() {
                    return this['_scrollBar'] ? this['_scrollBar']['skin'] : null;
                },
                'set': function _0x1c0166(_0x4b978f) {
                    this['_removePre' + 'ScrollBar']();
                    var _0x26beee = new _0x3bbb32();
                    _0x26beee['name'] = 'scrollBar', _0x26beee['right'] = 0x0, _0x26beee['skin'] = _0x4b978f, _0x26beee['elasticDis' + 'tance'] = this['_elasticEn' + 'abled'] ? 0xc8 : 0x0, this['scrollBar'] = _0x26beee, this['addChild'](_0x26beee), this['_setCellCh' + 'anged']();
                }
            },
            {
                'key': '_removePre' + 'ScrollBar',
                'value': function _0x543ba9() {
                    var _0x46582a = this['removeChil' + 'dByName']('scrollBar');
                    _0x46582a && _0x46582a['destroy'](!0x0);
                }
            },
            {
                'key': 'hScrollBar' + 'Skin',
                'get': function _0x4538d9() {
                    return this['_scrollBar'] ? this['_scrollBar']['skin'] : null;
                },
                'set': function _0x1de799(_0x5dd9af) {
                    this['_removePre' + 'ScrollBar']();
                    var _0x4718a3 = new _0x4d9fe6();
                    _0x4718a3['name'] = 'scrollBar', _0x4718a3['bottom'] = 0x0, _0x4718a3['skin'] = _0x5dd9af, _0x4718a3['elasticDis' + 'tance'] = this['_elasticEn' + 'abled'] ? 0xc8 : 0x0, this['scrollBar'] = _0x4718a3, this['addChild'](_0x4718a3), this['_setCellCh' + 'anged']();
                }
            },
            {
                'key': 'scrollBar',
                'get': function _0x28a798() {
                    return this['_scrollBar'];
                },
                'set': function _0x3b4c2c(_0x1903bf) {
                    this['_scrollBar'] != _0x1903bf && (this['_scrollBar'] = _0x1903bf, _0x1903bf && (this['_isVertica' + 'l'] = this['_scrollBar']['isVertical'], this['addChild'](this['_scrollBar']), this['_scrollBar']['on'](_0x421051['Event']['CHANGE'], this, this['onScrollBa' + 'rChange'])));
                }
            },
            {
                'key': 'itemRender',
                'get': function _0x207d40() {
                    return this['_itemRende' + 'r'];
                },
                'set': function _0x744614(_0x1a8979) {
                    if (this['_itemRende' + 'r'] != _0x1a8979) {
                        this['_itemRende' + 'r'] = _0x1a8979;
                        for (var _0x252660 = this['_cells']['length'] - 0x1; _0x252660 > -0x1; _0x252660--) {
                            this['_cells'][_0x252660]['destroy']();
                        }
                        this['_cells']['length'] = 0x0, this['_setCellCh' + 'anged']();
                    }
                }
            },
            {
                'key': 'width',
                'get': function _0x4cc060() {
                    return _get2(_getPrototypeOf2(_0x1ab808['prototype']), 'width', this);
                },
                'set': function _0x5d18a8(_0x5535b6) {
                    _0x5535b6 != this['_width'] && (_set2(_getPrototypeOf2(_0x1ab808['prototype']), 'width', _0x5535b6, this, !![]), this['_setCellCh' + 'anged']());
                }
            },
            {
                'key': 'height',
                'get': function _0x1b339d() {
                    return _get2(_getPrototypeOf2(_0x1ab808['prototype']), 'height', this);
                },
                'set': function _0x2d97a3(_0x441bf0) {
                    _0x441bf0 != this['_height'] && (_set2(_getPrototypeOf2(_0x1ab808['prototype']), 'height', _0x441bf0, this, !![]), this['_setCellCh' + 'anged']());
                }
            },
            {
                'key': 'repeatX',
                'get': function _0x33d760() {
                    return this['_repeatX'] > 0x0 ? this['_repeatX'] : this['_repeatX2'] > 0x0 ? this['_repeatX2'] : 0x1;
                },
                'set': function _0x49078f(_0x42fe37) {
                    this['_repeatX'] = _0x42fe37, this['_setCellCh' + 'anged']();
                }
            },
            {
                'key': 'repeatY',
                'get': function _0xb4a245() {
                    return this['_repeatY'] > 0x0 ? this['_repeatY'] : this['_repeatY2'] > 0x0 ? this['_repeatY2'] : 0x1;
                },
                'set': function _0x491a1a(_0x256b76) {
                    this['_repeatY'] = _0x256b76, this['_setCellCh' + 'anged']();
                }
            },
            {
                'key': 'spaceX',
                'get': function _0x1069ff() {
                    return this['_spaceX'];
                },
                'set': function _0x3f94a1(_0x53c461) {
                    this['_spaceX'] = _0x53c461, this['_setCellCh' + 'anged']();
                }
            },
            {
                'key': 'spaceY',
                'get': function _0x4bc6a8() {
                    return this['_spaceY'];
                },
                'set': function _0x1b073a(_0x32d4f0) {
                    this['_spaceY'] = _0x32d4f0, this['_setCellCh' + 'anged']();
                }
            },
            {
                'key': 'changeCell' + 's',
                'value': function _0xf9928f() {
                    if (this['_cellChang' + 'ed'] = !0x1, this['_itemRende' + 'r']) {
                        this['scrollBar'] = this['getChildBy' + 'Name']('scrollBar');
                        var _0x574ae4 = this['_getOneCel' + 'l'](),
                            _0x49b4e5 = _0x574ae4['width'] + this['_spaceX'] || 0x1,
                            _0x3983b0 = _0x574ae4['height'] + this['_spaceY'] || 0x1;
                        this['_width'] > 0x0 && (this['_repeatX2'] = this['_isVertica' + 'l'] ? Math['round'](this['_width'] / _0x49b4e5) : Math['ceil'](this['_width'] / _0x49b4e5)), this['_height'] > 0x0 && (this['_repeatY2'] = this['_isVertica' + 'l'] ? Math['ceil'](this['_height'] / _0x3983b0) : Math['round'](this['_height'] / _0x3983b0));
                        var _0x21d268 = this['_width'] ? this['_width'] : _0x49b4e5 * this['repeatX'] - this['_spaceX'],
                            _0x313518 = this['_height'] ? this['_height'] : _0x3983b0 * this['repeatY'] - this['_spaceY'];
                        this['_cellSize'] = this['_isVertica' + 'l'] ? _0x3983b0 : _0x49b4e5, this['_cellOffse' + 't'] = this['_isVertica' + 'l'] ? _0x3983b0 * Math['max'](this['_repeatY2'], this['_repeatY']) - _0x313518 - this['_spaceY'] : _0x49b4e5 * Math['max'](this['_repeatX2'], this['_repeatX']) - _0x21d268 - this['_spaceX'], this['_isVertica' + 'l'] && this['vScrollBar' + 'Skin'] ? this['_scrollBar']['height'] = _0x313518 : !this['_isVertica' + 'l'] && this['hScrollBar' + 'Skin'] && (this['_scrollBar']['width'] = _0x21d268), this['setContent' + 'Size'](_0x21d268, _0x313518);
                        var _0x4dcdc2 = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'],
                            _0x390b1f = (this['_isVertica' + 'l'] ? this['repeatY'] : this['repeatX']) + (this['_scrollBar'] ? 0x1 : 0x0);
                        this['_createIte' + 'ms'](0x0, _0x4dcdc2, _0x390b1f), this['_createdLi' + 'ne'] = _0x390b1f, this['_array'] && (this['array'] = this['_array'], this['runCallLat' + 'er'](this['renderItem' + 's']));
                    }
                }
            },
            {
                'key': '_getOneCel' + 'l',
                'value': function _0x2460d4() {
                    if (0x0 === this['_cells']['length']) {
                        var _0x2433e9 = this['createItem']();
                        if (this['_offset']['setTo'](_0x2433e9['_x'], _0x2433e9['_y']), this['cacheConte' + 'nt'])
                            return _0x2433e9;
                        this['_cells']['push'](_0x2433e9);
                    }
                    return this['_cells'][0x0];
                }
            },
            {
                'key': '_createIte' + 'ms',
                'value': function _0x515b60(_0x52a5b6, _0x11e14a, _0x161947) {
                    var _0x2de0a7 = this['_content'],
                        _0x4e50fa = this['_getOneCel' + 'l'](),
                        _0x1caa34 = _0x4e50fa['width'] + this['_spaceX'],
                        _0x45127f = _0x4e50fa['height'] + this['_spaceY'];
                    if (this['cacheConte' + 'nt']) {
                        var _0x26e15e = new _0x1dd71b();
                        _0x26e15e['cacheAs'] = 'normal', _0x26e15e['pos']((this['_isVertica' + 'l'] ? 0x0 : _0x52a5b6) * _0x1caa34, (this['_isVertica' + 'l'] ? _0x52a5b6 : 0x0) * _0x45127f), this['_content']['addChild'](_0x26e15e), _0x2de0a7 = _0x26e15e;
                    } else {
                        for (var _0x2e7edc = [], _0x5e2eb3 = this['_cells']['length'] - 0x1; _0x5e2eb3 > -0x1; _0x5e2eb3--) {
                            var _0x39e78f = this['_cells'][_0x5e2eb3];
                            _0x39e78f['removeSelf'](), _0x2e7edc['push'](_0x39e78f);
                        }
                        this['_cells']['length'] = 0x0;
                    }
                    for (var _0x250dee = _0x52a5b6; _0x250dee < _0x161947; _0x250dee++) {
                        for (var _0x57f839 = 0x0; _0x57f839 < _0x11e14a; _0x57f839++) {
                            (_0x4e50fa = _0x2e7edc && _0x2e7edc['length'] ? _0x2e7edc['pop']() : this['createItem']())['x'] = (this['_isVertica' + 'l'] ? _0x57f839 : _0x250dee) * _0x1caa34 - _0x2de0a7['_x'], _0x4e50fa['y'] = (this['_isVertica' + 'l'] ? _0x250dee : _0x57f839) * _0x45127f - _0x2de0a7['_y'], _0x4e50fa['name'] = 'item' + (_0x250dee * _0x11e14a + _0x57f839), _0x2de0a7['addChild'](_0x4e50fa), this['addCell'](_0x4e50fa);
                        }
                    }
                }
            },
            {
                'key': 'createItem',
                'value': function _0x46c3f4() {
                    var _0x45e88c = [];
                    if ('function' == typeof this['_itemRende' + 'r'])
                        var _0x555926 = new this['_itemRende' + 'r']();
                    else
                        _0x555926 = _0x421051['SceneUtils']['createComp'](this['_itemRende' + 'r'], null, null, _0x45e88c);
                    if (0x0 == _0x45e88c['length'] && _0x555926['_watchMap']) {
                        var _0x31e793 = _0x555926['_watchMap'];
                        for (var _0x4119cc in _0x31e793) {
                            for (var _0x4f0d0e = _0x31e793[_0x4119cc], _0x1fceb6 = 0x0; _0x1fceb6 < _0x4f0d0e['length']; _0x1fceb6++) {
                                var _0x5326d3 = _0x4f0d0e[_0x1fceb6];
                                _0x45e88c['push'](_0x5326d3['comp'], _0x5326d3['prop'], _0x5326d3['value']);
                            }
                        }
                    }
                    return _0x45e88c['length'] && (_0x555926['_$bindData'] = _0x45e88c), _0x555926;
                }
            },
            {
                'key': 'addCell',
                'value': function _0x428458(_0x43bb83) {
                    _0x43bb83['on'](_0x421051['Event']['CLICK'], this, this['onCellMous' + 'e']), _0x43bb83['on'](_0x421051['Event']['RIGHT_CLIC' + 'K'], this, this['onCellMous' + 'e']), _0x43bb83['on'](_0x421051['Event']['MOUSE_OVER'], this, this['onCellMous' + 'e']), _0x43bb83['on'](_0x421051['Event']['MOUSE_OUT'], this, this['onCellMous' + 'e']), _0x43bb83['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onCellMous' + 'e']), _0x43bb83['on'](_0x421051['Event']['MOUSE_UP'], this, this['onCellMous' + 'e']), this['_cells']['push'](_0x43bb83);
                }
            },
            {
                'key': '_afterInit' + 'ed',
                'value': function _0x5112bd() {
                    this['initItems']();
                }
            },
            {
                'key': 'initItems',
                'value': function _0x2c3f74() {
                    if (!this['_itemRende' + 'r'] && null != this['getChildBy' + 'Name']('item0')) {
                        var _0x2f8360;
                        this['repeatX'] = 0x1, _0x2f8360 = 0x0;
                        for (var _0x54b5f5 = 0x0; _0x54b5f5 < 0x2710; _0x54b5f5++) {
                            var _0xeaa668 = this['getChildBy' + 'Name']('item' + _0x54b5f5);
                            if (!_0xeaa668)
                                break;
                            this['addCell'](_0xeaa668), _0x2f8360++;
                        }
                        this['repeatY'] = _0x2f8360;
                    }
                }
            },
            {
                'key': 'setContent' + 'Size',
                'value': function _0x154e6e(_0x1588ae, _0x3df2cb) {
                    this['_content']['width'] = _0x1588ae, this['_content']['height'] = _0x3df2cb, (this['_scrollBar'] || 0x0 != this['_offset']['x'] || 0x0 != this['_offset']['y']) && (this['_content']['_style']['scrollRect'] || (this['_content']['scrollRect'] = _0x421051['Rectangle']['create']()), this['_content']['_style']['scrollRect']['setTo'](-this['_offset']['x'], -this['_offset']['y'], _0x1588ae, _0x3df2cb), this['_content']['scrollRect'] = this['_content']['scrollRect']), this['event'](_0x421051['Event']['RESIZE']);
                }
            },
            {
                'key': 'onCellMous' + 'e',
                'value': function _0x4ecc40(_0x17d713) {
                    _0x17d713['type'] === _0x421051['Event']['MOUSE_DOWN'] && (this['_isMoved'] = !0x1);
                    var _0x4f23fd = _0x17d713['currentTar' + 'get'],
                        _0x455ae5 = this['_startInde' + 'x'] + this['_cells']['indexOf'](_0x4f23fd);
                    _0x455ae5 < 0x0 || (_0x17d713['type'] === _0x421051['Event']['CLICK'] || _0x17d713['type'] === _0x421051['Event']['RIGHT_CLIC' + 'K'] ? this['selectEnab' + 'le'] && !this['_isMoved'] ? this['selectedIn' + 'dex'] = _0x455ae5 : this['changeCell' + 'State'](_0x4f23fd, !0x0, 0x0) : _0x17d713['type'] !== _0x421051['Event']['MOUSE_OVER'] && _0x17d713['type'] !== _0x421051['Event']['MOUSE_OUT'] || this['_selectedI' + 'ndex'] === _0x455ae5 || this['changeCell' + 'State'](_0x4f23fd, _0x17d713['type'] === _0x421051['Event']['MOUSE_OVER'], 0x0), this['mouseHandl' + 'er'] && this['mouseHandl' + 'er']['runWith']([
                        _0x17d713,
                        _0x455ae5
                    ]));
                }
            },
            {
                'key': 'changeCell' + 'State',
                'value': function _0x51ace1(_0x2f2579, _0x4ba1a3, _0x42b2c1) {
                    var _0x445e9a = _0x2f2579['getChildBy' + 'Name']('selectBox');
                    _0x445e9a && (this['selectEnab' + 'le'] = !0x0, _0x445e9a['visible'] = _0x4ba1a3, _0x445e9a['index'] = _0x42b2c1);
                }
            },
            {
                'key': '_sizeChang' + 'ed',
                'value': function _0x5dedf6() {
                    _get2(_getPrototypeOf2(_0x1ab808['prototype']), '_sizeChang' + 'ed', this)['call'](this), this['setContent' + 'Size'](this['width'], this['height']), this['_scrollBar'] && this['callLater'](this['onScrollBa' + 'rChange']);
                }
            },
            {
                'key': 'onScrollBa' + 'rChange',
                'value': function _0x44674a() {
                    var _0x420442 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                    this['runCallLat' + 'er'](this['changeCell' + 's']);
                    var _0x37bee = this['_scrollBar']['value'],
                        _0x239cdd = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'],
                        _0x223784 = this['_isVertica' + 'l'] ? this['repeatY'] : this['repeatX'],
                        _0x2dfb0c = Math['floor'](_0x37bee / this['_cellSize']);
                    if (this['cacheConte' + 'nt'])
                        _0x45463d = _0x223784 + 0x1, this['_createdLi' + 'ne'] - _0x2dfb0c < _0x45463d && (this['_createIte' + 'ms'](this['_createdLi' + 'ne'], _0x239cdd, this['_createdLi' + 'ne'] + _0x45463d), this['renderItem' + 's'](this['_createdLi' + 'ne'] * _0x239cdd, 0x0), this['_createdLi' + 'ne'] += _0x45463d);
                    else {
                        var _0xbbbcdf = _0x2dfb0c * _0x239cdd,
                            _0x45463d = 0x0;
                        if (_0xbbbcdf > this['_startInde' + 'x']) {
                            _0x45463d = _0xbbbcdf - this['_startInde' + 'x'];
                            var _0x43cdf9 = !0x0,
                                _0x7dce86 = this['_startInde' + 'x'] + _0x239cdd * (_0x223784 + 0x1);
                            this['_isMoved'] = !0x0;
                        } else
                            _0xbbbcdf < this['_startInde' + 'x'] && (_0x45463d = this['_startInde' + 'x'] - _0xbbbcdf, _0x43cdf9 = !0x1, _0x7dce86 = this['_startInde' + 'x'] - 0x1, this['_isMoved'] = !0x0);
                        for (var _0x1a84d0 = 0x0; _0x1a84d0 < _0x45463d; _0x1a84d0++) {
                            if (_0x43cdf9) {
                                var _0xd632d0 = this['_cells']['shift']();
                                this['_cells'][this['_cells']['length']] = _0xd632d0;
                                var _0x31dd02 = _0x7dce86 + _0x1a84d0;
                            } else
                                _0xd632d0 = this['_cells']['pop'](), this['_cells']['unshift'](_0xd632d0), _0x31dd02 = _0x7dce86 - _0x1a84d0;
                            var _0x4dfe13 = Math['floor'](_0x31dd02 / _0x239cdd) * this['_cellSize'];
                            this['_isVertica' + 'l'] ? _0xd632d0['y'] = _0x4dfe13 : _0xd632d0['x'] = _0x4dfe13, this['renderItem'](_0xd632d0, _0x31dd02);
                        }
                        this['_startInde' + 'x'] = _0xbbbcdf, this['changeSele' + 'ctStatus']();
                    }
                    var _0x364608 = this['_content']['_style']['scrollRect'];
                    this['_isVertica' + 'l'] ? (_0x364608['y'] = _0x37bee - this['_offset']['y'], _0x364608['x'] = -this['_offset']['x']) : (_0x364608['y'] = -this['_offset']['y'], _0x364608['x'] = _0x37bee - this['_offset']['x']), this['_content']['scrollRect'] = _0x364608;
                }
            },
            {
                'key': 'posCell',
                'value': function _0x17a3fb(_0x42edc9, _0x4ff167) {
                    if (this['_scrollBar']) {
                        var _0x2f842a = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'],
                            _0x1181e8 = (this['_isVertica' + 'l'] ? this['repeatY'] : this['repeatX'], Math['floor'](_0x4ff167 / _0x2f842a) * this['_cellSize']);
                        this['_isVertica' + 'l'] ? _0x42edc9['_y'] = _0x1181e8 : _0x42edc9['x'] = _0x1181e8;
                    }
                }
            },
            {
                'key': 'selectedIn' + 'dex',
                'get': function _0x29bc84() {
                    return this['_selectedI' + 'ndex'];
                },
                'set': function _0x5e3e63(_0x6889d6) {
                    this['_selectedI' + 'ndex'] != _0x6889d6 && (this['_selectedI' + 'ndex'] = _0x6889d6, this['changeSele' + 'ctStatus'](), this['event'](_0x421051['Event']['CHANGE']), this['selectHand' + 'ler'] && this['selectHand' + 'ler']['runWith'](_0x6889d6), this['startIndex'] = this['_startInde' + 'x']);
                }
            },
            {
                'key': 'changeSele' + 'ctStatus',
                'value': function _0x2dcc36() {
                    for (var _0x58104e = 0x0, _0x2c1037 = this['_cells']['length']; _0x58104e < _0x2c1037; _0x58104e++) {
                        this['changeCell' + 'State'](this['_cells'][_0x58104e], this['_selectedI' + 'ndex'] === this['_startInde' + 'x'] + _0x58104e, 0x1);
                    }
                }
            },
            {
                'key': 'selectedIt' + 'em',
                'get': function _0x3b629e() {
                    return -0x1 != this['_selectedI' + 'ndex'] ? this['_array'][this['_selectedI' + 'ndex']] : null;
                },
                'set': function _0x317b63(_0x10a224) {
                    this['selectedIn' + 'dex'] = this['_array']['indexOf'](_0x10a224);
                }
            },
            {
                'key': 'selection',
                'get': function _0x2c5bce() {
                    return this['getCell'](this['_selectedI' + 'ndex']);
                },
                'set': function _0x358e3d(_0x14bca5) {
                    this['selectedIn' + 'dex'] = this['_startInde' + 'x'] + this['_cells']['indexOf'](_0x14bca5);
                }
            },
            {
                'key': 'startIndex',
                'get': function _0xb8b54f() {
                    return this['_startInde' + 'x'];
                },
                'set': function _0x256da8(_0x3050dc) {
                    this['_startInde' + 'x'] = _0x3050dc > 0x0 ? _0x3050dc : 0x0, this['callLater'](this['renderItem' + 's']);
                }
            },
            {
                'key': 'renderItem' + 's',
                'value': function _0x2e75e8() {
                    var _0x3f6158 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0x0,
                        _0x4136a1 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0;
                    for (var _0x3869ea = _0x3f6158, _0x112077 = _0x4136a1 || this['_cells']['length']; _0x3869ea < _0x112077; _0x3869ea++) {
                        this['renderItem'](this['_cells'][_0x3869ea], this['_startInde' + 'x'] + _0x3869ea);
                    }
                    this['changeSele' + 'ctStatus']();
                }
            },
            {
                'key': 'renderItem',
                'value': function _0x98e711(_0x442a59, _0x18121d) {
                    this['_array'] && _0x18121d >= 0x0 && _0x18121d < this['_array']['length'] ? (_0x442a59['visible'] = !0x0, _0x442a59['_$bindData'] ? (_0x442a59['_dataSourc' + 'e'] = this['_array'][_0x18121d], this['_bindData'](_0x442a59, this['_array'][_0x18121d])) : _0x442a59['dataSource'] = this['_array'][_0x18121d], this['cacheConte' + 'nt'] || this['posCell'](_0x442a59, _0x18121d), this['hasListene' + 'r'](_0x421051['Event']['RENDER']) && this['event'](_0x421051['Event']['RENDER'], [
                        _0x442a59,
                        _0x18121d
                    ]), this['renderHand' + 'ler'] && this['renderHand' + 'ler']['runWith']([
                        _0x442a59,
                        _0x18121d
                    ])) : (_0x442a59['visible'] = !0x1, _0x442a59['dataSource'] = null);
                }
            },
            {
                'key': '_bindData',
                'value': function _0x3db679(_0x5f1058, _0x594435) {
                    for (var _0xfe8ce7 = _0x5f1058['_$bindData'], _0x5465f1 = 0x0, _0x111543 = _0xfe8ce7['length']; _0x5465f1 < _0x111543; _0x5465f1++) {
                        var _0x38766c = _0xfe8ce7[_0x5465f1++],
                            _0x32a5e1 = _0xfe8ce7[_0x5465f1++],
                            _0x57bed7 = _0xfe8ce7[_0x5465f1],
                            _0x1c7549 = _0x272176['getBindFun'](_0x57bed7);
                        _0x38766c[_0x32a5e1] = _0x1c7549['call'](this, _0x594435);
                    }
                }
            },
            {
                'key': 'array',
                'get': function _0x56e26c() {
                    return this['_array'];
                },
                'set': function _0x5257b1(_0x23d80f) {
                    this['runCallLat' + 'er'](this['changeCell' + 's']), this['_array'] = _0x23d80f || [], this['_preLen'] = this['_array']['length'];
                    var _0x5ee237 = this['_array']['length'];
                    if (this['totalPage'] = Math['ceil'](_0x5ee237 / (this['repeatX'] * this['repeatY'])), this['_selectedI' + 'ndex'] = this['_selectedI' + 'ndex'] < _0x5ee237 ? this['_selectedI' + 'ndex'] : _0x5ee237 - 0x1, this['startIndex'] = this['_startInde' + 'x'], this['_scrollBar']) {
                        this['_scrollBar']['stopScroll']();
                        var _0x5a1d08 = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'],
                            _0x287a60 = this['_isVertica' + 'l'] ? this['repeatY'] : this['repeatX'],
                            _0x2af481 = Math['ceil'](_0x5ee237 / _0x5a1d08);
                        (this['_cellOffse' + 't'] > 0x0 ? this['totalPage'] + 0x1 : this['totalPage']) > 0x1 && _0x2af481 >= _0x287a60 ? (this['_scrollBar']['scrollSize'] = this['_cellSize'], this['_scrollBar']['thumbPerce' + 'nt'] = _0x287a60 / _0x2af481, this['_scrollBar']['setScroll'](0x0, (_0x2af481 - _0x287a60) * this['_cellSize'] + this['_cellOffse' + 't'], this['_scrollBar']['value']), this['_scrollBar']['target'] = this['_content']) : (this['_scrollBar']['setScroll'](0x0, 0x0, 0x0), this['_scrollBar']['target'] = this['_content']);
                    }
                }
            },
            {
                'key': 'updateArra' + 'y',
                'value': function _0x301a38(_0x88d33e) {
                    var _0x174141;
                    if (this['_array'] = _0x88d33e, this['_array'] && ((_0x174141 = this['_preLen'] - this['_startInde' + 'x']) >= 0x0 && this['renderItem' + 's'](_0x174141), this['_preLen'] = this['_array']['length']), this['_scrollBar']) {
                        var _0x421ad6 = _0x88d33e['length'],
                            _0x1eaef6 = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'],
                            _0x54c3ff = this['_isVertica' + 'l'] ? this['repeatY'] : this['repeatX'],
                            _0x3fb49e = Math['ceil'](_0x421ad6 / _0x1eaef6);
                        _0x3fb49e >= _0x54c3ff && (this['_scrollBar']['thumbPerce' + 'nt'] = _0x54c3ff / _0x3fb49e, this['_scrollBar']['slider']['_max'] = (_0x3fb49e - _0x54c3ff) * this['_cellSize'] + this['_cellOffse' + 't']);
                    }
                }
            },
            {
                'key': 'page',
                'get': function _0x361cbe() {
                    return this['_page'];
                },
                'set': function _0x507e73(_0x348f21) {
                    this['_page'] = _0x348f21, this['_array'] && (this['_page'] = _0x348f21 > 0x0 ? _0x348f21 : 0x0, this['_page'] = this['_page'] < this['totalPage'] ? this['_page'] : this['totalPage'] - 0x1, this['startIndex'] = this['_page'] * this['repeatX'] * this['repeatY']);
                }
            },
            {
                'key': 'length',
                'get': function _0x30bc04() {
                    return this['_array'] ? this['_array']['length'] : 0x0;
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x4ccd73() {
                    return _get2(_getPrototypeOf2(_0x1ab808['prototype']), 'dataSource', this);
                },
                'set': function _0x29a9b4(_0x246553) {
                    this['_dataSourc' + 'e'] = _0x246553, 'number' == typeof _0x246553 || 'string' == typeof _0x246553 ? this['selectedIn' + 'dex'] = parseInt(_0x246553) : _0x246553 instanceof Array ? this['array'] = _0x246553 : _set2(_getPrototypeOf2(_0x1ab808['prototype']), 'dataSource', _0x246553, this, !![]);
                }
            },
            {
                'key': 'cells',
                'get': function _0x433d96() {
                    return this['runCallLat' + 'er'](this['changeCell' + 's']), this['_cells'];
                }
            },
            {
                'key': 'elasticEna' + 'bled',
                'get': function _0x279ebe() {
                    return this['_elasticEn' + 'abled'];
                },
                'set': function _0x406fe2(_0x340336) {
                    this['_elasticEn' + 'abled'] = _0x340336, this['_scrollBar'] && (this['_scrollBar']['elasticDis' + 'tance'] = _0x340336 ? 0xc8 : 0x0);
                }
            },
            {
                'key': 'refresh',
                'value': function _0x41ec12() {
                    this['array'] = this['_array'];
                }
            },
            {
                'key': 'getItem',
                'value': function _0x290f13(_0xa5f7fa) {
                    return _0xa5f7fa > -0x1 && _0xa5f7fa < this['_array']['length'] ? this['_array'][_0xa5f7fa] : null;
                }
            },
            {
                'key': 'changeItem',
                'value': function _0x238d58(_0x2b0421, _0x2ed2c3) {
                    _0x2b0421 > -0x1 && _0x2b0421 < this['_array']['length'] && (this['_array'][_0x2b0421] = _0x2ed2c3, _0x2b0421 >= this['_startInde' + 'x'] && _0x2b0421 < this['_startInde' + 'x'] + this['_cells']['length'] && this['renderItem'](this['getCell'](_0x2b0421), _0x2b0421));
                }
            },
            {
                'key': 'setItem',
                'value': function _0x12db02(_0x172c12, _0x13cda7) {
                    this['changeItem'](_0x172c12, _0x13cda7);
                }
            },
            {
                'key': 'addItem',
                'value': function _0x319a36(_0xea3015) {
                    this['_array']['push'](_0xea3015), this['array'] = this['_array'];
                }
            },
            {
                'key': 'addItemAt',
                'value': function _0x17a7cc(_0x142172, _0x5474f9) {
                    this['_array']['splice'](_0x5474f9, 0x0, _0x142172), this['array'] = this['_array'];
                }
            },
            {
                'key': 'deleteItem',
                'value': function _0x464219(_0x3d14df) {
                    this['_array']['splice'](_0x3d14df, 0x1), this['array'] = this['_array'];
                }
            },
            {
                'key': 'getCell',
                'value': function _0x242e1c(_0x323a04) {
                    return this['runCallLat' + 'er'](this['changeCell' + 's']), _0x323a04 > -0x1 && this['_cells'] ? this['_cells'][(_0x323a04 - this['_startInde' + 'x']) % this['_cells']['length']] : null;
                }
            },
            {
                'key': 'scrollTo',
                'value': function _0x4f7c03(_0x3a7367) {
                    if (this['_scrollBar']) {
                        var _0x14500e = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'];
                        this['_scrollBar']['value'] = Math['floor'](_0x3a7367 / _0x14500e) * this['_cellSize'];
                    } else
                        this['startIndex'] = _0x3a7367;
                }
            },
            {
                'key': 'tweenTo',
                'value': function _0x29528e(_0x386755) {
                    var _0x4be81a = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0xc8,
                        _0xc30dd = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : null;
                    if (this['_scrollBar']) {
                        this['_scrollBar']['stopScroll']();
                        var _0x11b70a = this['_isVertica' + 'l'] ? this['repeatX'] : this['repeatY'];
                        _0x421051['Tween']['to'](this['_scrollBar'], {
                            'value': Math['floor'](_0x386755 / _0x11b70a) * this['_cellSize']
                        }, _0x4be81a, null, _0xc30dd, 0x0, !0x0);
                    } else
                        this['startIndex'] = _0x386755, _0xc30dd && _0xc30dd['run']();
                }
            },
            {
                'key': '_setCellCh' + 'anged',
                'value': function _0x2913a9() {
                    this['_cellChang' + 'ed'] || (this['_cellChang' + 'ed'] = !0x0, this['callLater'](this['changeCell' + 's']));
                }
            },
            {
                'key': 'commitMeas' + 'ure',
                'value': function _0x59777d() {
                    this['runCallLat' + 'er'](this['changeCell' + 's']);
                }
            }
        ]), _0x1ab808;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x2ff7f7), _0x421051['ClassUtils']['regClass']('laya.ui.Li' + 'st', _0x2ff7f7), _0x421051['ClassUtils']['regClass']('Laya.List', _0x2ff7f7);
    var _0x49df71 = function(_0x3b1399) {
        _inherits2(_0x399673, _0x3b1399);
        var _0x3fcd19 = _createSuper2(_0x399673);

        function _0x399673() {
            var _0x1ae032, _0x17b545 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x57f01f = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : null;
            return _classCallCheck2(this, _0x399673), (_0x1ae032 = _0x3fcd19['call'](this), _0x1ae032['_visibleNu' + 'm'] = 0x6, _0x1ae032['_itemColor' + 's'] = _0x557f21['comboBoxIt' + 'emColors'], _0x1ae032['_itemSize'] = 0xc, _0x1ae032['_labels'] = [], _0x1ae032['_selectedI' + 'ndex'] = -0x1, _0x1ae032['itemRender'] = null, _0x1ae032['skin'] = _0x17b545, _0x1ae032['labels'] = _0x57f01f), _0x1ae032;
        }
        return _createClass2(_0x399673, [{
                'key': 'destroy',
                'value': function _0x3fe526() {
                    var _0x4fc8fe = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x399673['prototype']), 'destroy', this)['call'](this, _0x4fc8fe), this['_button'] && this['_button']['destroy'](_0x4fc8fe), this['_list'] && this['_list']['destroy'](_0x4fc8fe), this['_button'] = null, this['_list'] = null, this['_itemColor' + 's'] = null, this['_labels'] = null, this['_selectHan' + 'dler'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x46c5d2() {
                    this['addChild'](this['_button'] = new _0x19a9b1()), this['_button']['text']['align'] = 'left', this['_button']['labelPaddi' + 'ng'] = '0,0,0,5', this['_button']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onButtonMo' + 'useDown']);
                }
            },
            {
                'key': '_createLis' + 't',
                'value': function _0x51e822() {
                    this['_list'] = new _0x2ff7f7(), this['_scrollBar' + 'Skin'] && (this['_list']['vScrollBar' + 'Skin'] = this['_scrollBar' + 'Skin']), this['_setListEv' + 'ent'](this['_list']);
                }
            },
            {
                'key': '_setListEv' + 'ent',
                'value': function _0x57847f(_0xc0cf7c) {
                    this['_list']['selectEnab' + 'le'] = !0x0, this['_list']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onListDown']), this['_list']['mouseHandl' + 'er'] = _0x421051['Handler']['create'](this, this['onlistItem' + 'Mouse'], null, !0x1), this['_list']['scrollBar'] && this['_list']['scrollBar']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['onScrollBa' + 'rDown']);
                }
            },
            {
                'key': 'onListDown',
                'value': function _0x419c1a(_0x17923d) {
                    _0x17923d['stopPropag' + 'ation']();
                }
            },
            {
                'key': 'onScrollBa' + 'rDown',
                'value': function _0x3089a7(_0x494d6c) {
                    _0x494d6c['stopPropag' + 'ation']();
                }
            },
            {
                'key': 'onButtonMo' + 'useDown',
                'value': function _0xa43c10(_0x1247dd) {
                    this['callLater'](this['switchTo'], [!this['_isOpen']]);
                }
            },
            {
                'key': 'skin',
                'get': function _0x7c3ced() {
                    return this['_button']['skin'];
                },
                'set': function _0x450e2a(_0x40ce40) {
                    this['_button']['skin'] != _0x40ce40 && (this['_button']['skin'] = _0x40ce40, this['_listChang' + 'ed'] = !0x0);
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x597767() {
                    return this['_button']['width'];
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x478193() {
                    return this['_button']['height'];
                }
            },
            {
                'key': 'changeList',
                'value': function _0x501b98() {
                    this['_listChang' + 'ed'] = !0x1;
                    var _0x9705f = this['width'] - 0x2,
                        _0x3ab7e3 = this['_itemColor' + 's'][0x2];
                    this['_itemHeigh' + 't'] = this['_itemSize'] + 0x6, this['_list']['itemRender'] = this['itemRender'] || {
                        'type': 'Box',
                        'child': [{
                            'type': 'Label',
                            'props': {
                                'name': 'label',
                                'x': 0x1,
                                'padding': '3,3,3,3',
                                'width': _0x9705f,
                                'height': this['_itemHeigh' + 't'],
                                'fontSize': this['_itemSize'],
                                'color': _0x3ab7e3
                            }
                        }]
                    }, this['_list']['repeatY'] = this['_visibleNu' + 'm'], this['_list']['refresh']();
                }
            },
            {
                'key': 'onlistItem' + 'Mouse',
                'value': function _0x1e400b(_0xe0cc3d, _0x5a6db6) {
                    var _0x59296c = _0xe0cc3d['type'];
                    if (_0x59296c === _0x421051['Event']['MOUSE_OVER'] || _0x59296c === _0x421051['Event']['MOUSE_OUT']) {
                        if (this['_isCustomL' + 'ist'])
                            return;
                        var _0x38d9ca = this['_list']['getCell'](_0x5a6db6);
                        if (!_0x38d9ca)
                            return;
                        var _0x403b68 = _0x38d9ca['getChildBy' + 'Name']('label');
                        _0x403b68 && (_0x59296c === _0x421051['Event']['ROLL_OVER'] ? (_0x403b68['bgColor'] = this['_itemColor' + 's'][0x0], _0x403b68['color'] = this['_itemColor' + 's'][0x1]) : (_0x403b68['bgColor'] = null, _0x403b68['color'] = this['_itemColor' + 's'][0x2]));
                    } else
                        _0x59296c === _0x421051['Event']['CLICK'] && (this['selectedIn' + 'dex'] = _0x5a6db6, this['isOpen'] = !0x1);
                }
            },
            {
                'key': 'switchTo',
                'value': function _0x2fd21e(_0x2f57b9) {
                    this['isOpen'] = _0x2f57b9;
                }
            },
            {
                'key': 'changeOpen',
                'value': function _0xfea9fa() {
                    this['isOpen'] = !this['_isOpen'];
                }
            },
            {
                'key': 'width',
                'get': function _0x3d7806() {
                    return _get2(_getPrototypeOf2(_0x399673['prototype']), 'width', this);
                },
                'set': function _0x4b8ac1(_0x46c3d1) {
                    _set2(_getPrototypeOf2(_0x399673['prototype']), 'width', _0x46c3d1, this, !![]), this['_button']['width'] = this['_width'], this['_itemChang' + 'ed'] = !0x0, this['_listChang' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'height',
                'get': function _0x3bcd92() {
                    return _get2(_getPrototypeOf2(_0x399673['prototype']), 'height', this);
                },
                'set': function _0x3a5027(_0x2361e0) {
                    _set2(_getPrototypeOf2(_0x399673['prototype']), 'height', _0x2361e0, this, !![]), this['_button']['height'] = this['_height'];
                }
            },
            {
                'key': 'labels',
                'get': function _0x6ca96f() {
                    return this['_labels']['join'](',');
                },
                'set': function _0x57c6cb(_0x501d6a) {
                    this['_labels']['length'] > 0x0 && (this['selectedIn' + 'dex'] = -0x1), _0x501d6a ? this['_labels'] = _0x501d6a['split'](',') : this['_labels']['length'] = 0x0, this['_itemChang' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'changeItem',
                'value': function _0x500e0f() {
                    if (this['_itemChang' + 'ed'] = !0x1, this['_listHeigh' + 't'] = this['_labels']['length'] > 0x0 ? Math['min'](this['_visibleNu' + 'm'], this['_labels']['length']) * this['_itemHeigh' + 't'] : this['_itemHeigh' + 't'], !this['_isCustomL' + 'ist']) {
                        var _0x47efe5 = this['_list']['graphics'];
                        _0x47efe5['clear'](!0x0), _0x47efe5['drawRect'](0x0, 0x0, this['width'] - 0x1, this['_listHeigh' + 't'], this['_itemColor' + 's'][0x4], this['_itemColor' + 's'][0x3]);
                    }
                    var _0x436d79 = this['_list']['array'] || [];
                    _0x436d79['length'] = 0x0;
                    for (var _0x477508 = 0x0, _0x20d25c = this['_labels']['length']; _0x477508 < _0x20d25c; _0x477508++) {
                        _0x436d79['push']({
                            'label': this['_labels'][_0x477508]
                        });
                    }
                    this['_list']['height'] = this['_listHeigh' + 't'], this['_list']['array'] = _0x436d79;
                }
            },
            {
                'key': 'selectedIn' + 'dex',
                'get': function _0xaf9c5() {
                    return this['_selectedI' + 'ndex'];
                },
                'set': function _0x264d1(_0x11d24c) {
                    this['_selectedI' + 'ndex'] != _0x11d24c && (this['_selectedI' + 'ndex'] = _0x11d24c, this['_labels']['length'] > 0x0 ? this['changeSele' + 'cted']() : this['callLater'](this['changeSele' + 'cted']), this['event'](_0x421051['Event']['CHANGE'], [_0x421051['Event']['EMPTY']['setTo'](_0x421051['Event']['CHANGE'], this, this)]), this['_selectHan' + 'dler'] && this['_selectHan' + 'dler']['runWith'](this['_selectedI' + 'ndex']));
                }
            },
            {
                'key': 'changeSele' + 'cted',
                'value': function _0x577a83() {
                    this['_button']['label'] = this['selectedLa' + 'bel'];
                }
            },
            {
                'key': 'selectHand' + 'ler',
                'get': function _0x101879() {
                    return this['_selectHan' + 'dler'];
                },
                'set': function _0x3500ee(_0x26536c) {
                    this['_selectHan' + 'dler'] = _0x26536c;
                }
            },
            {
                'key': 'selectedLa' + 'bel',
                'get': function _0x2825b5() {
                    return this['_selectedI' + 'ndex'] > -0x1 && this['_selectedI' + 'ndex'] < this['_labels']['length'] ? this['_labels'][this['_selectedI' + 'ndex']] : null;
                },
                'set': function _0x52642f(_0x4ce6b8) {
                    this['selectedIn' + 'dex'] = this['_labels']['indexOf'](_0x4ce6b8);
                }
            },
            {
                'key': 'visibleNum',
                'get': function _0x2880ec() {
                    return this['_visibleNu' + 'm'];
                },
                'set': function _0x2bc9fb(_0x17e715) {
                    this['_visibleNu' + 'm'] = _0x17e715, this['_listChang' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'itemColors',
                'get': function _0x476522() {
                    return String(this['_itemColor' + 's']);
                },
                'set': function _0xe179ef(_0x1f0bbf) {
                    this['_itemColor' + 's'] = _0x272176['fillArray'](this['_itemColor' + 's'], _0x1f0bbf, String), this['_listChang' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'itemSize',
                'get': function _0x5b3348() {
                    return this['_itemSize'];
                },
                'set': function _0x578a0a(_0xf3e2a0) {
                    this['_itemSize'] = _0xf3e2a0, this['_listChang' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'isOpen',
                'get': function _0x51d6f6() {
                    return this['_isOpen'];
                },
                'set': function _0x5986d5(_0x46c0a7) {
                    if (this['_isOpen'] != _0x46c0a7) {
                        if (this['_isOpen'] = _0x46c0a7, this['_button']['selected'] = this['_isOpen'], this['_isOpen']) {
                            this['_list'] || this['_createLis' + 't'](), this['_listChang' + 'ed'] && !this['_isCustomL' + 'ist'] && this['changeList'](), this['_itemChang' + 'ed'] && this['changeItem']();
                            var _0x34242d = this['localToGlo' + 'bal'](_0x421051['Point']['TEMP']['setTo'](0x0, 0x0)),
                                _0x3a5b13 = _0x34242d['y'] + this['_button']['height'];
                            _0x3a5b13 = _0x3a5b13 + this['_listHeigh' + 't'] <= _0x421051['ILaya']['stage']['height'] ? _0x3a5b13 : _0x34242d['y'] - this['_listHeigh' + 't'], this['_list']['pos'](_0x34242d['x'], _0x3a5b13), this['_list']['zOrder'] = 0x3e9, _0x421051['ILaya']['stage']['addChild'](this['_list']), _0x421051['ILaya']['stage']['once'](_0x421051['Event']['MOUSE_DOWN'], this, this['removeList']), _0x421051['ILaya']['stage']['on'](_0x421051['Event']['MOUSE_WHEE' + 'L'], this, this['_onStageMo' + 'useWheel']), this['_list']['selectedIn' + 'dex'] = this['_selectedI' + 'ndex'];
                        } else
                            this['_list'] && this['_list']['removeSelf']();
                    }
                }
            },
            {
                'key': '_onStageMo' + 'useWheel',
                'value': function _0x5d647b(_0x320bbe) {
                    this['_list'] && !this['_list']['contains'](_0x320bbe['target']) && this['removeList'](null);
                }
            },
            {
                'key': 'removeList',
                'value': function _0x395005(_0x5e3033) {
                    _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_DOWN'], this, this['removeList']), _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_WHEE' + 'L'], this, this['_onStageMo' + 'useWheel']), this['isOpen'] = !0x1;
                }
            },
            {
                'key': 'scrollBarS' + 'kin',
                'get': function _0x3054c4() {
                    return this['_scrollBar' + 'Skin'];
                },
                'set': function _0x24f83e(_0x1ed647) {
                    this['_scrollBar' + 'Skin'] = _0x1ed647;
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x4db45e() {
                    return this['_button']['sizeGrid'];
                },
                'set': function _0x53ef20(_0x56842f) {
                    this['_button']['sizeGrid'] = _0x56842f;
                }
            },
            {
                'key': 'scrollBar',
                'get': function _0x6064af() {
                    return this['list']['scrollBar'];
                }
            },
            {
                'key': 'button',
                'get': function _0x3f5a72() {
                    return this['_button'];
                }
            },
            {
                'key': 'list',
                'get': function _0x4ca7a5() {
                    return this['_list'] || this['_createLis' + 't'](), this['_list'];
                },
                'set': function _0x289c88(_0x20cb52) {
                    _0x20cb52 && (_0x20cb52['removeSelf'](), this['_isCustomL' + 'ist'] = !0x0, this['_list'] = _0x20cb52, this['_setListEv' + 'ent'](_0x20cb52), this['_itemHeigh' + 't'] = _0x20cb52['getCell'](0x0)['height'] + _0x20cb52['spaceY']);
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x5b4d0c() {
                    return _get2(_getPrototypeOf2(_0x399673['prototype']), 'dataSource', this);
                },
                'set': function _0x2c66d2(_0x1f1add) {
                    this['_dataSourc' + 'e'] = _0x1f1add, 'number' == typeof _0x1f1add || 'string' == typeof _0x1f1add ? this['selectedIn' + 'dex'] = parseInt(_0x1f1add) : _0x1f1add instanceof Array ? this['labels'] = _0x1f1add['join'](',') : _set2(_getPrototypeOf2(_0x399673['prototype']), 'dataSource', _0x1f1add, this, !![]);
                }
            },
            {
                'key': 'labelColor' + 's',
                'get': function _0x28bfc5() {
                    return this['_button']['labelColor' + 's'];
                },
                'set': function _0x17ba2c(_0x1ed47d) {
                    this['_button']['labelColor' + 's'] != _0x1ed47d && (this['_button']['labelColor' + 's'] = _0x1ed47d);
                }
            },
            {
                'key': 'labelPaddi' + 'ng',
                'get': function _0x58019a() {
                    return this['_button']['text']['padding']['join'](',');
                },
                'set': function _0x511884(_0x56957c) {
                    this['_button']['text']['padding'] = _0x272176['fillArray'](_0x557f21['labelPaddi' + 'ng'], _0x56957c, Number);
                }
            },
            {
                'key': 'labelSize',
                'get': function _0x327f8c() {
                    return this['_button']['text']['fontSize'];
                },
                'set': function _0x5438c3(_0x4e9a4f) {
                    this['_button']['text']['fontSize'] = _0x4e9a4f;
                }
            },
            {
                'key': 'labelBold',
                'get': function _0x734512() {
                    return this['_button']['text']['bold'];
                },
                'set': function _0x202b36(_0x59fba7) {
                    this['_button']['text']['bold'] = _0x59fba7;
                }
            },
            {
                'key': 'labelFont',
                'get': function _0x340496() {
                    return this['_button']['text']['font'];
                },
                'set': function _0x17e9c6(_0x3a7d20) {
                    this['_button']['text']['font'] = _0x3a7d20;
                }
            },
            {
                'key': 'stateNum',
                'get': function _0x1b5c2b() {
                    return this['_button']['stateNum'];
                },
                'set': function _0x40fa87(_0x296c1c) {
                    this['_button']['stateNum'] = _0x296c1c;
                }
            }
        ]), _0x399673;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x49df71), _0x421051['ClassUtils']['regClass']('laya.ui.Co' + 'mboBox', _0x49df71), _0x421051['ClassUtils']['regClass']('Laya.Combo' + 'Box', _0x49df71);
    var _0x231ab6 = function(_0x1ea8e4) {
        _inherits2(_0x5b34d7, _0x1ea8e4);
        var _0x4868e6 = _createSuper2(_0x5b34d7);

        function _0x5b34d7() {
            var _0x1b3020, _0x15c12d = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
            return _classCallCheck2(this, _0x5b34d7), (_0x1b3020 = _0x4868e6['call'](this), _0x1b3020['_value'] = 0.5, _0x1b3020['skin'] = _0x15c12d), _0x1b3020;
        }
        return _createClass2(_0x5b34d7, [{
                'key': 'destroy',
                'value': function _0x554b04() {
                    var _0x2f118b = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x5b34d7['prototype']), 'destroy', this)['call'](this, _0x2f118b), this['_bg'] && this['_bg']['destroy'](_0x2f118b), this['_bar'] && this['_bar']['destroy'](_0x2f118b), this['_bg'] = this['_bar'] = null, this['changeHand' + 'ler'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x33e66b() {
                    this['addChild'](this['_bg'] = new _0x60b87b()), this['addChild'](this['_bar'] = new _0x60b87b()), this['_bar']['_bitmap']['autoCacheC' + 'md'] = !0x1;
                }
            },
            {
                'key': 'skin',
                'get': function _0x963a2a() {
                    return this['_skin'];
                },
                'set': function _0x2ed999(_0x2a94f9) {
                    this['_skin'] != _0x2a94f9 && (this['_skin'] = _0x2a94f9, this['_skin'] && !_0x421051['Loader']['getRes'](this['_skin']) ? _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd']), null, _0x421051['Loader']['IMAGE'], 0x1) : this['_skinLoade' + 'd']());
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x49af80() {
                    this['_bg']['skin'] = this['_skin'], this['_bar']['skin'] = this['_skin']['replace']('.png', '$bar.png'), this['callLater'](this['changeValu' + 'e']), this['_sizeChang' + 'ed'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x22d386() {
                    return this['_bg']['width'];
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x307ca4() {
                    return this['_bg']['height'];
                }
            },
            {
                'key': 'value',
                'get': function _0x201158() {
                    return this['_value'];
                },
                'set': function _0xbad49f(_0x48c4d4) {
                    this['_value'] != _0x48c4d4 && (_0x48c4d4 = _0x48c4d4 > 0x1 ? 0x1 : _0x48c4d4 < 0x0 ? 0x0 : _0x48c4d4, this['_value'] = _0x48c4d4, this['callLater'](this['changeValu' + 'e']), this['event'](_0x421051['Event']['CHANGE']), this['changeHand' + 'ler'] && this['changeHand' + 'ler']['runWith'](_0x48c4d4));
                }
            },
            {
                'key': 'changeValu' + 'e',
                'value': function _0x4dec90() {
                    if (this['sizeGrid']) {
                        var _0x4b6a09 = this['sizeGrid']['split'](','),
                            _0x154b21 = Number(_0x4b6a09[0x3]),
                            _0x276b6d = Number(_0x4b6a09[0x1]),
                            _0xbf1a76 = (this['width'] - _0x154b21 - _0x276b6d) * this['_value'];
                        this['_bar']['width'] = _0x154b21 + _0x276b6d + _0xbf1a76, this['_bar']['visible'] = this['_bar']['width'] > _0x154b21 + _0x276b6d;
                    } else
                        this['_bar']['width'] = this['width'] * this['_value'];
                }
            },
            {
                'key': 'bar',
                'get': function _0x45061d() {
                    return this['_bar'];
                }
            },
            {
                'key': 'bg',
                'get': function _0x1111c9() {
                    return this['_bg'];
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x1d1838() {
                    return this['_bg']['sizeGrid'];
                },
                'set': function _0x39d6dc(_0x402514) {
                    this['_bg']['sizeGrid'] = this['_bar']['sizeGrid'] = _0x402514;
                }
            },
            {
                'key': 'width',
                'get': function _0x5e102e() {
                    return _get2(_getPrototypeOf2(_0x5b34d7['prototype']), 'width', this);
                },
                'set': function _0x1d7957(_0x2ca662) {
                    _set2(_getPrototypeOf2(_0x5b34d7['prototype']), 'width', _0x2ca662, this, !![]), this['_bg']['width'] = this['_width'], this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'height',
                'get': function _0x3a1728() {
                    return _get2(_getPrototypeOf2(_0x5b34d7['prototype']), 'height', this);
                },
                'set': function _0x392bb5(_0x5e47c9) {
                    _set2(_getPrototypeOf2(_0x5b34d7['prototype']), 'height', _0x5e47c9, this, !![]), this['_bg']['height'] = this['_height'], this['_bar']['height'] = this['_height'];
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x15444c() {
                    return _get2(_getPrototypeOf2(_0x5b34d7['prototype']), 'dataSource', this);
                },
                'set': function _0x44f1f0(_0x49eeda) {
                    this['_dataSourc' + 'e'] = _0x49eeda, 'number' == typeof _0x49eeda || 'string' == typeof _0x49eeda ? this['value'] = Number(_0x49eeda) : _set2(_getPrototypeOf2(_0x5b34d7['prototype']), 'dataSource', _0x49eeda, this, !![]);
                }
            }
        ]), _0x5b34d7;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x231ab6), _0x421051['ClassUtils']['regClass']('laya.ui.Pr' + 'ogressBar', _0x231ab6), _0x421051['ClassUtils']['regClass']('Laya.Progr' + 'essBar', _0x231ab6);
    var _0x1f0887 = function(_0x52b1ff) {
        _inherits2(_0x101723, _0x52b1ff);
        var _0x49341d = _createSuper2(_0x101723);

        function _0x101723() {
            var _0x5dfc6a, _0x475eb6 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x5daa0f = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : '';
            return _classCallCheck2(this, _0x101723), (_0x5dfc6a = _0x49341d['call'](this, _0x475eb6, _0x5daa0f), _0x5dfc6a['toggle'] = !0x1, _0x5dfc6a['_autoSize'] = !0x1), _0x5dfc6a;
        }
        return _createClass2(_0x101723, [{
                'key': 'destroy',
                'value': function _0x56255b() {
                    var _0x2079ab = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x101723['prototype']), 'destroy', this)['call'](this, _0x2079ab), this['_value'] = null;
                }
            },
            {
                'key': 'preinitial' + 'ize',
                'value': function _0x3df83a() {
                    _get2(_getPrototypeOf2(_0x101723['prototype']), 'preinitial' + 'ize', this)['call'](this), this['toggle'] = !0x1, this['_autoSize'] = !0x1;
                }
            },
            {
                'key': 'initialize',
                'value': function _0x48cd92() {
                    _get2(_getPrototypeOf2(_0x101723['prototype']), 'initialize', this)['call'](this), this['createText'](), this['_text']['align'] = 'left', this['_text']['valign'] = 'top', this['_text']['width'] = 0x0, this['on'](_0x421051['Event']['CLICK'], this, this['onClick']);
                }
            },
            {
                'key': 'onClick',
                'value': function _0x5b4fd5(_0x254658) {
                    this['selected'] = !0x0;
                }
            },
            {
                'key': 'value',
                'get': function _0x5b5966() {
                    return null != this['_value'] ? this['_value'] : this['label'];
                },
                'set': function _0x2ad7ba(_0x5e952f) {
                    this['_value'] = _0x5e952f;
                }
            }
        ]), _0x101723;
    }(_0x19a9b1);
    _0x421051['ILaya']['regClass'](_0x1f0887), _0x421051['ClassUtils']['regClass']('laya.ui.Ra' + 'dio', _0x1f0887), _0x421051['ClassUtils']['regClass']('Laya.Radio', _0x1f0887);
    var _0x1f94f5 = function(_0x25328e) {
        _inherits2(_0x18c1e8, _0x25328e);
        var _0xc08579 = _createSuper2(_0x18c1e8);

        function _0x18c1e8() {
            var _0x5512f4, _0x4f24b8 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x162481 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : null;
            return _classCallCheck2(this, _0x18c1e8), (_0x5512f4 = _0xc08579['call'](this), _0x5512f4['_selectedI' + 'ndex'] = -0x1, _0x5512f4['_direction'] = 'horizontal', _0x5512f4['_space'] = 0x0, _0x5512f4['skin'] = _0x162481, _0x5512f4['labels'] = _0x4f24b8), _0x5512f4;
        }
        return _createClass2(_0x18c1e8, [{
                'key': 'preinitial' + 'ize',
                'value': function _0x43e285() {
                    this['mouseEnabl' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'destroy',
                'value': function _0x15f110() {
                    var _0x3d7e3e = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x18c1e8['prototype']), 'destroy', this)['call'](this, _0x3d7e3e), this['_items'] && (this['_items']['length'] = 0x0), this['_items'] = null, this['selectHand' + 'ler'] = null;
                }
            },
            {
                'key': 'addItem',
                'value': function _0x4f7ea7(_0x3a816d) {
                    var _0x403c60 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x0,
                        _0x4a74e2 = _0x3a816d,
                        _0x325fbf = this['_items']['length'];
                    if (_0x4a74e2['name'] = 'item' + _0x325fbf, this['addChild'](_0x4a74e2), this['initItems'](), _0x403c60 && _0x325fbf > 0x0) {
                        var _0x34bd43 = this['_items'][_0x325fbf - 0x1];
                        'horizontal' == this['_direction'] ? _0x4a74e2['x'] = _0x34bd43['_x'] + _0x34bd43['width'] + this['_space'] : _0x4a74e2['y'] = _0x34bd43['_y'] + _0x34bd43['height'] + this['_space'];
                    } else
                        _0x403c60 && (_0x4a74e2['x'] = 0x0, _0x4a74e2['y'] = 0x0);
                    return _0x325fbf;
                }
            },
            {
                'key': 'delItem',
                'value': function _0x9dd646(_0x52cb82) {
                    var _0x8052d4 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x0,
                        _0x3cae5c = this['_items']['indexOf'](_0x52cb82);
                    if (-0x1 != _0x3cae5c) {
                        var _0x5aefb7, _0x15f392 = _0x52cb82;
                        this['removeChil' + 'd'](_0x15f392);
                        for (var _0x55f43e = _0x3cae5c + 0x1, _0x330acb = this['_items']['length']; _0x55f43e < _0x330acb; _0x55f43e++) {
                            var _0x37e728 = this['_items'][_0x55f43e];
                            _0x37e728['name'] = 'item' + (_0x55f43e - 0x1), _0x8052d4 && ('horizontal' == this['_direction'] ? _0x37e728['x'] -= _0x15f392['width'] + this['_space'] : _0x37e728['y'] -= _0x15f392['height'] + this['_space']);
                        }
                        if (this['initItems'](), this['_selectedI' + 'ndex'] > -0x1)
                            _0x5aefb7 = this['_selectedI' + 'ndex'] < this['_items']['length'] ? this['_selectedI' + 'ndex'] : this['_selectedI' + 'ndex'] - 0x1, this['_selectedI' + 'ndex'] = -0x1, this['selectedIn' + 'dex'] = _0x5aefb7;
                    }
                }
            },
            {
                'key': '_afterInit' + 'ed',
                'value': function _0x48da98() {
                    this['initItems']();
                }
            },
            {
                'key': 'initItems',
                'value': function _0xd66429() {
                    this['_items'] || (this['_items'] = []), this['_items']['length'] = 0x0;
                    for (var _0x4be6cc = 0x0; _0x4be6cc < 0x2710; _0x4be6cc++) {
                        var _0x153c12 = this['getChildBy' + 'Name']('item' + _0x4be6cc);
                        if (null == _0x153c12)
                            break;
                        this['_items']['push'](_0x153c12), _0x153c12['selected'] = _0x4be6cc === this['_selectedI' + 'ndex'], _0x153c12['clickHandl' + 'er'] = _0x421051['Handler']['create'](this, this['itemClick'], [_0x4be6cc], !0x1);
                    }
                }
            },
            {
                'key': 'itemClick',
                'value': function _0x3524d0(_0x1a18e6) {
                    this['selectedIn' + 'dex'] = _0x1a18e6;
                }
            },
            {
                'key': 'selectedIn' + 'dex',
                'get': function _0x2d6304() {
                    return this['_selectedI' + 'ndex'];
                },
                'set': function _0x37def5(_0x515d80) {
                    this['_selectedI' + 'ndex'] != _0x515d80 && (this['setSelect'](this['_selectedI' + 'ndex'], !0x1), this['_selectedI' + 'ndex'] = _0x515d80, this['setSelect'](_0x515d80, !0x0), this['event'](_0x421051['Event']['CHANGE']), this['selectHand' + 'ler'] && this['selectHand' + 'ler']['runWith'](this['_selectedI' + 'ndex']));
                }
            },
            {
                'key': 'setSelect',
                'value': function _0x26e17b(_0x37c96f, _0x36f3b1) {
                    this['_items'] && _0x37c96f > -0x1 && _0x37c96f < this['_items']['length'] && (this['_items'][_0x37c96f]['selected'] = _0x36f3b1);
                }
            },
            {
                'key': 'skin',
                'get': function _0x45ce99() {
                    return this['_skin'];
                },
                'set': function _0x23cf0e(_0x409626) {
                    this['_skin'] != _0x409626 && (this['_skin'] = _0x409626, this['_skin'] && !_0x421051['Loader']['getRes'](this['_skin']) ? _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd']), null, _0x421051['Loader']['IMAGE'], 0x1) : this['_skinLoade' + 'd']());
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x31326a() {
                    this['_setLabelC' + 'hanged'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'labels',
                'get': function _0x5954e9() {
                    return this['_labels'];
                },
                'set': function _0xd59cd2(_0x181d79) {
                    if (this['_labels'] != _0x181d79) {
                        if (this['_labels'] = _0x181d79, this['removeChil' + 'dren'](), this['_setLabelC' + 'hanged'](), this['_labels'])
                            for (var _0x3c6618 = this['_labels']['split'](','), _0x5a3bdd = 0x0, _0x2cd270 = _0x3c6618['length']; _0x5a3bdd < _0x2cd270; _0x5a3bdd++) {
                                var _0x24a57e = this['createItem'](this['_skin'], _0x3c6618[_0x5a3bdd]);
                                _0x24a57e['name'] = 'item' + _0x5a3bdd, this['addChild'](_0x24a57e);
                            }
                        this['initItems']();
                    }
                }
            },
            {
                'key': 'createItem',
                'value': function _0xec3bcd(_0xe59b89, _0x8fc81c) {
                    return null;
                }
            },
            {
                'key': 'labelColor' + 's',
                'get': function _0x546031() {
                    return this['_labelColo' + 'rs'];
                },
                'set': function _0x369209(_0x17ae8e) {
                    this['_labelColo' + 'rs'] != _0x17ae8e && (this['_labelColo' + 'rs'] = _0x17ae8e, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'labelStrok' + 'e',
                'get': function _0x48bd72() {
                    return this['_labelStro' + 'ke'];
                },
                'set': function _0x3c6643(_0x5a5b9b) {
                    this['_labelStro' + 'ke'] != _0x5a5b9b && (this['_labelStro' + 'ke'] = _0x5a5b9b, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'labelStrok' + 'eColor',
                'get': function _0x530d9a() {
                    return this['_labelStro' + 'keColor'];
                },
                'set': function _0x3ff3d0(_0x59c130) {
                    this['_labelStro' + 'keColor'] != _0x59c130 && (this['_labelStro' + 'keColor'] = _0x59c130, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'strokeColo' + 'rs',
                'get': function _0x152e46() {
                    return this['_strokeCol' + 'ors'];
                },
                'set': function _0xc0b855(_0x20a51c) {
                    this['_strokeCol' + 'ors'] != _0x20a51c && (this['_strokeCol' + 'ors'] = _0x20a51c, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'labelSize',
                'get': function _0xf7cc00() {
                    return this['_labelSize'];
                },
                'set': function _0x5aeba4(_0x2d13af) {
                    this['_labelSize'] != _0x2d13af && (this['_labelSize'] = _0x2d13af, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'stateNum',
                'get': function _0x46e733() {
                    return this['_stateNum'];
                },
                'set': function _0x132911(_0x306344) {
                    this['_stateNum'] != _0x306344 && (this['_stateNum'] = _0x306344, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'labelBold',
                'get': function _0x51af44() {
                    return this['_labelBold'];
                },
                'set': function _0x2f5592(_0x17639f) {
                    this['_labelBold'] != _0x17639f && (this['_labelBold'] = _0x17639f, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'labelFont',
                'get': function _0x21a586() {
                    return this['_labelFont'];
                },
                'set': function _0x2e8c88(_0x2eec2c) {
                    this['_labelFont'] != _0x2eec2c && (this['_labelFont'] = _0x2eec2c, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'labelPaddi' + 'ng',
                'get': function _0x2ffd64() {
                    return this['_labelPadd' + 'ing'];
                },
                'set': function _0x28d61e(_0x42d860) {
                    this['_labelPadd' + 'ing'] != _0x42d860 && (this['_labelPadd' + 'ing'] = _0x42d860, this['_setLabelC' + 'hanged']());
                }
            },
            {
                'key': 'direction',
                'get': function _0x30d0c8() {
                    return this['_direction'];
                },
                'set': function _0x1c25a8(_0x48c128) {
                    this['_direction'] = _0x48c128, this['_setLabelC' + 'hanged']();
                }
            },
            {
                'key': 'space',
                'get': function _0x27acfa() {
                    return this['_space'];
                },
                'set': function _0x5f2b1e(_0x1d379a) {
                    this['_space'] = _0x1d379a, this['_setLabelC' + 'hanged']();
                }
            },
            {
                'key': 'changeLabe' + 'ls',
                'value': function _0x231aeb() {
                    if (this['_labelChan' + 'ged'] = !0x1, this['_items'])
                        for (var _0x2afadb = 0x0, _0x4397cb = 0x0, _0x2c70da = this['_items']['length']; _0x4397cb < _0x2c70da; _0x4397cb++) {
                            var _0x7f9bb7 = this['_items'][_0x4397cb];
                            this['_skin'] && (_0x7f9bb7['skin'] = this['_skin']), this['_labelColo' + 'rs'] && (_0x7f9bb7['labelColor' + 's'] = this['_labelColo' + 'rs']), this['_labelSize'] && (_0x7f9bb7['labelSize'] = this['_labelSize']), this['_labelStro' + 'ke'] && (_0x7f9bb7['labelStrok' + 'e'] = this['_labelStro' + 'ke']), this['_labelStro' + 'keColor'] && (_0x7f9bb7['labelStrok' + 'eColor'] = this['_labelStro' + 'keColor']), this['_strokeCol' + 'ors'] && (_0x7f9bb7['strokeColo' + 'rs'] = this['_strokeCol' + 'ors']), this['_labelBold'] && (_0x7f9bb7['labelBold'] = this['_labelBold']), this['_labelPadd' + 'ing'] && (_0x7f9bb7['labelPaddi' + 'ng'] = this['_labelPadd' + 'ing']), this['_labelAlig' + 'n'] && (_0x7f9bb7['labelAlign'] = this['_labelAlig' + 'n']), this['_stateNum'] && (_0x7f9bb7['stateNum'] = this['_stateNum']), this['_labelFont'] && (_0x7f9bb7['labelFont'] = this['_labelFont']), 'horizontal' === this['_direction'] ? (_0x7f9bb7['y'] = 0x0, _0x7f9bb7['x'] = _0x2afadb, _0x2afadb += _0x7f9bb7['width'] + this['_space']) : (_0x7f9bb7['x'] = 0x0, _0x7f9bb7['y'] = _0x2afadb, _0x2afadb += _0x7f9bb7['height'] + this['_space']);
                        }
                    this['_sizeChang' + 'ed']();
                }
            },
            {
                'key': 'commitMeas' + 'ure',
                'value': function _0x22fb41() {
                    this['runCallLat' + 'er'](this['changeLabe' + 'ls']);
                }
            },
            {
                'key': 'items',
                'get': function _0x2ff32e() {
                    return this['_items'];
                }
            },
            {
                'key': 'selection',
                'get': function _0x4b38a0() {
                    return this['_selectedI' + 'ndex'] > -0x1 && this['_selectedI' + 'ndex'] < this['_items']['length'] ? this['_items'][this['_selectedI' + 'ndex']] : null;
                },
                'set': function _0x4d13f9(_0xbb5ccd) {
                    this['selectedIn' + 'dex'] = this['_items']['indexOf'](_0xbb5ccd);
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x55ed26() {
                    return _get2(_getPrototypeOf2(_0x18c1e8['prototype']), 'dataSource', this);
                },
                'set': function _0x2a681b(_0x5132a0) {
                    this['_dataSourc' + 'e'] = _0x5132a0, 'number' == typeof _0x5132a0 || 'string' == typeof _0x5132a0 ? this['selectedIn' + 'dex'] = parseInt(_0x5132a0) : _0x5132a0 instanceof Array ? this['labels'] = _0x5132a0['join'](',') : _set2(_getPrototypeOf2(_0x18c1e8['prototype']), 'dataSource', _0x5132a0, this, !![]);
                }
            },
            {
                'key': '_setLabelC' + 'hanged',
                'value': function _0x59944c() {
                    this['_labelChan' + 'ged'] || (this['_labelChan' + 'ged'] = !0x0, this['callLater'](this['changeLabe' + 'ls']));
                }
            }
        ]), _0x18c1e8;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x1f94f5), _0x421051['ClassUtils']['regClass']('laya.ui.UI' + 'Group', _0x1f94f5), _0x421051['ClassUtils']['regClass']('Laya.UIGro' + 'up', _0x1f94f5);
    var _0x58a65a = function(_0x33bc44) {
        _inherits2(_0x1ae2f0, _0x33bc44);
        var _0x107a0c = _createSuper2(_0x1ae2f0);

        function _0x1ae2f0() {
            return _classCallCheck2(this, _0x1ae2f0), _0x107a0c['apply'](this, arguments);
        }
        return _createClass2(_0x1ae2f0, [{
            'key': 'createItem',
            'value': function _0x1ec835(_0x20ad93, _0x54799a) {
                return new _0x1f0887(_0x20ad93, _0x54799a);
            }
        }]), _0x1ae2f0;
    }(_0x1f94f5);
    _0x421051['ILaya']['regClass'](_0x58a65a), _0x421051['ClassUtils']['regClass']('laya.ui.Ra' + 'dioGroup', _0x58a65a), _0x421051['ClassUtils']['regClass']('Laya.Radio' + 'Group', _0x58a65a);
    var _0x11fd0b = function(_0x5c0b0e) {
        _inherits2(_0x46f911, _0x5c0b0e);
        var _0x3c1946 = _createSuper2(_0x46f911);

        function _0x46f911() {
            return _classCallCheck2(this, _0x46f911), _0x3c1946['apply'](this, arguments);
        }
        return _createClass2(_0x46f911, [{
            'key': 'createItem',
            'value': function _0x523462(_0x354438, _0xf7494e) {
                return new _0x19a9b1(_0x354438, _0xf7494e);
            }
        }]), _0x46f911;
    }(_0x1f94f5);
    _0x421051['ILaya']['regClass'](_0x11fd0b), _0x421051['ClassUtils']['regClass']('laya.ui.Ta' + 'b', _0x11fd0b), _0x421051['ClassUtils']['regClass']('Laya.Tab', _0x11fd0b);
    var _0x1e7712 = function(_0x8cff8d) {
        _inherits2(_0x58c2f2, _0x8cff8d);
        var _0x28f654 = _createSuper2(_0x58c2f2);

        function _0x58c2f2() {
            var _0x204baa;
            return _classCallCheck2(this, _0x58c2f2), (_0x204baa = _0x28f654['apply'](this, arguments), _0x204baa['_setIndexH' + 'andler'] = _0x421051['Handler']['create'](_assertThisInitialized2(_0x204baa), _0x204baa['setIndex'], null, !0x1)), _0x204baa;
        }
        return _createClass2(_0x58c2f2, [{
                'key': 'setItems',
                'value': function _0x3f6873(_0x1c235a) {
                    this['removeChil' + 'dren']();
                    for (var _0x58afdc = 0x0, _0xa2ed19 = 0x0, _0x4fdc7f = _0x1c235a['length']; _0xa2ed19 < _0x4fdc7f; _0xa2ed19++) {
                        var _0xf74f05 = _0x1c235a[_0xa2ed19];
                        _0xf74f05 && (_0xf74f05['name'] = 'item' + _0x58afdc, this['addChild'](_0xf74f05), _0x58afdc++);
                    }
                    this['initItems']();
                }
            },
            {
                'key': 'addItem',
                'value': function _0x26f1c5(_0xb66ac4) {
                    _0xb66ac4['name'] = 'item' + this['_items']['length'], this['addChild'](_0xb66ac4), this['initItems']();
                }
            },
            {
                'key': '_afterInit' + 'ed',
                'value': function _0x5be7a7() {
                    this['initItems']();
                }
            },
            {
                'key': 'initItems',
                'value': function _0x51c518() {
                    this['_items'] = [];
                    for (var _0x5abc03 = 0x0; _0x5abc03 < 0x2710; _0x5abc03++) {
                        var _0x5d16ea = this['getChildBy' + 'Name']('item' + _0x5abc03);
                        if (null == _0x5d16ea)
                            break;
                        this['_items']['push'](_0x5d16ea), _0x5d16ea['visible'] = _0x5abc03 == this['_selectedI' + 'ndex'];
                    }
                }
            },
            {
                'key': 'selectedIn' + 'dex',
                'get': function _0x15d0ef() {
                    return this['_selectedI' + 'ndex'];
                },
                'set': function _0x191557(_0x350e56) {
                    this['_selectedI' + 'ndex'] != _0x350e56 && (this['setSelect'](this['_selectedI' + 'ndex'], !0x1), this['_selectedI' + 'ndex'] = _0x350e56, this['setSelect'](this['_selectedI' + 'ndex'], !0x0));
                }
            },
            {
                'key': 'setSelect',
                'value': function _0x539b7e(_0x2d0764, _0x4e3344) {
                    this['_items'] && _0x2d0764 > -0x1 && _0x2d0764 < this['_items']['length'] && (this['_items'][_0x2d0764]['visible'] = _0x4e3344);
                }
            },
            {
                'key': 'selection',
                'get': function _0x46a378() {
                    return this['_selectedI' + 'ndex'] > -0x1 && this['_selectedI' + 'ndex'] < this['_items']['length'] ? this['_items'][this['_selectedI' + 'ndex']] : null;
                },
                'set': function _0x5b671e(_0x418035) {
                    this['selectedIn' + 'dex'] = this['_items']['indexOf'](_0x418035);
                }
            },
            {
                'key': 'setIndexHa' + 'ndler',
                'get': function _0x594910() {
                    return this['_setIndexH' + 'andler'];
                },
                'set': function _0x38fe41(_0x163362) {
                    this['_setIndexH' + 'andler'] = _0x163362;
                }
            },
            {
                'key': 'setIndex',
                'value': function _0x3a48ef(_0x33cb3b) {
                    this['selectedIn' + 'dex'] = _0x33cb3b;
                }
            },
            {
                'key': 'items',
                'get': function _0xca4e1() {
                    return this['_items'];
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x27501a() {
                    return _get2(_getPrototypeOf2(_0x58c2f2['prototype']), 'dataSource', this);
                },
                'set': function _0x4cd428(_0x294b29) {
                    if (this['_dataSourc' + 'e'] = _0x294b29, 'number' == typeof _0x294b29 || 'string' == typeof _0x294b29)
                        this['selectedIn' + 'dex'] = parseInt(_0x294b29);
                    else
                        for (var _0x4eff98 in this['_dataSourc' + 'e']) {
                            _0x4eff98 in this && (this[_0x4eff98] = this['_dataSourc' + 'e'][_0x4eff98]);
                        }
                }
            }
        ]), _0x58c2f2;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x1e7712), _0x421051['ClassUtils']['regClass']('laya.ui.Vi' + 'ewStack', _0x1e7712), _0x421051['ClassUtils']['regClass']('Laya.ViewS' + 'tack', _0x1e7712);
    var _0x44cbe8 = function(_0x1e267d) {
        _inherits2(_0x3535bd, _0x1e267d);
        var _0x3f7171 = _createSuper2(_0x3535bd);

        function _0x3535bd() {
            var _0x3dfbec, _0xd90c14 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : '';
            return _classCallCheck2(this, _0x3535bd), (_0x3dfbec = _0x3f7171['call'](this), _0x3dfbec['text'] = _0xd90c14, _0x3dfbec['skin'] = _0x3dfbec['skin']), _0x3dfbec;
        }
        return _createClass2(_0x3535bd, [{
                'key': 'preinitial' + 'ize',
                'value': function _0x4f60a6() {
                    this['mouseEnabl' + 'ed'] = !0x0;
                }
            },
            {
                'key': 'destroy',
                'value': function _0x3f055a() {
                    var _0x348dee = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x3535bd['prototype']), 'destroy', this)['call'](this, _0x348dee), this['_bg'] && this['_bg']['destroy'](), this['_bg'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x42c343() {
                    this['addChild'](this['_tf'] = new _0x421051['Input']()), this['_tf']['padding'] = _0x557f21['inputLabel' + 'Padding'], this['_tf']['on'](_0x421051['Event']['INPUT'], this, this['_onInput']), this['_tf']['on'](_0x421051['Event']['ENTER'], this, this['_onEnter']), this['_tf']['on'](_0x421051['Event']['BLUR'], this, this['_onBlur']), this['_tf']['on'](_0x421051['Event']['FOCUS'], this, this['_onFocus']);
                }
            },
            {
                'key': '_onFocus',
                'value': function _0x5c06a3() {
                    this['event'](_0x421051['Event']['FOCUS'], this);
                }
            },
            {
                'key': '_onBlur',
                'value': function _0x3b9965() {
                    this['event'](_0x421051['Event']['BLUR'], this);
                }
            },
            {
                'key': '_onInput',
                'value': function _0x8120c5() {
                    this['event'](_0x421051['Event']['INPUT'], this);
                }
            },
            {
                'key': '_onEnter',
                'value': function _0x22aced() {
                    this['event'](_0x421051['Event']['ENTER'], this);
                }
            },
            {
                'key': 'initialize',
                'value': function _0x32da67() {
                    this['width'] = 0x80, this['height'] = 0x16;
                }
            },
            {
                'key': 'bg',
                'get': function _0x3a15fb() {
                    return this['_bg'];
                },
                'set': function _0x5ee39b(_0x115659) {
                    this['graphics'] = this['_bg'] = _0x115659;
                }
            },
            {
                'key': 'skin',
                'get': function _0x11cfe1() {
                    return this['_skin'];
                },
                'set': function _0x3c46ce(_0x44ad10) {
                    this['_skin'] != _0x44ad10 && (this['_skin'] = _0x44ad10, this['_skin'] && !_0x421051['Loader']['getRes'](this['_skin']) ? _0x421051['ILaya']['loader']['load'](this['_skin'], _0x421051['Handler']['create'](this, this['_skinLoade' + 'd']), null, _0x421051['Loader']['IMAGE'], 0x1) : this['_skinLoade' + 'd']());
                }
            },
            {
                'key': '_skinLoade' + 'd',
                'value': function _0x50a5d6() {
                    this['_bg'] || (this['graphics'] = this['_bg'] = new _0x101929()), this['_bg']['source'] = _0x421051['Loader']['getRes'](this['_skin']), this['_width'] && (this['_bg']['width'] = this['_width']), this['_height'] && (this['_bg']['height'] = this['_height']), this['_sizeChang' + 'ed'](), this['event'](_0x421051['Event']['LOADED']);
                }
            },
            {
                'key': 'sizeGrid',
                'get': function _0x9cb7f7() {
                    return this['_bg'] && this['_bg']['sizeGrid'] ? this['_bg']['sizeGrid']['join'](',') : null;
                },
                'set': function _0xaab77a(_0x1b1b17) {
                    this['_bg'] || (this['graphics'] = this['_bg'] = new _0x101929()), this['_bg']['sizeGrid'] = _0x272176['fillArray'](_0x557f21['defaultSiz' + 'eGrid'], _0x1b1b17, Number);
                }
            },
            {
                'key': 'text',
                'get': function _0x18a13b() {
                    return _get2(_getPrototypeOf2(_0x3535bd['prototype']), 'text', this);
                },
                'set': function _0x17364f(_0x363b11) {
                    this['_tf']['text'] != _0x363b11 && (_0x363b11 += '', this['_tf']['text'] = _0x363b11, this['event'](_0x421051['Event']['CHANGE']));
                }
            },
            {
                'key': 'width',
                'get': function _0xebc6c6() {
                    return _get2(_getPrototypeOf2(_0x3535bd['prototype']), 'width', this);
                },
                'set': function _0x42da87(_0x525879) {
                    _set2(_getPrototypeOf2(_0x3535bd['prototype']), 'width', _0x525879, this, !![]), this['_bg'] && (this['_bg']['width'] = _0x525879);
                }
            },
            {
                'key': 'height',
                'get': function _0x377b57() {
                    return _get2(_getPrototypeOf2(_0x3535bd['prototype']), 'height', this);
                },
                'set': function _0x194a1f(_0x25f793) {
                    _set2(_getPrototypeOf2(_0x3535bd['prototype']), 'height', _0x25f793, this, !![]), this['_bg'] && (this['_bg']['height'] = _0x25f793);
                }
            },
            {
                'key': 'multiline',
                'get': function _0x2604a6() {
                    return this['_tf']['multiline'];
                },
                'set': function _0x13861e(_0x48bd82) {
                    this['_tf']['multiline'] = _0x48bd82;
                }
            },
            {
                'key': 'editable',
                'get': function _0x2df0bd() {
                    return this['_tf']['editable'];
                },
                'set': function _0x5e6486(_0x118bf9) {
                    this['_tf']['editable'] = _0x118bf9;
                }
            },
            {
                'key': 'select',
                'value': function _0x1da1bc() {
                    this['_tf']['select']();
                }
            },
            {
                'key': 'restrict',
                'get': function _0x45ca60() {
                    return this['_tf']['restrict'];
                },
                'set': function _0x52e533(_0x2bee16) {
                    this['_tf']['restrict'] = _0x2bee16;
                }
            },
            {
                'key': 'prompt',
                'get': function _0x498e7d() {
                    return this['_tf']['prompt'];
                },
                'set': function _0x1dae0b(_0x351965) {
                    this['_tf']['prompt'] = _0x351965;
                }
            },
            {
                'key': 'promptColo' + 'r',
                'get': function _0x44cdec() {
                    return this['_tf']['promptColo' + 'r'];
                },
                'set': function _0x2410c2(_0x4d505e) {
                    this['_tf']['promptColo' + 'r'] = _0x4d505e;
                }
            },
            {
                'key': 'maxChars',
                'get': function _0x2b1412() {
                    return this['_tf']['maxChars'];
                },
                'set': function _0x116762(_0x5c3e96) {
                    this['_tf']['maxChars'] = _0x5c3e96;
                }
            },
            {
                'key': 'focus',
                'get': function _0x44f28f() {
                    return this['_tf']['focus'];
                },
                'set': function _0x10bf13(_0x5ee72d) {
                    this['_tf']['focus'] = _0x5ee72d;
                }
            },
            {
                'key': 'type',
                'get': function _0x44b847() {
                    return this['_tf']['type'];
                },
                'set': function _0x5f0a32(_0x487895) {
                    this['_tf']['type'] = _0x487895;
                }
            },
            {
                'key': 'setSelecti' + 'on',
                'value': function _0x1bb119(_0x4adc7f, _0x1cc130) {
                    this['_tf']['setSelecti' + 'on'](_0x4adc7f, _0x1cc130);
                }
            }
        ]), _0x3535bd;
    }(_0x41cbea);
    _0x421051['ILaya']['regClass'](_0x44cbe8), _0x421051['ClassUtils']['regClass']('laya.ui.Te' + 'xtInput', _0x44cbe8), _0x421051['ClassUtils']['regClass']('Laya.TextI' + 'nput', _0x44cbe8);
    var _0x2b6a78 = function(_0x1b30b1) {
        _inherits2(_0x2c26b0, _0x1b30b1);
        var _0x38b6f4 = _createSuper2(_0x2c26b0);

        function _0x2c26b0() {
            var _0xa9e5c1, _0x3a6e11 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : '';
            return _classCallCheck2(this, _0x2c26b0), (_0xa9e5c1 = _0x38b6f4['call'](this, _0x3a6e11), _0xa9e5c1['on'](_0x421051['Event']['CHANGE'], _assertThisInitialized2(_0xa9e5c1), _0xa9e5c1['_onTextCha' + 'nge'])), _0xa9e5c1;
        }
        return _createClass2(_0x2c26b0, [{
                'key': '_onTextCha' + 'nge',
                'value': function _0x3e75fd() {
                    this['callLater'](this['changeScro' + 'll']);
                }
            },
            {
                'key': 'destroy',
                'value': function _0x537cc6() {
                    var _0x2eb40d = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    this['_vScrollBa' + 'r'] && this['_vScrollBa' + 'r']['destroy'](), this['_hScrollBa' + 'r'] && this['_hScrollBa' + 'r']['destroy'](), this['_vScrollBa' + 'r'] = null, this['_hScrollBa' + 'r'] = null, _get2(_getPrototypeOf2(_0x2c26b0['prototype']), 'destroy', this)['call'](this, _0x2eb40d);
                }
            },
            {
                'key': 'initialize',
                'value': function _0x4939f4() {
                    this['width'] = 0xb4, this['height'] = 0x96, this['_tf']['wordWrap'] = !0x0, this['multiline'] = !0x0;
                }
            },
            {
                'key': 'width',
                'get': function _0x13957c() {
                    return _get2(_getPrototypeOf2(_0x2c26b0['prototype']), 'width', this);
                },
                'set': function _0xc7461(_0x386f83) {
                    _set2(_getPrototypeOf2(_0x2c26b0['prototype']), 'width', _0x386f83, this, !![]), this['callLater'](this['changeScro' + 'll']);
                }
            },
            {
                'key': 'height',
                'get': function _0x76d30d() {
                    return _get2(_getPrototypeOf2(_0x2c26b0['prototype']), 'height', this);
                },
                'set': function _0x218956(_0x5909b7) {
                    _set2(_getPrototypeOf2(_0x2c26b0['prototype']), 'height', _0x5909b7, this, !![]), this['callLater'](this['changeScro' + 'll']);
                }
            },
            {
                'key': 'vScrollBar' + 'Skin',
                'get': function _0x1a91e1() {
                    return this['_vScrollBa' + 'r'] ? this['_vScrollBa' + 'r']['skin'] : null;
                },
                'set': function _0x16ccee(_0x3d6bef) {
                    null == this['_vScrollBa' + 'r'] && (this['addChild'](this['_vScrollBa' + 'r'] = new _0x3bbb32()), this['_vScrollBa' + 'r']['on'](_0x421051['Event']['CHANGE'], this, this['onVBarChan' + 'ged']), this['_vScrollBa' + 'r']['target'] = this['_tf'], this['callLater'](this['changeScro' + 'll'])), this['_vScrollBa' + 'r']['skin'] = _0x3d6bef;
                }
            },
            {
                'key': 'hScrollBar' + 'Skin',
                'get': function _0x41b7b9() {
                    return this['_hScrollBa' + 'r'] ? this['_hScrollBa' + 'r']['skin'] : null;
                },
                'set': function _0x28b078(_0x3f6782) {
                    null == this['_hScrollBa' + 'r'] && (this['addChild'](this['_hScrollBa' + 'r'] = new _0x4d9fe6()), this['_hScrollBa' + 'r']['on'](_0x421051['Event']['CHANGE'], this, this['onHBarChan' + 'ged']), this['_hScrollBa' + 'r']['mouseWheel' + 'Enable'] = !0x1, this['_hScrollBa' + 'r']['target'] = this['_tf'], this['callLater'](this['changeScro' + 'll'])), this['_hScrollBa' + 'r']['skin'] = _0x3f6782;
                }
            },
            {
                'key': 'onVBarChan' + 'ged',
                'value': function _0x51f3c4(_0x45ee40) {
                    this['_tf']['scrollY'] != this['_vScrollBa' + 'r']['value'] && (this['_tf']['scrollY'] = this['_vScrollBa' + 'r']['value']);
                }
            },
            {
                'key': 'onHBarChan' + 'ged',
                'value': function _0x2dc568(_0x47f045) {
                    this['_tf']['scrollX'] != this['_hScrollBa' + 'r']['value'] && (this['_tf']['scrollX'] = this['_hScrollBa' + 'r']['value']);
                }
            },
            {
                'key': 'vScrollBar',
                'get': function _0x172ee1() {
                    return this['_vScrollBa' + 'r'];
                }
            },
            {
                'key': 'hScrollBar',
                'get': function _0x4c91a8() {
                    return this['_hScrollBa' + 'r'];
                }
            },
            {
                'key': 'maxScrollY',
                'get': function _0x164b2e() {
                    return this['_tf']['maxScrollY'];
                }
            },
            {
                'key': 'scrollY',
                'get': function _0x560269() {
                    return this['_tf']['scrollY'];
                }
            },
            {
                'key': 'maxScrollX',
                'get': function _0x4ff534() {
                    return this['_tf']['maxScrollX'];
                }
            },
            {
                'key': 'scrollX',
                'get': function _0x72a1be() {
                    return this['_tf']['scrollX'];
                }
            },
            {
                'key': 'changeScro' + 'll',
                'value': function _0x255023() {
                    var _0x4fc43b = this['_vScrollBa' + 'r'] && this['_tf']['maxScrollY'] > 0x0,
                        _0x3fe16a = this['_hScrollBa' + 'r'] && this['_tf']['maxScrollX'] > 0x0,
                        _0x57bfe4 = _0x4fc43b ? this['_width'] - this['_vScrollBa' + 'r']['width'] : this['_width'],
                        _0x59064e = _0x3fe16a ? this['_height'] - this['_hScrollBa' + 'r']['height'] : this['_height'],
                        _0x184d36 = this['_tf']['padding'] || _0x557f21['labelPaddi' + 'ng'];
                    this['_tf']['width'] = _0x57bfe4, this['_tf']['height'] = _0x59064e, this['_vScrollBa' + 'r'] && (this['_vScrollBa' + 'r']['x'] = this['_width'] - this['_vScrollBa' + 'r']['width'] - _0x184d36[0x2], this['_vScrollBa' + 'r']['y'] = _0x184d36[0x1], this['_vScrollBa' + 'r']['height'] = this['_height'] - (_0x3fe16a ? this['_hScrollBa' + 'r']['height'] : 0x0) - _0x184d36[0x1] - _0x184d36[0x3], this['_vScrollBa' + 'r']['scrollSize'] = 0x1, this['_vScrollBa' + 'r']['thumbPerce' + 'nt'] = _0x59064e / Math['max'](this['_tf']['textHeight'], _0x59064e), this['_vScrollBa' + 'r']['setScroll'](0x1, this['_tf']['maxScrollY'], this['_tf']['scrollY']), this['_vScrollBa' + 'r']['visible'] = _0x4fc43b), this['_hScrollBa' + 'r'] && (this['_hScrollBa' + 'r']['x'] = _0x184d36[0x0], this['_hScrollBa' + 'r']['y'] = this['_height'] - this['_hScrollBa' + 'r']['height'] - _0x184d36[0x3], this['_hScrollBa' + 'r']['width'] = this['_width'] - (_0x4fc43b ? this['_vScrollBa' + 'r']['width'] : 0x0) - _0x184d36[0x0] - _0x184d36[0x2], this['_hScrollBa' + 'r']['scrollSize'] = Math['max'](0.033 * _0x57bfe4, 0x1), this['_hScrollBa' + 'r']['thumbPerce' + 'nt'] = _0x57bfe4 / Math['max'](this['_tf']['textWidth'], _0x57bfe4), this['_hScrollBa' + 'r']['setScroll'](0x0, this['maxScrollX'], this['scrollX']), this['_hScrollBa' + 'r']['visible'] = _0x3fe16a);
                }
            },
            {
                'key': 'scrollTo',
                'value': function _0x282b7b(_0x38660a) {
                    this['commitMeas' + 'ure'](), this['_tf']['scrollY'] = _0x38660a;
                }
            }
        ]), _0x2c26b0;
    }(_0x44cbe8);
    _0x421051['ILaya']['regClass'](_0x2b6a78), _0x421051['ClassUtils']['regClass']('laya.ui.Te' + 'xtArea', _0x2b6a78), _0x421051['ClassUtils']['regClass']('Laya.TextA' + 'rea', _0x2b6a78);
    var _0x2872ef = function(_0x99dba9) {
        _inherits2(_0x168688, _0x99dba9);
        var _0x119c75 = _createSuper2(_0x168688);

        function _0x168688() {
            var _0x528131;
            return _classCallCheck2(this, _0x168688), (_0x528131 = _0x119c75['apply'](this, arguments), _0x528131['_oldW'] = 0x0, _0x528131['_oldH'] = 0x0), _0x528131;
        }
        return _createClass2(_0x168688, [{
                'key': 'onEnable',
                'value': function _0x2a6ca4() {
                    _0x421051['ILaya']['stage']['on']('resize', this, this['onResize']), this['onResize']();
                }
            },
            {
                'key': 'onDisable',
                'value': function _0x589b70() {
                    _0x421051['ILaya']['stage']['off']('resize', this, this['onResize']);
                }
            },
            {
                'key': 'onResize',
                'value': function _0x1e416f() {
                    var _0x1977b6 = _0x421051['ILaya']['stage'];
                    if (this['width'] > 0x0 && this['height'] > 0x0) {
                        var _0x554ff1 = Math['min'](_0x1977b6['width'] / this['_oldW'], _0x1977b6['height'] / this['_oldH']);
                        _set2(_getPrototypeOf2(_0x168688['prototype']), 'width', _0x1977b6['width'], this, !![]), _set2(_getPrototypeOf2(_0x168688['prototype']), 'height', _0x1977b6['height'], this, !![]), this['scale'](_0x554ff1, _0x554ff1);
                    }
                }
            },
            {
                'key': 'width',
                'get': function _0x4f2bc4() {
                    return _get2(_getPrototypeOf2(_0x168688['prototype']), 'width', this);
                },
                'set': function _0x25af6d(_0x1caa1e) {
                    _set2(_getPrototypeOf2(_0x168688['prototype']), 'width', _0x1caa1e, this, !![]), this['_oldW'] = _0x1caa1e;
                }
            },
            {
                'key': 'height',
                'get': function _0x51ddaf() {
                    return _get2(_getPrototypeOf2(_0x168688['prototype']), 'height', this);
                },
                'set': function _0x256e1b(_0x37cba7) {
                    _set2(_getPrototypeOf2(_0x168688['prototype']), 'height', _0x37cba7, this, !![]), this['_oldH'] = _0x37cba7;
                }
            }
        ]), _0x168688;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x2872ef), _0x421051['ClassUtils']['regClass']('laya.ui.Sc' + 'aleBox', _0x2872ef), _0x421051['ClassUtils']['regClass']('Laya.Scale' + 'Box', _0x2872ef);
    var _0x1da1bd = function(_0x632e37) {
        _inherits2(_0xc7ec16, _0x632e37);
        var _0x14b4ec = _createSuper2(_0xc7ec16);

        function _0xc7ec16() {
            var _0x1904f2, _0x495ed6 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
            return _classCallCheck2(this, _0xc7ec16), (_0x1904f2 = _0x14b4ec['call'](this, _0x495ed6), _0x1904f2['isVertical'] = !0x1), _0x1904f2;
        }
        return _0xc7ec16;
    }(_0x338786);
    _0x421051['ILaya']['regClass'](_0x1da1bd), _0x421051['ClassUtils']['regClass']('laya.ui.HS' + 'lider', _0x1da1bd), _0x421051['ClassUtils']['regClass']('Laya.HSlid' + 'er', _0x1da1bd);
    var _0x5b447d = function(_0xa2d7d1) {
        _inherits2(_0xdf1537, _0xa2d7d1);
        var _0x1020d6 = _createSuper2(_0xdf1537);

        function _0xdf1537() {
            var _0x157f59;
            return _classCallCheck2(this, _0xdf1537), (_0x157f59 = _0x1020d6['call'](this), _0x157f59['_usedCache'] = null, _0x157f59['_elasticEn' + 'abled'] = !0x1, _0x157f59['width'] = _0x157f59['height'] = 0x64), _0x157f59;
        }
        return _createClass2(_0xdf1537, [{
                'key': 'destroy',
                'value': function _0x5a5151() {
                    var _0x246f69 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0xdf1537['prototype']), 'destroy', this)['call'](this, _0x246f69), this['_content'] && this['_content']['destroy'](_0x246f69), this['_vScrollBa' + 'r'] && this['_vScrollBa' + 'r']['destroy'](_0x246f69), this['_hScrollBa' + 'r'] && this['_hScrollBa' + 'r']['destroy'](_0x246f69), this['_vScrollBa' + 'r'] = null, this['_hScrollBa' + 'r'] = null, this['_content'] = null;
                }
            },
            {
                'key': 'destroyChi' + 'ldren',
                'value': function _0x83d69b() {
                    this['_content']['destroyChi' + 'ldren']();
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x319070() {
                    _get2(_getPrototypeOf2(_0xdf1537['prototype']), 'addChild', this)['call'](this, this['_content'] = new _0x1dd71b());
                }
            },
            {
                'key': 'addChild',
                'value': function _0x43085f(_0x4aaf26) {
                    return _0x4aaf26['on'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setScroll' + 'Changed'](), this['_content']['addChild'](_0x4aaf26);
                }
            },
            {
                'key': 'onResize',
                'value': function _0x3572b9() {
                    this['_setScroll' + 'Changed']();
                }
            },
            {
                'key': 'addChildAt',
                'value': function _0x28f33a(_0x12b411, _0x16b94f) {
                    return _0x12b411['on'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setScroll' + 'Changed'](), this['_content']['addChildAt'](_0x12b411, _0x16b94f);
                }
            },
            {
                'key': 'removeChil' + 'd',
                'value': function _0x32948b(_0x426bfb) {
                    return _0x426bfb['off'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setScroll' + 'Changed'](), this['_content']['removeChil' + 'd'](_0x426bfb);
                }
            },
            {
                'key': 'removeChil' + 'dAt',
                'value': function _0x301779(_0x43fca7) {
                    return this['getChildAt'](_0x43fca7)['off'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setScroll' + 'Changed'](), this['_content']['removeChil' + 'dAt'](_0x43fca7);
                }
            },
            {
                'key': 'removeChil' + 'dren',
                'value': function _0x2f112a() {
                    var _0x5dd7fb = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0x0,
                        _0x3889d3 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x7fffffff;
                    return this['_content']['removeChil' + 'dren'](_0x5dd7fb, _0x3889d3), this['_setScroll' + 'Changed'](), this;
                }
            },
            {
                'key': 'getChildAt',
                'value': function _0x112e80(_0x260aef) {
                    return this['_content']['getChildAt'](_0x260aef);
                }
            },
            {
                'key': 'getChildBy' + 'Name',
                'value': function _0xe8c06f(_0x387d60) {
                    return this['_content']['getChildBy' + 'Name'](_0x387d60);
                }
            },
            {
                'key': 'getChildIn' + 'dex',
                'value': function _0x90ace(_0x4715c0) {
                    return this['_content']['getChildIn' + 'dex'](_0x4715c0);
                }
            },
            {
                'key': 'numChildre' + 'n',
                'get': function _0x5cad73() {
                    return this['_content']['numChildre' + 'n'];
                }
            },
            {
                'key': 'changeScro' + 'll',
                'value': function _0x193d09() {
                    this['_scrollCha' + 'nged'] = !0x1;
                    var _0x26ba14 = this['contentWid' + 'th'] || 0x1,
                        _0x3101fd = this['contentHei' + 'ght'] || 0x1,
                        _0x1ba22a = this['_vScrollBa' + 'r'],
                        _0x8c8bf2 = this['_hScrollBa' + 'r'],
                        _0x4d8a83 = _0x1ba22a && _0x3101fd > this['_height'],
                        _0x31101e = _0x8c8bf2 && _0x26ba14 > this['_width'],
                        _0x1197eb = _0x4d8a83 ? this['_width'] - _0x1ba22a['width'] : this['_width'],
                        _0x452803 = _0x31101e ? this['_height'] - _0x8c8bf2['height'] : this['_height'];
                    _0x1ba22a && (_0x1ba22a['x'] = this['_width'] - _0x1ba22a['width'], _0x1ba22a['y'] = 0x0, _0x1ba22a['height'] = this['_height'] - (_0x31101e ? _0x8c8bf2['height'] : 0x0), _0x1ba22a['scrollSize'] = Math['max'](0.033 * this['_height'], 0x1), _0x1ba22a['thumbPerce' + 'nt'] = _0x452803 / _0x3101fd, _0x1ba22a['setScroll'](0x0, _0x3101fd - _0x452803, _0x1ba22a['value'])), _0x8c8bf2 && (_0x8c8bf2['x'] = 0x0, _0x8c8bf2['y'] = this['_height'] - _0x8c8bf2['height'], _0x8c8bf2['width'] = this['_width'] - (_0x4d8a83 ? _0x1ba22a['width'] : 0x0), _0x8c8bf2['scrollSize'] = Math['max'](0.033 * this['_width'], 0x1), _0x8c8bf2['thumbPerce' + 'nt'] = _0x1197eb / _0x26ba14, _0x8c8bf2['setScroll'](0x0, _0x26ba14 - _0x1197eb, _0x8c8bf2['value']));
                }
            },
            {
                'key': '_sizeChang' + 'ed',
                'value': function _0x445282() {
                    _get2(_getPrototypeOf2(_0xdf1537['prototype']), '_sizeChang' + 'ed', this)['call'](this), this['setContent' + 'Size'](this['_width'], this['_height']);
                }
            },
            {
                'key': 'contentWid' + 'th',
                'get': function _0xe28bbd() {
                    for (var _0x260a7f = 0x0, _0x2767d2 = this['_content']['numChildre' + 'n'] - 0x1; _0x2767d2 > -0x1; _0x2767d2--) {
                        var _0xfa8c20 = this['_content']['getChildAt'](_0x2767d2);
                        _0x260a7f = Math['max'](_0xfa8c20['_x'] + _0xfa8c20['width'] * _0xfa8c20['scaleX'] - _0xfa8c20['pivotX'], _0x260a7f);
                    }
                    return _0x260a7f;
                }
            },
            {
                'key': 'contentHei' + 'ght',
                'get': function _0x2fc0aa() {
                    for (var _0x560109 = 0x0, _0x421cb6 = this['_content']['numChildre' + 'n'] - 0x1; _0x421cb6 > -0x1; _0x421cb6--) {
                        var _0x147002 = this['_content']['getChildAt'](_0x421cb6);
                        _0x560109 = Math['max'](_0x147002['_y'] + _0x147002['height'] * _0x147002['scaleY'] - _0x147002['pivotY'], _0x560109);
                    }
                    return _0x560109;
                }
            },
            {
                'key': 'setContent' + 'Size',
                'value': function _0x151de8(_0x3c1d11, _0x15d756) {
                    var _0x3a4942 = this['_content'];
                    _0x3a4942['width'] = _0x3c1d11, _0x3a4942['height'] = _0x15d756, _0x3a4942['_style']['scrollRect'] || (_0x3a4942['scrollRect'] = _0x421051['Rectangle']['create']()), _0x3a4942['_style']['scrollRect']['setTo'](0x0, 0x0, _0x3c1d11, _0x15d756), _0x3a4942['scrollRect'] = _0x3a4942['scrollRect'];
                }
            },
            {
                'key': 'width',
                'get': function _0x43674f() {
                    return _get2(_getPrototypeOf2(_0xdf1537['prototype']), 'width', this);
                },
                'set': function _0x4348f4(_0x55808b) {
                    _set2(_getPrototypeOf2(_0xdf1537['prototype']), 'width', _0x55808b, this, !![]), this['_setScroll' + 'Changed']();
                }
            },
            {
                'key': 'height',
                'get': function _0x38be32() {
                    return _get2(_getPrototypeOf2(_0xdf1537['prototype']), 'height', this);
                },
                'set': function _0x58a7c3(_0x26b802) {
                    _set2(_getPrototypeOf2(_0xdf1537['prototype']), 'height', _0x26b802, this, !![]), this['_setScroll' + 'Changed']();
                }
            },
            {
                'key': 'vScrollBar' + 'Skin',
                'get': function _0x1ae05f() {
                    return this['_vScrollBa' + 'r'] ? this['_vScrollBa' + 'r']['skin'] : null;
                },
                'set': function _0x84548d(_0x533a3c) {
                    null == this['_vScrollBa' + 'r'] && (_get2(_getPrototypeOf2(_0xdf1537['prototype']), 'addChild', this)['call'](this, this['_vScrollBa' + 'r'] = new _0x3bbb32()), this['_vScrollBa' + 'r']['on'](_0x421051['Event']['CHANGE'], this, this['onScrollBa' + 'rChange'], [this['_vScrollBa' + 'r']]), this['_vScrollBa' + 'r']['target'] = this['_content'], this['_vScrollBa' + 'r']['elasticDis' + 'tance'] = this['_elasticEn' + 'abled'] ? 0xc8 : 0x0, this['_setScroll' + 'Changed']()), this['_vScrollBa' + 'r']['skin'] = _0x533a3c;
                }
            },
            {
                'key': 'hScrollBar' + 'Skin',
                'get': function _0x5d7e0d() {
                    return this['_hScrollBa' + 'r'] ? this['_hScrollBa' + 'r']['skin'] : null;
                },
                'set': function _0x532620(_0x52bf56) {
                    null == this['_hScrollBa' + 'r'] && (_get2(_getPrototypeOf2(_0xdf1537['prototype']), 'addChild', this)['call'](this, this['_hScrollBa' + 'r'] = new _0x4d9fe6()), this['_hScrollBa' + 'r']['on'](_0x421051['Event']['CHANGE'], this, this['onScrollBa' + 'rChange'], [this['_hScrollBa' + 'r']]), this['_hScrollBa' + 'r']['target'] = this['_content'], this['_hScrollBa' + 'r']['elasticDis' + 'tance'] = this['_elasticEn' + 'abled'] ? 0xc8 : 0x0, this['_setScroll' + 'Changed']()), this['_hScrollBa' + 'r']['skin'] = _0x52bf56;
                }
            },
            {
                'key': 'vScrollBar',
                'get': function _0x1747a8() {
                    return this['_vScrollBa' + 'r'];
                }
            },
            {
                'key': 'hScrollBar',
                'get': function _0x42ca17() {
                    return this['_hScrollBa' + 'r'];
                }
            },
            {
                'key': 'content',
                'get': function _0x224161() {
                    return this['_content'];
                }
            },
            {
                'key': 'onScrollBa' + 'rChange',
                'value': function _0x29018c(_0x51027a) {
                    var _0x282e21 = this['_content']['_style']['scrollRect'];
                    if (_0x282e21) {
                        var _0x8648a8 = Math['round'](_0x51027a['value']);
                        _0x51027a['isVertical'] ? _0x282e21['y'] = _0x8648a8 : _0x282e21['x'] = _0x8648a8, this['_content']['scrollRect'] = _0x282e21;
                    }
                }
            },
            {
                'key': 'scrollTo',
                'value': function _0x2a01fa() {
                    var _0x4072a6 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0x0,
                        _0x2a39af = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0;
                    this['vScrollBar'] && (this['vScrollBar']['value'] = _0x2a39af), this['hScrollBar'] && (this['hScrollBar']['value'] = _0x4072a6);
                }
            },
            {
                'key': 'refresh',
                'value': function _0x159dc3() {
                    this['changeScro' + 'll']();
                }
            },
            {
                'key': 'cacheAs',
                'get': function _0xe37621() {
                    return _get2(_getPrototypeOf2(_0xdf1537['prototype']), 'cacheAs', this);
                },
                'set': function _0x58ace0(_0x2c62c4) {
                    _set2(_getPrototypeOf2(_0xdf1537['prototype']), 'cacheAs', _0x2c62c4, this, !![]), this['_usedCache'] = null, 'none' !== _0x2c62c4 ? (this['_hScrollBa' + 'r'] && this['_hScrollBa' + 'r']['on'](_0x421051['Event']['START'], this, this['onScrollSt' + 'art']), this['_vScrollBa' + 'r'] && this['_vScrollBa' + 'r']['on'](_0x421051['Event']['START'], this, this['onScrollSt' + 'art'])) : (this['_hScrollBa' + 'r'] && this['_hScrollBa' + 'r']['off'](_0x421051['Event']['START'], this, this['onScrollSt' + 'art']), this['_vScrollBa' + 'r'] && this['_vScrollBa' + 'r']['off'](_0x421051['Event']['START'], this, this['onScrollSt' + 'art']));
                }
            },
            {
                'key': 'elasticEna' + 'bled',
                'get': function _0x21712e() {
                    return this['_elasticEn' + 'abled'];
                },
                'set': function _0xa43a91(_0x1c53fb) {
                    this['_elasticEn' + 'abled'] = _0x1c53fb, this['_vScrollBa' + 'r'] && (this['_vScrollBa' + 'r']['elasticDis' + 'tance'] = _0x1c53fb ? 0xc8 : 0x0), this['_hScrollBa' + 'r'] && (this['_hScrollBa' + 'r']['elasticDis' + 'tance'] = _0x1c53fb ? 0xc8 : 0x0);
                }
            },
            {
                'key': 'onScrollSt' + 'art',
                'value': function _0x1279b8() {
                    this['_usedCache'] || (this['_usedCache'] = _get2(_getPrototypeOf2(_0xdf1537['prototype']), 'cacheAs', this)), _set2(_getPrototypeOf2(_0xdf1537['prototype']), 'cacheAs', 'none', this, !![]), this['_hScrollBa' + 'r'] && this['_hScrollBa' + 'r']['once'](_0x421051['Event']['END'], this, this['onScrollEn' + 'd']), this['_vScrollBa' + 'r'] && this['_vScrollBa' + 'r']['once'](_0x421051['Event']['END'], this, this['onScrollEn' + 'd']);
                }
            },
            {
                'key': 'onScrollEn' + 'd',
                'value': function _0x31498d() {
                    _set2(_getPrototypeOf2(_0xdf1537['prototype']), 'cacheAs', this['_usedCache'], this, !![]);
                }
            },
            {
                'key': '_setScroll' + 'Changed',
                'value': function _0x2f152e() {
                    this['_scrollCha' + 'nged'] || (this['_scrollCha' + 'nged'] = !0x0, this['callLater'](this['changeScro' + 'll']));
                }
            }
        ]), _0xdf1537;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x5b447d), _0x421051['ClassUtils']['regClass']('laya.ui.Pa' + 'nel', _0x5b447d), _0x421051['ClassUtils']['regClass']('Laya.Panel', _0x5b447d);
    var _0x45fd89 = function(_0x377ef3) {
        _inherits2(_0x358132, _0x377ef3);
        var _0xdbd52 = _createSuper2(_0x358132);

        function _0x358132() {
            return _classCallCheck2(this, _0x358132), _0xdbd52['apply'](this, arguments);
        }
        return _0x358132;
    }(_0x338786);
    _0x421051['ILaya']['regClass'](_0x45fd89), _0x421051['ClassUtils']['regClass']('laya.ui.VS' + 'lider', _0x45fd89), _0x421051['ClassUtils']['regClass']('Laya.VSlid' + 'er', _0x45fd89);
    var _0x3adfa9 = function(_0x422fd2) {
        _inherits2(_0x351831, _0x422fd2);
        var _0x1e2f29 = _createSuper2(_0x351831);

        function _0x351831() {
            var _0x298605;
            return _classCallCheck2(this, _0x351831), (_0x298605 = _0x1e2f29['call'](this), _0x298605['_spaceLeft'] = 0xa, _0x298605['_spaceBott' + 'om'] = 0x0, _0x298605['_keepStatu' + 's'] = !0x0, _0x298605['width'] = _0x298605['height'] = 0xc8), _0x298605;
        }
        return _createClass2(_0x351831, [{
                'key': 'destroy',
                'value': function _0x149d44() {
                    var _0x3b0404 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    _get2(_getPrototypeOf2(_0x351831['prototype']), 'destroy', this)['call'](this, _0x3b0404), this['_list'] && this['_list']['destroy'](_0x3b0404), this['_list'] = null, this['_source'] = null, this['_renderHan' + 'dler'] = null;
                }
            },
            {
                'key': 'createChil' + 'dren',
                'value': function _0x5e1069() {
                    this['addChild'](this['_list'] = new _0x2ff7f7()), this['_list']['renderHand' + 'ler'] = _0x421051['Handler']['create'](this, this['renderItem'], null, !0x1), this['_list']['repeatX'] = 0x1, this['_list']['on'](_0x421051['Event']['CHANGE'], this, this['onListChan' + 'ge']);
                }
            },
            {
                'key': 'onListChan' + 'ge',
                'value': function _0x4ca70a() {
                    var _0x2ca216 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                    this['event'](_0x421051['Event']['CHANGE']);
                }
            },
            {
                'key': 'keepStatus',
                'get': function _0x16d3ae() {
                    return this['_keepStatu' + 's'];
                },
                'set': function _0x33bc8b(_0x574da3) {
                    this['_keepStatu' + 's'] = _0x574da3;
                }
            },
            {
                'key': 'array',
                'get': function _0x4bb8e8() {
                    return this['_list']['array'];
                },
                'set': function _0x15f6e8(_0x144f01) {
                    this['_keepStatu' + 's'] && this['_list']['array'] && _0x144f01 && this['parseOpenS' + 'tatus'](this['_list']['array'], _0x144f01), this['_source'] = _0x144f01, this['_list']['array'] = this['getArray']();
                }
            },
            {
                'key': 'source',
                'get': function _0x2a9ef5() {
                    return this['_source'];
                }
            },
            {
                'key': 'list',
                'get': function _0x3ec87d() {
                    return this['_list'];
                }
            },
            {
                'key': 'itemRender',
                'get': function _0x1cd32a() {
                    return this['_list']['itemRender'];
                },
                'set': function _0x15bd6a(_0x2c096a) {
                    this['_list']['itemRender'] = _0x2c096a;
                }
            },
            {
                'key': 'scrollBarS' + 'kin',
                'get': function _0x5dade5() {
                    return this['_list']['vScrollBar' + 'Skin'];
                },
                'set': function _0x5c1e17(_0x454790) {
                    this['_list']['vScrollBar' + 'Skin'] = _0x454790;
                }
            },
            {
                'key': 'scrollBar',
                'get': function _0x48b425() {
                    return this['_list']['scrollBar'];
                }
            },
            {
                'key': 'mouseHandl' + 'er',
                'get': function _0x18368a() {
                    return this['_list']['mouseHandl' + 'er'];
                },
                'set': function _0x12276f(_0x4805d8) {
                    this['_list']['mouseHandl' + 'er'] = _0x4805d8;
                }
            },
            {
                'key': 'renderHand' + 'ler',
                'get': function _0x382ccb() {
                    return this['_renderHan' + 'dler'];
                },
                'set': function _0x16feb9(_0x43c618) {
                    this['_renderHan' + 'dler'] = _0x43c618;
                }
            },
            {
                'key': 'spaceLeft',
                'get': function _0x2aaf5b() {
                    return this['_spaceLeft'];
                },
                'set': function _0x4fe2dd(_0x1c2478) {
                    this['_spaceLeft'] = _0x1c2478;
                }
            },
            {
                'key': 'spaceBotto' + 'm',
                'get': function _0x268524() {
                    return this['_list']['spaceY'];
                },
                'set': function _0xa59d5b(_0x223ac0) {
                    this['_list']['spaceY'] = _0x223ac0;
                }
            },
            {
                'key': 'selectedIn' + 'dex',
                'get': function _0x1d1854() {
                    return this['_list']['selectedIn' + 'dex'];
                },
                'set': function _0x40f154(_0x325854) {
                    this['_list']['selectedIn' + 'dex'] = _0x325854;
                }
            },
            {
                'key': 'selectedIt' + 'em',
                'get': function _0x3a9bcc() {
                    return this['_list']['selectedIt' + 'em'];
                },
                'set': function _0x4dd71d(_0x450793) {
                    this['_list']['selectedIt' + 'em'] = _0x450793;
                }
            },
            {
                'key': 'width',
                'get': function _0xa9b5df() {
                    return _get2(_getPrototypeOf2(_0x351831['prototype']), 'width', this);
                },
                'set': function _0x1ade0c(_0x42c9f3) {
                    _set2(_getPrototypeOf2(_0x351831['prototype']), 'width', _0x42c9f3, this, !![]), this['_list']['width'] = _0x42c9f3;
                }
            },
            {
                'key': 'height',
                'get': function _0x4227bd() {
                    return _get2(_getPrototypeOf2(_0x351831['prototype']), 'height', this);
                },
                'set': function _0x1585eb(_0x45cb6d) {
                    _set2(_getPrototypeOf2(_0x351831['prototype']), 'height', _0x45cb6d, this, !![]), this['_list']['height'] = _0x45cb6d;
                }
            },
            {
                'key': 'getArray',
                'value': function _0x2131bb() {
                    var _0x5642c = [];
                    for (var _0x1da2ce in this['_source']) {
                        var _0x3d9049 = this['_source'][_0x1da2ce];
                        this['getParentO' + 'penStatus'](_0x3d9049) && (_0x3d9049['x'] = this['_spaceLeft'] * this['getDepth'](_0x3d9049), _0x5642c['push'](_0x3d9049));
                    }
                    return _0x5642c;
                }
            },
            {
                'key': 'getDepth',
                'value': function _0x20cbf5(_0x3e509e) {
                    var _0x589cdf = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0;
                    return null == _0x3e509e['nodeParent'] ? _0x589cdf : this['getDepth'](_0x3e509e['nodeParent'], _0x589cdf + 0x1);
                }
            },
            {
                'key': 'getParentO' + 'penStatus',
                'value': function _0x44faf7(_0x26cce6) {
                    var _0x10a223 = _0x26cce6['nodeParent'];
                    return null == _0x10a223 || !!_0x10a223['isOpen'] && (null == _0x10a223['nodeParent'] || this['getParentO' + 'penStatus'](_0x10a223));
                }
            },
            {
                'key': 'renderItem',
                'value': function _0x46b8f3(_0x376851, _0x284053) {
                    var _0xb38cbd = _0x376851['dataSource'];
                    if (_0xb38cbd) {
                        _0x376851['left'] = _0xb38cbd['x'];
                        var _0x23d8a0 = _0x376851['getChildBy' + 'Name']('arrow');
                        _0x23d8a0 && (_0xb38cbd['hasChild'] ? (_0x23d8a0['visible'] = !0x0, _0x23d8a0['index'] = _0xb38cbd['isOpen'] ? 0x1 : 0x0, _0x23d8a0['tag'] = _0x284053, _0x23d8a0['off'](_0x421051['Event']['CLICK'], this, this['onArrowCli' + 'ck']), _0x23d8a0['on'](_0x421051['Event']['CLICK'], this, this['onArrowCli' + 'ck'])) : _0x23d8a0['visible'] = !0x1);
                        var _0x1c82fb = _0x376851['getChildBy' + 'Name']('folder');
                        _0x1c82fb && (0x2 == _0x1c82fb['clipY'] ? _0x1c82fb['index'] = _0xb38cbd['isDirector' + 'y'] ? 0x0 : 0x1 : _0x1c82fb['index'] = _0xb38cbd['isDirector' + 'y'] ? _0xb38cbd['isOpen'] ? 0x1 : 0x0 : 0x2), this['_renderHan' + 'dler'] && this['_renderHan' + 'dler']['runWith']([
                            _0x376851,
                            _0x284053
                        ]);
                    }
                }
            },
            {
                'key': 'onArrowCli' + 'ck',
                'value': function _0x4b21ac(_0x47fca3) {
                    var _0x3878bb = _0x47fca3['currentTar' + 'get']['tag'];
                    this['_list']['array'][_0x3878bb]['isOpen'] = !this['_list']['array'][_0x3878bb]['isOpen'], this['event'](_0x421051['Event']['OPEN']), this['_list']['array'] = this['getArray']();
                }
            },
            {
                'key': 'setItemSta' + 'te',
                'value': function _0x52bfe5(_0x48ba3e, _0x413fbe) {
                    this['_list']['array'][_0x48ba3e] && (this['_list']['array'][_0x48ba3e]['isOpen'] = _0x413fbe, this['_list']['array'] = this['getArray']());
                }
            },
            {
                'key': 'fresh',
                'value': function _0x5736a8() {
                    this['_list']['array'] = this['getArray'](), this['repaint']();
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x12d8dc() {
                    return _get2(_getPrototypeOf2(_0x351831['prototype']), 'dataSource', this);
                },
                'set': function _0x46d4bf(_0x490cf3) {
                    this['_dataSourc' + 'e'] = _0x490cf3, _set2(_getPrototypeOf2(_0x351831['prototype']), 'dataSource', _0x490cf3, this, !![]);
                }
            },
            {
                'key': 'xml',
                'set': function _0x82bd1a(_0x19e602) {
                    var _0x1844f9 = [];
                    this['parseXml'](_0x19e602['childNodes'][0x0], _0x1844f9, null, !0x0), this['array'] = _0x1844f9;
                }
            },
            {
                'key': 'parseXml',
                'value': function _0x1fae68(_0x4f6610, _0x12beaf, _0x50f42d, _0x5c8df9) {
                    var _0x3724de, _0x300527 = _0x4f6610['childNodes'],
                        _0x24d476 = _0x300527['length'];
                    if (!_0x5c8df9) {
                        _0x3724de = {};
                        var _0x5b71a7 = _0x4f6610['attributes'];
                        for (var _0x52b2ae in _0x5b71a7) {
                            var _0xf7af06 = _0x5b71a7[_0x52b2ae],
                                _0x1fe7cf = _0xf7af06['nodeName'],
                                _0x25e635 = _0xf7af06['nodeValue'];
                            _0x3724de[_0x1fe7cf] = 'true' == _0x25e635 || 'false' != _0x25e635 && _0x25e635;
                        }
                        _0x3724de['nodeParent'] = _0x50f42d, _0x24d476 > 0x0 && (_0x3724de['isDirector' + 'y'] = !0x0), _0x3724de['hasChild'] = _0x24d476 > 0x0, _0x12beaf['push'](_0x3724de);
                    }
                    for (var _0x45fe18 = 0x0; _0x45fe18 < _0x24d476; _0x45fe18++) {
                        var _0x1902db = _0x300527[_0x45fe18];
                        this['parseXml'](_0x1902db, _0x12beaf, _0x3724de, !0x1);
                    }
                }
            },
            {
                'key': 'parseOpenS' + 'tatus',
                'value': function _0x567f89(_0x1b0fe5, _0x504a49) {
                    for (var _0x32b1a0 = 0x0, _0x1dc812 = _0x504a49['length']; _0x32b1a0 < _0x1dc812; _0x32b1a0++) {
                        var _0x27b652 = _0x504a49[_0x32b1a0];
                        if (_0x27b652['isDirector' + 'y'])
                            for (var _0x10e87e = 0x0, _0x5a76ed = _0x1b0fe5['length']; _0x10e87e < _0x5a76ed; _0x10e87e++) {
                                var _0x527be7 = _0x1b0fe5[_0x10e87e];
                                if (_0x527be7['isDirector' + 'y'] && this['isSamePare' + 'nt'](_0x527be7, _0x27b652) && _0x27b652['label'] == _0x527be7['label']) {
                                    _0x27b652['isOpen'] = _0x527be7['isOpen'];
                                    break;
                                }
                            }
                    }
                }
            },
            {
                'key': 'isSamePare' + 'nt',
                'value': function _0x26ccc0(_0x2793e3, _0x4cc640) {
                    return null == _0x2793e3['nodeParent'] && null == _0x4cc640['nodeParent'] || null != _0x2793e3['nodeParent'] && null != _0x4cc640['nodeParent'] && _0x2793e3['nodeParent']['label'] == _0x4cc640['nodeParent']['label'] && this['isSamePare' + 'nt'](_0x2793e3['nodeParent'], _0x4cc640['nodeParent']);
                }
            },
            {
                'key': 'selectedPa' + 'th',
                'get': function _0x41d990() {
                    return this['_list']['selectedIt' + 'em'] ? this['_list']['selectedIt' + 'em']['path'] : null;
                }
            },
            {
                'key': 'filter',
                'value': function _0x377096(_0x11d7f4) {
                    if (Boolean(_0x11d7f4)) {
                        var _0x1eb023 = [];
                        this['getFilterS' + 'ource'](this['_source'], _0x1eb023, _0x11d7f4), this['_list']['array'] = _0x1eb023;
                    } else
                        this['_list']['array'] = this['getArray']();
                }
            },
            {
                'key': 'getFilterS' + 'ource',
                'value': function _0x387243(_0x22ffac, _0xbc952f, _0x344f56) {
                    _0x344f56 = _0x344f56['toLocaleLo' + 'werCase']();
                    var _0x276426 = _createForOfIteratorHelper2(_0x22ffac),
                        _0x6a07f9;
                    try {
                        for (_0x276426['s'](); !(_0x6a07f9 = _0x276426['n']())['done'];) {
                            var _0x196c4e = _0x6a07f9['value'];
                            !_0x196c4e['isDirector' + 'y'] && String(_0x196c4e['label'])['toLowerCas' + 'e']()['indexOf'](_0x344f56) > -0x1 && (_0x196c4e['x'] = 0x0, _0xbc952f['push'](_0x196c4e)), _0x196c4e['child'] && _0x196c4e['child']['length'] > 0x0 && this['getFilterS' + 'ource'](_0x196c4e['child'], _0xbc952f, _0x344f56);
                        }
                    } catch (_0x2f5cde) {
                        _0x276426['e'](_0x2f5cde);
                    } finally {
                        _0x276426['f']();
                    }
                }
            }
        ]), _0x351831;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x3adfa9), _0x421051['ClassUtils']['regClass']('laya.ui.Tr' + 'ee', _0x3adfa9), _0x421051['ClassUtils']['regClass']('Laya.Tree', _0x3adfa9);
    var _0x5572f3 = function(_0x3bd730) {
        _inherits2(_0x477d45, _0x3bd730);
        var _0x5aa337 = _createSuper2(_0x477d45);

        function _0x477d45() {
            var _0x123b3b;
            return _classCallCheck2(this, _0x477d45), (_0x123b3b = _0x5aa337['apply'](this, arguments), _0x123b3b['_space'] = 0x0, _0x123b3b['_align'] = 'none', _0x123b3b['_itemChang' + 'ed'] = !0x1), _0x123b3b;
        }
        return _createClass2(_0x477d45, [{
                'key': 'addChild',
                'value': function _0x225fda(_0x5a45e2) {
                    return _0x5a45e2['on'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setItemCh' + 'anged'](), _get2(_getPrototypeOf2(_0x477d45['prototype']), 'addChild', this)['call'](this, _0x5a45e2);
                }
            },
            {
                'key': 'onResize',
                'value': function _0x2ba7e3(_0x3f441f) {
                    this['_setItemCh' + 'anged']();
                }
            },
            {
                'key': 'addChildAt',
                'value': function _0xe51c9d(_0x386d67, _0x23123d) {
                    return _0x386d67['on'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setItemCh' + 'anged'](), _get2(_getPrototypeOf2(_0x477d45['prototype']), 'addChildAt', this)['call'](this, _0x386d67, _0x23123d);
                }
            },
            {
                'key': 'removeChil' + 'dAt',
                'value': function _0x5856ad(_0x5744d8) {
                    return this['getChildAt'](_0x5744d8)['off'](_0x421051['Event']['RESIZE'], this, this['onResize']), this['_setItemCh' + 'anged'](), _get2(_getPrototypeOf2(_0x477d45['prototype']), 'removeChil' + 'dAt', this)['call'](this, _0x5744d8);
                }
            },
            {
                'key': 'refresh',
                'value': function _0x543ab1() {
                    this['_setItemCh' + 'anged']();
                }
            },
            {
                'key': 'changeItem' + 's',
                'value': function _0x3d6db7() {
                    this['_itemChang' + 'ed'] = !0x1;
                }
            },
            {
                'key': 'space',
                'get': function _0x4d11f0() {
                    return this['_space'];
                },
                'set': function _0x14e3b0(_0x3d9c83) {
                    this['_space'] = _0x3d9c83, this['_setItemCh' + 'anged']();
                }
            },
            {
                'key': 'align',
                'get': function _0x56b028() {
                    return this['_align'];
                },
                'set': function _0x2003f0(_0x4f3b4a) {
                    this['_align'] = _0x4f3b4a, this['_setItemCh' + 'anged']();
                }
            },
            {
                'key': 'sortItem',
                'value': function _0x57d834(_0x18f945) {
                    _0x18f945 && _0x18f945['sort'](function(_0xfb59c, _0xe4cf15) {
                        return _0xfb59c['y'] - _0xe4cf15['y'];
                    });
                }
            },
            {
                'key': '_setItemCh' + 'anged',
                'value': function _0x41e78e() {
                    this['_itemChang' + 'ed'] || (this['_itemChang' + 'ed'] = !0x0, this['callLater'](this['changeItem' + 's']));
                }
            }
        ]), _0x477d45;
    }(_0x1dd71b);
    _0x421051['ILaya']['regClass'](_0x5572f3), _0x421051['ClassUtils']['regClass']('laya.ui.La' + 'youtBox', _0x5572f3), _0x421051['ClassUtils']['regClass']('Laya.Layou' + 'tBox', _0x5572f3);
    var _0x30cdc6 = function(_0x409ace) {
        _inherits2(_0x214809, _0x409ace);
        var _0x430e00 = _createSuper2(_0x214809);

        function _0x214809() {
            return _classCallCheck2(this, _0x214809), _0x430e00['apply'](this, arguments);
        }
        return _createClass2(_0x214809, [{
                'key': 'sortItem',
                'value': function _0x2420d6(_0x327158) {
                    _0x327158 && _0x327158['sort'](function(_0x210c5d, _0x452d19) {
                        return _0x210c5d['x'] - _0x452d19['x'];
                    });
                }
            },
            {
                'key': 'height',
                'get': function _0x4c0d2f() {
                    return _get2(_getPrototypeOf2(_0x214809['prototype']), 'height', this);
                },
                'set': function _0x3843b2(_0x19dc6a) {
                    this['_height'] != _0x19dc6a && (_set2(_getPrototypeOf2(_0x214809['prototype']), 'height', _0x19dc6a, this, !![]), this['callLater'](this['changeItem' + 's']));
                }
            },
            {
                'key': 'changeItem' + 's',
                'value': function _0xa4486e() {
                    this['_itemChang' + 'ed'] = !0x1;
                    for (var _0x285ab7 = [], _0x310cbc = 0x0, _0x40e6f0 = 0x0, _0x5d6d1c = this['numChildre' + 'n']; _0x40e6f0 < _0x5d6d1c; _0x40e6f0++) {
                        var _0x5197e0 = this['getChildAt'](_0x40e6f0);
                        _0x5197e0 && (_0x285ab7['push'](_0x5197e0), _0x310cbc = this['_height'] ? this['_height'] : Math['max'](_0x310cbc, _0x5197e0['height'] * _0x5197e0['scaleY']));
                    }
                    this['sortItem'](_0x285ab7);
                    var _0x3de8fe = 0x0;
                    for (_0x40e6f0 = 0x0, _0x5d6d1c = _0x285ab7['length']; _0x40e6f0 < _0x5d6d1c; _0x40e6f0++) {
                        (_0x5197e0 = _0x285ab7[_0x40e6f0])['x'] = _0x3de8fe, _0x3de8fe += _0x5197e0['width'] * _0x5197e0['scaleX'] + this['_space'], this['_align'] == _0x214809['TOP'] ? _0x5197e0['y'] = 0x0 : this['_align'] == _0x214809['MIDDLE'] ? _0x5197e0['y'] = 0.5 * (_0x310cbc - _0x5197e0['height'] * _0x5197e0['scaleY']) : this['_align'] == _0x214809['BOTTOM'] && (_0x5197e0['y'] = _0x310cbc - _0x5197e0['height'] * _0x5197e0['scaleY']);
                    }
                    this['_sizeChang' + 'ed']();
                }
            }
        ]), _0x214809;
    }(_0x5572f3);
    _0x30cdc6['NONE'] = 'none', _0x30cdc6['TOP'] = 'top', _0x30cdc6['MIDDLE'] = 'middle', _0x30cdc6['BOTTOM'] = 'bottom', _0x421051['ILaya']['regClass'](_0x30cdc6), _0x421051['ClassUtils']['regClass']('laya.ui.HB' + 'ox', _0x30cdc6), _0x421051['ClassUtils']['regClass']('Laya.HBox', _0x30cdc6);
    var _0x16de41 = function(_0x42b0b0) {
        _inherits2(_0x5d20fa, _0x42b0b0);
        var _0x12678e = _createSuper2(_0x5d20fa);

        function _0x5d20fa() {
            return _classCallCheck2(this, _0x5d20fa), _0x12678e['apply'](this, arguments);
        }
        return _createClass2(_0x5d20fa, [{
                'key': 'width',
                'get': function _0x3e5a52() {
                    return _get2(_getPrototypeOf2(_0x5d20fa['prototype']), 'width', this);
                },
                'set': function _0x13a74b(_0x453f39) {
                    this['_width'] != _0x453f39 && (_set2(_getPrototypeOf2(_0x5d20fa['prototype']), 'width', _0x453f39, this, !![]), this['callLater'](this['changeItem' + 's']));
                }
            },
            {
                'key': 'changeItem' + 's',
                'value': function _0x54b5b2() {
                    this['_itemChang' + 'ed'] = !0x1;
                    for (var _0x4324cf = [], _0x3d0a7a = 0x0, _0x2d2a25 = 0x0, _0x2978a0 = this['numChildre' + 'n']; _0x2d2a25 < _0x2978a0; _0x2d2a25++) {
                        var _0x2152ac = this['getChildAt'](_0x2d2a25);
                        _0x2152ac && (_0x4324cf['push'](_0x2152ac), _0x3d0a7a = this['_width'] ? this['_width'] : Math['max'](_0x3d0a7a, _0x2152ac['width'] * _0x2152ac['scaleX']));
                    }
                    this['sortItem'](_0x4324cf);
                    var _0x3b9e9a = 0x0;
                    for (_0x2d2a25 = 0x0, _0x2978a0 = _0x4324cf['length']; _0x2d2a25 < _0x2978a0; _0x2d2a25++) {
                        (_0x2152ac = _0x4324cf[_0x2d2a25])['y'] = _0x3b9e9a, _0x3b9e9a += _0x2152ac['height'] * _0x2152ac['scaleY'] + this['_space'], this['_align'] == _0x5d20fa['LEFT'] ? _0x2152ac['x'] = 0x0 : this['_align'] == _0x5d20fa['CENTER'] ? _0x2152ac['x'] = 0.5 * (_0x3d0a7a - _0x2152ac['width'] * _0x2152ac['scaleX']) : this['_align'] == _0x5d20fa['RIGHT'] && (_0x2152ac['x'] = _0x3d0a7a - _0x2152ac['width'] * _0x2152ac['scaleX']);
                    }
                    this['_sizeChang' + 'ed']();
                }
            }
        ]), _0x5d20fa;
    }(_0x5572f3);
    _0x16de41['NONE'] = 'none', _0x16de41['LEFT'] = 'left', _0x16de41['CENTER'] = 'center', _0x16de41['RIGHT'] = 'right', _0x421051['ILaya']['regClass'](_0x16de41), _0x421051['ClassUtils']['regClass']('laya.ui.VB' + 'ox', _0x16de41), _0x421051['ClassUtils']['regClass']('Laya.VBox', _0x16de41);
    var _0x18da07 = function(_0x3c697c) {
        _inherits2(_0x3c4103, _0x3c697c);
        var _0x42599e = _createSuper2(_0x3c4103);

        function _0x3c4103() {
            var _0x34e9c4, _0x29fb04 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                _0x1d2237 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : null;
            return _classCallCheck2(this, _0x3c4103), (_0x34e9c4 = _0x42599e['call'](this), _0x34e9c4['_valueArr'] = '', _0x34e9c4['_indexMap'] = null, _0x34e9c4['_sheet'] = null, _0x34e9c4['_direction'] = 'horizontal', _0x34e9c4['_spaceX'] = 0x0, _0x34e9c4['_spaceY'] = 0x0, _0x34e9c4['_align'] = 'left', _0x34e9c4['_wordsW'] = 0x0, _0x34e9c4['_wordsH'] = 0x0, _0x29fb04 && (_0x34e9c4['skin'] = _0x29fb04), _0x1d2237 && (_0x34e9c4['sheet'] = _0x1d2237)), _0x34e9c4;
        }
        return _createClass2(_0x3c4103, [{
                'key': 'createChil' + 'dren',
                'value': function _0x2730cf() {
                    this['_bitmap'] = new _0x101929(), this['on'](_0x421051['Event']['LOADED'], this, this['_onClipLoa' + 'ded']);
                }
            },
            {
                'key': '_onClipLoa' + 'ded',
                'value': function _0x42aaac() {
                    this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'sheet',
                'get': function _0x37f6e2() {
                    return this['_sheet'];
                },
                'set': function _0x4d8e21(_0x1b7a49) {
                    _0x1b7a49 += '', this['_sheet'] = _0x1b7a49;
                    var _0x41957a = _0x1b7a49['split']('\x20');
                    this['_clipX'] = String(_0x41957a[0x0])['length'], this['clipY'] = _0x41957a['length'], this['_indexMap'] = {};
                    for (var _0x13fb05 = 0x0; _0x13fb05 < this['_clipY']; _0x13fb05++) {
                        for (var _0x3c6773 = _0x41957a[_0x13fb05]['split'](''), _0x19f014 = 0x0, _0xff901f = _0x3c6773['length']; _0x19f014 < _0xff901f; _0x19f014++) {
                            this['_indexMap'][_0x3c6773[_0x19f014]] = _0x13fb05 * this['_clipX'] + _0x19f014;
                        }
                    }
                }
            },
            {
                'key': 'value',
                'get': function _0x3860ad() {
                    return this['_valueArr'] ? this['_valueArr'] : '';
                },
                'set': function _0x393d7f(_0x5acf3c) {
                    _0x5acf3c += '', this['_valueArr'] = _0x5acf3c, this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'direction',
                'get': function _0x3c9fa3() {
                    return this['_direction'];
                },
                'set': function _0x33d338(_0x2f7ae9) {
                    this['_direction'] = _0x2f7ae9, this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'spaceX',
                'get': function _0x9d053f() {
                    return this['_spaceX'];
                },
                'set': function _0x22af25(_0x1b89a7) {
                    this['_spaceX'] = _0x1b89a7, 'horizontal' === this['_direction'] && this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'spaceY',
                'get': function _0x285b88() {
                    return this['_spaceY'];
                },
                'set': function _0x53da9e(_0x2fe1a0) {
                    this['_spaceY'] = _0x2fe1a0, 'horizontal' !== this['_direction'] && this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'align',
                'get': function _0x52e3eb() {
                    return this['_align'];
                },
                'set': function _0x115435(_0x267448) {
                    this['_align'] = _0x267448, this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'changeValu' + 'e',
                'value': function _0x1e4ce9() {
                    var _0x286251;
                    if (this['_sources'] && this['_valueArr'] && (this['graphics']['clear'](!0x0), _0x286251 = this['_sources'][0x0])) {
                        var _0x2f2bf0 = 'horizontal' === this['_direction'];
                        _0x2f2bf0 ? (this['_wordsW'] = this['_valueArr']['length'] * (_0x286251['sourceWidt' + 'h'] + this['spaceX']), this['_wordsH'] = _0x286251['sourceHeig' + 'ht']) : (this['_wordsW'] = _0x286251['sourceWidt' + 'h'], this['_wordsH'] = (_0x286251['sourceHeig' + 'ht'] + this['spaceY']) * this['_valueArr']['length']);
                        var _0x17aa77 = 0x0;
                        if (this['_width'])
                            switch (this['_align']) {
                                case 'center':
                                    _0x17aa77 = 0.5 * (this['_width'] - this['_wordsW']);
                                    break;
                                case 'right':
                                    _0x17aa77 = this['_width'] - this['_wordsW'];
                                    break;
                                default:
                                    _0x17aa77 = 0x0;
                            }
                        for (var _0x5c3373 = 0x0, _0x47b512 = this['_valueArr']['length']; _0x5c3373 < _0x47b512; _0x5c3373++) {
                            var _0x100524 = this['_indexMap'][this['_valueArr']['charAt'](_0x5c3373)];
                            this['sources'][_0x100524] && (_0x286251 = this['sources'][_0x100524], _0x2f2bf0 ? this['graphics']['drawImage'](_0x286251, _0x17aa77 + _0x5c3373 * (_0x286251['sourceWidt' + 'h'] + this['spaceX']), 0x0, _0x286251['sourceWidt' + 'h'], _0x286251['sourceHeig' + 'ht']) : this['graphics']['drawImage'](_0x286251, 0x0 + _0x17aa77, _0x5c3373 * (_0x286251['sourceHeig' + 'ht'] + this['spaceY']), _0x286251['sourceWidt' + 'h'], _0x286251['sourceHeig' + 'ht']));
                        }
                        this['_width'] || (this['_widget']['resetLayou' + 'tX'](), this['callLater'](this['_sizeChang' + 'ed'])), this['_height'] || (this['_widget']['resetLayou' + 'tY'](), this['callLater'](this['_sizeChang' + 'ed']));
                    }
                }
            },
            {
                'key': 'width',
                'get': function _0xfe2cb4() {
                    return _get2(_getPrototypeOf2(_0x3c4103['prototype']), 'width', this);
                },
                'set': function _0x552331(_0x3187fa) {
                    _set2(_getPrototypeOf2(_0x3c4103['prototype']), 'width', _0x3187fa, this, !![]), this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'height',
                'get': function _0x1076d4() {
                    return _get2(_getPrototypeOf2(_0x3c4103['prototype']), 'height', this);
                },
                'set': function _0x1b68a9(_0xbe5f6f) {
                    _set2(_getPrototypeOf2(_0x3c4103['prototype']), 'height', _0xbe5f6f, this, !![]), this['callLater'](this['changeValu' + 'e']);
                }
            },
            {
                'key': 'measureWid' + 'th',
                'value': function _0x49e2a2() {
                    return this['_wordsW'];
                }
            },
            {
                'key': 'measureHei' + 'ght',
                'value': function _0x2c555f() {
                    return this['_wordsH'];
                }
            },
            {
                'key': 'destroy',
                'value': function _0x5b17a6() {
                    var _0x1935c5 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    this['_valueArr'] = null, this['_indexMap'] = null, this['graphics']['clear'](!0x0), this['removeSelf'](), this['off'](_0x421051['Event']['LOADED'], this, this['_onClipLoa' + 'ded']), _get2(_getPrototypeOf2(_0x3c4103['prototype']), 'destroy', this)['call'](this, _0x1935c5);
                }
            }
        ]), _0x3c4103;
    }(_0x1998a4);
    _0x421051['ILaya']['regClass'](_0x18da07), _0x421051['ClassUtils']['regClass']('laya.ui.Fo' + 'ntClip', _0x18da07), _0x421051['ClassUtils']['regClass']('Laya.FontC' + 'lip', _0x18da07);
    var _0x123212 = function(_0x460b06) {
        _inherits2(_0x1a22c6, _0x460b06);
        var _0x4cc47d = _createSuper2(_0x1a22c6);

        function _0x1a22c6() {
            var _0x1e28f9;
            return _classCallCheck2(this, _0x1a22c6), (_0x1e28f9 = _0x4cc47d['call'](this, !0x1), _0x1e28f9['_watchMap'] = {}, _0x1e28f9['_anchorX'] = NaN, _0x1e28f9['_anchorY'] = NaN, _0x1e28f9['_widget'] = _0x4819db['EMPTY'], _0x1e28f9['createChil' + 'dren']()), _0x1e28f9;
        }
        return _createClass2(_0x1a22c6, [{
                'key': 'destroy',
                'value': function _0x1a122c() {
                    var _0x193867 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    this['_watchMap'] = null, _get2(_getPrototypeOf2(_0x1a22c6['prototype']), 'destroy', this)['call'](this, _0x193867);
                }
            },
            {
                'key': 'changeData',
                'value': function _0xa41710(_0x15bbf9) {
                    var _0x25a5fd = this['_watchMap'][_0x15bbf9];
                    if (_0x25a5fd)
                        for (var _0x4d5071 = 0x0, _0x44b5ae = _0x25a5fd['length']; _0x4d5071 < _0x44b5ae; _0x4d5071++) {
                            _0x25a5fd[_0x4d5071]['exe'](this);
                        }
                }
            },
            {
                'key': 'top',
                'get': function _0x1a5652() {
                    return this['_widget']['top'];
                },
                'set': function _0x1e21b8(_0x5ca6d8) {
                    _0x5ca6d8 != this['_widget']['top'] && (this['_getWidget']()['top'] = _0x5ca6d8);
                }
            },
            {
                'key': 'bottom',
                'get': function _0x29bf4f() {
                    return this['_widget']['bottom'];
                },
                'set': function _0x4cb9cd(_0x26a3e0) {
                    _0x26a3e0 != this['_widget']['bottom'] && (this['_getWidget']()['bottom'] = _0x26a3e0);
                }
            },
            {
                'key': 'left',
                'get': function _0x99fa01() {
                    return this['_widget']['left'];
                },
                'set': function _0x9350ff(_0x1f45aa) {
                    _0x1f45aa != this['_widget']['left'] && (this['_getWidget']()['left'] = _0x1f45aa);
                }
            },
            {
                'key': 'right',
                'get': function _0x45a77b() {
                    return this['_widget']['right'];
                },
                'set': function _0x391fe9(_0x42700a) {
                    _0x42700a != this['_widget']['right'] && (this['_getWidget']()['right'] = _0x42700a);
                }
            },
            {
                'key': 'centerX',
                'get': function _0x22ab16() {
                    return this['_widget']['centerX'];
                },
                'set': function _0x51e442(_0x18f0c4) {
                    _0x18f0c4 != this['_widget']['centerX'] && (this['_getWidget']()['centerX'] = _0x18f0c4);
                }
            },
            {
                'key': 'centerY',
                'get': function _0x4ccfa5() {
                    return this['_widget']['centerY'];
                },
                'set': function _0x4f6685(_0x251907) {
                    _0x251907 != this['_widget']['centerY'] && (this['_getWidget']()['centerY'] = _0x251907);
                }
            },
            {
                'key': 'anchorX',
                'get': function _0xd0b01e() {
                    return this['_anchorX'];
                },
                'set': function _0x52e969(_0x134826) {
                    this['_anchorX'] != _0x134826 && (this['_anchorX'] = _0x134826, this['callLater'](this['_sizeChang' + 'ed']));
                }
            },
            {
                'key': 'anchorY',
                'get': function _0x42b0b1() {
                    return this['_anchorY'];
                },
                'set': function _0x1b6428(_0x1da233) {
                    this['_anchorY'] != _0x1da233 && (this['_anchorY'] = _0x1da233, this['callLater'](this['_sizeChang' + 'ed']));
                }
            },
            {
                'key': '_sizeChang' + 'ed',
                'value': function _0x31dd70() {
                    isNaN(this['_anchorX']) || (this['pivotX'] = this['anchorX'] * this['width']), isNaN(this['_anchorY']) || (this['pivotY'] = this['anchorY'] * this['height']), this['event'](_0x421051['Event']['RESIZE']);
                }
            },
            {
                'key': '_getWidget',
                'value': function _0x3652ab() {
                    return this['_widget'] === _0x4819db['EMPTY'] && (this['_widget'] = this['addCompone' + 'nt'](_0x4819db)), this['_widget'];
                }
            },
            {
                'key': 'loadUI',
                'value': function _0x35bc18(_0x365b29) {
                    var _0x2e30ea = _0x1a22c6['uiMap'][_0x365b29];
                    _0x1a22c6['uiMap'] && this['createView'](_0x2e30ea);
                }
            },
            {
                'key': 'dataSource',
                'get': function _0x2b759f() {
                    return this['_dataSourc' + 'e'];
                },
                'set': function _0x1133e8(_0x1ea6ad) {
                    for (var _0x93d515 in (this['_dataSourc' + 'e'] = _0x1ea6ad, _0x1ea6ad)) {
                        var _0x5a0744 = this['getChildBy' + 'Name'](_0x93d515);
                        _0x5a0744 instanceof _0xb85ca9 ? _0x5a0744['dataSource'] = _0x1ea6ad[_0x93d515] : _0x93d515 in this && !(this[_0x93d515] instanceof Function) && (this[_0x93d515] = _0x1ea6ad[_0x93d515]);
                    }
                }
            }
        ], [{
                'key': '__init__',
                'value': function _0x4f9dec() {
                    _0x421051['ILaya']['ClassUtils']['regShortCl' + 'assName']([
                        _0x1e7712,
                        _0x19a9b1,
                        _0x2b6a78,
                        _0x3afaff,
                        _0x1dd71b,
                        _0x2872ef,
                        _0x2aa154,
                        _0x1998a4,
                        _0x49df71,
                        _0xb85ca9,
                        _0x4d9fe6,
                        _0x1da1bd,
                        _0x60b87b,
                        _0x41cbea,
                        _0x2ff7f7,
                        _0x5b447d,
                        _0x231ab6,
                        _0x1f0887,
                        _0x58a65a,
                        _0x420c6a,
                        _0x338786,
                        _0x11fd0b,
                        _0x44cbe8,
                        _0x1a22c6,
                        _0x3bbb32,
                        _0x45fd89,
                        _0x3adfa9,
                        _0x30cdc6,
                        _0x16de41,
                        _0x421051['Animation'],
                        _0x421051['Text'],
                        _0x18da07
                    ]);
                }
            },
            {
                'key': 'regCompone' + 'nt',
                'value': function _0x361e0a(_0x48fb71, _0x119510) {
                    _0x421051['ILaya']['ClassUtils']['regClass'](_0x48fb71, _0x119510);
                }
            },
            {
                'key': 'regViewRun' + 'time',
                'value': function _0x22612e(_0x2fb6a3, _0x4b166a) {
                    _0x421051['ILaya']['ClassUtils']['regClass'](_0x2fb6a3, _0x4b166a);
                }
            },
            {
                'key': 'regUI',
                'value': function _0x4c5ddb(_0x460904, _0x44aa6f) {
                    _0x421051['ILaya']['loader']['cacheRes'](_0x460904, _0x44aa6f);
                }
            }
        ]), _0x1a22c6;
    }(_0x421051['Scene']);
    _0x123212['uiMap'] = {}, _0x421051['ILaya']['regClass'](_0x123212), _0x421051['ClassUtils']['regClass']('laya.ui.Vi' + 'ew', _0x123212), _0x421051['ClassUtils']['regClass']('Laya.View', _0x123212);
    var _0x3fb918 = function _0x49b70b() {
        _classCallCheck2(this, _0x49b70b);
    };
    _0x3fb918['Dialog'] = null;
    var _0x3ed19d = function(_0x4c256b) {
        _inherits2(_0x2b3bdd, _0x4c256b);
        var _0x73771d = _createSuper2(_0x2b3bdd);

        function _0x2b3bdd() {
            var _0x3cd53b;
            return _classCallCheck2(this, _0x2b3bdd), (_0x3cd53b = _0x73771d['call'](this), _0x3cd53b['maskLayer'] = new _0x421051['Sprite'](), _0x3cd53b['popupEffec' + 't'] = function(_0x4b7bde) {
                _0x4b7bde['scale'](0x1, 0x1), _0x4b7bde['_effectTwe' + 'en'] = _0x421051['Tween']['from'](_0x4b7bde, {
                    'x': _0x421051['ILaya']['stage']['width'] / 0x2,
                    'y': _0x421051['ILaya']['stage']['height'] / 0x2,
                    'scaleX': 0x0,
                    'scaleY': 0x0
                }, 0x12c, _0x421051['Ease']['backOut'], _0x421051['Handler']['create'](_assertThisInitialized2(_0x3cd53b), _0x3cd53b['doOpen'], [_0x4b7bde]), 0x0, !0x1, !0x1);
            }, _0x3cd53b['closeEffec' + 't'] = function(_0x5cc6e5) {
                _0x5cc6e5['_effectTwe' + 'en'] = _0x421051['Tween']['to'](_0x5cc6e5, {
                    'x': _0x421051['ILaya']['stage']['width'] / 0x2,
                    'y': _0x421051['ILaya']['stage']['height'] / 0x2,
                    'scaleX': 0x0,
                    'scaleY': 0x0
                }, 0x12c, _0x421051['Ease']['strongOut'], _0x421051['Handler']['create'](_assertThisInitialized2(_0x3cd53b), _0x3cd53b['doClose'], [_0x5cc6e5]), 0x0, !0x1, !0x1);
            }, _0x3cd53b['popupEffec' + 'tHandler'] = new _0x421051['Handler'](_assertThisInitialized2(_0x3cd53b), _0x3cd53b['popupEffec' + 't']), _0x3cd53b['closeEffec' + 'tHandler'] = new _0x421051['Handler'](_assertThisInitialized2(_0x3cd53b), _0x3cd53b['closeEffec' + 't']), _0x3cd53b['mouseEnabl' + 'ed'] = _0x3cd53b['maskLayer']['mouseEnabl' + 'ed'] = !0x0, _0x3cd53b['zOrder'] = 0x3e8, _0x421051['ILaya']['stage']['addChild'](_assertThisInitialized2(_0x3cd53b)), _0x421051['ILaya']['stage']['on'](_0x421051['Event']['RESIZE'], _assertThisInitialized2(_0x3cd53b), _0x3cd53b['_onResize']), _0x434987['closeDialo' + 'gOnSide'] && _0x3cd53b['maskLayer']['on']('click', _assertThisInitialized2(_0x3cd53b), _0x3cd53b['_closeOnSi' + 'de']), _0x3cd53b['_onResize'](null)), _0x3cd53b;
        }
        return _createClass2(_0x2b3bdd, [{
                'key': '_closeOnSi' + 'de',
                'value': function _0x1c9112() {
                    var _0x47f042 = this['getChildAt'](this['numChildre' + 'n'] - 0x1);
                    _0x47f042 instanceof _0x3fb918['Dialog'] && _0x47f042['close']();
                }
            },
            {
                'key': 'setLockVie' + 'w',
                'value': function _0x241389(_0x304f56) {
                    this['lockLayer'] || (this['lockLayer'] = new _0x1dd71b(), this['lockLayer']['mouseEnabl' + 'ed'] = !0x0, this['lockLayer']['size'](_0x421051['ILaya']['stage']['width'], _0x421051['ILaya']['stage']['height'])), this['lockLayer']['removeChil' + 'dren'](), _0x304f56 && (_0x304f56['centerX'] = _0x304f56['centerY'] = 0x0, this['lockLayer']['addChild'](_0x304f56));
                }
            },
            {
                'key': '_onResize',
                'value': function _0x5937d1() {
                    var _0x312e91 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null,
                        _0x88a471 = this['maskLayer']['width'] = _0x421051['ILaya']['stage']['width'],
                        _0x5458a3 = this['maskLayer']['height'] = _0x421051['ILaya']['stage']['height'];
                    this['lockLayer'] && this['lockLayer']['size'](_0x88a471, _0x5458a3), this['maskLayer']['graphics']['clear'](!0x0), this['maskLayer']['graphics']['drawRect'](0x0, 0x0, _0x88a471, _0x5458a3, _0x434987['popupBgCol' + 'or']), this['maskLayer']['alpha'] = _0x434987['popupBgAlp' + 'ha'];
                    for (var _0x2fd979 = this['numChildre' + 'n'] - 0x1; _0x2fd979 > -0x1; _0x2fd979--) {
                        var _0xcb9b2 = this['getChildAt'](_0x2fd979);
                        _0xcb9b2['isPopupCen' + 'ter'] && this['_centerDia' + 'log'](_0xcb9b2);
                    }
                }
            },
            {
                'key': '_centerDia' + 'log',
                'value': function _0xccba6f(_0x5b6244) {
                    _0x5b6244['x'] = Math['round']((_0x421051['ILaya']['stage']['width'] - _0x5b6244['width'] >> 0x1) + _0x5b6244['pivotX']), _0x5b6244['y'] = Math['round']((_0x421051['ILaya']['stage']['height'] - _0x5b6244['height'] >> 0x1) + _0x5b6244['pivotY']);
                }
            },
            {
                'key': 'open',
                'value': function _0x9c8445(_0x233abd) {
                    var _0x7556fd = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x1,
                        _0x3f23ac = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : !0x1;
                    _0x7556fd && this['_closeAll'](), this['_clearDial' + 'ogEffect'](_0x233abd), _0x233abd['isPopupCen' + 'ter'] && this['_centerDia' + 'log'](_0x233abd), this['addChild'](_0x233abd), (_0x233abd['isModal'] || this['_getBit'](_0x421051['Const']['HAS_ZORDER'])) && _0x421051['ILaya']['timer']['callLater'](this, this['_checkMask']), _0x3f23ac && null != _0x233abd['popupEffec' + 't'] ? _0x233abd['popupEffec' + 't']['runWith'](_0x233abd) : this['doOpen'](_0x233abd), this['event'](_0x421051['Event']['OPEN']);
                }
            },
            {
                'key': '_clearDial' + 'ogEffect',
                'value': function _0x154f41(_0x295bf3) {
                    _0x295bf3['_effectTwe' + 'en'] && (_0x421051['Tween']['clear'](_0x295bf3['_effectTwe' + 'en']), _0x295bf3['_effectTwe' + 'en'] = null);
                }
            },
            {
                'key': 'doOpen',
                'value': function _0x41f3c5(_0x387487) {
                    _0x387487['onOpened'](_0x387487['_param']);
                }
            },
            {
                'key': 'lock',
                'value': function _0x5e7d95(_0x888b09) {
                    this['lockLayer'] && (_0x888b09 ? this['addChild'](this['lockLayer']) : this['lockLayer']['removeSelf']());
                }
            },
            {
                'key': 'close',
                'value': function _0x21521b(_0x2e35b8) {
                    this['_clearDial' + 'ogEffect'](_0x2e35b8), _0x2e35b8['isShowEffe' + 'ct'] && null != _0x2e35b8['closeEffec' + 't'] ? _0x2e35b8['closeEffec' + 't']['runWith']([_0x2e35b8]) : this['doClose'](_0x2e35b8), this['event'](_0x421051['Event']['CLOSE']);
                }
            },
            {
                'key': 'doClose',
                'value': function _0x31d4e3(_0x24353b) {
                    _0x24353b['removeSelf'](), _0x24353b['isModal'] && this['_checkMask'](), _0x24353b['closeHandl' + 'er'] && _0x24353b['closeHandl' + 'er']['runWith'](_0x24353b['closeType']), _0x24353b['onClosed'](_0x24353b['closeType']), _0x24353b['autoDestro' + 'yAtClosed'] && _0x24353b['destroy']();
                }
            },
            {
                'key': 'closeAll',
                'value': function _0x521a61() {
                    this['_closeAll'](), this['event'](_0x421051['Event']['CLOSE']);
                }
            },
            {
                'key': '_closeAll',
                'value': function _0x83433a() {
                    for (var _0x2a3641 = this['numChildre' + 'n'] - 0x1; _0x2a3641 > -0x1; _0x2a3641--) {
                        var _0x21619b = this['getChildAt'](_0x2a3641);
                        _0x21619b && null != _0x21619b['close'] && this['doClose'](_0x21619b);
                    }
                }
            },
            {
                'key': 'getDialogs' + 'ByGroup',
                'value': function _0x49e75b(_0x5d4ea8) {
                    for (var _0x3465db = [], _0x571c4e = this['numChildre' + 'n'] - 0x1; _0x571c4e > -0x1; _0x571c4e--) {
                        var _0x2cb488 = this['getChildAt'](_0x571c4e);
                        _0x2cb488 && _0x2cb488['group'] === _0x5d4ea8 && _0x3465db['push'](_0x2cb488);
                    }
                    return _0x3465db;
                }
            },
            {
                'key': 'closeByGro' + 'up',
                'value': function _0xc498a(_0x3f4d92) {
                    for (var _0x15efb2 = [], _0x363ed3 = this['numChildre' + 'n'] - 0x1; _0x363ed3 > -0x1; _0x363ed3--) {
                        var _0x1966a5 = this['getChildAt'](_0x363ed3);
                        _0x1966a5 && _0x1966a5['group'] === _0x3f4d92 && (_0x1966a5['close'](), _0x15efb2['push'](_0x1966a5));
                    }
                    return _0x15efb2;
                }
            },
            {
                'key': '_checkMask',
                'value': function _0x44ef6b() {
                    this['maskLayer']['removeSelf']();
                    for (var _0x1203cd = this['numChildre' + 'n'] - 0x1; _0x1203cd > -0x1; _0x1203cd--) {
                        var _0x49cc5f = this['getChildAt'](_0x1203cd);
                        if (_0x49cc5f && _0x49cc5f['isModal'])
                            return void this['addChildAt'](this['maskLayer'], _0x1203cd);
                    }
                }
            }
        ]), _0x2b3bdd;
    }(_0x421051['Sprite']);
    _0x421051['ClassUtils']['regClass']('laya.ui.Di' + 'alogManage' + 'r', _0x3ed19d), _0x421051['ClassUtils']['regClass']('Laya.Dialo' + 'gManager', _0x3ed19d);
    var _0x2515e4 = function(_0x5c3fa1) {
        _inherits2(_0x315d5a, _0x5c3fa1);
        var _0x86ac11 = _createSuper2(_0x315d5a);

        function _0x315d5a() {
            var _0x3b169e;
            return _classCallCheck2(this, _0x315d5a), (_0x3b169e = _0x86ac11['call'](this), _0x3b169e['isShowEffe' + 'ct'] = !0x0, _0x3b169e['isPopupCen' + 'ter'] = !0x0, _0x3b169e['popupEffec' + 't'] = _0x315d5a['manager']['popupEffec' + 'tHandler'], _0x3b169e['closeEffec' + 't'] = _0x315d5a['manager']['closeEffec' + 'tHandler'], _0x3b169e['_dealDragA' + 'rea'](), _0x3b169e['on'](_0x421051['Event']['CLICK'], _assertThisInitialized2(_0x3b169e), _0x3b169e['_onClick'])), _0x3b169e;
        }
        return _createClass2(_0x315d5a, [{
                'key': '_dealDragA' + 'rea',
                'value': function _0x2ecb74() {
                    var _0x437a78 = this['getChildBy' + 'Name']('drag');
                    _0x437a78 && (this['dragArea'] = _0x437a78['_x'] + ',' + _0x437a78['_y'] + ',' + _0x437a78['width'] + ',' + _0x437a78['height'], _0x437a78['removeSelf']());
                }
            },
            {
                'key': 'dragArea',
                'get': function _0x14e671() {
                    return this['_dragArea'] ? this['_dragArea']['toString']() : null;
                },
                'set': function _0x481bab(_0x14b28c) {
                    if (_0x14b28c) {
                        var _0x3d1309 = _0x272176['fillArray']([
                            0x0,
                            0x0,
                            0x0,
                            0x0
                        ], _0x14b28c, Number);
                        this['_dragArea'] = new _0x421051['Rectangle'](_0x3d1309[0x0], _0x3d1309[0x1], _0x3d1309[0x2], _0x3d1309[0x3]), this['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['_onMouseDo' + 'wn']);
                    } else
                        this['_dragArea'] = null, this['off'](_0x421051['Event']['MOUSE_DOWN'], this, this['_onMouseDo' + 'wn']);
                }
            },
            {
                'key': '_onMouseDo' + 'wn',
                'value': function _0x8eb757(_0x208178) {
                    var _0xa2375d = this['getMousePo' + 'int']();
                    this['_dragArea']['contains'](_0xa2375d['x'], _0xa2375d['y']) ? this['startDrag']() : this['stopDrag']();
                }
            },
            {
                'key': '_onClick',
                'value': function _0x1a7e97(_0x48d2f2) {
                    var _0x21a50f = _0x48d2f2['target'];
                    if (_0x21a50f)
                        switch (_0x21a50f['name']) {
                            case _0x315d5a['CLOSE']:
                            case _0x315d5a['CANCEL']:
                            case _0x315d5a['SURE']:
                            case _0x315d5a['NO']:
                            case _0x315d5a['OK']:
                            case _0x315d5a['YES']:
                                return void this['close'](_0x21a50f['name']);
                        }
                }
            },
            {
                'key': 'open',
                'value': function _0x1a4b5f() {
                    var _0x552fd8 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0,
                        _0xb433d1 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : null;
                    this['_dealDragA' + 'rea'](), this['_param'] = _0xb433d1, _0x315d5a['manager']['open'](this, _0x552fd8, this['isShowEffe' + 'ct']), _0x315d5a['manager']['lock'](!0x1);
                }
            },
            {
                'key': 'close',
                'value': function _0x13099a() {
                    var _0x498528 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                    this['closeType'] = _0x498528, _0x315d5a['manager']['close'](this);
                }
            },
            {
                'key': 'destroy',
                'value': function _0x50eb2f() {
                    var _0x5d29cd = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0;
                    this['closeHandl' + 'er'] = null, this['popupEffec' + 't'] = null, this['closeEffec' + 't'] = null, this['_dragArea'] = null, _get2(_getPrototypeOf2(_0x315d5a['prototype']), 'destroy', this)['call'](this, _0x5d29cd);
                }
            },
            {
                'key': 'show',
                'value': function _0x4fe301() {
                    var _0x493961 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x1,
                        _0x508c56 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x0;
                    this['_open'](!0x1, _0x493961, _0x508c56);
                }
            },
            {
                'key': 'popup',
                'value': function _0x565441() {
                    var _0x38e7c8 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x1,
                        _0x5963f6 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x0;
                    this['_open'](!0x0, _0x38e7c8, _0x5963f6);
                }
            },
            {
                'key': '_open',
                'value': function _0x175ffd(_0x20a873, _0x4296b7, _0x1c3dad) {
                    this['isModal'] = _0x20a873, this['isShowEffe' + 'ct'] = _0x1c3dad, _0x315d5a['manager']['lock'](!0x0), this['open'](_0x4296b7);
                }
            },
            {
                'key': 'isPopup',
                'get': function _0x2eab66() {
                    return null != this['parent'];
                }
            },
            {
                'key': 'zOrder',
                'get': function _0x2d1883() {
                    return _get2(_getPrototypeOf2(_0x315d5a['prototype']), 'zOrder', this);
                },
                'set': function _0x6d224c(_0x4eee69) {
                    _set2(_getPrototypeOf2(_0x315d5a['prototype']), 'zOrder', _0x4eee69, this, !![]), _0x315d5a['manager']['_checkMask']();
                }
            }
        ], [{
                'key': 'manager',
                'get': function _0x2d8f30() {
                    return _0x315d5a['_manager'] = _0x315d5a['_manager'] || new _0x3ed19d();
                },
                'set': function _0x5659ea(_0x3ed202) {
                    _0x315d5a['_manager'] = _0x3ed202;
                }
            },
            {
                'key': 'setLockVie' + 'w',
                'value': function _0x4111a5(_0x3bb37f) {
                    _0x315d5a['manager']['setLockVie' + 'w'](_0x3bb37f);
                }
            },
            {
                'key': 'lock',
                'value': function _0x481e2d(_0x3a73b5) {
                    _0x315d5a['manager']['lock'](_0x3a73b5);
                }
            },
            {
                'key': 'closeAll',
                'value': function _0x4d4e56() {
                    _0x315d5a['manager']['closeAll']();
                }
            },
            {
                'key': 'getDialogs' + 'ByGroup',
                'value': function _0x2d6c17(_0x23b1a2) {
                    return _0x315d5a['manager']['getDialogs' + 'ByGroup'](_0x23b1a2);
                }
            },
            {
                'key': 'closeByGro' + 'up',
                'value': function _0x4149f4(_0x2bd35d) {
                    return _0x315d5a['manager']['closeByGro' + 'up'](_0x2bd35d);
                }
            }
        ]), _0x315d5a;
    }(_0x123212);
    _0x2515e4['CLOSE'] = 'close', _0x2515e4['CANCEL'] = 'cancel', _0x2515e4['SURE'] = 'sure', _0x2515e4['NO'] = 'no', _0x2515e4['YES'] = 'yes', _0x2515e4['OK'] = 'ok', _0x3fb918['Dialog'] = _0x2515e4, _0x421051['ILaya']['regClass'](_0x2515e4), _0x421051['ClassUtils']['regClass']('laya.ui.Di' + 'alog', _0x2515e4), _0x421051['ClassUtils']['regClass']('Laya.Dialo' + 'g', _0x2515e4);
    var _0x426534 = function(_0x722a4e) {
        _inherits2(_0x14b0fa, _0x722a4e);
        var _0x5ccc75 = _createSuper2(_0x14b0fa);

        function _0x14b0fa() {
            var _0x3f809e;
            return _classCallCheck2(this, _0x14b0fa), (_0x3f809e = _0x5ccc75['call'](this), _0x3f809e['_tipBox'] = new _0xb85ca9(), _0x3f809e['_tipBox']['addChild'](_0x3f809e['_tipText'] = new _0x421051['Text']()), _0x3f809e['_tipText']['x'] = _0x3f809e['_tipText']['y'] = 0x5, _0x3f809e['_tipText']['color'] = _0x14b0fa['tipTextCol' + 'or'], _0x3f809e['_defaultTi' + 'pHandler'] = _0x3f809e['_showDefau' + 'ltTip'], _0x421051['ILaya']['stage']['on'](_0xc45ef6['SHOW_TIP'], _assertThisInitialized2(_0x3f809e), _0x3f809e['_onStageSh' + 'owTip']), _0x421051['ILaya']['stage']['on'](_0xc45ef6['HIDE_TIP'], _assertThisInitialized2(_0x3f809e), _0x3f809e['_onStageHi' + 'deTip']), _0x3f809e['zOrder'] = 0x44c), _0x3f809e;
        }
        return _createClass2(_0x14b0fa, [{
                'key': '_onStageHi' + 'deTip',
                'value': function _0x27d185(_0x13ddda) {
                    _0x421051['ILaya']['timer']['clear'](this, this['_showTip']), this['closeAll'](), this['removeSelf']();
                }
            },
            {
                'key': '_onStageSh' + 'owTip',
                'value': function _0x1ad992(_0x1f49b3) {
                    _0x421051['ILaya']['timer']['once'](_0x14b0fa['tipDelay'], this, this['_showTip'], [_0x1f49b3], !0x0);
                }
            },
            {
                'key': '_showTip',
                'value': function _0x18e5f8(_0x30423e) {
                    if ('string' == typeof _0x30423e) {
                        var _0x7ec579 = String(_0x30423e);
                        Boolean(_0x7ec579) && this['_defaultTi' + 'pHandler'](_0x7ec579);
                    } else
                        _0x30423e instanceof _0x421051['Handler'] ? _0x30423e['run']() : _0x30423e instanceof Function && _0x30423e['apply']();
                    _0x421051['ILaya']['stage']['on'](_0x421051['Event']['MOUSE_MOVE'], this, this['_onStageMo' + 'useMove']), _0x421051['ILaya']['stage']['on'](_0x421051['Event']['MOUSE_DOWN'], this, this['_onStageMo' + 'useDown']), this['_onStageMo' + 'useMove'](null);
                }
            },
            {
                'key': '_onStageMo' + 'useDown',
                'value': function _0x103add(_0xa8e740) {
                    this['closeAll']();
                }
            },
            {
                'key': '_onStageMo' + 'useMove',
                'value': function _0x52d2fb(_0x156efb) {
                    this['_showToSta' + 'ge'](this, _0x14b0fa['offsetX'], _0x14b0fa['offsetY']);
                }
            },
            {
                'key': '_showToSta' + 'ge',
                'value': function _0xada557(_0x1dc2ca) {
                    var _0x557189 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0,
                        _0x43dd84 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0x0,
                        _0x4c82fe = _0x1dc2ca['getBounds']();
                    _0x1dc2ca['x'] = _0x421051['ILaya']['stage']['mouseX'] + _0x557189, _0x1dc2ca['y'] = _0x421051['ILaya']['stage']['mouseY'] + _0x43dd84, _0x1dc2ca['_x'] + _0x4c82fe['width'] > _0x421051['ILaya']['stage']['width'] && (_0x1dc2ca['x'] -= _0x4c82fe['width'] + _0x557189), _0x1dc2ca['_y'] + _0x4c82fe['height'] > _0x421051['ILaya']['stage']['height'] && (_0x1dc2ca['y'] -= _0x4c82fe['height'] + _0x43dd84);
                }
            },
            {
                'key': 'closeAll',
                'value': function _0x50f726() {
                    _0x421051['ILaya']['timer']['clear'](this, this['_showTip']), _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_MOVE'], this, this['_onStageMo' + 'useMove']), _0x421051['ILaya']['stage']['off'](_0x421051['Event']['MOUSE_DOWN'], this, this['_onStageMo' + 'useDown']), this['removeChil' + 'dren']();
                }
            },
            {
                'key': 'showDislay' + 'Tip',
                'value': function _0x354b94(_0xfc0836) {
                    this['addChild'](_0xfc0836), this['_showToSta' + 'ge'](this), _0x421051['ILaya']['stage']['addChild'](this);
                }
            },
            {
                'key': '_showDefau' + 'ltTip',
                'value': function _0x28d307(_0x9c80cc) {
                    this['_tipText']['text'] = _0x9c80cc;
                    var _0x40e0ba = this['_tipBox']['graphics'];
                    _0x40e0ba['clear'](!0x0), _0x40e0ba['drawRect'](0x0, 0x0, this['_tipText']['width'] + 0xa, this['_tipText']['height'] + 0xa, _0x14b0fa['tipBackCol' + 'or']), this['addChild'](this['_tipBox']), this['_showToSta' + 'ge'](this), _0x421051['ILaya']['stage']['addChild'](this);
                }
            },
            {
                'key': 'defaultTip' + 'Handler',
                'get': function _0x25dbbd() {
                    return this['_defaultTi' + 'pHandler'];
                },
                'set': function _0x5a95c3(_0x17ffc9) {
                    this['_defaultTi' + 'pHandler'] = _0x17ffc9;
                }
            }
        ]), _0x14b0fa;
    }(_0xb85ca9);
    _0x426534['offsetX'] = 0xa, _0x426534['offsetY'] = 0xf, _0x426534['tipTextCol' + 'or'] = '#ffffff', _0x426534['tipBackCol' + 'or'] = '#111111', _0x426534['tipDelay'] = 0xc8, _0x421051['ILaya']['regClass'](_0x426534), _0x421051['ClassUtils']['regClass']('laya.ui.Ti' + 'pManager', _0x426534), _0x421051['ClassUtils']['regClass']('Laya.TipMa' + 'nager', _0x426534);
    var _0x564681 = function(_0x423cdf) {
        _inherits2(_0xb7bd5a, _0x423cdf);
        var _0x2befff = _createSuper2(_0xb7bd5a);

        function _0xb7bd5a() {
            var _0x1fe894;
            _classCallCheck2(this, _0xb7bd5a), (_0x1fe894 = _0x2befff['call'](this), _0x1fe894['_width'] = _0x1fe894['_height'] = 0xc8);
            var _0x203e68 = new _0x421051['Texture']();
            return _0x203e68['bitmap'] = new _0x421051['Texture2D'](), _0x1fe894['texture'] = _0x203e68, _0x1fe894;
        }
        return _createClass2(_0xb7bd5a, [{
                'key': 'onEnable',
                'value': function _0xf46c96() {
                    this['postMsg']({
                        'type': 'display',
                        'rate': _0x421051['Laya']['stage']['frameRate']
                    }), window['wx'] && window['sharedCanv' + 'as'] && _0x421051['Laya']['timer']['frameLoop'](0x1, this, this['_onLoop']);
                }
            },
            {
                'key': 'onDisable',
                'value': function _0x567cb6() {
                    this['postMsg']({
                        'type': 'undisplay'
                    }), _0x421051['Laya']['timer']['clear'](this, this['_onLoop']);
                }
            },
            {
                'key': '_onLoop',
                'value': function _0x291d10() {
                    this['texture']['bitmap']['loadImageS' + 'ource'](window['sharedCanv' + 'as']);
                }
            },
            {
                'key': 'width',
                'get': function _0x462019() {
                    return _get2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'width', this);
                },
                'set': function _0x56402b(_0x13cefa) {
                    _set2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'width', _0x13cefa, this, !![]), window['sharedCanv' + 'as'] && (window['sharedCanv' + 'as']['width'] = _0x13cefa), this['callLater'](this['_postMsg']);
                }
            },
            {
                'key': 'height',
                'get': function _0x30f19a() {
                    return _get2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'height', this);
                },
                'set': function _0x2e8539(_0xfe380e) {
                    _set2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'height', _0xfe380e, this, !![]), window['sharedCanv' + 'as'] && (window['sharedCanv' + 'as']['height'] = _0xfe380e), this['callLater'](this['_postMsg']);
                }
            },
            {
                'key': 'x',
                'get': function _0x30bfcf() {
                    return _get2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'x', this);
                },
                'set': function _0x5a35e5(_0x2434d5) {
                    _set2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'x', _0x2434d5, this, !![]), this['callLater'](this['_postMsg']);
                }
            },
            {
                'key': 'y',
                'get': function _0x84ad0b() {
                    return _get2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'y', this);
                },
                'set': function _0x380c51(_0xb3258c) {
                    _set2(_getPrototypeOf2(_0xb7bd5a['prototype']), 'y', _0xb3258c, this, !![]), this['callLater'](this['_postMsg']);
                }
            },
            {
                'key': '_postMsg',
                'value': function _0x200df2() {
                    var _0x4c8dec = new _0x421051['Matrix']();
                    _0x4c8dec['translate'](this['x'], this['y']);
                    var _0x534ef6 = _0x421051['Laya']['stage'];
                    _0x4c8dec['scale'](_0x534ef6['_canvasTra' + 'nsform']['getScaleX']() * this['globalScal' + 'eX'] * _0x534ef6['transform']['getScaleX'](), _0x534ef6['_canvasTra' + 'nsform']['getScaleY']() * this['globalScal' + 'eY'] * _0x534ef6['transform']['getScaleY']()), this['postMsg']({
                        'type': 'changeMatr' + 'ix',
                        'a': _0x4c8dec['a'],
                        'b': _0x4c8dec['b'],
                        'c': _0x4c8dec['c'],
                        'd': _0x4c8dec['d'],
                        'tx': _0x4c8dec['tx'],
                        'ty': _0x4c8dec['ty'],
                        'w': this['width'],
                        'h': this['height']
                    });
                }
            },
            {
                'key': 'postMsg',
                'value': function _0x5ba0b7(_0x1f3fa0) {
                    window['wx'] && window['wx']['getOpenDat' + 'aContext'] && window['wx']['getOpenDat' + 'aContext']()['postMessag' + 'e'](_0x1f3fa0);
                }
            }
        ]), _0xb7bd5a;
    }(_0xb85ca9);
    _0x421051['ILaya']['regClass'](_0x564681), _0x421051['ClassUtils']['regClass']('laya.ui.WX' + 'OpenDataVi' + 'ewer', _0x564681), _0x421051['ClassUtils']['regClass']('Laya.WXOpe' + 'nDataViewe' + 'r', _0x564681), _0x7c9592['AdvImage'] = _0x2661ad, _0x7c9592['AutoBitmap'] = _0x101929, _0x7c9592['Box'] = _0x1dd71b, _0x7c9592['Button'] = _0x19a9b1, _0x7c9592['CheckBox'] = _0x2aa154, _0x7c9592['Clip'] = _0x1998a4, _0x7c9592['ColorPicke' + 'r'] = _0x3afaff, _0x7c9592['ComboBox'] = _0x49df71, _0x7c9592['Dialog'] = _0x2515e4, _0x7c9592['DialogMana' + 'ger'] = _0x3ed19d, _0x7c9592['FontClip'] = _0x18da07, _0x7c9592['HBox'] = _0x30cdc6, _0x7c9592['HScrollBar'] = _0x4d9fe6, _0x7c9592['HSlider'] = _0x1da1bd, _0x7c9592['IUI'] = _0x3fb918, _0x7c9592['Image'] = _0x60b87b, _0x7c9592['Label'] = _0x41cbea, _0x7c9592['LayoutBox'] = _0x5572f3, _0x7c9592['List'] = _0x2ff7f7, _0x7c9592['Panel'] = _0x5b447d, _0x7c9592['ProgressBa' + 'r'] = _0x231ab6, _0x7c9592['Radio'] = _0x1f0887, _0x7c9592['RadioGroup'] = _0x58a65a, _0x7c9592['ScaleBox'] = _0x2872ef, _0x7c9592['ScrollBar'] = _0x420c6a, _0x7c9592['Slider'] = _0x338786, _0x7c9592['Styles'] = _0x557f21, _0x7c9592['Tab'] = _0x11fd0b, _0x7c9592['TextArea'] = _0x2b6a78, _0x7c9592['TextInput'] = _0x44cbe8, _0x7c9592['TipManager'] = _0x426534, _0x7c9592['Tree'] = _0x3adfa9, _0x7c9592['UIComponen' + 't'] = _0xb85ca9, _0x7c9592['UIConfig'] = _0x434987, _0x7c9592['UIEvent'] = _0xc45ef6, _0x7c9592['UIGroup'] = _0x1f94f5, _0x7c9592['UILib'] = function() {
        function _0x460633() {
            _classCallCheck2(this, _0x460633);
        }
        return _createClass2(_0x460633, null, [{
            'key': '__init__',
            'value': function _0x1bf266() {}
        }]), _0x460633;
    }(), _0x7c9592['UIUtils'] = _0x272176, _0x7c9592['VBox'] = _0x16de41, _0x7c9592['VScrollBar'] = _0x3bbb32, _0x7c9592['VSlider'] = _0x45fd89, _0x7c9592['View'] = _0x123212, _0x7c9592['ViewStack'] = _0x1e7712, _0x7c9592['WXOpenData' + 'Viewer'] = _0x564681, _0x7c9592['Widget'] = _0x4819db;
}(window['Laya'] = window['Laya'] || {}, Laya);