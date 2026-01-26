var _interopRequireDefault = arequire('../@babel/' + 'runtime/he' + 'lpers/inte' + 'ropRequire' + 'Default'),
    _slicedToArray2 = arequire('../@babel/' + 'runtime/he' + 'lpers/slic' + 'edToArray'),
    _get2 = arequire('../@babel/' + 'runtime/he' + 'lpers/get'),
    _getPrototypeOf2 = arequire('../@babel/' + 'runtime/he' + 'lpers/getP' + 'rototypeOf'),
    _createForOfIteratorHelper2 = arequire('../@babel/' + 'runtime/he' + 'lpers/crea' + 'teForOfIte' + 'ratorHelpe' + 'r'),
    _regenerator = _interopRequireDefault(arequire('../@babel/' + 'runtime/re' + 'generator')),
    _asyncToGenerator2 = arequire('../@babel/' + 'runtime/he' + 'lpers/asyn' + 'cToGenerat' + 'or'),
    _classCallCheck2 = arequire('../@babel/' + 'runtime/he' + 'lpers/clas' + 'sCallCheck'),
    _createClass2 = arequire('../@babel/' + 'runtime/he' + 'lpers/crea' + 'teClass'),
    _inherits2 = arequire('../@babel/' + 'runtime/he' + 'lpers/inhe' + 'rits'),
    _createSuper2 = arequire('../@babel/' + 'runtime/he' + 'lpers/crea' + 'teSuper');
! function() {
    'use strict';
    var _0x260c7e = function(_0x4d8101) {
            _inherits2(_0x31dc96, _0x4d8101);
            var _0x4f272e = _createSuper2(_0x31dc96);

            function _0x31dc96() {
                var _0x5346b4;
                return _classCallCheck2(this, _0x31dc96), (_0x5346b4 = _0x4f272e['apply'](this, arguments), _0x5346b4['target'] = null), _0x5346b4;
            }
            return _createClass2(_0x31dc96, [{
                'key': 'onClick',
                'value': function _0x36911a() {
                    this['target']['active'] = this['target']['visible'] = !0x0;
                }
            }]), _0x31dc96;
        }(Laya['Script']),
        _0x4b42d2 = function(_0x2ccbd5) {
            _inherits2(_0x56a693, _0x2ccbd5);
            var _0x4c15b1 = _createSuper2(_0x56a693);

            function _0x56a693() {
                var _0x323b85;
                return _classCallCheck2(this, _0x56a693), (_0x323b85 = _0x4c15b1['apply'](this, arguments), _0x323b85['time'] = 0.1, _0x323b85['ratio'] = 1.04, _0x323b85['startScale' + 'X'] = 0x1, _0x323b85['startScale' + 'Y'] = 0x1, _0x323b85['scaled'] = !0x1), _0x323b85;
            }
            return _createClass2(_0x56a693, [{
                    'key': 'onAwake',
                    'value': function _0x3a0fc6() {
                        var _0x771315 = this;
                        this['owner']['on'](Laya['Event']['MOUSE_DOWN'], null, function() {
                            _0x771315['ScaleBig']();
                        }), this['owner']['on'](Laya['Event']['MOUSE_UP'], null, function() {
                            _0x771315['ScaleSmall']();
                        }), this['owner']['on'](Laya['Event']['MOUSE_OUT'], null, function() {
                            _0x771315['ScaleSmall']();
                        });
                    }
                },
                {
                    'key': 'ScaleBig',
                    'value': function _0x352cc1() {
                        this['scaled'] || (this['scaled'] = !0x0, Laya['Tween']['to'](this['owner'], {
                            'scaleX': this['startScale' + 'X'] * this['ratio'],
                            'scaleY': this['startScale' + 'Y'] * this['ratio']
                        }, 0x3e8 * this['time']));
                    }
                },
                {
                    'key': 'ScaleSmall',
                    'value': function _0x313fd7() {
                        this['scaled'] && (this['scaled'] = !0x1, Laya['Tween']['to'](this['owner'], {
                            'scaleX': this['startScale' + 'X'],
                            'scaleY': this['startScale' + 'Y']
                        }, 0x3e8 * this['time']));
                    }
                }
            ]), _0x56a693;
        }(Laya['Script']),
        _0xd0b4f5 = function(_0x1a63d5) {
            _inherits2(_0x2183b9, _0x1a63d5);
            var _0x2c3b12 = _createSuper2(_0x2183b9);

            function _0x2183b9() {
                var _0x5f312e;
                return _classCallCheck2(this, _0x2183b9), (_0x5f312e = _0x2c3b12['apply'](this, arguments), _0x5f312e['bgImage'] = null, _0x5f312e['iconImage'] = null, _0x5f312e['nameText'] = null, _0x5f312e['infoText'] = null, _0x5f312e['flag1'] = null, _0x5f312e['flag2'] = null, _0x5f312e['flag3'] = null), _0x5f312e;
            }
            return _createClass2(_0x2183b9, [{
                    'key': 'onAwake',
                    'value': function _0xc22e35() {
                        this['bgImage'] = this['owner']['getChildBy' + 'Name']('bg'), this['iconImage'] = this['owner']['getChildBy' + 'Name']('icon'), null != this['iconImage'] && (this['flag1'] = this['iconImage']['getChildBy' + 'Name']('flag1'), this['flag2'] = this['iconImage']['getChildBy' + 'Name']('flag2'), this['flag3'] = this['iconImage']['getChildBy' + 'Name']('flag3')), this['nameText'] = this['owner']['getChildBy' + 'Name']('name'), this['infoText'] = this['owner']['getChildBy' + 'Name']('info');
                    }
                },
                {
                    'key': 'DoLoad',
                    'value': function _0x171fa9() {
                        null != this['data'] && (null != this['iconImage'] && (this['iconImage']['skin'] = this['data']['icon']), null != this['nameText'] && (this['nameText']['text'] = this['data']['title']), this['SetFlag']());
                    }
                },
                {
                    'key': 'SetFlag',
                    'value': function _0x2e0a01() {
                        switch (null != this['flag1'] && (this['flag1']['active'] = this['flag1']['visible'] = !0x1), null != this['flag2'] && (this['flag2']['active'] = this['flag2']['visible'] = !0x1), null != this['flag3'] && (this['flag3']['active'] = this['flag3']['visible'] = !0x1), this['data']['tag']) {
                            case 0x1:
                                null != this['flag1'] && (this['flag1']['active'] = this['flag1']['visible'] = !0x0);
                                break;
                            case 0x2:
                                null != this['flag2'] && (this['flag2']['active'] = this['flag2']['visible'] = !0x0);
                                break;
                            case 0x3:
                                null != this['flag3'] && (this['flag3']['active'] = this['flag3']['visible'] = !0x0);
                        }
                    }
                },
                {
                    'key': 'OnShow',
                    'value': function _0x58c3a1() {
                        this['data']['ReportShow']();
                    }
                },
                {
                    'key': 'OnClick',
                    'value': function _0x3c3518() {
                        this['data']['Click'](), null != this['onClick_'] && this['onClick_'](this);
                    }
                },
                {
                    'key': 'onClick',
                    'value': function _0x2aec3e() {
                        this['OnClick']();
                    }
                }
            ]), _0x2183b9;
        }(Laya['Script']),
        _0x3ec291 = function(_0x3468fe) {
            _inherits2(_0x15b637, _0x3468fe);
            var _0x5671d0 = _createSuper2(_0x15b637);

            function _0x15b637() {
                var _0x19bfd6;
                return _classCallCheck2(this, _0x15b637), (_0x19bfd6 = _0x5671d0['apply'](this, arguments), _0x19bfd6['isAwake'] = !0x1, _0x19bfd6['isStart'] = !0x1, _0x19bfd6['isEnable'] = !0x1, _0x19bfd6['isDestroy'] = !0x1), _0x19bfd6;
            }
            return _createClass2(_0x15b637, [{
                    'key': 'OnAwake',
                    'value': function _0x51ce19() {}
                },
                {
                    'key': 'OnStart',
                    'value': function _0x360310() {}
                },
                {
                    'key': 'OnUpdate',
                    'value': function _0x574b0d() {}
                },
                {
                    'key': 'OnEnable',
                    'value': function _0x39a5eb() {}
                },
                {
                    'key': 'OnDisable',
                    'value': function _0x57d4cb() {}
                },
                {
                    'key': 'OnDestroy',
                    'value': function _0x54a10a() {}
                },
                {
                    'key': 'DoAwake',
                    'value': function _0x9bd935() {
                        this['active'] && (this['isAwake'] || (this['isAwake'] = !0x0, this['OnAwake']()));
                    }
                },
                {
                    'key': 'DoStart',
                    'value': function _0x440882() {
                        this['active'] && (this['isStart'] || (this['isStart'] = !0x0, this['OnStart']()));
                    }
                },
                {
                    'key': 'DoUpdate',
                    'value': function _0x2af57c() {
                        this['active'] && this['isStart'] && this['OnUpdate']();
                    }
                },
                {
                    'key': 'DoEnable',
                    'value': function _0x2cbd95() {
                        this['active'] && (this['isEnable'] || (this['isEnable'] = !0x0, this['OnEnable']()));
                    }
                },
                {
                    'key': 'DoDisable',
                    'value': function _0x574b62() {
                        this['isEnable'] && (this['isEnable'] = !0x1, this['OnDisable']());
                    }
                },
                {
                    'key': 'DoDestroy',
                    'value': function _0x2f47ff() {
                        this['isDestroy'] || (this['isDestroy'] = !0x0, this['OnDestroy']());
                    }
                },
                {
                    'key': 'onAwake',
                    'value': function _0x4e4db4() {
                        this['DoAwake']();
                    }
                },
                {
                    'key': 'onStart',
                    'value': function _0x595b45() {
                        this['DoAwake'](), this['DoStart']();
                    }
                },
                {
                    'key': 'onUpdate',
                    'value': function _0x318fa9() {
                        this['DoAwake'](), this['DoEnable'](), this['DoStart'](), this['DoUpdate']();
                    }
                },
                {
                    'key': 'onEnable',
                    'value': function _0x5d60d0() {
                        this['DoAwake'](), this['DoEnable'](), this['DoStart']();
                    }
                },
                {
                    'key': 'onDisable',
                    'value': function _0x11f25b() {
                        this['DoDisable']();
                    }
                },
                {
                    'key': 'onDestroy',
                    'value': function _0x30df2c() {
                        this['DoDestroy']();
                    }
                },
                {
                    'key': 'active',
                    'get': function _0x2339a0() {
                        return _0x15b637['GetActive'](this['owner']);
                    },
                    'set': function _0x142448(_0x5d49f0) {
                        _0x15b637['SetActive'](this['owner'], _0x5d49f0), _0x5d49f0 ? this['DoEnable']() : this['DoDisable']();
                    }
                }
            ], [{
                    'key': 'SetActive',
                    'value': function _0x495bb4(_0x3fd45a, _0x49375f) {
                        null != _0x3fd45a && (_0x3fd45a['active'] = _0x49375f, _0x3fd45a instanceof Laya['Box'] && (_0x3fd45a['visible'] = _0x49375f));
                    }
                },
                {
                    'key': 'GetActive',
                    'value': function _0x1d7121(_0x57a40b) {
                        return null != _0x57a40b && !!_0x57a40b['active'] && !(_0x57a40b instanceof Laya['Box'] && !_0x57a40b['visible']);
                    }
                }
            ]), _0x15b637;
        }(Laya['Script']),
        _0x5721bd = function(_0x325953) {
            _inherits2(_0xb343b, _0x325953);
            var _0x175a1c = _createSuper2(_0xb343b);

            function _0xb343b() {
                var _0x19bffe;
                return _classCallCheck2(this, _0xb343b), (_0x19bffe = _0x175a1c['apply'](this, arguments), _0x19bffe['promoItem'] = null, _0x19bffe['shake'] = !0x1, _0x19bffe['animTime'] = 0x0, _0x19bffe['refrTime'] = 0x0), _0x19bffe;
            }
            return _createClass2(_0xb343b, [{
                    'key': 'OnAwake',
                    'value': function() {
                        var _0x5cdca1 = _asyncToGenerator2(_regenerator['default']['mark'](function _0xb8a576() {
                            var _0x3bd8cd;
                            return _regenerator['default']['wrap'](function _0x198c7b(_0x4973c1) {
                                while (0x1) {
                                    switch (_0x4973c1['prev'] = _0x4973c1['next']) {
                                        case 0x0:
                                            if (!(this['promoItem'] = this['owner']['getCompone' + 'nt'](_0xd0b4f5), TJ['Develop']['Yun']['Promo']['Data']['ReportAwak' + 'e'](_0xb343b['style']), this['promoItem']['style'] = _0xb343b['style'], this['active'] = !0x1, TJ['API']['AppInfo']['Channel']() != TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] || !Laya['Browser']['onIOS'])) {
                                                _0x4973c1['next'] = 0x7;
                                                break;
                                            }
                                            if (!(null == _0xb343b['promoList'])) {
                                                _0x4973c1['next'] = 0x6;
                                                break;
                                            }
                                            _0x4973c1['next'] = 0x4;
                                            return TJ['Develop']['Yun']['Promo']['List']['Get'](_0xb343b['style']);
                                        case 0x4:
                                            _0x3bd8cd = _0x4973c1['sent'], null == _0xb343b['promoList'] && (_0xb343b['promoList'] = _0x3bd8cd);
                                        case 0x6:
                                            _0xb343b['promoList']['count'] > 0x0 ? (TJ['Develop']['Yun']['Promo']['Data']['ReportStar' + 't'](_0xb343b['style']), this['active'] = !0x0) : this['owner']['destroy']();
                                        case 0x7:
                                        case 'end':
                                            return _0x4973c1['stop']();
                                    }
                                }
                            }, _0xb8a576, this);
                        }));

                        function _0x4836af() {
                            return _0x5cdca1['apply'](this, arguments);
                        }
                        return _0x4836af;
                    }()
                },
                {
                    'key': 'OnEnable',
                    'value': function _0x2c03aa() {
                        this['LoadAndSho' + 'wIcon']();
                    }
                },
                {
                    'key': 'OnDisable',
                    'value': function _0x1ebb9f() {
                        null != _0xb343b['promoList'] && _0xb343b['promoList']['Unload'](this['promoItem']['data']);
                    }
                },
                {
                    'key': 'OnUpdate',
                    'value': function _0xd6bf63() {
                        var _0x32e548 = Laya['timer']['delta'] / 0x3e8;
                        this['refrTime'] += _0x32e548, this['refrTime'] > 0x5 && (this['refrTime'] -= 0x5, this['LoadAndSho' + 'wIcon']()), this['shake'] && (this['animTime'] += _0x32e548, this['animTime'] %= 2.5, this['animTime'] <= 0.75 ? this['promoItem']['owner']['rotation'] = 0x19 * Math['sin'](0x6 * this['animTime'] * Math['PI']) * (0x1 - this['animTime'] / 0.75) : this['promoItem']['owner']['rotation'] = 0x0);
                    }
                },
                {
                    'key': 'LoadIcon',
                    'value': function _0x5206b0() {
                        var _0x4a39c2 = this,
                            _0x34e9ea = _0xb343b['promoList']['Load']();
                        return null != _0x34e9ea && (_0xb343b['promoList']['Unload'](this['promoItem']['data']), this['promoItem']['data'] = _0x34e9ea, this['promoItem']['onClick_'] = function() {
                            _0x4a39c2['LoadAndSho' + 'wIcon']();
                        }, this['promoItem']['DoLoad']()), _0x34e9ea;
                    }
                },
                {
                    'key': 'LoadAndSho' + 'wIcon',
                    'value': function _0x13bcaa() {
                        null != this['LoadIcon']() ? this['promoItem']['OnShow']() : null == this['promoItem']['data'] && this['owner']['destroy']();
                    }
                }
            ]), _0xb343b;
        }(_0x3ec291);
    _0x5721bd['style'] = 'P201', _0x5721bd['promoList'] = null;
    var _0x2bb3b7 = function(_0x21bc7a) {
        _inherits2(_0xfb47b0, _0x21bc7a);
        var _0x573349 = _createSuper2(_0xfb47b0);

        function _0xfb47b0() {
            var _0x49993a;
            return _classCallCheck2(this, _0xfb47b0), (_0x49993a = _0x573349['apply'](this, arguments), _0x49993a['promoList'] = null, _0x49993a['itemList'] = [], _0x49993a['scroll'] = null, _0x49993a['layout'] = null, _0x49993a['prefab'] = null, _0x49993a['paddingTop'] = 0xa, _0x49993a['paddingBot' + 'tom'] = 0xa, _0x49993a['line'] = 0x0, _0x49993a['column'] = 0x0, _0x49993a['toTop'] = !0x1, _0x49993a['showing'] = []), _0x49993a;
        }
        return _createClass2(_0xfb47b0, [{
                'key': 'OnAwake',
                'value': function() {
                    var _0x354a49 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x3896b7() {
                        var _0x3531ca, _0x3eece6, _0x16ba6e, _0x424b4c, _0x167202, _0x45bd26, _0x385655, _0x22e0b9;
                        return _regenerator['default']['wrap'](function _0x5e75f7(_0x55897a) {
                            while (0x1) {
                                switch (_0x55897a['prev'] = _0x55897a['next']) {
                                    case 0x0:
                                        this['scroll'] = this['owner']['getChildBy' + 'Name']('scroll'), this['layout'] = this['scroll']['getChildBy' + 'Name']('layout'), this['prefab'] = this['layout']['getCell'](0x0), _0x3531ca = this['owner']['width'] - this['paddingTop'] - this['paddingBot' + 'tom'];
                                        for (; _0x3531ca >= this['prefab']['width'];) {
                                            _0x3531ca = _0x3531ca - this['prefab']['width'] - this['layout']['spaceX'], this['column']++;
                                        }
                                        if (!(TJ['Develop']['Yun']['Promo']['Data']['ReportAwak' + 'e'](_0xfb47b0['style']), this['active'] = !0x1, TJ['API']['AppInfo']['Channel']() != TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] || !Laya['Browser']['onIOS'])) {
                                            _0x55897a['next'] = 0x13;
                                            break;
                                        }
                                        _0x55897a['next'] = 0x6;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0xfb47b0['style']);
                                    case 0x6:
                                        this['promoList'] = _0x55897a['sent'];
                                        if (!(this['promoList']['count'] > 0x0)) {
                                            _0x55897a['next'] = 0x12;
                                            break;
                                        }
                                        TJ['Develop']['Yun']['Promo']['Data']['ReportStar' + 't'](_0xfb47b0['style']), this['line'] = Math['ceil'](this['promoList']['count'] / this['column']), this['layout']['repeatX'] = this['column'], this['layout']['repeatY'] = this['line'];
                                        for (_0x3eece6 = 0x0; _0x3eece6 < this['layout']['cells']['length']; _0x3eece6++) {
                                            _0x16ba6e = this['layout']['getCell'](_0x3eece6);
                                            if (_0x3eece6 < this['promoList']['count'])
                                                _0x424b4c = _0x16ba6e['getCompone' + 'nt'](_0xd0b4f5), (null != _0x424b4c && (_0x424b4c['onAwake'](), this['itemList']['push'](_0x424b4c), _0x424b4c['style'] = _0xfb47b0['style']), _0x3ec291['SetActive'](_0x16ba6e, !0x0));
                                            else
                                                _0x3ec291['SetActive'](_0x16ba6e, !0x1);
                                        }
                                        this['line'] = Math['ceil'](this['itemList']['length'] / this['column']), _0x167202 = this['paddingTop'] + this['paddingBot' + 'tom'], (_0x167202 += this['prefab']['height'] * this['line'] + this['layout']['spaceY'] * (this['line'] - 0x1), this['layout']['height'] = _0x167202, this['scroll']['height'] < this['layout']['height'] && (this['scroll']['vScrollBar' + 'Skin'] = '', this['scroll']['vScrollBar']['rollRatio'] = 0x0)), _0x45bd26 = _createForOfIteratorHelper2(this['itemList']);
                                        try {
                                            for (_0x45bd26['s'](); !(_0x385655 = _0x45bd26['n']())['done'];) {
                                                _0x22e0b9 = _0x385655['value'], this['LoadIcon'](_0x22e0b9);
                                            }
                                        } catch (_0x2b7af0) {
                                            _0x45bd26['e'](_0x2b7af0);
                                        } finally {
                                            _0x45bd26['f']();
                                        }
                                        this['active'] = !0x0, _0x55897a['next'] = 0x13;
                                        break;
                                    case 0x12:
                                        this['owner']['destroy']();
                                    case 0x13:
                                    case 'end':
                                        return _0x55897a['stop']();
                                }
                            }
                        }, _0x3896b7, this);
                    }));

                    function _0x319cdf() {
                        return _0x354a49['apply'](this, arguments);
                    }
                    return _0x319cdf;
                }()
            },
            {
                'key': 'OnDisable',
                'value': function() {
                    var _0x28f304 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x3b8b8b() {
                        var _0x45b5bc, _0x2bed16, _0x430feb;
                        return _regenerator['default']['wrap'](function _0x1cb83e(_0x4e84d7) {
                            while (0x1) {
                                switch (_0x4e84d7['prev'] = _0x4e84d7['next']) {
                                    case 0x0:
                                        _0x4e84d7['next'] = 0x2;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0xfb47b0['style']);
                                    case 0x2:
                                        this['promoList'] = _0x4e84d7['sent'], _0x45b5bc = _createForOfIteratorHelper2(this['itemList']);
                                        try {
                                            for (_0x45b5bc['s'](); !(_0x2bed16 = _0x45b5bc['n']())['done'];) {
                                                _0x430feb = _0x2bed16['value'], this['LoadIcon'](_0x430feb);
                                            }
                                        } catch (_0x26017e) {
                                            _0x45b5bc['e'](_0x26017e);
                                        } finally {
                                            _0x45b5bc['f']();
                                        }
                                    case 0x5:
                                    case 'end':
                                        return _0x4e84d7['stop']();
                                }
                            }
                        }, _0x3b8b8b, this);
                    }));

                    function _0x5dc450() {
                        return _0x28f304['apply'](this, arguments);
                    }
                    return _0x5dc450;
                }()
            },
            {
                'key': 'maxTop',
                'get': function _0x551460() {
                    return 0x0;
                }
            },
            {
                'key': 'maxBottom',
                'get': function _0x152379() {
                    var _0x52c5b7 = this['paddingTop'] + this['paddingBot' + 'tom'];
                    return _0x52c5b7 += this['prefab']['height'] * this['line'] + this['layout']['spaceY'] * (this['line'] - 0x1) - this['scroll']['height'];
                }
            },
            {
                'key': 'scrollValu' + 'e',
                'get': function _0x1f7611() {
                    return null != this['scroll']['vScrollBar'] ? this['scroll']['vScrollBar']['value'] : 0x0;
                },
                'set': function _0x1c03a5(_0x5db3e2) {
                    null != this['scroll']['vScrollBar'] && (this['scroll']['vScrollBar']['value'] = _0x5db3e2);
                }
            },
            {
                'key': 'OnUpdate',
                'value': function _0x970ecc() {
                    var _0x464dd9 = Laya['timer']['delta'] / 0x3e8;
                    this['scroll']['height'] < this['layout']['height'] ? (this['scrollValu' + 'e'] <= this['maxTop'] ? this['toTop'] = !0x1 : this['scrollValu' + 'e'] >= this['maxBottom'] && (this['toTop'] = !0x0), this['toTop'] ? this['scrollValu' + 'e'] -= 0x32 * _0x464dd9 : this['scrollValu' + 'e'] += 0x32 * _0x464dd9) : this['scrollValu' + 'e'] = this['maxTop'], this['CheckShow']();
                }
            },
            {
                'key': 'LoadIcon',
                'value': function _0x5c8250(_0x512f83) {
                    var _0x4d4075 = this,
                        _0x200708 = this['promoList']['Load']();
                    return null != _0x200708 && (this['promoList']['Unload'](_0x512f83['data']), _0x512f83['data'] = _0x200708, _0x512f83['onClick_'] = function(_0x25ecb9) {
                        _0x4d4075['LoadAndSho' + 'wIcon'](_0x25ecb9);
                    }, _0x512f83['DoLoad']()), _0x200708;
                }
            },
            {
                'key': 'LoadAndSho' + 'wIcon',
                'value': function _0x397c54(_0x2c1b4b) {
                    null != this['LoadIcon'](_0x2c1b4b) && _0x2c1b4b['OnShow']();
                }
            },
            {
                'key': 'CheckShow',
                'value': function _0x4a0be4() {
                    var _0x45cfa4 = _createForOfIteratorHelper2(this['itemList']),
                        _0x57002c;
                    try {
                        for (_0x45cfa4['s'](); !(_0x57002c = _0x45cfa4['n']())['done'];) {
                            var _0x3a0a1a = _0x57002c['value'],
                                _0x30e166 = this['showing']['indexOf'](_0x3a0a1a),
                                _0x399938 = _0x3a0a1a['owner'];
                            Math['abs'](-_0x399938['y'] - this['paddingTop'] - this['prefab']['height'] / 0x2 + this['scrollValu' + 'e'] + this['scroll']['height'] / 0x2) < this['scroll']['height'] / 0x2 ? _0x30e166 < 0x0 && (this['showing']['push'](_0x3a0a1a), _0x3a0a1a['OnShow']()) : _0x30e166 >= 0x0 && this['showing']['splice'](_0x30e166, 0x1);
                        }
                    } catch (_0x37a431) {
                        _0x45cfa4['e'](_0x37a431);
                    } finally {
                        _0x45cfa4['f']();
                    }
                }
            }
        ]), _0xfb47b0;
    }(_0x3ec291);
    _0x2bb3b7['style'] = 'P202';
    var _0x4ca895 = function(_0x3645f3) {
        _inherits2(_0x416c4b, _0x3645f3);
        var _0x2c5aad = _createSuper2(_0x416c4b);

        function _0x416c4b() {
            var _0x5bea65;
            return _classCallCheck2(this, _0x416c4b), (_0x5bea65 = _0x2c5aad['apply'](this, arguments), _0x5bea65['promoList'] = null, _0x5bea65['itemList'] = [], _0x5bea65['layout'] = null), _0x5bea65;
        }
        return _createClass2(_0x416c4b, [{
                'key': 'OnAwake',
                'value': function() {
                    var _0x5bacd2 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x120a37() {
                        var _0x5751e5 = this,
                            _0x1d2b41, _0xaa9654, _0x228930, _0x47485a, _0xd4f812, _0x4c3655;
                        return _regenerator['default']['wrap'](function _0x378891(_0x16c5c5) {
                            while (0x1) {
                                switch (_0x16c5c5['prev'] = _0x16c5c5['next']) {
                                    case 0x0:
                                        if (!(this['layout'] = this['owner']['getChildBy' + 'Name']('layout'), this['owner']['getChildBy' + 'Name']('close')['clickHandl' + 'er'] = new Laya['Handler'](null, function() {
                                                _0x5751e5['OnClose']();
                                            }), TJ['Develop']['Yun']['Promo']['Data']['ReportAwak' + 'e'](_0x416c4b['style']), this['active'] = !0x1, TJ['API']['AppInfo']['Channel']() != TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] || !Laya['Browser']['onIOS'])) {
                                            _0x16c5c5['next'] = 0xd;
                                            break;
                                        }
                                        _0x16c5c5['next'] = 0x3;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0x416c4b['style']);
                                    case 0x3:
                                        this['promoList'] = _0x16c5c5['sent'];
                                        if (!(this['promoList']['count'] > 0x0)) {
                                            _0x16c5c5['next'] = 0xc;
                                            break;
                                        }
                                        TJ['Develop']['Yun']['Promo']['Data']['ReportStar' + 't'](_0x416c4b['style']);
                                        for (_0x1d2b41 = 0x0; _0x1d2b41 < this['layout']['cells']['length']; _0x1d2b41++) {
                                            _0xaa9654 = this['layout']['getCell'](_0x1d2b41);
                                            if (_0x1d2b41 < this['promoList']['count'])
                                                _0x228930 = _0xaa9654['getCompone' + 'nt'](_0xd0b4f5), (null != _0x228930 && (_0x228930['onAwake'](), this['itemList']['push'](_0x228930), _0x228930['style'] = _0x416c4b['style']), _0xaa9654['active'] = _0xaa9654['visible'] = !0x0);
                                            else
                                                _0xaa9654['active'] = _0xaa9654['visible'] = !0x1;
                                        }
                                        _0x47485a = _createForOfIteratorHelper2(this['itemList']);
                                        try {
                                            for (_0x47485a['s'](); !(_0xd4f812 = _0x47485a['n']())['done'];) {
                                                _0x4c3655 = _0xd4f812['value'], this['LoadIcon'](_0x4c3655);
                                            }
                                        } catch (_0x532b83) {
                                            _0x47485a['e'](_0x532b83);
                                        } finally {
                                            _0x47485a['f']();
                                        }
                                        this['active'] = !0x0, _0x16c5c5['next'] = 0xd;
                                        break;
                                    case 0xc:
                                        this['owner']['destroy']();
                                    case 0xd:
                                    case 'end':
                                        return _0x16c5c5['stop']();
                                }
                            }
                        }, _0x120a37, this);
                    }));

                    function _0x513b7b() {
                        return _0x5bacd2['apply'](this, arguments);
                    }
                    return _0x513b7b;
                }()
            },
            {
                'key': 'OnEnable',
                'value': function _0x31770a() {
                    var _0x5e3076 = _createForOfIteratorHelper2(this['itemList']),
                        _0x52eaf3;
                    try {
                        for (_0x5e3076['s'](); !(_0x52eaf3 = _0x5e3076['n']())['done'];) {
                            var _0x5b73bb = _0x52eaf3['value'];
                            _0x5b73bb['OnShow']();
                        }
                    } catch (_0x58f642) {
                        _0x5e3076['e'](_0x58f642);
                    } finally {
                        _0x5e3076['f']();
                    }
                }
            },
            {
                'key': 'OnDisable',
                'value': function() {
                    var _0x179fe6 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x486223() {
                        var _0x19e942, _0x5817f7, _0x18f522;
                        return _regenerator['default']['wrap'](function _0x22358a(_0x492f8b) {
                            while (0x1) {
                                switch (_0x492f8b['prev'] = _0x492f8b['next']) {
                                    case 0x0:
                                        _0x492f8b['next'] = 0x2;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0x416c4b['style']);
                                    case 0x2:
                                        this['promoList'] = _0x492f8b['sent'], _0x19e942 = _createForOfIteratorHelper2(this['itemList']);
                                        try {
                                            for (_0x19e942['s'](); !(_0x5817f7 = _0x19e942['n']())['done'];) {
                                                _0x18f522 = _0x5817f7['value'], this['LoadIcon'](_0x18f522);
                                            }
                                        } catch (_0x131223) {
                                            _0x19e942['e'](_0x131223);
                                        } finally {
                                            _0x19e942['f']();
                                        }
                                    case 0x5:
                                    case 'end':
                                        return _0x492f8b['stop']();
                                }
                            }
                        }, _0x486223, this);
                    }));

                    function _0x57c037() {
                        return _0x179fe6['apply'](this, arguments);
                    }
                    return _0x57c037;
                }()
            },
            {
                'key': 'LoadIcon',
                'value': function _0x2d7fb4(_0x1d3af3) {
                    var _0x44f996 = this,
                        _0x180871 = this['promoList']['Load']();
                    return null != _0x180871 && (this['promoList']['Unload'](_0x1d3af3['data']), _0x1d3af3['data'] = _0x180871, _0x1d3af3['onClick_'] = function(_0x557ee2) {
                        _0x44f996['LoadAndSho' + 'wIcon'](_0x557ee2);
                    }, _0x1d3af3['DoLoad']()), _0x180871;
                }
            },
            {
                'key': 'LoadAndSho' + 'wIcon',
                'value': function _0x9ee9e3(_0x4714e6) {
                    null != this['LoadIcon'](_0x4714e6) && _0x4714e6['OnShow']();
                }
            },
            {
                'key': 'OnClose',
                'value': function _0x28f0af() {
                    var _0x5a6c6b = this['owner'];
                    _0x5a6c6b['active'] = _0x5a6c6b['visible'] = !0x1;
                }
            }
        ]), _0x416c4b;
    }(_0x3ec291);
    _0x4ca895['style'] = 'P103';
    var _0x2c4907 = function(_0x59047f) {
        _inherits2(_0xff8dd3, _0x59047f);
        var _0x1eb93f = _createSuper2(_0xff8dd3);

        function _0xff8dd3() {
            var _0x198346;
            return _classCallCheck2(this, _0xff8dd3), (_0x198346 = _0x1eb93f['apply'](this, arguments), _0x198346['promoList'] = null, _0x198346['itemList'] = [], _0x198346['scroll'] = null, _0x198346['layout'] = null, _0x198346['prefab'] = null, _0x198346['paddingLef' + 't'] = 0x14, _0x198346['paddingRig' + 'ht'] = 0x14, _0x198346['toLeft'] = !0x1, _0x198346['showing'] = []), _0x198346;
        }
        return _createClass2(_0xff8dd3, [{
                'key': 'OnAwake',
                'value': function() {
                    var _0x11cd56 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x2230b7() {
                        var _0x5ce864, _0x1be057, _0xd0ab21, _0x3a9e36, _0x3aacd5, _0x4ca4e0, _0x178cdf, _0x40dd64;
                        return _regenerator['default']['wrap'](function _0x186a82(_0x3e5776) {
                            while (0x1) {
                                switch (_0x3e5776['prev'] = _0x3e5776['next']) {
                                    case 0x0:
                                        if (!(this['scroll'] = this['owner']['getChildBy' + 'Name']('scroll'), this['layout'] = this['scroll']['getChildBy' + 'Name']('layout'), this['prefab'] = this['layout']['getCell'](0x0), TJ['Develop']['Yun']['Promo']['Data']['ReportAwak' + 'e'](_0xff8dd3['style']), this['active'] = !0x1, TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && Laya['Browser']['onIOS'])) {
                                            _0x3e5776['next'] = 0x2;
                                            break;
                                        }
                                        return _0x3e5776['abrupt']('return');
                                    case 0x2:
                                        _0x3e5776['next'] = 0x4;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0xff8dd3['style']);
                                    case 0x4:
                                        _0x5ce864 = _0x3e5776['sent'];
                                        if (null == this['promoList'] && (this['promoList'] = _0x5ce864), this['promoList']['count'] > 0x0) {
                                            TJ['Develop']['Yun']['Promo']['Data']['ReportStar' + 't'](_0xff8dd3['style']), this['layout']['repeatX'] = this['promoList']['count'];
                                            for (_0x1be057 = 0x0; _0x1be057 < this['layout']['cells']['length']; _0x1be057++) {
                                                _0xd0ab21 = this['layout']['getCell'](_0x1be057);
                                                if (_0x1be057 < this['promoList']['count'])
                                                    _0x3a9e36 = _0xd0ab21['getCompone' + 'nt'](_0xd0b4f5), (null != _0x3a9e36 && (_0x3a9e36['onAwake'](), this['itemList']['push'](_0x3a9e36), _0x3a9e36['style'] = _0xff8dd3['style']), _0xd0ab21['active'] = _0xd0ab21['visible'] = !0x0);
                                                else
                                                    _0xd0ab21['active'] = _0xd0ab21['visible'] = !0x1;
                                            }
                                            _0x3aacd5 = this['paddingLef' + 't'] + this['paddingRig' + 'ht'], (_0x3aacd5 += this['prefab']['width'] * this['itemList']['length'] + this['layout']['spaceX'] * (this['itemList']['length'] - 0x1), this['layout']['width'] = _0x3aacd5, this['scroll']['width'] < this['layout']['width'] && (this['scroll']['hScrollBar' + 'Skin'] = '', this['scroll']['hScrollBar']['rollRatio'] = 0x0), this['layout']['width'] = _0x3aacd5), _0x4ca4e0 = _createForOfIteratorHelper2(this['itemList']);
                                            try {
                                                for (_0x4ca4e0['s'](); !(_0x178cdf = _0x4ca4e0['n']())['done'];) {
                                                    _0x40dd64 = _0x178cdf['value'], this['LoadIcon'](_0x40dd64);
                                                }
                                            } catch (_0x1f31f6) {
                                                _0x4ca4e0['e'](_0x1f31f6);
                                            } finally {
                                                _0x4ca4e0['f']();
                                            }
                                            this['active'] = !0x0;
                                        } else
                                            this['owner']['destroy']();
                                    case 0x6:
                                    case 'end':
                                        return _0x3e5776['stop']();
                                }
                            }
                        }, _0x2230b7, this);
                    }));

                    function _0x10084c() {
                        return _0x11cd56['apply'](this, arguments);
                    }
                    return _0x10084c;
                }()
            },
            {
                'key': 'maxLeft',
                'get': function _0x36f473() {
                    return 0x0;
                }
            },
            {
                'key': 'maxRight',
                'get': function _0x135d03() {
                    return this['scroll']['hScrollBar']['max'];
                }
            },
            {
                'key': 'scrollValu' + 'e',
                'get': function _0x1c7eaf() {
                    return null != this['scroll']['hScrollBar'] ? this['scroll']['hScrollBar']['value'] : 0x0;
                },
                'set': function _0x287a99(_0x13cf56) {
                    null != this['scroll']['hScrollBar'] && (this['scroll']['hScrollBar']['value'] = _0x13cf56);
                }
            },
            {
                'key': 'OnUpdate',
                'value': function _0x2b8c6f() {
                    var _0x212af4 = Laya['timer']['delta'] / 0x3e8;
                    this['scroll']['width'] < this['layout']['width'] ? (this['scrollValu' + 'e'] >= this['maxRight'] ? this['toLeft'] = !0x0 : this['scrollValu' + 'e'] <= this['maxLeft'] && (this['toLeft'] = !0x1), this['toLeft'] ? this['scrollValu' + 'e'] -= 0x32 * _0x212af4 : this['scrollValu' + 'e'] += 0x32 * _0x212af4) : this['layout']['x'] = this['maxLeft'], this['CheckShow']();
                }
            },
            {
                'key': 'LoadIcon',
                'value': function _0x5559d3(_0x4943a3) {
                    var _0x493efe = this,
                        _0xb4ddd1 = this['promoList']['Load']();
                    if (null != _0xb4ddd1) {
                        this['promoList']['Unload'](_0x4943a3['data']), _0x4943a3['data'] = _0xb4ddd1, _0x4943a3['onClick_'] = function(_0x2115ed) {
                            _0x493efe['LoadIcon'](_0x2115ed);
                        }, _0x4943a3['DoLoad']();
                        var _0x2a80bf = this['showing']['indexOf'](_0x4943a3);
                        _0x2a80bf >= 0x0 && this['showing']['splice'](_0x2a80bf, 0x1);
                    }
                    return _0xb4ddd1;
                }
            },
            {
                'key': 'CheckShow',
                'value': function _0x5dd56e() {
                    var _0x2da76c = _createForOfIteratorHelper2(this['itemList']),
                        _0xa2f8d0;
                    try {
                        for (_0x2da76c['s'](); !(_0xa2f8d0 = _0x2da76c['n']())['done'];) {
                            var _0xa5aafc = _0xa2f8d0['value'],
                                _0x7efe4b = _0xa5aafc['owner'],
                                _0x5980c7 = Math['abs'](_0x7efe4b['x'] - this['scrollValu' + 'e'] - this['scroll']['width'] / 0x2 + _0x7efe4b['width'] / 0x2 + this['layout']['spaceX']),
                                _0x33bda0 = this['showing']['indexOf'](_0xa5aafc);
                            _0x5980c7 < this['scroll']['width'] / 0x2 ? _0x33bda0 < 0x0 && (this['showing']['push'](_0xa5aafc), _0xa5aafc['OnShow']()) : _0x33bda0 >= 0x0 && this['showing']['splice'](_0x33bda0, 0x1);
                        }
                    } catch (_0x354ed8) {
                        _0x2da76c['e'](_0x354ed8);
                    } finally {
                        _0x2da76c['f']();
                    }
                }
            }
        ]), _0xff8dd3;
    }(_0x3ec291);
    _0x2c4907['style'] = 'P204';
    var _0x58bea2 = function(_0x2ccdd2) {
        _inherits2(_0x3343f4, _0x2ccdd2);
        var _0x5224c2 = _createSuper2(_0x3343f4);

        function _0x3343f4() {
            var _0x352c6b;
            return _classCallCheck2(this, _0x3343f4), (_0x352c6b = _0x5224c2['apply'](this, arguments), _0x352c6b['promoList'] = null, _0x352c6b['itemList'] = [], _0x352c6b['scroll'] = null, _0x352c6b['layout'] = null, _0x352c6b['prefab'] = null, _0x352c6b['paddingTop'] = 0xa, _0x352c6b['paddingBot' + 'tom'] = 0xa, _0x352c6b['move'] = null, _0x352c6b['show'] = null, _0x352c6b['hide'] = null, _0x352c6b['maxX'] = 0x26c, _0x352c6b['line'] = 0x0, _0x352c6b['column'] = 0x0, _0x352c6b['targetX'] = 0x0, _0x352c6b['showing'] = []), _0x352c6b;
        }
        return _createClass2(_0x3343f4, [{
                'key': 'OnAwake',
                'value': function() {
                    var _0x3c4389 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x3156e1() {
                        var _0x3ea100 = this,
                            _0x301102, _0x3e99e2, _0x24db8d, _0x45458d, _0x5b3f7f, _0x586ae0, _0x5b5134, _0x36df78, _0xb0bb2d, _0x47ecb4;
                        return _regenerator['default']['wrap'](function _0x4ed2cb(_0x2b483c) {
                            while (0x1) {
                                switch (_0x2b483c['prev'] = _0x2b483c['next']) {
                                    case 0x0:
                                        this['move'] = this['owner']['getChildBy' + 'Name']('move'), _0x301102 = this['move']['getChildBy' + 'Name']('button'), (this['show'] = _0x301102['getChildBy' + 'Name']('show'), this['hide'] = _0x301102['getChildBy' + 'Name']('hide')), _0x3e99e2 = this['move']['getChildBy' + 'Name']('board'), (this['scroll'] = _0x3e99e2['getChildBy' + 'Name']('scroll'), this['layout'] = this['scroll']['getChildBy' + 'Name']('layout'), this['prefab'] = this['layout']['getCell'](0x0), this['show']['clickHandl' + 'er'] = new Laya['Handler'](null, function() {
                                            _0x3ea100['Show']();
                                        }), this['hide']['clickHandl' + 'er'] = new Laya['Handler'](null, function() {
                                            _0x3ea100['Hide']();
                                        })), _0x24db8d = this['scroll']['width'] - this['paddingTop'] - this['paddingBot' + 'tom'];
                                        for (; _0x24db8d >= this['prefab']['width'];) {
                                            _0x24db8d = _0x24db8d - this['prefab']['width'] - this['layout']['spaceX'], this['column']++;
                                        }
                                        if (!(TJ['Develop']['Yun']['Promo']['Data']['ReportAwak' + 'e'](_0x3343f4['style']), this['show']['parent']['scaleX'] < 0x0 && (this['maxX'] = -this['maxX']), TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'])) {
                                            _0x2b483c['next'] = 0x9;
                                            break;
                                        }
                                        return _0x2b483c['abrupt']('return', Laya['Browser']['onIOS'] ? void(this['active'] = !0x1) : void 0x0);
                                    case 0x9:
                                        if (!(this['active'] = !0x1, TJ['API']['AppInfo']['Channel']() != TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] || !Laya['Browser']['onIOS'])) {
                                            _0x2b483c['next'] = 0x19;
                                            break;
                                        }
                                        _0x2b483c['next'] = 0xc;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0x3343f4['style']);
                                    case 0xc:
                                        this['promoList'] = _0x2b483c['sent'];
                                        if (!(this['promoList']['count'] > 0x0)) {
                                            _0x2b483c['next'] = 0x18;
                                            break;
                                        }
                                        TJ['Develop']['Yun']['Promo']['Data']['ReportStar' + 't'](_0x3343f4['style']), this['line'] = Math['ceil'](this['promoList']['count'] / this['column']), this['layout']['repeatX'] = this['column'], this['layout']['repeatY'] = this['line'];
                                        for (_0x45458d = 0x0; _0x45458d < this['layout']['cells']['length']; _0x45458d++) {
                                            _0x5b3f7f = this['layout']['getCell'](_0x45458d);
                                            if (_0x45458d < this['promoList']['count'])
                                                _0x586ae0 = _0x5b3f7f['getCompone' + 'nt'](_0xd0b4f5), (null != _0x586ae0 && (_0x586ae0['onAwake'](), this['itemList']['push'](_0x586ae0), _0x586ae0['style'] = _0x3343f4['style']), _0x5b3f7f['active'] = _0x5b3f7f['visible'] = !0x0);
                                            else
                                                _0x5b3f7f['active'] = _0x5b3f7f['visible'] = !0x1;
                                        }
                                        this['line'] = Math['ceil'](this['itemList']['length'] / this['column']), _0x5b5134 = this['paddingTop'] + this['paddingBot' + 'tom'], (_0x5b5134 += this['prefab']['height'] * this['line'] + this['layout']['spaceY'] * (this['line'] - 0x1), this['layout']['height'] = _0x5b5134, this['scroll']['height'] < this['layout']['height'] && (this['scroll']['vScrollBar' + 'Skin'] = '', this['scroll']['vScrollBar']['rollRatio'] = 0x0)), _0x36df78 = _createForOfIteratorHelper2(this['itemList']);
                                        try {
                                            for (_0x36df78['s'](); !(_0xb0bb2d = _0x36df78['n']())['done'];) {
                                                _0x47ecb4 = _0xb0bb2d['value'], this['LoadIcon'](_0x47ecb4);
                                            }
                                        } catch (_0xf76af) {
                                            _0x36df78['e'](_0xf76af);
                                        } finally {
                                            _0x36df78['f']();
                                        }
                                        this['active'] = !0x0, _0x2b483c['next'] = 0x19;
                                        break;
                                    case 0x18:
                                        this['owner']['destroy']();
                                    case 0x19:
                                    case 'end':
                                        return _0x2b483c['stop']();
                                }
                            }
                        }, _0x3156e1, this);
                    }));

                    function _0x47f013() {
                        return _0x3c4389['apply'](this, arguments);
                    }
                    return _0x47f013;
                }()
            },
            {
                'key': 'scrollValu' + 'e',
                'get': function _0x36b3ee() {
                    return null != this['scroll']['vScrollBar'] ? this['scroll']['vScrollBar']['value'] : 0x0;
                },
                'set': function _0x55c3e9(_0x1e07c2) {
                    null != this['scroll']['vScrollBar'] && (this['scroll']['vScrollBar']['value'] = _0x1e07c2);
                }
            },
            {
                'key': 'LoadIcon',
                'value': function _0x2bb508(_0x2ccd4a) {
                    var _0x45b096 = this,
                        _0x4efbf4 = this['promoList']['Load']();
                    return null != _0x4efbf4 && (this['promoList']['Unload'](_0x2ccd4a['data']), _0x2ccd4a['data'] = _0x4efbf4, _0x2ccd4a['onClick_'] = function(_0x4f9056) {
                        _0x45b096['LoadAndSho' + 'wIcon'](_0x4f9056);
                    }, _0x2ccd4a['DoLoad']()), _0x4efbf4;
                }
            },
            {
                'key': 'LoadAndSho' + 'wIcon',
                'value': function _0x3e4ea3(_0x2c4bff) {
                    null != this['LoadIcon'](_0x2c4bff) && _0x2c4bff['OnShow']();
                }
            },
            {
                'key': 'Show',
                'value': function _0x308f4c() {
                    if (TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt']) {
                        var _0x20c3b7 = new TJ['API']['Promo']['Param']();
                        return _0x20c3b7['extraData'] = {
                            'TJ_App': TJ['API']['AppInfo']['AppGuid']()
                        }, void TJ['API']['Promo']['Pop'](_0x20c3b7);
                    }
                    this['targetX'] = this['maxX'], this['show']['active'] = this['show']['visible'] = !0x1, this['hide']['active'] = this['hide']['visible'] = !0x0, this['scrollValu' + 'e'] = 0x0;
                }
            },
            {
                'key': 'Hide',
                'value': function _0x2bea3b() {
                    this['targetX'] = 0x0, this['showing'] = [];
                }
            },
            {
                'key': 'OnUpdate',
                'value': function _0x5eead3() {
                    var _0x4aa39d = this,
                        _0x2da469 = Laya['timer']['delta'] / 0x3e8;
                    if (this['move']['centerX'] != this['targetX']) {
                        var _0x44d9c8 = this['targetX'] - this['move']['centerX'],
                            _0x2830ae = 0xbb8 * _0x2da469;
                        _0x44d9c8 = _0x44d9c8 > 0x0 ? Math['min'](this['move']['centerX'] + _0x2830ae, this['targetX']) : Math['max'](this['move']['centerX'] - _0x2830ae, this['targetX']), this['move']['centerX'] = _0x44d9c8, 0x0 == this['move']['centerX'] && (this['show']['active'] = this['show']['visible'] = !0x0, this['hide']['active'] = this['hide']['visible'] = !0x1, window['setTimeout'](_asyncToGenerator2(_regenerator['default']['mark'](function _0x449071() {
                            var _0x2381bb, _0x2441db, _0x4eab64;
                            return _regenerator['default']['wrap'](function _0x2a751a(_0x43bd23) {
                                while (0x1) {
                                    switch (_0x43bd23['prev'] = _0x43bd23['next']) {
                                        case 0x0:
                                            _0x43bd23['next'] = 0x2;
                                            return TJ['Develop']['Yun']['Promo']['List']['Get'](_0x3343f4['style']);
                                        case 0x2:
                                            _0x4aa39d['promoList'] = _0x43bd23['sent'], _0x2381bb = _createForOfIteratorHelper2(_0x4aa39d['itemList']);
                                            try {
                                                for (_0x2381bb['s'](); !(_0x2441db = _0x2381bb['n']())['done'];) {
                                                    _0x4eab64 = _0x2441db['value'], _0x4aa39d['LoadIcon'](_0x4eab64);
                                                }
                                            } catch (_0x58c4e1) {
                                                _0x2381bb['e'](_0x58c4e1);
                                            } finally {
                                                _0x2381bb['f']();
                                            }
                                        case 0x5:
                                        case 'end':
                                            return _0x43bd23['stop']();
                                    }
                                }
                            }, _0x449071);
                        })), 0x0));
                    } else
                        this['move']['centerX'] == this['maxX'] && this['CheckShow']();
                }
            },
            {
                'key': 'CheckShow',
                'value': function _0x290912() {
                    var _0x585054 = _createForOfIteratorHelper2(this['itemList']),
                        _0x5ee92b;
                    try {
                        for (_0x585054['s'](); !(_0x5ee92b = _0x585054['n']())['done'];) {
                            var _0x3896b0 = _0x5ee92b['value'],
                                _0x30af42 = this['showing']['indexOf'](_0x3896b0),
                                _0x4ad920 = _0x3896b0['owner'];
                            Math['abs'](-_0x4ad920['y'] - this['paddingTop'] - this['prefab']['height'] / 0x2 + this['scrollValu' + 'e'] + this['scroll']['height'] / 0x2) < this['scroll']['height'] / 0x2 ? _0x30af42 < 0x0 && (this['showing']['push'](_0x3896b0), _0x3896b0['OnShow']()) : _0x30af42 >= 0x0 && this['showing']['splice'](_0x30af42, 0x1);
                        }
                    } catch (_0x53fe51) {
                        _0x585054['e'](_0x53fe51);
                    } finally {
                        _0x585054['f']();
                    }
                }
            }
        ]), _0x3343f4;
    }(_0x3ec291);
    _0x58bea2['style'] = 'P205';
    var _0x4f9e6a = function(_0x365de5) {
        _inherits2(_0x4931d2, _0x365de5);
        var _0x2420de = _createSuper2(_0x4931d2);

        function _0x4931d2() {
            var _0x47b7ce;
            return _classCallCheck2(this, _0x4931d2), (_0x47b7ce = _0x2420de['apply'](this, arguments), _0x47b7ce['promoList'] = null, _0x47b7ce['itemList'] = [], _0x47b7ce['layout'] = null, _0x47b7ce['showing'] = []), _0x47b7ce;
        }
        return _createClass2(_0x4931d2, [{
                'key': 'OnAwake',
                'value': function() {
                    var _0xe1f6d0 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x56ccb8() {
                        var _0x369579 = this,
                            _0x379e06, _0x3103bc, _0x1c8ef6, _0x4e5009, _0x27aed6, _0x12c0c0, _0x1aa98e, _0x341d0e;
                        return _regenerator['default']['wrap'](function _0x24cbbb(_0x39cfe9) {
                            while (0x1) {
                                switch (_0x39cfe9['prev'] = _0x39cfe9['next']) {
                                    case 0x0:
                                        if (!(this['scrollView'] = this['owner']['getChildBy' + 'Name']('scroll'), this['layout'] = this['scrollView']['getChildBy' + 'Name']('layout'), this['scrollView']['vScrollBar' + 'Skin'] = '', this['owner']['getChildBy' + 'Name']('close')['clickHandl' + 'er'] = new Laya['Handler'](null, function() {
                                                _0x369579['OnClose']();
                                            }), TJ['Develop']['Yun']['Promo']['Data']['ReportAwak' + 'e'](_0x4931d2['style']), this['active'] = !0x1, TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && Laya['Browser']['onIOS'])) {
                                            _0x39cfe9['next'] = 0x2;
                                            break;
                                        }
                                        return _0x39cfe9['abrupt']('return');
                                    case 0x2:
                                        _0x39cfe9['next'] = 0x4;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0x4931d2['style']);
                                    case 0x4:
                                        _0x379e06 = _0x39cfe9['sent'];
                                        if (null == this['promoList'] && (this['promoList'] = _0x379e06), this['promoList']['count'] > 0x0) {
                                            TJ['Develop']['Yun']['Promo']['Data']['ReportStar' + 't'](_0x4931d2['style']), this['layout']['repeatY'] = this['promoList']['count'], _0x3103bc = 0x0;
                                            for (_0x1c8ef6 = 0x0; _0x1c8ef6 < this['layout']['cells']['length']; _0x1c8ef6++) {
                                                _0x4e5009 = this['layout']['getCell'](_0x1c8ef6);
                                                if (_0x1c8ef6 < this['promoList']['count'])
                                                    _0x27aed6 = _0x4e5009['getCompone' + 'nt'](_0xd0b4f5), (null != _0x27aed6 && (_0x27aed6['onAwake'](), this['itemList']['push'](_0x27aed6), _0x27aed6['style'] = _0x4931d2['style']), _0x3ec291['SetActive'](_0x4e5009, !0x0));
                                                else
                                                    _0x3ec291['SetActive'](_0x4e5009, !0x1);
                                                _0x1c8ef6 > 0x0 && (_0x3103bc += this['layout']['spaceY']), _0x3103bc += _0x4e5009['height'];
                                            }
                                            this['layout']['height'] = _0x3103bc, _0x12c0c0 = _createForOfIteratorHelper2(this['itemList']);
                                            try {
                                                for (_0x12c0c0['s'](); !(_0x1aa98e = _0x12c0c0['n']())['done'];) {
                                                    _0x341d0e = _0x1aa98e['value'], this['LoadIcon'](_0x341d0e);
                                                }
                                            } catch (_0x25ba7b) {
                                                _0x12c0c0['e'](_0x25ba7b);
                                            } finally {
                                                _0x12c0c0['f']();
                                            }
                                            this['active'] = !0x0;
                                        } else
                                            this['owner']['destroy']();
                                    case 0x6:
                                    case 'end':
                                        return _0x39cfe9['stop']();
                                }
                            }
                        }, _0x56ccb8, this);
                    }));

                    function _0xaa57b1() {
                        return _0xe1f6d0['apply'](this, arguments);
                    }
                    return _0xaa57b1;
                }()
            },
            {
                'key': 'OnEnable',
                'value': function _0x5e8399() {
                    this['scrollValu' + 'e'] = 0x0;
                }
            },
            {
                'key': 'OnDisable',
                'value': function() {
                    var _0x2d2a52 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x87c215() {
                        var _0x18c12b, _0x1101fa, _0x2b9113;
                        return _regenerator['default']['wrap'](function _0x1a6a88(_0x14997) {
                            while (0x1) {
                                switch (_0x14997['prev'] = _0x14997['next']) {
                                    case 0x0:
                                        _0x14997['next'] = 0x2;
                                        return TJ['Develop']['Yun']['Promo']['List']['Get'](_0x4931d2['style']);
                                    case 0x2:
                                        this['promoList'] = _0x14997['sent'], _0x18c12b = _createForOfIteratorHelper2(this['itemList']);
                                        try {
                                            for (_0x18c12b['s'](); !(_0x1101fa = _0x18c12b['n']())['done'];) {
                                                _0x2b9113 = _0x1101fa['value'], this['LoadIcon'](_0x2b9113);
                                            }
                                        } catch (_0x5db2d8) {
                                            _0x18c12b['e'](_0x5db2d8);
                                        } finally {
                                            _0x18c12b['f']();
                                        }
                                    case 0x5:
                                    case 'end':
                                        return _0x14997['stop']();
                                }
                            }
                        }, _0x87c215, this);
                    }));

                    function _0x525c56() {
                        return _0x2d2a52['apply'](this, arguments);
                    }
                    return _0x525c56;
                }()
            },
            {
                'key': 'OnUpdate',
                'value': function _0x5318e9() {
                    this['CheckShow']();
                }
            },
            {
                'key': 'LoadIcon',
                'value': function _0x415b1f(_0x2329ed) {
                    var _0x3b4466 = this,
                        _0x32648c = this['promoList']['Load']();
                    if (null != _0x32648c) {
                        this['promoList']['Unload'](_0x2329ed['data']), _0x2329ed['data'] = _0x32648c, _0x2329ed['onClick_'] = function(_0x10c7a5) {
                            _0x3b4466['LoadIcon'](_0x10c7a5);
                        }, _0x2329ed['DoLoad']();
                        var _0x9bcd28 = this['showing']['indexOf'](_0x2329ed);
                        _0x9bcd28 >= 0x0 && this['showing']['splice'](_0x9bcd28, 0x1);
                    }
                    return _0x32648c;
                }
            },
            {
                'key': 'scrollValu' + 'e',
                'get': function _0x34d8f6() {
                    return null != this['scrollView']['vScrollBar'] ? this['scrollView']['vScrollBar']['value'] : 0x0;
                },
                'set': function _0x384305(_0x4ce097) {
                    null != this['scrollView']['vScrollBar'] && (this['scrollView']['vScrollBar']['value'] = _0x4ce097);
                }
            },
            {
                'key': 'CheckShow',
                'value': function _0x4ffbe3() {
                    var _0x30d64b = _createForOfIteratorHelper2(this['itemList']),
                        _0xdb4eea;
                    try {
                        for (_0x30d64b['s'](); !(_0xdb4eea = _0x30d64b['n']())['done'];) {
                            var _0x344c6e = _0xdb4eea['value'],
                                _0xe6556e = _0x344c6e['owner'],
                                _0x30c1f1 = Math['abs'](_0xe6556e['y'] - this['scrollValu' + 'e'] - this['scrollView']['height'] / 0x2 + _0xe6556e['height'] / 0x2 + this['layout']['spaceY']),
                                _0x5d5317 = this['showing']['indexOf'](_0x344c6e);
                            _0x30c1f1 < this['scrollView']['height'] / 0x2 ? _0x5d5317 < 0x0 && (this['showing']['push'](_0x344c6e), _0x344c6e['OnShow']()) : _0x5d5317 >= 0x0 && this['showing']['splice'](_0x5d5317, 0x1);
                        }
                    } catch (_0x3f5602) {
                        _0x30d64b['e'](_0x3f5602);
                    } finally {
                        _0x30d64b['f']();
                    }
                }
            },
            {
                'key': 'OnClose',
                'value': function _0x4dbf48() {
                    var _0xf9cfa2 = this['owner'];
                    _0xf9cfa2['active'] = _0xf9cfa2['visible'] = !0x1;
                }
            }
        ]), _0x4931d2;
    }(_0x3ec291);
    _0x4f9e6a['style'] = 'P106';
    var _0x51d72d = function(_0x27532c) {
            _inherits2(_0x47add2, _0x27532c);
            var _0x5a8ea7 = _createSuper2(_0x47add2);

            function _0x47add2() {
                var _0x518ce4;
                return _classCallCheck2(this, _0x47add2), (_0x518ce4 = _0x5a8ea7['apply'](this, arguments), _0x518ce4['defaultNod' + 'e'] = null, _0x518ce4['nativetNod' + 'e'] = null, _0x518ce4['icon'] = null, _0x518ce4['title'] = null, _0x518ce4['desc'] = null, _0x518ce4['contant'] = null, _0x518ce4['WatchAD'] = null), _0x518ce4;
            }
            return _createClass2(_0x47add2, [{
                    'key': 'onAwake',
                    'value': function _0xf39278() {
                        this['defaultNod' + 'e'] = this['owner']['getChildBy' + 'Name']('defaultNod' + 'e'), this['nativetNod' + 'e'] = this['owner']['getChildBy' + 'Name']('nativeNode'), this['icon'] = this['nativetNod' + 'e']['getChildBy' + 'Name']('Icon'), this['title'] = this['nativetNod' + 'e']['getChildBy' + 'Name']('Title'), this['desc'] = this['nativetNod' + 'e']['getChildBy' + 'Name']('Des'), this['WatchAD'] = this['owner']['getChildBy' + 'Name']('WatchAD'), this['WatchAD'] && this['WatchAD']['on'](Laya['Event']['CLICK'], this, this['Click']), this['nativetNod' + 'e']['on'](Laya['Event']['CLICK'], this, this['Click']), this['owner']['visible'] = !0x1;
                    }
                },
                {
                    'key': 'Show',
                    'value': function _0x367155() {
                        var _0x5de458 = new TJ['API']['AdService']['Param']();
                        this['nativeAd'] = TJ['API']['AdService']['LoadNative'](_0x5de458), null != this['nativeAd'] ? (this['owner']['visible'] = !0x0, this['nativeAd'] && (console['log']('this.nativ' + 'eAd\x20=\x20', this['nativeAd']), this['nativeAd']['OnShow'](), this['icon']['skin'] = this['nativeAd']['iconUrl'], this['title']['text'] = this['nativeAd']['title'], this['desc']['text'] = this['nativeAd']['desc'])) : this['owner']['visible'] = !0x1;
                    }
                },
                {
                    'key': 'Click',
                    'value': function _0x386a94() {
                        null != this['nativeAd'] && this['nativeAd']['OnClick']();
                    }
                }
            ]), _0x47add2;
        }(Laya['Script']),
        _0x1c7f6f;
    ! function(_0x2f51dc) {
        _0x2f51dc['preloadSte' + 'p'] = 'preloadSte' + 'p', _0x2f51dc['preloadCpl'] = 'preloadCpl', _0x2f51dc['pause'] = 'pause', _0x2f51dc['energyTick'] = 'energyTick', _0x2f51dc['showGRVTim' + 'e'] = 'showGRVTim' + 'e', _0x2f51dc['hideGRVTim' + 'e'] = 'hideGRVTim' + 'e', _0x2f51dc['debugExeCm' + 'd'] = 'debugExeCm' + 'd', _0x2f51dc['debugBtn1'] = 'debugBtn1', _0x2f51dc['debugBtn2'] = 'debugBtn2', _0x2f51dc['debugBtn3'] = 'debugBtn3', _0x2f51dc['debugBtn4'] = 'debugBtn4', _0x2f51dc['save'] = 'save', _0x2f51dc['renderNext'] = 'renderNext', _0x2f51dc['changeSkin'] = 'changeSkin';
    }(_0x1c7f6f || (_0x1c7f6f = {}));
    var _0x3aa0a2 = function() {
        function _0x3a9ba9() {
            _classCallCheck2(this, _0x3a9ba9);
        }
        return _createClass2(_0x3a9ba9, null, [{
                'key': 'lang',
                'get': function _0x2cbd10() {
                    if (!_0x3a9ba9['_lang'] && (_0x3a9ba9['_lang'] = 'cn', navigator)) {
                        var _0x220187 = navigator['language'];
                        'zh-tw' == _0x220187 || 'zh-hk' == _0x220187 ? _0x3a9ba9['_lang'] = 'td' : _0x220187['indexOf']('en') > 0x0 && (_0x3a9ba9['_lang'] = 'en');
                    }
                    return _0x3a9ba9['_lang'];
                }
            },
            {
                'key': 'isSubPkg',
                'get': function _0x302a32() {
                    return TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && _0x3a9ba9['subPkgInfo']['length'] > 0x0;
                }
            },
            {
                'key': 'banPromo',
                'get': function _0x22c76f() {
                    return TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] || TJ['Engine']['RuntimeInf' + 'o']['platform'] == TJ['Define']['Platform']['Android'];
                }
            },
            {
                'key': 'onTT',
                'get': function _0x31363f() {
                    return TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'];
                }
            },
            {
                'key': 'onWx',
                'get': function _0x4ccd22() {
                    return TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] || TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['SQ_AppRt'];
                }
            },
            {
                'key': 'getSoundPa' + 'th',
                'value': function _0x35103b(_0xdd3910, _0x4f535e) {
                    var _0x3331f9;
                    return _0x3331f9 = 0x1 == _0x4f535e && TJ['Engine']['RuntimeInf' + 'o']['platform'] == TJ['Define']['Platform']['Android'] ? '.wav' : '.mp3', this['debug'] && (_0x3331f9 = '.mp3'), _0x3a9ba9['_soundsPat' + 'h'] + _0xdd3910 + _0x3331f9;
                }
            },
            {
                'key': 'preloadLis' + 't',
                'get': function _0x387ade() {
                    if (!this['_preloadLi' + 'stEntire']) {
                        this['_preloadLi' + 'stEntire'] = !0x0;
                        for (var _0x2469a9 = 0x1; _0x2469a9 <= 0xd; _0x2469a9++) {
                            this['_preloadLi' + 'st']['push'](('res3d/Stac' + 'k')['concat'](_0x2469a9, '.lh')), this['_preloadLi' + 'st']['push'](('res3d/Piec' + 'e')['concat'](_0x2469a9, '.lh'));
                        }
                    }
                    return this['_preloadLi' + 'st'];
                }
            }
        ]), _0x3a9ba9;
    }();
    _0x3aa0a2['debug'] = !0x1, _0x3aa0a2['version'] = '', _0x3aa0a2['showGRV'] = !0x1, _0x3aa0a2['subPkgInfo'] = [], _0x3aa0a2['_soundsPat' + 'h'] = 'res3d/soun' + 'ds/', _0x3aa0a2['playerLoca' + 'lKeys'] = {
        'gameId': 0x12d687,
        'version': 0x1,
        'sound': 0x1,
        'signTimes': 0x0,
        'lastSignTs': 0x0,
        'energy': function _0x10e89d() {
            return _0x3aa0a2['maxEnergy'];
        },
        'energyTs': '__ts__',
        'lv': 0x0,
        'exp': 0x0,
        'best': 0x0,
        'skinId': 0x1,
        'skinList': {
            0x1: -0x1
        },
        'guide': 0x1,
        'lastDay': 0x1,
        'todayshow': 0x0
    }, _0x3aa0a2['maxEnergy'] = 0x0, _0x3aa0a2['recoverEne' + 'rgyTs'] = 0x0, _0x3aa0a2['startScene'] = {
        'path': '',
        'nodeConf': ['Game']
    }, _0x3aa0a2['_preloadLi' + 'st'] = [
        'res3d/Fram' + 'e.lh',
        'res3d/Quad' + '.lh',
        'res3d/Rewa' + 'rd.lh',
        'res3d/Smok' + 'e.lh'
    ], _0x3aa0a2['_preloadLi' + 'stEntire'] = !0x1, _0x3aa0a2['shareTopic' + 's'] = [
        '西瓜拼拼乐',
        '番茄小游戏',
        '抖音小游戏'
    ];
    var _0x4bb781 = function _0x547330(_0xe20ff8) {
            _classCallCheck2(this, _0x547330), (this['map'] = {}, this['_file'] = _0xe20ff8);
        },
        _0x35167b = {
            'LangConf': new _0x4bb781('lang'),
            'SignConf': new _0x4bb781('sign'),
            'SkinConf': new _0x4bb781('skin')
        },
        _0x4a6d92 = function() {
            function _0x15efad() {
                _classCallCheck2(this, _0x15efad);
            }
            return _createClass2(_0x15efad, null, [{
                    'key': 'calcBorder',
                    'value': function _0x3f3eb0(_0x906f97) {
                        var _0x5ebf18 = Laya['Browser']['width'],
                            _0x454d81 = Laya['Browser']['height'],
                            _0x5caec9 = _0x906f97['orthograph' + 'icVertical' + 'Size'],
                            _0x5db467 = _0x5ebf18 / _0x454d81 * _0x5caec9;
                        return {
                            'w': _0x5db467,
                            'h': _0x5caec9,
                            'hw': 0.5 * _0x5db467,
                            'hh': 0.5 * _0x5caec9
                        };
                    }
                },
                {
                    'key': 'randomInRa' + 'nge_i',
                    'value': function _0x433b0e(_0x505cbe, _0x40053c) {
                        var _0x36df15 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : null,
                            _0x49ec2c;
                        if (_0x505cbe == _0x40053c)
                            _0x49ec2c = _0x505cbe;
                        else {
                            if (!(_0x40053c > _0x505cbe))
                                throw 'x\x20>\x20y';
                            _0x49ec2c = ((_0x40053c - _0x505cbe) * (null == _0x36df15 ? Math['random']() : _0x36df15) + _0x505cbe)['toFixed']();
                        }
                        return Number(_0x49ec2c);
                    }
                },
                {
                    'key': 'near',
                    'value': function _0x5079d1(_0x510505, _0x20edfa) {
                        return Math['abs'](_0x510505 - _0x20edfa) < _0x15efad['lim'];
                    }
                },
                {
                    'key': 'randomInRa' + 'nge_f',
                    'value': function _0x46d665(_0x5e244a, _0x4a2e75) {
                        var _0x3c7f97 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : null,
                            _0x33d653, _0x7e23dc = _0x4a2e75 - _0x5e244a;
                        if (_0x7e23dc < 0x0)
                            throw 'x\x20>\x20y';
                        return _0x33d653 = _0x7e23dc < _0x15efad['lim'] ? _0x5e244a : _0x7e23dc * (null == _0x3c7f97 ? Math['random']() : _0x3c7f97) + _0x5e244a, Number(_0x33d653);
                    }
                },
                {
                    'key': 'setVec2',
                    'value': function _0x21cc93(_0x518631, _0x518b5b, _0x2b29b8, _0x2bc6cb) {
                        var _0x2ddce6 = _0x518631[_0x518b5b];
                        _0x2ddce6['setValue'](null != _0x2b29b8 ? _0x2b29b8 : _0x2ddce6['x'], null != _0x2bc6cb ? _0x2bc6cb : _0x2ddce6['y']), _0x518631[_0x518b5b] = _0x2ddce6;
                    }
                },
                {
                    'key': 'setVec3',
                    'value': function _0x196ff2(_0x41fecd, _0xd30fc0, _0x517ba9, _0x3a209e, _0x1cab1f) {
                        var _0x34f061 = _0x41fecd[_0xd30fc0];
                        _0x34f061['setValue'](null != _0x517ba9 ? _0x517ba9 : _0x34f061['x'], null != _0x3a209e ? _0x3a209e : _0x34f061['y'], null != _0x1cab1f ? _0x1cab1f : _0x34f061['z']), _0x41fecd[_0xd30fc0] = _0x34f061;
                    }
                },
                {
                    'key': 'setVec4',
                    'value': function _0xa08d3b(_0x25cb14, _0x4b3c2b, _0x32b160, _0x3087a5, _0x454633, _0x180f98) {
                        var _0x6d35e0 = _0x25cb14[_0x4b3c2b];
                        _0x6d35e0['setValue'](null != _0x32b160 ? _0x32b160 : _0x6d35e0['x'], null != _0x3087a5 ? _0x3087a5 : _0x6d35e0['y'], null != _0x454633 ? _0x454633 : _0x6d35e0['z'], null != _0x180f98 ? _0x180f98 : _0x6d35e0['w']), _0x25cb14[_0x4b3c2b] = _0x6d35e0;
                    }
                },
                {
                    'key': 'setQuat',
                    'value': function _0x4ccf44(_0x1dff9b, _0x296eeb, _0x2784aa, _0x3cf66c, _0x4de9d3, _0x2d8379) {
                        var _0x8779a3 = _0x1dff9b[_0x296eeb];
                        null != _0x2784aa && (_0x8779a3['x'] = _0x2784aa), null != _0x3cf66c && (_0x8779a3['y'] = _0x3cf66c), null != _0x4de9d3 && (_0x8779a3['z'] = _0x4de9d3), null != _0x2d8379 && (_0x8779a3['w'] = _0x2d8379), _0x1dff9b[_0x296eeb] = _0x8779a3;
                    }
                },
                {
                    'key': 'clamp',
                    'value': function _0x41df8b(_0xbcb04c, _0x546ca3, _0x1b82d8) {
                        var _0xda170d;
                        return _0xda170d = _0xbcb04c < _0x546ca3 ? _0x546ca3 : _0xbcb04c > _0x1b82d8 ? _0x1b82d8 : _0xbcb04c;
                    }
                },
                {
                    'key': 'shakeByFac' + 'tor',
                    'value': function _0x2b6aeb(_0x101d97, _0x1b86d0) {
                        var _0x4fb5c8 = 0x0,
                            _0x42bc76 = _0x101d97,
                            _0xe5b8de = Math['floor'](_0x42bc76);
                        _0x4fb5c8 += _0xe5b8de;
                        for (var _0x347bcb = 0x1; _0x347bcb < _0x1b86d0; _0x347bcb++) {
                            _0x42bc76 = 0xa * (_0x42bc76 - _0xe5b8de), _0x4fb5c8 += _0xe5b8de = Math['floor'](_0x42bc76);
                        }
                        return 0x0 == (0x1 & _0x4fb5c8) ? 0x1 : -0x1;
                    }
                },
                {
                    'key': 'rgb2hsv_ar' + 'r',
                    'value': function _0x3fa4a2(_0x4b395a, _0x3d8ed0) {
                        _0x15efad['rgb2hsv'](_0x4b395a[0x0], _0x4b395a[0x1], _0x4b395a[0x2], _0x3d8ed0);
                    }
                },
                {
                    'key': 'rgb2hsv',
                    'value': function _0xb7da27(_0x44fb53, _0x559621, _0x5ef6ae, _0x544399) {
                        var _0x5c6c9e, _0x324942, _0x3dd8ff, _0x54e35f = Math['max'](_0x44fb53, _0x559621, _0x5ef6ae),
                            _0x2d6aed = Math['min'](_0x44fb53, _0x559621, _0x5ef6ae);
                        _0x5c6c9e = _0x54e35f == _0x2d6aed ? _0x559621 : _0x15efad['near'](_0x44fb53, _0x54e35f) ? (_0x559621 - _0x5ef6ae) / (_0x54e35f - _0x2d6aed) : _0x15efad['near'](_0x559621, _0x54e35f) ? 0x2 + (_0x5ef6ae - _0x44fb53) / (_0x54e35f - _0x2d6aed) : 0x4 + (_0x44fb53 - _0x559621) / (_0x54e35f - _0x2d6aed), (_0x5c6c9e *= 0x3c) < 0x0 && (_0x5c6c9e += 0x168), _0x5c6c9e /= 0x168, _0x324942 = (_0x54e35f - _0x2d6aed) / _0x54e35f, _0x3dd8ff = _0x54e35f, _0x544399['h'] = _0x5c6c9e, _0x544399['s'] = _0x324942, _0x544399['v'] = _0x3dd8ff;
                    }
                },
                {
                    'key': 'hsv2rgb',
                    'value': function _0x4584db(_0x387f7c, _0x4ca083) {
                        var _0x5eae76, _0x39d6c4, _0x176af9, _0x1497b1 = _0x387f7c['h'],
                            _0x3e93fb = _0x387f7c['s'],
                            _0x2e73b7 = _0x387f7c['v'];
                        if (0x0 == _0x3e93fb)
                            _0x5eae76 = _0x39d6c4 = _0x176af9 = _0x2e73b7;
                        else {
                            _0x1497b1 *= 0x6;
                            var _0x5c773c = Math['floor'](_0x1497b1),
                                _0x153472 = _0x1497b1 - _0x5c773c,
                                _0x44612a = _0x2e73b7 * (0x1 - _0x3e93fb),
                                _0x3d5430 = _0x2e73b7 * (0x1 - _0x3e93fb * _0x153472),
                                _0x23611b = _0x2e73b7 * (0x1 - _0x3e93fb * (0x1 - _0x153472));
                            switch (_0x5c773c) {
                                case 0x0:
                                    _0x5eae76 = _0x2e73b7, _0x39d6c4 = _0x23611b, _0x176af9 = _0x44612a;
                                    break;
                                case 0x1:
                                    _0x5eae76 = _0x3d5430, _0x39d6c4 = _0x2e73b7, _0x176af9 = _0x44612a;
                                    break;
                                case 0x2:
                                    _0x5eae76 = _0x44612a, _0x39d6c4 = _0x2e73b7, _0x176af9 = _0x23611b;
                                    break;
                                case 0x3:
                                    _0x5eae76 = _0x44612a, _0x39d6c4 = _0x3d5430, _0x176af9 = _0x2e73b7;
                                    break;
                                case 0x4:
                                    _0x5eae76 = _0x23611b, _0x39d6c4 = _0x44612a, _0x176af9 = _0x2e73b7;
                                    break;
                                case 0x5:
                                    _0x5eae76 = _0x2e73b7, _0x39d6c4 = _0x44612a, _0x176af9 = _0x3d5430;
                                    break;
                                default:
                                    _0x5eae76 = 0x1, _0x39d6c4 = 0x1, _0x176af9 = 0x1, console['error']('hsv\x20transf' + 'er\x20error!');
                            }
                        }
                        _0x4ca083[0x0] = _0x5eae76, _0x4ca083[0x1] = _0x39d6c4, _0x4ca083[0x2] = _0x176af9;
                    }
                },
                {
                    'key': 'getFixedRa' + 'ndom',
                    'value': function _0x52df95(_0x929e13) {
                        var _0x2defab = _0x929e13,
                            _0x34892a = 0x3ade68b1,
                            _0x1bb664 = 0xffffffff;
                        return function() {
                            var _0x271177 = ((_0x34892a = 0x9069 * (0xffff & _0x34892a) + (_0x34892a >> 0x10) & _0x1bb664) << 0x10) + (_0x2defab = 0x4650 * (0xffff & _0x2defab) + (_0x2defab >> 0x10) & _0x1bb664) & _0x1bb664;
                            return parseFloat(((_0x271177 /= 0x100000000) + 0.5)['toFixed'](0x2));
                        };
                    }
                },
                {
                    'key': 'breakMS',
                    'value': function _0x34d13e(_0x40089f) {
                        return _0x15efad['breakS'](Math['round'](_0x40089f / 0x3e8));
                    }
                },
                {
                    'key': 'breakS',
                    'value': function _0x99d1e4(_0x2ed1f3) {
                        var _0x2a3fe4 = Math['floor'](_0x2ed1f3 / 0x3c);
                        return _0x2ed1f3 -= 0x3c * _0x2a3fe4, '' ['concat'](('0' + _0x2a3fe4)['slice'](-0x2), ':')['concat'](('0' + _0x2ed1f3)['slice'](-0x2));
                    }
                },
                {
                    'key': 'pieMask',
                    'value': function _0x2bae00(_0x2e06e2, _0x147101, _0x135617, _0x276c84) {
                        _0x147101['graphics']['clear']();
                        var _0x48c2d7 = 0.5 * _0x2e06e2['width'],
                            _0xc56172 = 0.5 * _0x2e06e2['height'],
                            _0x4b5325 = _0x48c2d7 > _0xc56172 ? _0xc56172 : _0x48c2d7;
                        _0x147101['graphics']['drawPie'](_0x48c2d7, _0xc56172, _0x4b5325, _0x135617 - 0x5a, _0x276c84 - 0x5a, 'fff');
                    }
                },
                {
                    'key': 'precision',
                    'value': function _0x2e572d(_0x4ed5ac, _0xf5a2f6) {
                        var _0x5b1cae = _0x4ed5ac < 0x0 ? -0.5 : 0.5;
                        if (0x0 == _0xf5a2f6)
                            return parseInt(Number(_0x4ed5ac) + _0x5b1cae + ''); {
                            var _0x5c69cc = Math['pow'](0xa, _0xf5a2f6);
                            return parseInt(_0x4ed5ac * _0x5c69cc + _0x5b1cae + '') / _0x5c69cc;
                        }
                    }
                },
                {
                    'key': 'formatCrc',
                    'value': function _0x34cb3c(_0x595633) {
                        var _0x383990 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x2,
                            _0x17970a;
                        return _0x17970a = _0x595633 >= 0x33b2e3c9fd0804000000000 ? (_0x595633 / 0x33b2e3c9fd0804000000000)['toFixed'](_0x383990) + 'ae' : _0x595633 >= 0xd3c21bcecceda0000000 ? (_0x595633 / 0xd3c21bcecceda0000000)['toFixed'](_0x383990) + 'ad' : _0x595633 >= 0x3635c9adc5dea00000 ? (_0x595633 / 0x3635c9adc5dea00000)['toFixed'](_0x383990) + 'ac' : _0x595633 >= 0xde0b6b3a7640000 ? (_0x595633 / 0xde0b6b3a7640000)['toFixed'](_0x383990) + 'ab' : _0x595633 >= 0x38d7ea4c68000 ? (_0x595633 / 0x38d7ea4c68000)['toFixed'](_0x383990) + 'aa' : _0x595633 >= 0xe8d4a51000 ? (_0x595633 / 0xe8d4a51000)['toFixed'](_0x383990) + 't' : _0x595633 >= 0x3b9aca00 ? (_0x595633 / 0x3b9aca00)['toFixed'](_0x383990) + 'b' : _0x595633 >= 0xf4240 ? (_0x595633 / 0xf4240)['toFixed'](_0x383990) + 'm' : _0x595633 >= 0x3e8 ? (_0x595633 / 0x3e8)['toFixed'](_0x383990) + 'k' : Math['round'](_0x595633)['toString']();
                    }
                },
                {
                    'key': 'normV2',
                    'value': function _0x31ed20(_0x221427, _0x2b3b45, _0x5f53f4) {
                        var _0x33a495 = Math['sqrt'](_0x221427 * _0x221427 + _0x2b3b45 * _0x2b3b45),
                            _0x514169 = _0x221427 / _0x33a495,
                            _0x3891a8 = _0x2b3b45 / _0x33a495;
                        return Array['isArray'](_0x5f53f4) ? (_0x5f53f4[0x0] = _0x514169, _0x5f53f4[0x1] = _0x3891a8) : (_0x5f53f4['x'] = _0x514169, _0x5f53f4['y'] = _0x3891a8), _0x33a495;
                    }
                },
                {
                    'key': 'genArcPoin' + 't',
                    'value': function _0xd6a742(_0x3d5ff5, _0x40e549, _0x1c87e8, _0x31edcd) {
                        return [
                            [
                                _0x3d5ff5,
                                _0x40e549
                            ],
                            [
                                _0x3d5ff5 + 0.134 * _0x1c87e8,
                                _0x40e549 + 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + 0.5 * _0x1c87e8,
                                _0x40e549 + 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + _0x1c87e8,
                                _0x40e549 + _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + _0x1c87e8 + 0.5 * _0x1c87e8,
                                _0x40e549 + 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + _0x1c87e8 + 0.866 * _0x1c87e8,
                                _0x40e549 + 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + 0x2 * _0x1c87e8,
                                _0x40e549
                            ],
                            [
                                _0x3d5ff5 + _0x1c87e8 + 0.866 * _0x1c87e8,
                                _0x40e549 - 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + _0x1c87e8 + 0.5 * _0x1c87e8,
                                _0x40e549 - 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + _0x1c87e8,
                                _0x40e549 - _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + 0.5 * _0x1c87e8,
                                _0x40e549 - 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 + 0.134 * _0x1c87e8,
                                _0x40e549 - 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5,
                                _0x40e549
                            ],
                            [
                                _0x3d5ff5 - 0.134 * _0x1c87e8,
                                _0x40e549 + 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - 0.5 * _0x1c87e8,
                                _0x40e549 + 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - _0x1c87e8,
                                _0x40e549 + _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - _0x1c87e8 - 0.5 * _0x1c87e8,
                                _0x40e549 + 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - _0x1c87e8 - 0.866 * _0x1c87e8,
                                _0x40e549 + 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - 0x2 * _0x1c87e8,
                                _0x40e549
                            ],
                            [
                                _0x3d5ff5 - _0x1c87e8 - 0.866 * _0x1c87e8,
                                _0x40e549 - 0.5 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - _0x1c87e8 - 0.5 * _0x1c87e8,
                                _0x40e549 - 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - _0x1c87e8,
                                _0x40e549 - _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - 0.5 * _0x1c87e8,
                                _0x40e549 - 0.866 * _0x31edcd
                            ],
                            [
                                _0x3d5ff5 - 0.134 * _0x1c87e8,
                                _0x40e549 - 0.5 * _0x31edcd
                            ]
                        ];
                    }
                },
                {
                    'key': 'checkNewDa' + 'y',
                    'value': function _0x49c56a(_0x3a40ee) {
                        if (0x0 == _0x3a40ee)
                            return !0x0;
                        var _0x46bac5 = new Date(_0x3a40ee),
                            _0x103d0c = _0x46bac5['getFullYea' + 'r'](),
                            _0x4c7009 = _0x46bac5['getMonth'](),
                            _0x5b7bc5 = _0x46bac5['getDate'](),
                            _0x1f119c = Date['now'](),
                            _0x3a7d48 = new Date(),
                            _0x524564 = _0x3a7d48['getFullYea' + 'r'](),
                            _0x531380 = _0x3a7d48['getMonth'](),
                            _0x1b7393 = _0x3a7d48['getDate']();
                        return _0x1f119c > _0x3a40ee && (_0x524564 > _0x103d0c || _0x531380 > _0x4c7009 || _0x1b7393 > _0x5b7bc5);
                    }
                },
                {
                    'key': 'genConf',
                    'value': function _0x1863fd(_0x1e9af2) {
                        var _0x17ffe1 = {},
                            _0x247cbd = _0x17ffe1['map'] = {};
                        _0x17ffe1['arr'] = _0x1e9af2;
                        var _0x1f963b = _createForOfIteratorHelper2(_0x1e9af2),
                            _0x3bc9d4;
                        try {
                            for (_0x1f963b['s'](); !(_0x3bc9d4 = _0x1f963b['n']())['done'];) {
                                var _0x48f77f = _0x3bc9d4['value'];
                                _0x247cbd[_0x48f77f['id']] = _0x48f77f;
                            }
                        } catch (_0x3addae) {
                            _0x1f963b['e'](_0x3addae);
                        } finally {
                            _0x1f963b['f']();
                        }
                        return _0x17ffe1;
                    }
                },
                {
                    'key': 'custBackOu' + 't',
                    'value': function _0x36813b() {
                        var _0x39907f = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 1.70158;
                        return function(_0x43b59c, _0x2470ea, _0x36473a, _0x408815) {
                            return _0x36473a * ((_0x43b59c = _0x43b59c / _0x408815 - 0x1) * _0x43b59c * ((_0x39907f + 0x1) * _0x43b59c + _0x39907f) + 0x1) + _0x2470ea;
                        };
                    }
                },
                {
                    'key': 'vibrate',
                    'value': function _0x4b6404() {
                        TJ['API']['Vibrate']['Short']();
                    }
                },
                {
                    'key': 'getWord',
                    'value': function _0x4e2cae(_0x33a8ae) {
                        return _0x35167b['LangConf']['map'][_0x33a8ae][_0x3aa0a2['lang']];
                    }
                },
                {
                    'key': 'setSkin',
                    'value': function _0x583d14(_0x111bb3, _0x5cf729) {
                        TJ['Engine']['RuntimeInf' + 'o']['platform'] == TJ['Define']['Platform']['Android'] && 'cn' != _0x3aa0a2['lang'] && (_0x111bb3['skin'] = 'langPic/' + _0x3aa0a2['lang'] + '/' + _0x35167b['LangConf']['map'][_0x5cf729]['name'] + '.png');
                    }
                }
            ]), _0x15efad;
        }();
    _0x4a6d92['lim'] = 0.00001, _0x4a6d92['deg2rad'] = Math['PI'] / 0xb4, _0x4a6d92['rad2deg'] = 0xb4 / Math['PI'];
    var _0x29745d = window['G'];
    _0x29745d || (_0x29745d = {}, window['G'] = _0x29745d);
    var _0x10ed77 = _0x29745d,
        _0x3675a5;
    ! function(_0x558c54) {
        var _0x71c609, _0x5d5646, _0x41f321, _0x436dc0, _0x1df2ef, _0x2f6137, _0x2a3f62, _0x3ddaa5, _0x43c458;
        ! function(_0x4d5029) {
            var _0x3424eb = function() {
                function _0x1d0cd9() {
                    _classCallCheck2(this, _0x1d0cd9), this['dispatcher'] = new Laya['EventDispa' + 'tcher']();
                }
                return _createClass2(_0x1d0cd9, [{
                    'key': 'init',
                    'value': function _0x33433f(_0x222234) {
                        _0x1d0cd9['notify']('preloadSte' + 'p', _0x222234), _0x7b6ddb['autoLoadNe' + 'xt']();
                    }
                }], [{
                        'key': 'reg',
                        'value': function _0x5cb72b(_0x525b0a, _0x45388c, _0x1cf077) {
                            _0x45388c || console['error']('caller\x20mus' + 't\x20exist!'), _0x1d0cd9['I']['dispatcher']['on'](_0x525b0a['toString'](), _0x45388c, _0x1cf077);
                        }
                    },
                    {
                        'key': 'notify',
                        'value': function _0x482749(_0x5a742f, _0x3ed478) {
                            _0x1d0cd9['I']['dispatcher']['event'](_0x5a742f['toString'](), _0x3ed478);
                        }
                    },
                    {
                        'key': 'off',
                        'value': function _0x11c7d6(_0x363521, _0x488e0a, _0x1fd30f) {
                            _0x1d0cd9['I']['dispatcher']['off'](_0x363521['toString'](), _0x488e0a, _0x1fd30f);
                        }
                    },
                    {
                        'key': 'offAll',
                        'value': function _0x1d52cd(_0x3c0446) {
                            _0x1d0cd9['I']['dispatcher']['offAll'](_0x3c0446['toString']());
                        }
                    },
                    {
                        'key': 'offCaller',
                        'value': function _0x59bf1d(_0x29e43e) {
                            _0x1d0cd9['I']['dispatcher']['offAllCall' + 'er'](_0x29e43e);
                        }
                    }
                ]), _0x1d0cd9;
            }();
            _0x4d5029['Mgr'] = _0x3424eb;
        }(_0x71c609 = _0x558c54['Event'] || (_0x558c54['Event'] = {})),
        function(_0x4b8c3e) {
            var _0x1e8fbe = function() {
                function _0x132043() {
                    _classCallCheck2(this, _0x132043), (this['id'] = _0x132043['internalId'], this['inParams'] = [], this['outParams'] = []);
                }
                return _createClass2(_0x132043, [{
                        'key': 'factor',
                        'get': function _0x3c8348() {
                            return this['_factor'];
                        },
                        'set': function _0xb2fc13(_0x50c6a0) {
                            this['update'] && (this['_factor'] = _0x50c6a0, this['update']['runWith'](this));
                        }
                    },
                    {
                        'key': 'beforeRun',
                        'value': function _0x247625() {
                            this['pause'] = !0x1;
                            var _0x3f4b80 = _createForOfIteratorHelper2(this['inParams']),
                                _0x46ad5c;
                            try {
                                for (_0x3f4b80['s'](); !(_0x46ad5c = _0x3f4b80['n']())['done'];) {
                                    var _0x31cd23 = _0x46ad5c['value'];
                                    _0x31cd23['length'] = 0x0;
                                }
                            } catch (_0x311bf5) {
                                _0x3f4b80['e'](_0x311bf5);
                            } finally {
                                _0x3f4b80['f']();
                            }
                            var _0x5d99ff = _createForOfIteratorHelper2(this['outParams']),
                                _0x517c98;
                            try {
                                for (_0x5d99ff['s'](); !(_0x517c98 = _0x5d99ff['n']())['done'];) {
                                    var _0x32d050 = _0x517c98['value'];
                                    _0x32d050['length'] = 0x0;
                                }
                            } catch (_0xadd871) {
                                _0x5d99ff['e'](_0xadd871);
                            } finally {
                                _0x5d99ff['f']();
                            }
                            this['delayCount' + 'er'] = 0x0;
                        }
                    },
                    {
                        'key': 'play',
                        'value': function _0x8dd83d() {
                            this['beforeRun'](), this['counter'] = 0x0, this['factor'] = 0x0, this['dir'] = !0x0;
                        }
                    },
                    {
                        'key': 'reverse',
                        'value': function _0x574670() {
                            var _0xf265e3 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x1;
                            0x0 == this['loopDir'] && (this['beforeRun'](), _0xf265e3 ? this['counter'] = this['duration'] * this['factor'] : (this['counter'] = this['duration'], this['factor'] = 0x1), this['dir'] = !0x1);
                        }
                    },
                    {
                        'key': 'discard',
                        'value': function _0xc0c1f7() {
                            this['hasClear'] = !0x0, this['complete'] && (this['complete']['recover'](), this['complete'] = null), this['update'] && (this['update']['recover'](), this['update'] = null);
                        }
                    },
                    {
                        'key': 'stop',
                        'value': function _0x557b93() {
                            this['pause'] = !0x0;
                        }
                    },
                    {
                        'key': '_conf',
                        'value': function _0x5a72e4(_0x56f2ba, _0x129be2, _0x4865ea, _0x4a6402, _0x24e2ee, _0x4b4d74, _0x2e2779, _0x1d20df) {
                            this['duration'] = _0x56f2ba, this['update'] = _0x129be2, this['complete'] = _0x4865ea, this['loopDir'] = _0x4a6402, this['autoClear'] = _0x24e2ee, this['ignoreTime'] = _0x4b4d74, this['ease'] = _0x2e2779, this['delay'] = _0x1d20df, this['hasClear'] = !0x1, this['pause'] = !0x0;
                        }
                    },
                    {
                        'key': '_step',
                        'value': function _0x15e13c(_0x3ba3d8) {
                            if (!this['pause'] && !this['hasClear']) {
                                if (this['delayCount' + 'er'] < this['delay'])
                                    this['delayCount' + 'er'] += _0x3ba3d8;
                                else {
                                    if (this['dir']) {
                                        this['counter'] += _0x3ba3d8;
                                        var _0x388989 = _0x4a6d92['clamp'](this['counter'] / this['duration'], 0x0, 0x1);
                                        this['factor'] = 0x1 == _0x388989 ? 0x1 : this['ease'](this['counter'], 0x0, 0x1, this['duration']), 0x1 == this['factor'] && (0x0 == this['loopDir'] ? (this['pause'] = !0x0, this['complete'] && this['complete']['run'](), this['autoClear'] && this['discard']()) : 0x1 == this['loopDir'] ? (this['dir'] = !0x0, this['counter'] = 0x0, this['delayCount' + 'er'] = 0x0) : 0x2 == this['loopDir'] && (this['dir'] = !0x1, this['counter'] = this['duration'], this['delayCount' + 'er'] = 0x0));
                                    } else {
                                        this['counter'] -= _0x3ba3d8;
                                        var _0x3db8ec = _0x4a6d92['clamp'](this['counter'] / this['duration'], 0x0, 0x1);
                                        this['factor'] = 0x0 == _0x3db8ec ? 0x0 : this['ease'](this['counter'], 0x0, 0x1, this['duration']), 0x0 == this['factor'] && (0x0 == this['loopDir'] ? (this['pause'] = !0x0, this['complete'] && this['complete']['run'](), this['autoClear'] && this['discard']()) : 0x1 == this['loopDir'] ? console['error']('unvalid\x20tw' + 'een') : 0x2 == this['loopDir'] && (this['dir'] = !0x0, this['counter'] = 0x0, this['delayCount' + 'er'] = 0x0));
                                    }
                                }
                            }
                        }
                    },
                    {
                        'key': 'getPG',
                        'value': function _0x2c5d71(_0x30c09e, _0x50eaaf) {
                            var _0xa7cd1d = this[_0x30c09e],
                                _0x3b4602 = _0xa7cd1d[_0x50eaaf];
                            return _0x3b4602 || (_0x3b4602 = [], _0xa7cd1d[_0x50eaaf] = _0x3b4602), _0x3b4602;
                        }
                    }
                ], [{
                    'key': 'internalId',
                    'get': function _0x4046fa() {
                        return ++_0x132043['_internalI' + 'd'];
                    }
                }]), _0x132043;
            }();
            _0x1e8fbe['_internalI' + 'd'] = 0x0, _0x4b8c3e['Tweener'] = _0x1e8fbe;
            var _0x4cbe2c = function() {
                function _0x28c70d() {
                    _classCallCheck2(this, _0x28c70d), (this['idle'] = [], this['busy'] = {}, this['clearCount' + 'er'] = 0x0);
                }
                return _createClass2(_0x28c70d, [{
                        'key': 'init',
                        'value': function _0x11967b(_0x439ee4) {
                            Laya['timer']['frameLoop'](0x1, this, this['_update']), _0x1e643b['reg']('pause', this, this['gamePause']), this['pause'] = !0x1, _0x1e643b['notify']('preloadSte' + 'p', _0x439ee4), _0x7b6ddb['autoLoadNe' + 'xt']();
                        }
                    },
                    {
                        'key': 'gamePause',
                        'value': function _0x4a1b51(_0x45afb5) {
                            this['pause'] = _0x45afb5;
                        }
                    },
                    {
                        'key': '_update',
                        'value': function _0x58460e() {
                            var _0x2afaf6 = this['busy'];
                            for (var _0x2e860e in _0x2afaf6) {
                                var _0xa1ca3d = _0x2afaf6[_0x2e860e];
                                this['pause'] && !_0xa1ca3d['ignoreTime'] || _0xa1ca3d['_step'](Laya['timer']['delta']);
                            }
                            if (this['clearCount' + 'er'] += 0x1, 0xa == this['clearCount' + 'er']) {
                                this['clearCount' + 'er'] = 0x0;
                                for (var _0x3c7dbb in _0x2afaf6) {
                                    var _0x42c77f = _0x2afaf6[_0x3c7dbb];
                                    _0x42c77f['hasClear'] && (delete _0x2afaf6[_0x3c7dbb], this['idle']['push'](_0x42c77f));
                                }
                            }
                        }
                    },
                    {
                        'key': 'doTween',
                        'value': function _0x28d8af(_0x166579, _0x5331c1, _0x2f0f22, _0x185ec5, _0x3c8a30, _0x26d02a, _0x14971c, _0x51ce2a) {
                            var _0x15caf1 = this['idle']['pop']() || new _0x1e8fbe();
                            return _0x15caf1['_conf'](_0x166579, _0x5331c1, _0x2f0f22, _0x185ec5, _0x3c8a30, _0x26d02a, _0x14971c, _0x51ce2a), this['busy'][_0x15caf1['id']] = _0x15caf1, _0x15caf1;
                        }
                    }
                ], [{
                        'key': 'tweenTiny',
                        'value': function _0x5c77c6(_0x68eaf1, _0x55ac3e, _0x353ede, _0x2812ca) {
                            var _0x47337a = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : !0x1,
                                _0x54e8c4 = arguments['length'] > 0x5 && arguments[0x5] !== undefined ? arguments[0x5] : Laya['Ease']['linearNone'],
                                _0x75f86d = arguments['length'] > 0x6 && arguments[0x6] !== undefined ? arguments[0x6] : 0x0;
                            _0x28c70d['I']['doTween'](_0x68eaf1, Laya['Handler']['create'](_0x55ac3e, _0x353ede, null, !0x1), _0x2812ca && Laya['Handler']['create'](_0x55ac3e, _0x2812ca, null, !0x1), 0x0, !0x0, _0x47337a, _0x54e8c4, _0x75f86d)['play']();
                        }
                    },
                    {
                        'key': 'tweenCust',
                        'value': function _0x2aed8d(_0x591b6f, _0x46df19, _0x2369d6, _0x3d1664) {
                            var _0xedbd53 = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : !0x1,
                                _0x201ccc = arguments['length'] > 0x5 && arguments[0x5] !== undefined ? arguments[0x5] : Laya['Ease']['linearNone'],
                                _0x2417cf = arguments['length'] > 0x6 && arguments[0x6] !== undefined ? arguments[0x6] : 0x0;
                            return _0x28c70d['I']['doTween'](_0x591b6f, Laya['Handler']['create'](_0x46df19, _0x2369d6, null, !0x1), _0x3d1664 && Laya['Handler']['create'](_0x46df19, _0x3d1664, null, !0x1), 0x0, !0x1, _0xedbd53, _0x201ccc, _0x2417cf);
                        }
                    },
                    {
                        'key': 'tweenLoop',
                        'value': function _0x5cc190(_0x12c569, _0x179ec9, _0x478257) {
                            var _0x5c8c86 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x1,
                                _0x5181ca = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : 0x0,
                                _0x4d4d7e = arguments['length'] > 0x5 && arguments[0x5] !== undefined ? arguments[0x5] : Laya['Ease']['linearNone'],
                                _0x4d3400 = arguments['length'] > 0x6 && arguments[0x6] !== undefined ? arguments[0x6] : !0x1;
                            return _0x28c70d['I']['doTween'](_0x12c569, Laya['Handler']['create'](_0x179ec9, _0x478257, null, !0x1), null, _0x5c8c86, !0x1, _0x4d3400, _0x4d4d7e, _0x5181ca);
                        }
                    },
                    {
                        'key': '_getFactor',
                        'value': function _0x1e57e5(_0x4243c0) {
                            return Number(_0x4243c0['factor']['toFixed'](0x4));
                        }
                    },
                    {
                        'key': 'lerp_Num',
                        'value': function _0xcc64a3(_0x442e75, _0x24ffb8, _0x4f2097) {
                            var _0x1bb9b0 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x49877c = _0x4f2097['getPG']('inParams', _0x1bb9b0);
                            0x0 == _0x49877c['length'] && (_0x49877c[0x0] = _0x442e75, _0x49877c[0x1] = _0x24ffb8), _0x4f2097['getPG']('outParams', _0x1bb9b0)[0x0] = _0x49877c[0x0] + (_0x49877c[0x1] - _0x49877c[0x0]) * _0x28c70d['_getFactor'](_0x4f2097);
                        }
                    },
                    {
                        'key': 'lerp_Vec2',
                        'value': function _0x2fe61d(_0x22c20b, _0x36de37, _0x3f5333) {
                            var _0x18eab6 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x5a86a0 = _0x3f5333['getPG']('inParams', _0x18eab6);
                            0x0 == _0x5a86a0['length'] && (_0x5a86a0[0x0] = _0x22c20b['x'], _0x5a86a0[0x1] = _0x36de37['x'] - _0x22c20b['x'], _0x5a86a0[0x2] = _0x22c20b['y'], _0x5a86a0[0x3] = _0x36de37['y'] - _0x22c20b['y']);
                            var _0x2a41ae = _0x3f5333['getPG']('outParams', _0x18eab6),
                                _0x22d03f = _0x28c70d['_getFactor'](_0x3f5333);
                            _0x2a41ae[0x0] = _0x5a86a0[0x0] + _0x5a86a0[0x1] * _0x22d03f, _0x2a41ae[0x1] = _0x5a86a0[0x2] + _0x5a86a0[0x3] * _0x22d03f;
                        }
                    },
                    {
                        'key': 'lerp_Vec3',
                        'value': function _0x40bc29(_0x5c0e65, _0x201a73, _0x42c531) {
                            var _0x5cf5af = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x348e32 = _0x42c531['getPG']('inParams', _0x5cf5af);
                            0x0 == _0x348e32['length'] && (_0x348e32[0x0] = _0x5c0e65['x'], _0x348e32[0x1] = _0x201a73['x'] - _0x5c0e65['x'], _0x348e32[0x2] = _0x5c0e65['y'], _0x348e32[0x3] = _0x201a73['y'] - _0x5c0e65['y'], _0x348e32[0x4] = _0x5c0e65['z'], _0x348e32[0x5] = _0x201a73['z'] - _0x5c0e65['z']);
                            var _0x1ce4ef = _0x42c531['getPG']('outParams', _0x5cf5af),
                                _0x510f7d = _0x28c70d['_getFactor'](_0x42c531);
                            _0x1ce4ef[0x0] = _0x348e32[0x0] + _0x348e32[0x1] * _0x510f7d, _0x1ce4ef[0x1] = _0x348e32[0x2] + _0x348e32[0x3] * _0x510f7d, _0x1ce4ef[0x2] = _0x348e32[0x4] + _0x348e32[0x5] * _0x510f7d;
                        }
                    },
                    {
                        'key': 'lerp_Vec4',
                        'value': function _0x279833(_0x5e5eed, _0x57d031, _0x5f0f54) {
                            var _0x5ddb15 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x39a7ad = _0x5f0f54['getPG']('inParams', _0x5ddb15);
                            0x0 == _0x39a7ad['length'] && (_0x39a7ad[0x0] = _0x5e5eed['x'], _0x39a7ad[0x1] = _0x57d031['x'] - _0x5e5eed['x'], _0x39a7ad[0x2] = _0x5e5eed['y'], _0x39a7ad[0x3] = _0x57d031['y'] - _0x5e5eed['y'], _0x39a7ad[0x4] = _0x5e5eed['z'], _0x39a7ad[0x5] = _0x57d031['z'] - _0x5e5eed['z'], _0x39a7ad[0x6] = _0x5e5eed['w'], _0x39a7ad[0x7] = _0x57d031['w'] - _0x5e5eed['w']);
                            var _0x186432 = _0x5f0f54['getPG']('outParams', _0x5ddb15),
                                _0x2e6920 = _0x28c70d['_getFactor'](_0x5f0f54);
                            _0x186432[0x0] = _0x39a7ad[0x0] + _0x39a7ad[0x1] * _0x2e6920, _0x186432[0x1] = _0x39a7ad[0x2] + _0x39a7ad[0x3] * _0x2e6920, _0x186432[0x2] = _0x39a7ad[0x4] + _0x39a7ad[0x5] * _0x2e6920, _0x186432[0x3] = _0x39a7ad[0x6] + _0x39a7ad[0x7] * _0x2e6920;
                        }
                    },
                    {
                        'key': 'lerp_Quat',
                        'value': function _0x325bb6(_0x2399f1, _0x94d948, _0x2c721d) {
                            var _0x3f022e = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x452eb1 = _0x2c721d['getPG']('inParams', _0x3f022e);
                            0x0 == _0x452eb1['length'] && (_0x452eb1[0x0] = _0x2399f1['x'], _0x452eb1[0x1] = _0x2399f1['y'], _0x452eb1[0x2] = _0x2399f1['z'], _0x452eb1[0x3] = _0x2399f1['w'], _0x452eb1[0x4] = _0x94d948['x'], _0x452eb1[0x5] = _0x94d948['y'], _0x452eb1[0x6] = _0x94d948['z'], _0x452eb1[0x7] = _0x94d948['w']);
                            var _0x164da7, _0x4a8114, _0x2b3bcf, _0x6c7aeb, _0x292e04, _0x3d9e1a = _0x28c70d['_getFactor'](_0x2c721d),
                                _0x5be919 = _0x452eb1[0x0],
                                _0x374abf = _0x452eb1[0x1],
                                _0x4130c9 = _0x452eb1[0x2],
                                _0x3ce4fe = _0x452eb1[0x3],
                                _0x3f3cbd = _0x452eb1[0x4],
                                _0xe2da99 = _0x452eb1[0x5],
                                _0x4bb01e = _0x452eb1[0x6],
                                _0x363650 = _0x452eb1[0x7];
                            (_0x4a8114 = _0x5be919 * _0x3f3cbd + _0x374abf * _0xe2da99 + _0x4130c9 * _0x4bb01e + _0x3ce4fe * _0x363650) < 0x0 && (_0x4a8114 = -_0x4a8114, _0x3f3cbd = -_0x3f3cbd, _0xe2da99 = -_0xe2da99, _0x4bb01e = -_0x4bb01e, _0x363650 = -_0x363650), 0x1 - _0x4a8114 > 0.000001 ? (_0x164da7 = Math['acos'](_0x4a8114), _0x2b3bcf = Math['sin'](_0x164da7), _0x6c7aeb = Math['sin']((0x1 - _0x3d9e1a) * _0x164da7) / _0x2b3bcf, _0x292e04 = Math['sin'](_0x3d9e1a * _0x164da7) / _0x2b3bcf) : (_0x6c7aeb = 0x1 - _0x3d9e1a, _0x292e04 = _0x3d9e1a);
                            var _0xd17b96 = _0x2c721d['getPG']('outParams', _0x3f022e);
                            _0xd17b96[0x0] = _0x6c7aeb * _0x5be919 + _0x292e04 * _0x3f3cbd, _0xd17b96[0x1] = _0x6c7aeb * _0x374abf + _0x292e04 * _0xe2da99, _0xd17b96[0x2] = _0x6c7aeb * _0x4130c9 + _0x292e04 * _0x4bb01e, _0xd17b96[0x3] = _0x6c7aeb * _0x3ce4fe + _0x292e04 * _0x363650;
                        }
                    }
                ]), _0x28c70d;
            }();
            _0x4b8c3e['Mgr'] = _0x4cbe2c;
        }(_0x5d5646 = _0x558c54['Tween'] || (_0x558c54['Tween'] = {})),
        function(_0x16d384) {
            var _0x426e09 = function() {
                function _0x3ffea1() {
                    _classCallCheck2(this, _0x3ffea1);
                }
                return _createClass2(_0x3ffea1, [{
                        'key': 'init',
                        'value': function _0x2ed5e0(_0x5ce9c5) {
                            var _0x5c704c = null,
                                _0x4b7317 = Laya['Handler']['create'](null, function(_0x540d6e) {
                                    var _0x4498bb = null == _0x5c704c ? _0x540d6e : _0x540d6e - _0x5c704c;
                                    _0x1e643b['notify']('preloadSte' + 'p', _0x4498bb * _0x5ce9c5), _0x5c704c = _0x540d6e;
                                }, null, !0x1),
                                _0x41ad35 = Laya['Handler']['create'](null, function() {
                                    _0x4b7317['recover'](), _0x7b6ddb['autoLoadNe' + 'xt']();
                                });
                            Laya['loader']['create'](_0x3aa0a2['preloadLis' + 't'], _0x41ad35, _0x4b7317);
                        }
                    },
                    {
                        'key': 'doGetLh',
                        'value': function _0x3a7123(_0xab5e6) {
                            this['willLoad'] = _0xab5e6, this['poolSign'] = 'LH_' + _0xab5e6;
                            var _0x5a13cc = Laya['Pool']['getItemByC' + 'reateFun'](this['poolSign'], this['createFun'], this);
                            return _0x5a13cc['active'] = !0x0, _0x5a13cc;
                        }
                    },
                    {
                        'key': 'createFun',
                        'value': function _0x2a6e24() {
                            var _0x3fa93f = Laya['Loader']['getRes']('res3d/' ['concat'](this['willLoad'], '.lh'))['clone']();
                            return _0x3fa93f['_orgName'] = this['poolSign'], _0x3fa93f;
                        }
                    }
                ], [{
                        'key': 'getLh',
                        'value': function _0x372702(_0x29ccf3) {
                            return _0x3ffea1['I']['doGetLh'](_0x29ccf3);
                        }
                    },
                    {
                        'key': 'recycleLh',
                        'value': function _0x3b7c70(_0x2c2133) {
                            var _0x41fa64 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x1;
                            _0x41fa64 && _0x2c2133['_destroyAl' + 'lComponent']['call'](_0x2c2133), _0x2c2133['removeSelf'](), _0x2c2133['active'] = !0x1, Laya['Pool']['recover'](_0x2c2133['_orgName'], _0x2c2133);
                        }
                    }
                ]), _0x3ffea1;
            }();
            _0x16d384['Mgr'] = _0x426e09, _0x16d384['BaseObj'] = function() {
                function _0x31bfa0() {
                    _classCallCheck2(this, _0x31bfa0), this['_isInit'] = !0x1;
                }
                return _createClass2(_0x31bfa0, [{
                        'key': 'trans',
                        'get': function _0x5c4f00() {
                            return this['obj']['transform'];
                        }
                    },
                    {
                        'key': 'recycle',
                        'value': function _0x3e8874() {
                            this['_isRecycle'] || (this['_isRecycle'] = !0x0, Laya['timer']['clearAll'](this), this['onRecycle'](), _0x5b82db['_recycle'](this));
                        }
                    },
                    {
                        'key': 'useUpdate',
                        'value': function _0x14bb9e() {
                            Laya['timer']['frameLoop'](0x1, this, this['onUpdate']);
                        }
                    },
                    {
                        'key': 'onUpdate',
                        'value': function _0x3445a5() {}
                    },
                    {
                        'key': 'onRecycle',
                        'value': function _0x18aca1() {
                            this['obj'] && _0x2eda85['recycleLh'](this['obj']);
                        }
                    }
                ]), _0x31bfa0;
            }();
            var _0x5b82db = function() {
                function _0xf63d99() {
                    _classCallCheck2(this, _0xf63d99);
                }
                return _createClass2(_0xf63d99, null, [{
                        'key': 'interId',
                        'get': function _0x303e23() {
                            return _0xf63d99['_id'] += 0x1, _0xf63d99['_id'];
                        }
                    },
                    {
                        'key': 'get',
                        'value': function _0x29f49b(_0x30e738, _0x1fdb2f) {
                            var _0x2b5714 = _0x30e738['_cls'];
                            if (!_0x2b5714)
                                return void console['error']('_cls\x20not\x20i' + 'mplement');
                            var _0x2a7dd0 = _0xf63d99['map'][_0x2b5714];
                            _0x2a7dd0 || (_0xf63d99['map'][_0x2b5714] = _0x2a7dd0 = {});
                            var _0x4c68f1 = Laya['Pool']['getItemByC' + 'lass'](_0x2b5714, _0x30e738);
                            return _0x4c68f1['_isInit'] || (_0x4c68f1['_clsName'] = _0x2b5714, _0x4c68f1['_mid'] = _0xf63d99['interId'], _0x4c68f1['onInit'](), _0x4c68f1['_isInit'] = !0x0), _0x2a7dd0[_0x4c68f1['_mid']] = _0x4c68f1, _0x4c68f1['_isRecycle'] = !0x1, _0x4c68f1['onRecover'](_0x1fdb2f), _0x4c68f1;
                        }
                    },
                    {
                        'key': '_recycle',
                        'value': function _0x5a7bdb(_0x434b58) {
                            delete _0xf63d99['map'][_0x434b58['_clsName']][_0x434b58['_mid']], Laya['Pool']['recover'](_0x434b58['_clsName'], _0x434b58);
                        }
                    },
                    {
                        'key': 'recycleAll',
                        'value': function _0x19848b() {
                            for (var _0x18f212 in _0xf63d99['map']) {
                                var _0x1d9130 = _0xf63d99['map'][_0x18f212];
                                for (var _0x525495 in _0x1d9130) {
                                    _0x1d9130[_0x525495]['recycle']();
                                }
                                _0x1d9130 = {};
                            }
                        }
                    }
                ]), _0xf63d99;
            }();
            _0x5b82db['map'] = {}, _0x5b82db['_id'] = 0x0, _0x16d384['ObjPool'] = _0x5b82db;
        }(_0x41f321 = _0x558c54['Resource'] || (_0x558c54['Resource'] = {})),
        function(_0x3a9888) {
            var _0x13f0d9 = function() {
                function _0x3caf0d() {
                    _classCallCheck2(this, _0x3caf0d), this['playerData'] = {};
                }
                return _createClass2(_0x3caf0d, [{
                        'key': 'init',
                        'value': function _0x428497(_0xf44ba8) {
                            var _0x1affa5 = _0x3aa0a2['playerLoca' + 'lKeys'],
                                _0x5acf90 = this['doGetValue']('gameId');
                            if (_0x3aa0a2['fstPlay'] = _0x5acf90 != _0x1affa5['gameId'], _0x3aa0a2['fstPlay']) {
                                Laya['LocalStora' + 'ge']['clear']();
                                for (var _0x3e4d8a in _0x1affa5) {
                                    this['doSetValue'](_0x3e4d8a, this['getDf'](_0x1affa5[_0x3e4d8a]));
                                }
                            } else {
                                var _0x114605 = this['doGetValue']('version'),
                                    _0x2dc059 = _0x1affa5['version'];
                                if (_0x114605 < _0x2dc059) {
                                    this['doSetValue']('version', _0x2dc059);
                                    for (var _0x30c110 in _0x1affa5) {
                                        var _0x32a0f9 = this['doGetValue'](_0x30c110);
                                        null == _0x32a0f9 ? this['doSetValue'](_0x30c110, this['getDf'](_0x1affa5[_0x30c110])) : this['playerData'][_0x30c110] = _0x32a0f9;
                                    }
                                } else
                                    for (var _0x511b73 in _0x1affa5) {
                                        this['playerData'][_0x511b73] = this['doGetValue'](_0x511b73);
                                    }
                            }
                            _0x3aa0a2['maxEnergy'] > 0x0 && new _0x5b7031(_0x3aa0a2['recoverEne' + 'rgyTs'], _0x3aa0a2['maxEnergy']);
                            var _0x5f2d91 = _0x35167b,
                                _0x140af3 = [],
                                _0x36efdf = [];
                            for (var _0xe5d60f in _0x5f2d91) {
                                _0x140af3['push']('config/' ['concat'](_0x5f2d91[_0xe5d60f]['_file'], '.json')), _0x36efdf['push'](_0xe5d60f);
                            }
                            var _0x367eb6 = null,
                                _0x1f53cf = Laya['Handler']['create'](null, function(_0x498899) {
                                    var _0x276e40 = null == _0x367eb6 ? _0x498899 : _0x498899 - _0x367eb6;
                                    _0x1e643b['notify']('preloadSte' + 'p', _0x276e40 * _0xf44ba8), _0x367eb6 = _0x498899;
                                }, null, !0x1),
                                _0x37cc63 = Laya['Handler']['create'](null, function(_0x56df63) {
                                    for (var _0x3ce547 = 0x0, _0x41b7eb = _0x140af3['length']; _0x3ce547 < _0x41b7eb; _0x3ce547++) {
                                        var _0x47958a = Laya['Loader']['getRes'](_0x140af3[_0x3ce547]['url']),
                                            _0x4bbda9 = _0x5f2d91[_0x36efdf[_0x3ce547]];
                                        if (_0x4bbda9['arr'] = _0x47958a, _0x47958a[0x0]['id']) {
                                            var _0x1edb9d = _createForOfIteratorHelper2(_0x47958a),
                                                _0x6e5bd0;
                                            try {
                                                for (_0x1edb9d['s'](); !(_0x6e5bd0 = _0x1edb9d['n']())['done'];) {
                                                    var _0x3e49a4 = _0x6e5bd0['value'];
                                                    _0x4bbda9['map'][_0x3e49a4['id']] = _0x3e49a4;
                                                }
                                            } catch (_0xbbe069) {
                                                _0x1edb9d['e'](_0xbbe069);
                                            } finally {
                                                _0x1edb9d['f']();
                                            }
                                        }
                                    }
                                    _0x1f53cf['recover'](), _0x7b6ddb['autoLoadNe' + 'xt']();
                                });
                            Laya['loader']['create'](_0x140af3, _0x37cc63, _0x1f53cf);
                        }
                    },
                    {
                        'key': 'getDf',
                        'value': function _0x24ce7a(_0xf243b4) {
                            return '__ts__' == _0xf243b4 ? Date['now']() : 'function' == typeof _0xf243b4 ? _0xf243b4() : _0xf243b4;
                        }
                    },
                    {
                        'key': 'doGetValue',
                        'value': function _0x8101c2(_0x251218) {
                            var _0x47b823 = Laya['LocalStora' + 'ge']['getItem'](_0x251218);
                            return '' === _0x47b823 ? '' : JSON['parse'](_0x47b823);
                        }
                    },
                    {
                        'key': 'doSetValue',
                        'value': function _0x3c899b(_0x5b3b85, _0x34ff95) {
                            '' !== _0x34ff95 && null !== _0x34ff95 || console['error']('save\x20data\x20' + 'error,\x20key' + '\x20is:\x20', _0x5b3b85);
                            var _0x84dcd9 = this['playerData'][_0x5b3b85] != _0x34ff95;
                            return console['log']('tttttttttt' + 'tttttttttt' + 'tttttttttt' + 'tttttttt', _0x5b3b85), (_0x84dcd9 && (this['playerData'][_0x5b3b85] = _0x34ff95, Laya['LocalStora' + 'ge']['setItem'](_0x5b3b85, JSON['stringify'](_0x34ff95))), _0x84dcd9);
                        }
                    },
                    {
                        'key': 'doSetObjIt' + 'em',
                        'value': function _0x4101bc(_0x2eb419, _0x394d86, _0x55d635) {
                            var _0x482323 = this['playerData'][_0x2eb419];
                            _0x482323[_0x394d86] != _0x55d635 && (_0x482323[_0x394d86] = _0x55d635, Laya['LocalStora' + 'ge']['setItem'](_0x2eb419, JSON['stringify'](_0x482323)));
                        }
                    },
                    {
                        'key': 'doDeltaNum',
                        'value': function _0x53b017(_0x3ac59e, _0x2888fd) {
                            if (0x0 != _0x2888fd) {
                                var _0x53021e = this['playerData'][_0x3ac59e];
                                _0x53021e += _0x2888fd, this['playerData'][_0x3ac59e] = _0x53021e, Laya['LocalStora' + 'ge']['setItem'](_0x3ac59e, JSON['stringify'](_0x53021e));
                            }
                        }
                    },
                    {
                        'key': 'doSetArray',
                        'value': function _0xf3bf2c(_0x12ce4c, _0x16dff5) {
                            var _0x1bd177 = this['playerData'][_0x12ce4c];
                            if (_0x16dff5 != _0x1bd177) {
                                _0x1bd177['length'] = 0x0;
                                for (var _0x3e0eeb = 0x0, _0x4e8a68 = _0x16dff5['length']; _0x3e0eeb < _0x4e8a68; _0x3e0eeb++) {
                                    _0x1bd177[_0x3e0eeb] = _0x16dff5[_0x3e0eeb];
                                }
                            }
                            Laya['LocalStora' + 'ge']['setItem'](_0x12ce4c, JSON['stringify'](_0x1bd177));
                        }
                    },
                    {
                        'key': 'doSetObj',
                        'value': function _0x1c32ab(_0x455676) {
                            Laya['LocalStora' + 'ge']['setItem'](_0x455676, JSON['stringify'](this['playerData'][_0x455676]));
                        }
                    }
                ], [{
                        'key': 'setValue',
                        'value': function _0x21caa4(_0x101cc6, _0x427dd3) {
                            return _0x347ed4['I']['doSetValue'](_0x101cc6, _0x427dd3);
                        }
                    },
                    {
                        'key': 'setObjItem',
                        'value': function _0x2b96f7(_0x4f4c22, _0x17db02, _0x305f0f) {
                            _0x3caf0d['I']['doSetObjIt' + 'em'](_0x4f4c22, _0x17db02, _0x305f0f);
                        }
                    },
                    {
                        'key': 'deltaNum',
                        'value': function _0x931492(_0x5bade1, _0x33970e) {
                            _0x3caf0d['I']['doDeltaNum'](_0x5bade1, _0x33970e);
                        }
                    },
                    {
                        'key': 'setArray',
                        'value': function _0x115012(_0x2fc3ea, _0x46e5dd) {
                            _0x3caf0d['I']['doSetArray'](_0x2fc3ea, _0x46e5dd);
                        }
                    },
                    {
                        'key': 'setObject',
                        'value': function _0x13ad56(_0x225055) {
                            _0x3caf0d['I']['doSetObj'](_0x225055);
                        }
                    },
                    {
                        'key': 'getPlayerD' + 'ata',
                        'value': function _0x1d3ab7(_0x308452) {
                            var _0x5e2f9c = _0x3caf0d['I']['playerData'];
                            return _0x308452 ? _0x5e2f9c[_0x308452] : _0x5e2f9c;
                        }
                    }
                ]), _0x3caf0d;
            }();
            _0x3a9888['Mgr'] = _0x13f0d9;
            var _0x5b7031 = function() {
                function _0x152ccd(_0x36c333, _0x2995b3) {
                    var _0x380748 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0x1;
                    _classCallCheck2(this, _0x152ccd), (this['dataKey'] = 'energy', this['tsKey'] = 'energyTs', this['updateTs'] = 0x3e8, this['itv'] = _0x36c333, this['onceAdd'] = _0x380748, this['max'] = _0x2995b3);
                    var _0x1cdac4 = Date['now'](),
                        _0x34389a = Math['floor']((_0x1cdac4 - this['energyTs']) / _0x36c333);
                    _0x13f0d9['setValue'](this['dataKey'], _0x4a6d92['clamp'](this['value'] + _0x34389a * _0x380748, 0x0, this['max'])), _0x13f0d9['setValue'](this['tsKey'], this['energyTs'] + _0x36c333 * _0x34389a);
                    var _0x52d166 = this['value'] < this['max'] ? _0x1cdac4 - this['energyTs'] : 0x0;
                    this['counter'] = _0x36c333 - _0x52d166, Laya['timer']['loop'](this['updateTs'], this, this['scdUpdate']);
                }
                return _createClass2(_0x152ccd, [{
                        'key': 'value',
                        'get': function _0x54c279() {
                            return _0x13f0d9['getPlayerD' + 'ata'](this['dataKey']);
                        }
                    },
                    {
                        'key': 'energyTs',
                        'get': function _0x39c72e() {
                            return _0x13f0d9['getPlayerD' + 'ata'](this['tsKey']);
                        }
                    },
                    {
                        'key': 'scdUpdate',
                        'value': function _0x3a0ebd() {
                            if (this['value'] < this['max']) {
                                var _0x1fd50f = Date['now'](),
                                    _0x2d6f4e = this['lastCounte' + 'r'] ? _0x1fd50f - this['lastCounte' + 'r'] : this['updateTs'];
                                if (this['lastCounte' + 'r'] = _0x1fd50f, this['counter'] -= _0x2d6f4e, this['counter'] > -0x50 && this['counter'] < 0x50 && (this['counter'] = 0x0), this['counter'] <= 0x0) {
                                    var _0x1a827a = -0x1 * this['counter'],
                                        _0x56711c = Math['floor'](_0x1a827a / this['itv']),
                                        _0x5d7812 = _0x1a827a - _0x56711c * this['itv'];
                                    this['counter'] = this['itv'] - _0x5d7812;
                                    var _0x27a1c0 = this['value'] + _0x56711c + 0x1;
                                    _0x27a1c0 >= this['max'] && (_0x27a1c0 = this['max'], this['lastCounte' + 'r'] = null), _0x13f0d9['setValue'](this['dataKey'], _0x27a1c0), _0x13f0d9['setValue'](this['tsKey'], _0x1fd50f - _0x5d7812);
                                }
                                _0x1e643b['notify']('energyTick', this['counter']);
                            }
                        }
                    }
                ]), _0x152ccd;
            }();
        }(_0x436dc0 = _0x558c54['Data'] || (_0x558c54['Data'] = {})),
        function(_0x5c311b) {
            var _0x3b22b4 = function() {
                function _0x11e6ea() {
                    _classCallCheck2(this, _0x11e6ea), (this['lastOffset'] = new Laya['Vector2'](), this['efxList'] = [], this['maxTimeMap'] = []);
                }
                return _createClass2(_0x11e6ea, [{
                        'key': 'init',
                        'value': function _0xb2644b(_0x57e6d3) {
                            var _0x1d134c = this;
                            this['nodeMap'] = {};
                            var _0x1326e0 = _0x3aa0a2['startScene'];
                            if ('' == _0x1326e0['path'])
                                this['custCreate'](_0x1326e0['nodeConf']), _0x1e643b['notify']('preloadSte' + 'p', _0x57e6d3), _0x7b6ddb['autoLoadNe' + 'xt']();
                            else {
                                var _0xb2fa2f = Laya['Handler']['create'](null, function(_0xf52517) {
                                    _0x1d134c['root'] = Laya['stage']['addChildAt'](_0xf52517, 0x0), _0x1d134c['setMap'](_0x1326e0['nodeConf']), _0x1e643b['notify']('preloadSte' + 'p', _0x57e6d3), _0x7b6ddb['autoLoadNe' + 'xt']();
                                });
                                Laya['Scene3D']['load'](_0x1326e0['path'], _0xb2fa2f);
                            }
                            Laya['timer']['frameLoop'](0x1, this, this['update']);
                        }
                    },
                    {
                        'key': 'setMap',
                        'value': function _0x6021c6(_0x1af9a4) {
                            var _0x3e1fab = _createForOfIteratorHelper2(_0x1af9a4),
                                _0x27ae8c;
                            try {
                                for (_0x3e1fab['s'](); !(_0x27ae8c = _0x3e1fab['n']())['done'];) {
                                    var _0x2bc096 = _0x27ae8c['value'];
                                    if ('string' == typeof _0x2bc096)
                                        (this['nodeMap'][_0x2bc096] = this['root']['addChild'](new Laya['Sprite3D'](_0x2bc096)))['name'] = _0x2bc096;
                                    else {
                                        var _0x2894e6 = this['root'],
                                            _0x13fb57 = _0x2bc096[0x0]['split']('/'),
                                            _0x4cbc01 = _createForOfIteratorHelper2(_0x13fb57),
                                            _0x3d9c9e;
                                        try {
                                            for (_0x4cbc01['s'](); !(_0x3d9c9e = _0x4cbc01['n']())['done'];) {
                                                var _0x15b4d8 = _0x3d9c9e['value'];
                                                _0x2894e6 = _0x2894e6['getChildBy' + 'Name'](_0x15b4d8);
                                            }
                                        } catch (_0x1f957b) {
                                            _0x4cbc01['e'](_0x1f957b);
                                        } finally {
                                            _0x4cbc01['f']();
                                        }
                                        this['nodeMap'][_0x2bc096[0x1]] = _0x2894e6;
                                    }
                                }
                            } catch (_0x45bca5) {
                                _0x3e1fab['e'](_0x45bca5);
                            } finally {
                                _0x3e1fab['f']();
                            }
                        }
                    },
                    {
                        'key': 'custCreate',
                        'value': function _0x17b396(_0x2e480d) {
                            this['root'] = Laya['stage']['addChildAt'](new Laya['Scene3D'](), 0x0), this['nodeMap']['Camera'] = this['root']['addChild'](new Laya['Camera'](0x0, 0.1, 0x64)), this['setMap'](_0x2e480d);
                        }
                    },
                    {
                        'key': 'doCloseSce' + 'ne',
                        'value': function _0x4da613() {
                            this['nodeMap'] = {}, this['root'] && this['root']['destroy'](!0x0), this['root'] = null;
                        }
                    },
                    {
                        'key': 'doLoadScen' + 'e',
                        'value': function _0x2d99b3(_0x7ed509, _0x24fe00) {
                            var _0x54f5f8 = this;
                            this['doCloseSce' + 'ne'](), '' == _0x7ed509['path'] ? (this['custCreate'](_0x7ed509['nodeConf']), _0x24fe00()) : Laya['Scene3D']['load'](_0x7ed509['path'], Laya['Handler']['create'](null, function(_0x10bc19) {
                                _0x54f5f8['root'] = Laya['stage']['addChildAt'](_0x10bc19, 0x0), _0x54f5f8['setMap'](_0x7ed509['nodeConf']), _0x24fe00();
                            }));
                        }
                    },
                    {
                        'key': 'doShakeNod' + 'e',
                        'value': function _0x3247df(_0x1eeb70, _0x1913ee, _0x1e0cf6) {
                            _0x1e0cf6 && (this['amplitude'] = _0x1eeb70, this['shakingNod' + 'e'] = _0x1e0cf6, this['lastOffset']['setValue'](0x0, 0x0), _0x52f3b6['tweenTiny'](_0x1913ee, this, this['tweenShake'], null, !0x0));
                        }
                    },
                    {
                        'key': 'tweenShake',
                        'value': function _0x30b9f9(_0x2efc03) {
                            var _0x409039 = this['amplitude'] * (0x1 - _0x2efc03['factor']),
                                _0x50f1dd = _0x409039 * _0x4a6d92['shakeByFac' + 'tor'](_0x2efc03['factor'], 0x4),
                                _0x4a74f4 = _0x409039 * _0x4a6d92['shakeByFac' + 'tor'](_0x2efc03['factor'], 0x3),
                                _0x3e2172 = _0x50f1dd + this['shakingNod' + 'e']['transform']['localPosit' + 'ion']['x'] - this['lastOffset']['x'],
                                _0x4372d8 = _0x4a74f4 + this['shakingNod' + 'e']['transform']['localPosit' + 'ion']['y'] - this['lastOffset']['y'];
                            this['lastOffset']['setValue'](_0x50f1dd, _0x4a74f4), _0x4a6d92['setVec3'](this['shakingNod' + 'e']['transform'], 'localPosit' + 'ion', _0x3e2172, _0x4372d8);
                        }
                    },
                    {
                        'key': 'update',
                        'value': function _0x352fde() {
                            var _0x249a1b = Laya['timer']['delta'];
                            if (this['efxList']['length'] > 0x0)
                                for (var _0x4d6913 = 0x0; _0x4d6913 < this['efxList']['length']; _0x4d6913++) {
                                    var _0x2bed92 = this['efxList'][_0x4d6913];
                                    _0x2bed92[0x2] += _0x249a1b, _0x2bed92[0x2] >= _0x2bed92[0x1] && (_0x2bed92[0x3] && _0x2bed92[0x3](), _0x2eda85['recycleLh'](_0x2bed92[0x0]), this['efxList']['splice'](_0x4d6913, 0x1), _0x4d6913--);
                                }
                        }
                    },
                    {
                        'key': 'doAddLittl' + 'eEfx',
                        'value': function _0x4f818a(_0x377314, _0x27cfa5, _0x3875df, _0x1b921e, _0x2f03fb, _0xb3d7a8, _0xaf3e29) {
                            var _0x515aa2, _0xfca34a = _0x2eda85['getLh'](_0x377314);
                            if (_0x2f03fb && 'string' != typeof _0x2f03fb || (_0x2f03fb = _0x4bf231['getNode'](_0x2f03fb)), _0xfca34a['particleSy' + 'stem']['looping'] ? _0xfca34a['particleSy' + 'stem']['playOnAwak' + 'e'] = !0x0 : (_0xfca34a['particleSy' + 'stem']['playOnAwak' + 'e'] = _0xaf3e29, _0xaf3e29 && (_0x515aa2 = [])), _0x2f03fb['addChild'](_0xfca34a), _0x4a6d92['setVec3'](_0xfca34a['transform'], 'position', _0x27cfa5, _0x3875df, _0x1b921e), _0xfca34a['particleSy' + 'stem']['playOnAwak' + 'e'] && _0xfca34a['particleSy' + 'stem']['play'](), _0x515aa2) {
                                var _0x2bafef = this['maxTimeMap'][_0x377314];
                                if (!_0x2bafef) {
                                    var _0x17d4b9 = _0xfca34a['particleSy' + 'stem']['startLifet' + 'imeConstan' + 'tMin'] || 0x0,
                                        _0x3ceb49 = _0xfca34a['particleSy' + 'stem']['startLifet' + 'imeConstan' + 'tMax'] || 0x0,
                                        _0x5685a6 = _0xfca34a['particleSy' + 'stem']['startLifet' + 'imeConstan' + 't'] || 0x0,
                                        _0x42f70f = _0xfca34a['particleSy' + 'stem']['duration'] || 0x0;
                                    _0x2bafef = Math['max'](_0x42f70f, Math['max'](_0x5685a6, Math['max'](_0x17d4b9, _0x3ceb49))), this['maxTimeMap'][_0x377314] = 0x3e8 * _0x2bafef + 0x64;
                                }
                                this['efxList']['push']([
                                    _0xfca34a,
                                    _0x2bafef,
                                    0x0,
                                    _0xb3d7a8
                                ]);
                            }
                            return _0xfca34a;
                        }
                    }
                ], [{
                        'key': 'loadScene',
                        'value': function _0x37695a(_0x45a9ec, _0x317ff0) {
                            _0x11e6ea['I']['doLoadScen' + 'e'](_0x45a9ec, _0x317ff0);
                        }
                    },
                    {
                        'key': 'shakeNode',
                        'value': function _0x290aac() {
                            var _0x5561db = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0.05,
                                _0x2fc137 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0xc8,
                                _0x5b8a74 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : _0x11e6ea['getNode']('Camera');
                            _0x11e6ea['I']['doShakeNod' + 'e'](_0x5561db, _0x2fc137, _0x5b8a74);
                        }
                    },
                    {
                        'key': 'getNode',
                        'value': function _0x491ffa(_0x50210c) {
                            return _0x50210c ? _0x11e6ea['I']['nodeMap'][_0x50210c] : _0x11e6ea['I']['root'];
                        }
                    },
                    {
                        'key': 'addObj',
                        'value': function _0x8639b8(_0x5b6dc1, _0xd0056) {
                            return _0x11e6ea['getNode'](_0xd0056)['addChild'](_0x5b6dc1), _0x5b6dc1;
                        }
                    },
                    {
                        'key': 'addEfx',
                        'value': function _0x550196(_0x38ffb4) {
                            var _0x3fe312 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0,
                                _0x5d599d = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0x0,
                                _0x39e776 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x2e15ee = arguments['length'] > 0x4 ? arguments[0x4] : undefined,
                                _0xc2b3a1 = arguments['length'] > 0x5 ? arguments[0x5] : undefined,
                                _0x268e73 = arguments['length'] > 0x6 && arguments[0x6] !== undefined ? arguments[0x6] : !0x0;
                            return _0x11e6ea['I']['doAddLittl' + 'eEfx'](_0x38ffb4, _0x3fe312, _0x5d599d, _0x39e776, _0x2e15ee, _0xc2b3a1, _0x268e73);
                        }
                    }
                ]), _0x11e6ea;
            }();
            _0x5c311b['Mgr'] = _0x3b22b4;
        }(_0x1df2ef = _0x558c54['Scene'] || (_0x558c54['Scene'] = {})),
        function(_0x1a500a) {
            var _0x292907;
            ! function(_0x5bb9b4) {
                _0x5bb9b4[_0x5bb9b4['Once'] = 0x1] = 'Once', _0x5bb9b4[_0x5bb9b4['Unique'] = 0x2] = 'Unique', _0x5bb9b4[_0x5bb9b4['Attach'] = 0x3] = 'Attach', _0x5bb9b4[_0x5bb9b4['Promo'] = 0x4] = 'Promo', _0x5bb9b4[_0x5bb9b4['Top'] = 0x5] = 'Top', _0x5bb9b4[_0x5bb9b4['Debug'] = 0x6] = 'Debug';
            }(_0x292907 = _0x1a500a['OpenType'] || (_0x1a500a['OpenType'] = {}));
            var _0x127e22 = function(_0x3ac1ae) {
                _inherits2(_0x59f954, _0x3ac1ae);
                var _0x1e4460 = _createSuper2(_0x59f954);

                function _0x59f954() {
                    var _0x406a9c;
                    return _classCallCheck2(this, _0x59f954), (_0x406a9c = _0x1e4460['apply'](this, arguments), _0x406a9c['_openType'] = _0x292907['Unique'], _0x406a9c['_forceShow' + 'Promo'] = !0x1, _0x406a9c['_fadeIn'] = !0x0, _0x406a9c['_updateFun' + 'cs'] = []), _0x406a9c;
                }
                return _createClass2(_0x59f954, [{
                        'key': 'obj',
                        'get': function _0x11841b() {
                            return this['owner'];
                        }
                    },
                    {
                        'key': 'uiName',
                        'get': function _0x4c5641() {
                            return this['constructo' + 'r']['UINAME'];
                        }
                    },
                    {
                        'key': 'onInit',
                        'value': function _0x277215() {}
                    },
                    {
                        'key': 'onShow',
                        'value': function _0x279d25(_0xa48839) {}
                    },
                    {
                        'key': 'onHide',
                        'value': function _0x1d2392() {}
                    },
                    {
                        'key': 'onRefresh',
                        'value': function _0xae428d() {}
                    },
                    {
                        'key': 'update',
                        'value': function _0x1473cc() {}
                    },
                    {
                        'key': 'onAwake',
                        'value': function _0x35e416() {
                            this['_taRecoard']('Load');
                        }
                    },
                    {
                        'key': 'onStart',
                        'value': function _0x383056() {
                            this['_taRecoard']('Start');
                        }
                    },
                    {
                        'key': 'onEnable',
                        'value': function _0x51405d() {
                            this['_taRecoard']('Enable');
                        }
                    },
                    {
                        'key': 'onDisable',
                        'value': function _0x1c6d0e() {
                            this['_taRecoard']('Disable');
                        }
                    },
                    {
                        'key': 'onDestroy',
                        'value': function _0x1d78aa() {
                            this['_taRecoard']('Destroy');
                        }
                    },
                    {
                        'key': '_taRecoard',
                        'value': function _0x185e25(_0xd1c374) {
                            this['_openType'];
                        }
                    },
                    {
                        'key': '_setLiving',
                        'value': function _0x2453a3(_0xff7ef5) {
                            this['_living'] = this['obj']['visible'] = this['obj']['active'] = _0xff7ef5;
                        }
                    },
                    {
                        'key': 'onUpdate',
                        'value': function _0x3b132b() {
                            var _0x4ee9ee = _createForOfIteratorHelper2(this['_updateFun' + 'cs']),
                                _0x28771f;
                            try {
                                for (_0x4ee9ee['s'](); !(_0x28771f = _0x4ee9ee['n']())['done'];) {
                                    var _0x2bd120 = _0x28771f['value'];
                                    _0x2bd120();
                                }
                            } catch (_0x2255f6) {
                                _0x4ee9ee['e'](_0x2255f6);
                            } finally {
                                _0x4ee9ee['f']();
                            }
                            this['update']();
                        }
                    },
                    {
                        'key': 'vars',
                        'value': function _0x11a3f6(_0x5b9ed6) {
                            return this['owner'][_0x5b9ed6];
                        }
                    },
                    {
                        'key': 'btnEv',
                        'value': function _0x30edde(_0x306d1a, _0x479390) {
                            var _0xd17ef2 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : this,
                                _0x375894 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : !0x0,
                                _0x1bc7cf = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : !0x0,
                                _0x44d44b = this['vars'](_0x306d1a);
                            return _0x339081['btnEv'](_0x44d44b, _0x479390, _0xd17ef2, _0x375894, _0x1bc7cf), _0x44d44b;
                        }
                    },
                    {
                        'key': 'initPrg',
                        'value': function _0x7b4fc3(_0x526641) {
                            var _0x46ec0c = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0,
                                _0x495897 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : !0x1,
                                _0x2b1a4e = this['owner'][_0x526641]['addCompone' + 'nt'](_0x58af5f);
                            return _0x2b1a4e['moveFg'] = _0x495897, _0x2b1a4e['setValue'](_0x46ec0c), _0x2b1a4e;
                        }
                    },
                    {
                        'key': 'initTab',
                        'value': function _0x271b64(_0x5d9dd5, _0x103df8, _0x4df4ac) {
                            var _0x27179b = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0x0,
                                _0x43711a = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : !0x1,
                                _0x5e80b6 = this['owner'][_0x5d9dd5]['addCompone' + 'nt'](_0x58b822);
                            return _0x5e80b6['init'](_0x103df8, _0x4df4ac, _0x27179b, _0x43711a), _0x5e80b6;
                        }
                    },
                    {
                        'key': 'initSmartN' + 'um',
                        'value': function _0xf286a9(_0x4de751, _0x53f8e4, _0x25380f) {
                            var _0x260fac = this['owner'][_0x4de751]['addCompone' + 'nt'](_0x361224);
                            return _0x260fac['init'](_0x53f8e4, _0x25380f), _0x260fac;
                        }
                    },
                    {
                        'key': 'floatLight',
                        'value': function _0x1c3660(_0x10deaa, _0x236ac8, _0x580568) {
                            var _0x210f1d = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0xc,
                                _0x74b7cf = this['owner'][_0x10deaa]['getChildBy' + 'Name']('FL');
                            _0x74b7cf['x'] = _0x236ac8;
                            var _0x7b5344 = 0x1,
                                _0x1d2128 = 0x0;
                            this['_updateFun' + 'cs']['push'](function() {
                                if (0x0 == _0x7b5344)
                                    (_0x1d2128 += 0.02) > 0x2 && (_0x1d2128 = 0x0, _0x7b5344 = 0x1);
                                else {
                                    var _0x5d0e0b = _0x74b7cf['x'] + _0x210f1d;
                                    _0x5d0e0b > _0x580568 && (_0x5d0e0b = _0x236ac8, _0x7b5344 = 0x0), _0x74b7cf['x'] = _0x5d0e0b;
                                }
                            });
                        }
                    },
                    {
                        'key': 'rotateImgB' + 'yName',
                        'value': function _0x488057(_0x3c2066) {
                            var _0x56680b = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : -0x1;
                            this['rotateImgB' + 'yObj'](this['owner'][_0x3c2066], _0x56680b);
                        }
                    },
                    {
                        'key': 'rotateImgB' + 'yObj',
                        'value': function _0x214d93(_0x5d7b92) {
                            var _0x5d7f9f = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : -0x1;
                            this['_updateFun' + 'cs']['push'](function() {
                                _0x5d7b92['rotation'] += _0x5d7f9f;
                            });
                        }
                    },
                    {
                        'key': 'fadeImgByN' + 'ame',
                        'value': function _0x5e3ae4(_0x30af30) {
                            var _0x31ae66 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 1.5,
                                _0x338ba9 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0.008;
                            this['fadeImgByO' + 'bj'](this['owner'][_0x30af30], _0x31ae66, _0x338ba9);
                        }
                    },
                    {
                        'key': 'fadeImgByO' + 'bj',
                        'value': function _0x19ebc1(_0x17a26b) {
                            var _0xb0895e = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 1.5,
                                _0x40c3c7 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0.008,
                                _0x8c84a8, _0x175776 = 0x1;
                            this['_updateFun' + 'cs']['push'](function() {
                                _0x8c84a8 = 0x1 - ((_0x175776 += _0x40c3c7) - 0x1) / (_0xb0895e - 0x1), _0x175776 >= _0xb0895e && (_0x175776 = 0x1, _0x8c84a8 = 0x1), _0x17a26b['scale'](_0x175776, _0x175776), _0x17a26b['alpha'] = _0x8c84a8;
                            });
                        }
                    },
                    {
                        'key': 'zoomImgByN' + 'ame',
                        'value': function _0x34378d(_0x19b421) {
                            var _0x25d2ea = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0.005,
                                _0x474d99 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0.1;
                            this['zoomImgByO' + 'bj'](this['owner'][_0x19b421], _0x25d2ea, _0x474d99);
                        }
                    },
                    {
                        'key': 'zoomImgByO' + 'bj',
                        'value': function _0x3c1411(_0x171f96) {
                            var _0x31cd65 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0.005,
                                _0x468360 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : 0.1,
                                _0x42a007 = 0x1,
                                _0x1ec9ba = 0x1,
                                _0x4a90e4 = _0x1ec9ba + _0x468360,
                                _0x1dd50f = _0x1ec9ba - _0x468360;
                            this['_updateFun' + 'cs']['push'](function() {
                                0x1 == _0x42a007 ? (_0x1ec9ba += _0x31cd65) >= _0x4a90e4 && (_0x1ec9ba = _0x4a90e4, _0x42a007 = 0x2) : 0x2 == _0x42a007 && (_0x1ec9ba -= _0x31cd65) <= _0x1dd50f && (_0x1ec9ba = _0x1dd50f, _0x42a007 = 0x1), _0x171f96['scale'](_0x1ec9ba, _0x1ec9ba);
                            });
                        }
                    },
                    {
                        'key': 'hide',
                        'value': function _0x4a1f8d() {
                            _0x339081['hide'](this['uiName']);
                        }
                    },
                    {
                        'key': 'createRend' + 'erScene3d',
                        'value': function _0x56505f(_0x3d4104, _0x2f55e0, _0x1e1422) {
                            var _0x140708 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : 0xa,
                                _0xa3ced1 = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : -0x1,
                                _0x2f3e29 = new Laya['Scene3D'](); -
                            0x1 != _0xa3ced1 ? this['obj']['addChildAt'](_0x2f3e29, _0xa3ced1) : this['obj']['addChild'](_0x2f3e29);
                            var _0x48a82e = _0x2f3e29['addChild'](new Laya['Camera'](0x0, 0.1, 0x64));
                            _0x48a82e['orthograph' + 'ic'] = !0x0, _0x48a82e['orthograph' + 'icVertical' + 'Size'] = _0x140708, _0x48a82e['clearFlag'] = Laya['BaseCamera']['CLEARFLAG_' + 'DEPTHONLY'], _0x48a82e['transform']['localPosit' + 'ion']['setValue'](_0x3d4104, _0x2f55e0, 0x0), _0x48a82e['transform']['localRotat' + 'ionEulerX'] = _0x1e1422, this['s3d'] = _0x2f3e29, this['cam'] = _0x48a82e;
                        }
                    },
                    {
                        'key': 'screenToSc' + 'ene3d',
                        'value': function _0x7194fb(_0x5d0f77, _0x3272fe, _0x11faab) {
                            this['_screenPos'] || (this['_screenPos'] = new Laya['Vector3']()), this['_screenPos']['setValue'](_0x5d0f77, _0x3272fe, 0x0), this['cam']['convertScr' + 'eenCoordTo' + 'Orthograph' + 'icCoord'](this['_screenPos'], _0x11faab);
                        }
                    }
                ], [{
                        'key': 'btnZoom',
                        'value': function _0x4f78b0(_0x4edd81) {
                            _0x4edd81['target']['_inScale'] || (_0x4edd81['target']['_inScale'] = !0x0, _0x4edd81['target']['_tScale']['play']());
                        }
                    },
                    {
                        'key': 'btnShrink',
                        'value': function _0x3bacae(_0x552b4e) {
                            _0x552b4e['target']['_inScale'] && (_0x552b4e['target']['_inScale'] = !0x1, _0x552b4e['target']['_tScale']['reverse'](!0x0));
                        }
                    }
                ]), _0x59f954;
            }(Laya['Script']);
            _0x1a500a['UIBase'] = _0x127e22;
            var _0xb8d8fd = function() {
                function _0x1422e9() {
                    _classCallCheck2(this, _0x1422e9), (this['steps'] = 0x2, this['uiMap'] = {}, this['openStack'] = [], this['uiOffset'] = 0x0);
                }
                return _createClass2(_0x1422e9, [{
                        'key': 'init',
                        'value': function _0x5e176d(_0x13a47e) {
                            var _0x5f1fd2 = this;
                            this['segment'] = _0x13a47e / this['steps'], Laya['Scene']['close']('sys/UIInit' + '.scene'), this['checkNext'](), Laya['Scene']['open']('sys/UITop.' + 'scene', !0x1, null, Laya['Handler']['create'](null, function(_0x2803e6) {
                                _0x5f1fd2['uiTop'] = _0x2803e6['addCompone' + 'nt'](_0x3861fc), _0x5f1fd2['uiTop']['onInit'](), _0x5f1fd2['uiOffset'] += 0x1, _0x3aa0a2['debug'] ? Laya['Scene']['open']('sys/UIDebu' + 'g.scene', !0x1, null, Laya['Handler']['create'](null, function(_0x11a006) {
                                    _0x5f1fd2['uiDebug'] = _0x11a006['addCompone' + 'nt'](_0x70d796), _0x5f1fd2['uiDebug']['onInit'](), _0x5f1fd2['uiOffset'] += 0x1, _0x5f1fd2['checkNext']();
                                })) : _0x5f1fd2['checkNext']();
                            }));
                        }
                    },
                    {
                        'key': 'checkNext',
                        'value': function _0x566e92() {
                            _0x1e643b['notify']('preloadSte' + 'p', this['segment']), this['steps']--, 0x0 == this['steps'] && _0x7b6ddb['autoLoadNe' + 'xt']();
                        }
                    },
                    {
                        'key': 'doShow',
                        'value': function _0x2d6490(_0x4e32a5, _0x48ed16) {
                            var _0x5ad40d = this,
                                _0x2da20c = this['uiMap'][_0x4e32a5];
                            _0x2da20c ? this['_show'](_0x2da20c, _0x48ed16) : Laya['Scene']['open']('sys/' ['concat'](_0x4e32a5, '.scene'), !0x1, null, Laya['Handler']['create'](null, function(_0x3713e1) {
                                var _0x5be4ad = _0x10ed77[_0x4e32a5];
                                _0x5be4ad['UINAME'] = _0x4e32a5, _0x2da20c = _0x3713e1['addCompone' + 'nt'](_0x5be4ad), _0x5ad40d['uiMap'][_0x4e32a5] = _0x2da20c, _0x2da20c['onInit'](), _0x5ad40d['_show'](_0x2da20c, _0x48ed16);
                            }));
                        }
                    },
                    {
                        'key': '_show',
                        'value': function _0x470d39(_0x2a7c20, _0x12492c) {
                            var _0x39114d = !0x1;
                            if (_0x2a7c20['_openType'] == _0x292907['Once'] || _0x2a7c20['_openType'] == _0x292907['Unique']) {
                                _0x39114d = !0x0;
                                var _0x4d1496 = _createForOfIteratorHelper2(this['openStack']),
                                    _0x21bf19;
                                try {
                                    for (_0x4d1496['s'](); !(_0x21bf19 = _0x4d1496['n']())['done'];) {
                                        var _0x30dbee = _0x21bf19['value'];
                                        this['_hide'](_0x30dbee);
                                    }
                                } catch (_0x279252) {
                                    _0x4d1496['e'](_0x279252);
                                } finally {
                                    _0x4d1496['f']();
                                }
                                this['openStack']['length'] = 0x0, this['openStack']['push'](_0x2a7c20);
                            } else
                                this['openStack']['push'](_0x2a7c20);
                            _0x2a7c20['_setLiving'](!0x0);
                            var _0x5a120c = this['uiOffset'];
                            this['uiRoot'] || (this['uiRoot'] = Laya['stage']['getChildAt'](0x0), _0x5a120c = 0x0);
                            var _0x511d75 = this['uiRoot']['numChildre' + 'n'] - 0x1 - _0x5a120c;
                            this['uiRoot']['setChildIn' + 'dex'](_0x2a7c20['owner'], _0x511d75), _0x2a7c20['_fadeIn'] && _0x52f3b6['tweenTiny'](0xfa, null, function(_0x5dd964) {
                                _0x2a7c20['obj']['alpha'] = _0x5dd964['factor'];
                            }, null, !0x0), _0x2a7c20['onShow'](_0x12492c);
                        }
                    },
                    {
                        'key': 'doHide',
                        'value': function _0x325d92(_0x1326e4) {
                            for (var _0x32c278 = 0x0, _0x16f7ed = this['openStack']['length']; _0x32c278 < _0x16f7ed; _0x32c278++) {
                                var _0x3f5112 = this['openStack'][_0x32c278];
                                if (_0x3f5112['uiName'] == _0x1326e4) {
                                    this['openStack']['splice'](_0x32c278, 0x1), this['_hide'](_0x3f5112);
                                    break;
                                }
                            }
                        }
                    },
                    {
                        'key': 'doRefreshC' + 'urShowing',
                        'value': function _0xc19e48() {
                            var _0x1eda00 = _createForOfIteratorHelper2(this['openStack']),
                                _0x502cc3;
                            try {
                                for (_0x1eda00['s'](); !(_0x502cc3 = _0x1eda00['n']())['done'];) {
                                    var _0x437599 = _0x502cc3['value'];
                                    _0x437599['onRefresh']();
                                }
                            } catch (_0xee9ec2) {
                                _0x1eda00['e'](_0xee9ec2);
                            } finally {
                                _0x1eda00['f']();
                            }
                        }
                    },
                    {
                        'key': '_hide',
                        'value': function _0x325d51(_0x31f68b) {
                            _0x31f68b['_openType'] == _0x292907['Once'] ? Laya['Scene']['close'](_0x31f68b['obj']['url']) : _0x31f68b['_setLiving'](!0x1), _0x31f68b['onHide']();
                        }
                    }
                ], [{
                        'key': 'show',
                        'value': function _0x46c8ec(_0xfde2c9, _0x35d383) {
                            _0x1422e9['I']['doShow'](_0xfde2c9, _0x35d383);
                        }
                    },
                    {
                        'key': 'hide',
                        'value': function _0x22fb31(_0x1d79ef) {
                            _0x1422e9['I']['doHide'](_0x1d79ef);
                        }
                    },
                    {
                        'key': 'refreshCur' + 'Showing',
                        'value': function _0x2e078b() {
                            _0x1422e9['I']['doRefreshC' + 'urShowing']();
                        }
                    },
                    {
                        'key': 'tip',
                        'value': function _0x405fda(_0x514411) {
                            var _0x561eba = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0;
                            _0x1422e9['I']['uiTop']['showTip'](_0x514411, _0x561eba);
                        }
                    },
                    {
                        'key': 'interim1',
                        'value': function _0x2067a2(_0x10a410) {
                            _0x1422e9['I']['uiTop']['showInteri' + 'm1'](_0x10a410);
                        }
                    },
                    {
                        'key': 'interim2',
                        'value': function _0x121fc4(_0x9c32cf) {
                            _0x1422e9['I']['uiTop']['showInteri' + 'm2'](_0x9c32cf);
                        }
                    },
                    {
                        'key': 'ctrlWait',
                        'value': function _0x2d320d(_0x49c0be) {
                            _0x1422e9['I']['uiTop']['ctrlWait'](_0x49c0be);
                        }
                    },
                    {
                        'key': 'ctrlMask',
                        'value': function _0x409111(_0x34c0c8) {
                            _0x1422e9['I']['uiTop']['ctrlMask'](_0x34c0c8);
                        }
                    },
                    {
                        'key': 'guide',
                        'value': function _0x10ead(_0x33b5ba) {
                            _0x1422e9['I']['uiTop']['guide'](_0x33b5ba);
                        }
                    },
                    {
                        'key': 'guideRect',
                        'value': function _0x9056d2(_0x2295cd, _0xc1a040, _0x6d4b7d, _0x2eea16, _0x1ee0af, _0x12fa03, _0x90c87c, _0x40c7e5) {
                            _0x1422e9['I']['uiTop']['guideRect'](_0x2295cd, _0xc1a040, _0x6d4b7d, _0x2eea16, _0x1ee0af, _0x12fa03, _0x90c87c, _0x40c7e5);
                        }
                    },
                    {
                        'key': 'guideCircl' + 'e',
                        'value': function _0x4fd7db(_0x22f8b6, _0x31a633, _0x898931, _0x4ef8ab, _0x6fb91a, _0x330542, _0x25fd10) {
                            _0x1422e9['I']['uiTop']['guideCircl' + 'e'](_0x22f8b6, _0x31a633, _0x898931, _0x4ef8ab, _0x6fb91a, _0x330542, _0x25fd10);
                        }
                    },
                    {
                        'key': 'ctrlGuide',
                        'value': function _0x201fea(_0x5b6f11) {
                            _0x1422e9['I']['uiTop']['ctrlGuide'](_0x5b6f11);
                        }
                    },
                    {
                        'key': 'get',
                        'value': function _0x2ff919(_0x4f63f4) {
                            var _0x1a909d = _0x1422e9['I']['uiMap'][_0x4f63f4];
                            return _0x1a909d && _0x1a909d['_living'] ? _0x1a909d : null;
                        }
                    },
                    {
                        'key': 'debugObj',
                        'value': function _0x4dcb1d(_0x1c205e) {
                            _0x1422e9['I']['uiDebug']['bindObj'](_0x1c205e);
                        }
                    },
                    {
                        'key': 'btnEv',
                        'value': function _0x5904ca(_0x44445e, _0x6c66b2, _0x4eeca1) {
                            var _0x4f7b58 = arguments['length'] > 0x3 && arguments[0x3] !== undefined ? arguments[0x3] : !0x0,
                                _0xd31147 = arguments['length'] > 0x4 && arguments[0x4] !== undefined ? arguments[0x4] : !0x0;
                            _0x44445e['on'](Laya['Event']['CLICK'], _0x4eeca1, function() {
                                _0x4f7b58 && _0x7b6ddb['playSound']('btn'), _0x6c66b2['call'](_0x4eeca1);
                            }), _0xd31147 && (_0x44445e['on'](Laya['Event']['MOUSE_DOWN'], _0x127e22, _0x127e22['btnZoom']), _0x44445e['on'](Laya['Event']['MOUSE_UP'], _0x127e22, _0x127e22['btnShrink']), _0x44445e['on'](Laya['Event']['MOUSE_OUT'], _0x127e22, _0x127e22['btnShrink']), _0x44445e['_tScale'] = _0x52f3b6['tweenCust'](0x64, null, function(_0x19a0af) {
                                var _0x4c7f2e = 0x1 + 0.04 * _0x19a0af['factor'];
                                _0x44445e['scale'](_0x4c7f2e, _0x4c7f2e);
                            }, null, !0x0));
                        }
                    },
                    {
                        'key': 'showP',
                        'value': function _0x303d8d(_0x3a04dd, _0xc4a39c) {}
                    },
                    {
                        'key': 'hideP',
                        'value': function _0x1dd954(_0x5aa0f3) {}
                    }
                ]), _0x1422e9;
            }();
            _0x1a500a['Mgr'] = _0xb8d8fd;
            var _0x70d796 = function(_0x29773f) {
                _inherits2(_0xc92df1, _0x29773f);
                var _0x1c0e7b = _createSuper2(_0xc92df1);

                function _0xc92df1() {
                    var _0x2cbd3f;
                    return _classCallCheck2(this, _0xc92df1), (_0x2cbd3f = _0x1c0e7b['apply'](this, arguments), _0x2cbd3f['_openType'] = _0x292907['Debug'], _0x2cbd3f['sldList'] = []), _0x2cbd3f;
                }
                return _createClass2(_0xc92df1, [{
                        'key': 'ctrlTrans',
                        'get': function _0x45c678() {
                            return this['ctrlObj']['transform'];
                        }
                    },
                    {
                        'key': 'onInit',
                        'value': function _0x15ca00() {
                            var _0x15fbf4 = this;
                            this['obj']['alpha'] = 0.5, this['btnEv']('BtnSwitch', this['onClick_Bt' + 'nSwitch']), this['uiState'] = !0x0, this['onClick_Bt' + 'nSwitch'](), this['btnEv']('BtnExecute', function() {
                                _0x1e643b['notify']('debugExeCm' + 'd', _0x15fbf4['vars']('InputCmd')['text']);
                            });
                            var _0x5c95f6 = function _0x2a8d88(_0x15beaf) {
                                _0x15fbf4['btnEv']('Btn' + _0x15beaf, function() {
                                    _0x1e643b['notify']('debugBtn' + _0x15beaf);
                                });
                            };
                            for (var _0x156abe = 0x1; _0x156abe <= 0x4; _0x156abe++) {
                                _0x5c95f6(_0x156abe);
                            }
                            this['transTab'] = this['initTab']('RatioGroup', function(_0x2bb981, _0x3ac343) {
                                _0x15fbf4['changeTran' + 'sOp'](_0x2bb981);
                            }, function(_0x30dcaf, _0x3e85bc, _0x516921) {
                                _0x30dcaf['getChildAt'](0x0)['skin'] = _0x3e85bc ? 'common/rat' + 'io2.png' : 'common/rat' + 'io1.png';
                            });
                            var _0x4070ba = 0x0;
                            for (var _0x31d545 = 0x0, _0x374041 = [
                                    'SldX',
                                    'SldY',
                                    'SldZ'
                                ]; _0x31d545 < _0x374041['length']; _0x31d545++) {
                                var _0x387f33 = _0x374041[_0x31d545],
                                    _0x357aa7 = this['vars'](_0x387f33),
                                    _0x5e2410 = {
                                        'id': _0x4070ba,
                                        'sld': _0x357aa7,
                                        'sldT': _0x357aa7['getChildBy' + 'Name']('SldT'),
                                        'rangeT': _0x357aa7['getChildBy' + 'Name']('Range'),
                                        'min': 0x0,
                                        'max': 0x64
                                    };
                                this['sldList']['push'](_0x5e2410), _0x357aa7['on'](Laya['Event']['CHANGE'], this, this['onSldChang' + 'e'], [_0x5e2410]), _0x4070ba++;
                            }
                            this['vars']('RangeInput')['on'](Laya['Event']['ENTER'], this, this['onInputCpl']), this['vars']('VertionT')['text'] = _0x3aa0a2['version'], this['_setLiving'](!0x0);
                        }
                    },
                    {
                        'key': 'onClick_Bt' + 'nSwitch',
                        'value': function _0x3baaa3() {
                            this['uiState'] = !this['uiState'], this['vars']('TransCtrl')['visible'] = this['vars']('InputCtrl')['visible'] = this['vars']('BtnCtrl')['visible'] = this['uiState'];
                        }
                    },
                    {
                        'key': 'onInputCpl',
                        'value': function _0xf3f0d5(_0xf54c97) {
                            _0xc92df1['OPRange'][this['transTab']['curIdx']] = Number(_0xf54c97['text']), this['transTab']['force'](this['transTab']['curIdx']);
                        }
                    },
                    {
                        'key': 'bindObj',
                        'value': function _0x56ae79(_0x39f27b) {
                            this['ctrlObj'] = _0x39f27b, this['syncTransU' + 'IInfo']();
                        }
                    },
                    {
                        'key': 'onSldChang' + 'e',
                        'value': function _0x580ce7(_0x46ec26) {
                            if (this['ctrlObj']) {
                                var _0x4b2de4 = _0x46ec26['min'] + (_0x46ec26['max'] - _0x46ec26['min']) * _0x46ec26['sld']['value'] / 0x64;
                                _0x4b2de4 = _0x4a6d92['precision'](_0x4b2de4, 0x2), _0x46ec26['sldT']['text'] = _0x4b2de4, 0x0 == _0x46ec26['id'] ? _0x4a6d92['setVec3'](this['ctrlTrans'], this['opName'], _0x4b2de4) : 0x1 == _0x46ec26['id'] ? _0x4a6d92['setVec3'](this['ctrlTrans'], this['opName'], null, _0x4b2de4) : 0x2 == _0x46ec26['id'] && _0x4a6d92['setVec3'](this['ctrlTrans'], this['opName'], null, null, _0x4b2de4);
                            }
                        }
                    },
                    {
                        'key': 'changeTran' + 'sOp',
                        'value': function _0x4334a9(_0x455d1f) {
                            this['opName'] = _0xc92df1['OPName'][_0x455d1f], this['range'] = _0xc92df1['OPRange'][_0x455d1f], this['vars']('RangeInput')['text'] = this['range'], this['syncTransU' + 'IInfo']();
                        }
                    },
                    {
                        'key': 'syncTransU' + 'IInfo',
                        'value': function _0x5475c6() {
                            if (this['ctrlObj']) {
                                var _0x5af6a7 = this['ctrlTrans'][this['opName']];
                                this['setSldItem'](0x0, _0x5af6a7['x']), this['setSldItem'](0x1, _0x5af6a7['y']), this['setSldItem'](0x2, _0x5af6a7['z']);
                            }
                        }
                    },
                    {
                        'key': 'setSldItem',
                        'value': function _0x2d5725(_0x41ddda, _0x5cead6) {
                            var _0x53cdb6 = this['sldList'][_0x41ddda];
                            _0x53cdb6['min'] = _0x4a6d92['precision'](_0x5cead6 - this['range'], 0x2), _0x53cdb6['max'] = _0x4a6d92['precision'](_0x5cead6 + this['range'], 0x2), _0x53cdb6['rangeT']['text'] = '' ['concat'](_0x53cdb6['min'], '\x20~\x20')['concat'](_0x53cdb6['max']), 0x32 == _0x53cdb6['sld']['value'] ? this['onSldChang' + 'e'](_0x53cdb6) : _0x53cdb6['sld']['value'] = 0x32;
                        }
                    }
                ]), _0xc92df1;
            }(_0x127e22);
            _0x70d796['OPName'] = [
                'localPosit' + 'ion',
                'localRotat' + 'ionEuler',
                'localScale'
            ], _0x70d796['OPRange'] = [
                0xa,
                0xb4,
                0x2
            ], _0x1a500a['UIDebug'] = _0x70d796;
            var _0x3861fc = function(_0x16f9eb) {
                _inherits2(_0x1b10ef, _0x16f9eb);
                var _0x4c5b3c = _createSuper2(_0x1b10ef);

                function _0x1b10ef() {
                    var _0x3fc3a6;
                    return _classCallCheck2(this, _0x1b10ef), (_0x3fc3a6 = _0x4c5b3c['apply'](this, arguments), _0x3fc3a6['_openType'] = _0x292907['Top'], _0x3fc3a6['cacheSize'] = new Laya['Vector2'](), _0x3fc3a6['zeroSize'] = new Laya['Vector2'](0x0, 0x0), _0x3fc3a6['tipList'] = []), _0x3fc3a6;
                }
                return _createClass2(_0x1b10ef, [{
                        'key': 'onInit',
                        'value': function _0x57f14() {
                            (this['interim1'] = this['vars']('Interim1'))['visible'] = !0x1, (this['interim2'] = this['vars']('Interim2'))['visible'] = !0x1, (this['waitting'] = this['vars']('Waitting'))['visible'] = !0x1, (this['finger'] = this['vars']('Finger'))['visible'] = !0x1, (this['block'] = this['btnEv']('Block', function() {}, null, !0x1))['visible'] = !0x1, this['lt'] = this['vars']('LT'), this['lb'] = this['vars']('LB'), this['rt'] = this['vars']('RT'), this['rb'] = this['vars']('RB');
                            for (var _0x4d5a1a = 0x0; _0x4d5a1a < 0x3; _0x4d5a1a++) {
                                var _0x1a474d = this['vars']('Tip' + _0x4d5a1a)['addCompone' + 'nt'](_0x33c81a);
                                _0x1a474d['init'](this['tipList']), this['tipList']['push'](_0x1a474d);
                            }
                            this['tRot'] = _0x52f3b6['tweenLoop'](0xbb8, this, this['tweenRot'], 0x1), this['w1'] = this['vars']('W1'), this['w2'] = this['vars']('W2'), this['_setLiving'](!0x0);
                        }
                    },
                    {
                        'key': 'showTip',
                        'value': function _0x1349b4(_0x2346d8, _0x4dc846) {
                            var _0x2ecf8c = this['tipList']['pop']();
                            _0x2ecf8c && (_0x4dc846 ? _0x2ecf8c['showH'](_0x2346d8) : _0x2ecf8c['showV'](_0x2346d8));
                        }
                    },
                    {
                        'key': 'showInteri' + 'm1',
                        'value': function _0x10c5e2(_0x3c5b02) {
                            this['onCpl'] = _0x3c5b02, this['interim1']['visible'] = this['block']['visible'] = !0x0, _0x52f3b6['tweenTiny'](0x12c, this, this['tweenAlpha'], this['tweenAlpha' + 'Cpl'], !0x0);
                        }
                    },
                    {
                        'key': 'tweenAlpha',
                        'value': function _0x526691(_0x1116d3) {
                            this['interim1']['alpha'] = _0x1116d3['factor'];
                        }
                    },
                    {
                        'key': 'tweenAlpha' + 'Cpl',
                        'value': function _0x259b1f() {
                            this['onCpl'] && (this['onCpl'](), this['onCpl'] = null), _0x52f3b6['tweenTiny'](0x1f4, this, this['tweenAlpha' + '2'], this['tweenAlpha' + 'Cpl2'], !0x0, Laya['Ease']['linearNone'], 0xc8);
                        }
                    },
                    {
                        'key': 'tweenAlpha' + '2',
                        'value': function _0x4fad28(_0x1fc2fc) {
                            this['interim1']['alpha'] = 0x1 - _0x1fc2fc['factor'];
                        }
                    },
                    {
                        'key': 'tweenAlpha' + 'Cpl2',
                        'value': function _0x2c8047() {
                            this['interim1']['visible'] = this['block']['visible'] = !0x1;
                        }
                    },
                    {
                        'key': 'showInteri' + 'm2',
                        'value': function _0x215875(_0x3e961d) {
                            this['onCpl'] = _0x3e961d, this['interim2']['visible'] = this['block']['visible'] = !0x0, this['cacheSize']['setValue'](0.6 * Laya['stage']['width'], 0.6 * Laya['stage']['height']), _0x52f3b6['tweenTiny'](0x12c, this, this['tweenScale'], this['tweenScale' + 'Cpl'], !0x0);
                        }
                    },
                    {
                        'key': 'tweenScale',
                        'value': function _0x2e5d68(_0x4e78c8) {
                            _0x52f3b6['lerp_Vec2'](this['zeroSize'], this['cacheSize'], _0x4e78c8);
                            var _0x107ff9 = _0x4e78c8['outParams'][0x0][0x0],
                                _0x3c03ea = _0x4e78c8['outParams'][0x0][0x1];
                            this['lt']['size'](_0x107ff9, _0x3c03ea), this['lb']['size'](_0x107ff9, _0x3c03ea), this['rt']['size'](_0x107ff9, _0x3c03ea), this['rb']['size'](_0x107ff9, _0x3c03ea);
                        }
                    },
                    {
                        'key': 'tweenScale' + 'Cpl',
                        'value': function _0x3c6d91() {
                            this['onCpl'] && (this['onCpl'](), this['onCpl'] = null), _0x52f3b6['tweenTiny'](0x190, this, this['tweenScale' + '2'], this['tweenScale' + 'Cpl2'], !0x0, Laya['Ease']['linearNone'], 0xfa);
                        }
                    },
                    {
                        'key': 'tweenScale' + '2',
                        'value': function _0x5c0eb7(_0x2dd360) {
                            _0x52f3b6['lerp_Vec2'](this['cacheSize'], this['zeroSize'], _0x2dd360);
                            var _0x2a716b = _0x2dd360['outParams'][0x0][0x0],
                                _0x280720 = _0x2dd360['outParams'][0x0][0x1];
                            this['lt']['size'](_0x2a716b, _0x280720), this['lb']['size'](_0x2a716b, _0x280720), this['rt']['size'](_0x2a716b, _0x280720), this['rb']['size'](_0x2a716b, _0x280720);
                        }
                    },
                    {
                        'key': 'tweenScale' + 'Cpl2',
                        'value': function _0x102eb3() {
                            this['interim2']['visible'] = this['block']['visible'] = !0x1;
                        }
                    },
                    {
                        'key': 'ctrlWait',
                        'value': function _0x5a3741(_0x1b7b51) {
                            _0x1b7b51 ? (this['waitting']['visible'] = this['block']['visible'] = !0x0, this['tRot']['play']()) : _0x52f3b6['tweenTiny'](0xc8, this, this['tweenWaitA' + 'lpha'], this['tweenWaitA' + 'lphaCpl'], !0x0, Laya['Ease']['linearNone'], 0x12c);
                        }
                    },
                    {
                        'key': 'tweenWaitA' + 'lpha',
                        'value': function _0xbefff1(_0x4a6426) {
                            this['waitting']['alpha'] = 0x1 - _0x4a6426['factor'];
                        }
                    },
                    {
                        'key': 'tweenWaitA' + 'lphaCpl',
                        'value': function _0x30d704() {
                            this['tRot']['stop'](), this['waitting']['visible'] = this['block']['visible'] = !0x1;
                        }
                    },
                    {
                        'key': 'tweenRot',
                        'value': function _0x2687df(_0x899698) {
                            this['w1']['rotation'] = this['w2']['rotation'] = 0x168 * _0x899698['factor'];
                        }
                    },
                    {
                        'key': 'ctrlMask',
                        'value': function _0x2bd782(_0x2e3d88) {
                            this['block']['visible'] = _0x2e3d88;
                        }
                    },
                    {
                        'key': '_initGuide',
                        'value': function _0x1a86fa() {
                            var _0x20701c = new Laya['Sprite']();
                            Laya['stage']['addChild'](_0x20701c), _0x20701c['cacheAs'] = 'bitmap';
                            var _0x3b0d97 = new Laya['Sprite']();
                            _0x20701c['addChild'](_0x3b0d97), _0x3b0d97['alpha'] = 0.5, _0x3b0d97['graphics']['drawRect'](0x0, 0x0, Laya['stage']['width'], Laya['stage']['height'], '#000');
                            var _0x488960 = new Laya['Sprite']();
                            _0x20701c['addChild'](_0x488960), _0x488960['blendMode'] = 'destinatio' + 'n-out';
                            var _0x421947 = new Laya['HitArea']();
                            _0x421947['hit']['drawRect'](0x0, 0x0, Laya['stage']['width'], Laya['stage']['height'], '#000'), _0x20701c['hitArea'] = _0x421947, _0x20701c['mouseEnabl' + 'ed'] = !0x0, this['guideConta' + 'iner'] = _0x20701c, this['hitArea'] = _0x421947, this['interactio' + 'nArea'] = _0x488960;
                        }
                    },
                    {
                        'key': 'guideRect',
                        'value': function _0x4f1e95(_0x150737, _0x45c53e, _0x456718, _0x5f4ff1, _0x2e3af8, _0x3681f3, _0x2aa5e5, _0x21cf71) {
                            this['_before'](), this['hitArea']['unHit']['clear'](), this['hitArea']['unHit']['drawRect'](_0x150737, _0x45c53e, _0x456718, _0x5f4ff1, '#000000'), this['interactio' + 'nArea']['graphics']['clear'](), this['interactio' + 'nArea']['graphics']['drawRect'](_0x150737, _0x45c53e, _0x456718, _0x5f4ff1, '#000000'), this['finger']['visible'] = !0x0, this['finger']['pos'](_0x2e3af8, _0x3681f3), this['_after'](_0x2e3af8, _0x3681f3, _0x2aa5e5, _0x21cf71);
                        }
                    },
                    {
                        'key': 'guideCircl' + 'e',
                        'value': function _0x9cdb56(_0xf46033, _0x46d5c2, _0x5d0ae5, _0x404981, _0x4cf70e, _0x57239c, _0x4c910b) {
                            this['_before'](), this['hitArea']['unHit']['clear'](), this['hitArea']['unHit']['drawCircle'](_0xf46033, _0x46d5c2, _0x5d0ae5, '#000000'), this['interactio' + 'nArea']['graphics']['clear'](), this['interactio' + 'nArea']['graphics']['drawCircle'](_0xf46033, _0x46d5c2, _0x5d0ae5, '#000000'), this['finger']['visible'] = !0x0, this['finger']['pos'](_0x404981, _0x4cf70e), this['_after'](_0x404981, _0x4cf70e, _0x57239c, _0x4c910b);
                        }
                    },
                    {
                        'key': 'guide',
                        'value': function _0x336b12(_0x9ccc79) {
                            this['_before']();
                            var _0x3b258d = 1.1 * _0x9ccc79['width'],
                                _0x1e5a81 = 1.1 * _0x9ccc79['height'],
                                _0x290d09 = _0x9ccc79['x'] - _0x3b258d * _0x9ccc79['anchorX'],
                                _0x309793 = _0x9ccc79['y'] - _0x1e5a81 * _0x9ccc79['anchorY'],
                                _0x3f07e5 = _0x9ccc79['x'] + _0x3b258d * (_0x9ccc79['anchorX'] - 0.5),
                                _0xba7d2d = _0x9ccc79['y'] + _0x1e5a81 * (_0x9ccc79['anchorY'] - 0.5);
                            this['hitArea']['unHit']['clear'](), this['hitArea']['unHit']['drawRect'](_0x290d09, _0x309793, _0x3b258d, _0x1e5a81, '#000000'), this['interactio' + 'nArea']['graphics']['clear'](), this['interactio' + 'nArea']['graphics']['drawRect'](_0x290d09, _0x309793, _0x3b258d, _0x1e5a81, '#000000'), this['finger']['visible'] = !0x0, this['finger']['pos'](_0x3f07e5, _0x3f07e5), this['_after'](_0x3f07e5, _0xba7d2d, _0x3f07e5 + 0x8, _0xba7d2d + 0x8);
                        }
                    },
                    {
                        'key': '_before',
                        'value': function _0x379630() {
                            this['guideConta' + 'iner'] || this['_initGuide'](), this['ctrlGuide'](!0x0);
                        }
                    },
                    {
                        'key': '_after',
                        'value': function _0x392de4(_0x53d0b2, _0x4ae7c1, _0x3c0adc, _0x603b71) {
                            var _0x29146e = this;
                            this['tFinger'] = _0x52f3b6['tweenLoop'](0x1f4, null, function(_0x5dd683) {
                                _0x52f3b6['lerp_Num'](_0x53d0b2, _0x3c0adc, _0x5dd683, 0x0), _0x52f3b6['lerp_Num'](_0x4ae7c1, _0x603b71, _0x5dd683, 0x1), _0x29146e['finger']['pos'](_0x5dd683['outParams'][0x0][0x0], _0x5dd683['outParams'][0x1][0x0]);
                            }, 0x2), this['tFinger']['play']();
                        }
                    },
                    {
                        'key': 'ctrlGuide',
                        'value': function _0x2860a8(_0x37ff49) {
                            this['guideConta' + 'iner'] && (this['finger']['visible'] = this['guideConta' + 'iner']['visible'] = _0x37ff49), this['tFinger'] && (this['tFinger']['discard'](), this['tFinger'] = null);
                        }
                    }
                ]), _0x1b10ef;
            }(_0x127e22);
            _0x1a500a['UITop'] = _0x3861fc, _0x1a500a['UIPromo'] = function(_0x189627) {
                _inherits2(_0x41aeec, _0x189627);
                var _0x3501d2 = _createSuper2(_0x41aeec);

                function _0x41aeec() {
                    var _0x12634e;
                    return _classCallCheck2(this, _0x41aeec), (_0x12634e = _0x3501d2['apply'](this, arguments), _0x12634e['_openType'] = _0x292907['Promo'], _0x12634e['p101List'] = []), _0x12634e;
                }
                return _createClass2(_0x41aeec, [{
                        'key': 'onInit',
                        'value': function _0x2c9ff2() {
                            this['_setLiving'](!0x0);
                            for (var _0x301258 = 0x1; _0x301258 <= 0x6; _0x301258++) {
                                var _0x453afd = this['attachCom']('P101_' ['concat'](_0x301258), _0x10ed77['P101']);
                                this['p101List']['push'](_0x453afd), _0x453afd['shake'] = !0x0, _0x453afd['autoRefres' + 'h'] = !0x0;
                            }
                            this['p102'] = this['attachCom']('P102', _0x10ed77['P102']), this['p103'] = this['attachCom']('P103', _0x10ed77['P103']), this['p104'] = this['attachCom']('P104', _0x10ed77['P104']), this['p105'] = this['attachCom']('P105', _0x10ed77['P105']), this['p106'] = this['attachCom']('P106', _0x10ed77['P106']);
                        }
                    },
                    {
                        'key': 'hide',
                        'value': function _0x464b61() {
                            var _0x39dc14 = _createForOfIteratorHelper2(this['p101List']),
                                _0x53fc06;
                            try {
                                for (_0x39dc14['s'](); !(_0x53fc06 = _0x39dc14['n']())['done'];) {
                                    var _0x32174f = _0x53fc06['value'];
                                }
                            } catch (_0x58c55d) {
                                _0x39dc14['e'](_0x58c55d);
                            } finally {
                                _0x39dc14['f']();
                            }
                        }
                    },
                    {
                        'key': 'attachCom',
                        'value': function _0x26b5c2(_0x3fa628, _0x18ba5b) {
                            var _0x3bf28f = this['obj'][_0x3fa628]['addCompone' + 'nt'](_0x18ba5b);
                            return _0x3bf28f['onInit'](), _0x3bf28f;
                        }
                    },
                    {
                        'key': 'showP',
                        'value': function _0x4e4f1a(_0x1fbefc, _0x2052ff) {
                            if (!_0x3aa0a2['banPromo']) {
                                if (0x65 == _0x1fbefc) {
                                    var _0xbbd5f0 = _0x2052ff['length'];
                                    for (var _0x4da964 = 0x0; _0x4da964 < this['p101List']['length']; _0x4da964++) {
                                        var _0x2da57d = this['p101List'][_0x4da964];
                                        _0x4da964 < _0xbbd5f0 ? _0x2da57d['showPromo'](_0x2052ff[_0x4da964]) : _0x2da57d['hidePromo']();
                                    }
                                } else
                                    this['p' + _0x1fbefc]['showPromo']();
                            }
                        }
                    },
                    {
                        'key': 'hideP',
                        'value': function _0x2c6623(_0x22ca90) {
                            if (0x65 == _0x22ca90) {
                                var _0x3371a8 = _createForOfIteratorHelper2(this['p101List']),
                                    _0x3c9fc5;
                                try {
                                    for (_0x3371a8['s'](); !(_0x3c9fc5 = _0x3371a8['n']())['done'];) {
                                        var _0x15ca0a = _0x3c9fc5['value'];
                                        _0x15ca0a['hidePromo']();
                                    }
                                } catch (_0x275806) {
                                    _0x3371a8['e'](_0x275806);
                                } finally {
                                    _0x3371a8['f']();
                                }
                            } else
                                this['p' + _0x22ca90]['hidePromo']();
                        }
                    }
                ]), _0x41aeec;
            }(_0x127e22);
            var _0x33c81a = function(_0x4156a2) {
                _inherits2(_0x34e102, _0x4156a2);
                var _0x4edb54 = _createSuper2(_0x34e102);

                function _0x34e102() {
                    return _classCallCheck2(this, _0x34e102), _0x4edb54['apply'](this, arguments);
                }
                return _createClass2(_0x34e102, [{
                        'key': 'init',
                        'value': function _0x385fed(_0x3d1c71) {
                            this['belong'] = _0x3d1c71, this['contentT'] = this['owner']['getChildAt'](0x0), void 0x0 === _0x34e102['initX'] && (_0x34e102['initX'] = this['obj']['x'], _0x34e102['initY'] = this['obj']['y']), this['obj']['visible'] = !0x1, this['tBg'] = _0x52f3b6['tweenCust'](0x12c, this, this['tweenAlpha'], this['tweenAlpha' + 'Cpl'], !0x0), this['tVertPos'] = _0x52f3b6['tweenCust'](0x1c2, this, this['tweenVertP' + 'os'], this['tweenVertP' + 'osCpl'], !0x0, Laya['Ease']['linearNone'], 0x15e), this['tHorzPosIn'] = _0x52f3b6['tweenCust'](0x12c, this, this['tweenHorzP' + 'osIn'], this['tweenHorzP' + 'osInCpl'], !0x0, Laya['Ease']['backOut']), this['tHorzPosOu' + 't'] = _0x52f3b6['tweenCust'](0x12c, this, this['tweenHorzP' + 'osOut'], this['clearSelf'], !0x0, Laya['Ease']['backIn'], 0x15e);
                        }
                    },
                    {
                        'key': 'obj',
                        'get': function _0x5d3794() {
                            return this['owner'];
                        }
                    },
                    {
                        'key': 'clearSelf',
                        'value': function _0x4c7462() {
                            this['obj']['visible'] = !0x1, this['belong']['push'](this);
                        }
                    },
                    {
                        'key': 'tweenAlpha',
                        'value': function _0x3295c9(_0x371a32) {
                            this['obj']['alpha'] = _0x371a32['factor'];
                        }
                    },
                    {
                        'key': 'tweenAlpha' + 'Cpl',
                        'value': function _0x548312() {
                            0x0 == this['moving'] ? (this['moving'] = 0x1, this['tVertPos']['play']()) : 0x2 == this['moving'] && (this['moving'] = 0x0, this['clearSelf']());
                        }
                    },
                    {
                        'key': 'tweenVertP' + 'os',
                        'value': function _0xb05499(_0x468c64) {
                            _0x52f3b6['lerp_Num'](_0x34e102['MoveY'][0x0], _0x34e102['MoveY'][0x1], _0x468c64), this['obj']['y'] = _0x468c64['outParams'][0x0][0x0];
                        }
                    },
                    {
                        'key': 'tweenVertP' + 'osCpl',
                        'value': function _0x6bc35c() {
                            this['moving'] = 0x2, this['tBg']['reverse']();
                        }
                    },
                    {
                        'key': 'showV',
                        'value': function _0x1da878(_0x2dc131) {
                            this['moving'] = 0x0, this['contentT']['text'] = _0x2dc131, this['obj']['visible'] = !0x0, this['obj']['pos'](_0x34e102['initX'], _0x34e102['MoveY'][0x0]), this['tBg']['play']();
                        }
                    },
                    {
                        'key': 'tweenHorzP' + 'osIn',
                        'value': function _0x543414(_0x17ab7c) {
                            _0x52f3b6['lerp_Num'](_0x34e102['MoveX'][0x0], _0x34e102['initX'], _0x17ab7c), this['obj']['x'] = _0x17ab7c['outParams'][0x0][0x0];
                        }
                    },
                    {
                        'key': 'tweenHorzP' + 'osInCpl',
                        'value': function _0x384a53() {
                            this['tHorzPosOu' + 't']['play']();
                        }
                    },
                    {
                        'key': 'tweenHorzP' + 'osOut',
                        'value': function _0x24b3fa(_0x145b17) {
                            _0x52f3b6['lerp_Num'](_0x34e102['initX'], _0x34e102['MoveX'][0x1], _0x145b17), this['obj']['x'] = _0x145b17['outParams'][0x0][0x0];
                        }
                    },
                    {
                        'key': 'showH',
                        'value': function _0x5c5352(_0x1dc327) {
                            this['contentT']['text'] = _0x1dc327, this['obj']['alpha'] = 0x1, this['obj']['visible'] = !0x0, this['obj']['pos'](_0x34e102['MoveX'][0x0], _0x34e102['initY']), this['tHorzPosIn']['play']();
                        }
                    }
                ]), _0x34e102;
            }(Laya['Script']);
            _0x33c81a['MoveY'] = [
                0xc8,
                0x1e
            ], _0x33c81a['MoveX'] = [
                0x41a, -0x15e
            ];
            var _0x58af5f = function(_0x51b054) {
                _inherits2(_0x4fc24c, _0x51b054);
                var _0x375a46 = _createSuper2(_0x4fc24c);

                function _0x4fc24c() {
                    return _classCallCheck2(this, _0x4fc24c), _0x375a46['apply'](this, arguments);
                }
                return _createClass2(_0x4fc24c, [{
                        'key': 'bg',
                        'get': function _0x4e17e5() {
                            return this['owner'];
                        }
                    },
                    {
                        'key': 'onAwake',
                        'value': function _0x15ba1a() {
                            this['fg'] = this['owner']['getChildAt'](0x0), this['mask'] = this['fg']['mask'], this['width'] = this['mask']['width'], this['flag'] = this['owner']['getChildBy' + 'Name']('Flag'), this['flag'] && (this['flagInitX'] = this['flag']['x']), this['virtualV'] = 0x0, this['hl'] = this['owner']['getChildBy' + 'Name']('HL'), this['hl'] && (this['tHL'] = _0x52f3b6['tweenCust'](0xc8, this, this['tweenHL']), this['hl']['alpha'] = 0x0);
                        }
                    },
                    {
                        'key': 'aspect',
                        'value': function _0x577c49() {
                            var _0x2ebbda = this['_value'] * this['width'];
                            _0x2ebbda < 0x1 && (_0x2ebbda = 0x1), this['moveFg'] ? this['fg']['width'] = _0x2ebbda : this['mask']['width'] = _0x2ebbda, this['flag'] && (this['flag']['x'] = this['flagInitX'] + _0x2ebbda);
                        }
                    },
                    {
                        'key': 'setValue',
                        'value': function _0x5c6ae0(_0x558cbf) {
                            this['virtualV'] = 0x0, this['_value'] = this['targV'] = _0x4a6d92['clamp'](_0x558cbf, 0x0, 0x1), this['aspect']();
                        }
                    },
                    {
                        'key': 'addValue',
                        'value': function _0xe23120(_0xf75530) {
                            var _0x4eedf2 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x1;
                            if (_0x4eedf2) {
                                this['targV'] += _0xf75530;
                                var _0x2fe65d = this['targV'] - Math['floor'](this['targV']);
                                _0xf75530 > 0x0 && (this['targV'] = 0x1 - _0x2fe65d < 0.0001 ? 0x0 : _0x2fe65d), this['virtualV'] += _0xf75530;
                            } else
                                this['_value'] = _0x4a6d92['clamp'](this['_value'] + _0xf75530, 0x0, 0x1), this['aspect']();
                        }
                    },
                    {
                        'key': 'tweenHL',
                        'value': function _0x20d18f(_0x4358b9) {
                            var _0x3b0b34 = _0x4358b9['factor'];
                            _0x3b0b34 < 0.5 ? _0x3b0b34 *= 0x2 : _0x3b0b34 = 0x1 - 0x2 * (_0x3b0b34 - 0.5), this['hl']['alpha'] = _0x3b0b34;
                        }
                    },
                    {
                        'key': 'onUpdate',
                        'value': function _0x5e2229() {
                            if (this['virtualV'] > 0x0) {
                                var _0x285196 = 0.01,
                                    _0x482fa7 = this['virtualV'] - _0x285196;
                                _0x482fa7 <= 0x0 && (_0x285196 = this['virtualV'], _0x482fa7 = 0x0), this['virtualV'] = _0x482fa7;
                                var _0x32baa0 = this['_value'] + _0x285196;
                                (_0x32baa0 >= 0x1 || 0x0 == this['virtualV'] && 0x0 == this['targV'] && 0x0 != _0x32baa0) && (_0x32baa0 = 0x0, this['hl'] && this['tHL']['play']()), this['_value'] = _0x32baa0, this['aspect']();
                            }
                        }
                    }
                ]), _0x4fc24c;
            }(Laya['Script']);
            _0x1a500a['ProgressBa' + 'r'] = _0x58af5f;
            var _0x58b822 = function(_0x1fd5fe) {
                _inherits2(_0x40b021, _0x1fd5fe);
                var _0x31fd75 = _createSuper2(_0x40b021);

                function _0x40b021() {
                    return _classCallCheck2(this, _0x40b021), _0x31fd75['apply'](this, arguments);
                }
                return _createClass2(_0x40b021, [{
                        'key': 'curIdx',
                        'get': function _0x100a6d() {
                            return this['_curIdx'];
                        },
                        'set': function _0x375d11(_0x1d096b) {
                            this['isCancel'] ? this['_curIdx'] == _0x1d096b ? (this['onTabView'](this['owner']['getChildAt'](this['_curIdx']), !0x1, this['_curIdx']), this['onTabChang' + 'e'](this['_curIdx'], !0x1), this['_curIdx'] = -0x1) : this['doChangeTa' + 'b'](_0x1d096b) : this['_curIdx'] != _0x1d096b && this['doChangeTa' + 'b'](_0x1d096b);
                        }
                    },
                    {
                        'key': 'doChangeTa' + 'b',
                        'value': function _0x12e004(_0x1d4e19) {
                            -0x1 != this['_curIdx'] && this['onTabView'](this['owner']['getChildAt'](this['_curIdx']), !0x1, this['_curIdx']), this['_curIdx'] = _0x1d4e19, this['onTabView'](this['owner']['getChildAt'](this['_curIdx']), !0x0, this['_curIdx']), this['onTabChang' + 'e'](this['_curIdx'], !0x0);
                        }
                    },
                    {
                        'key': 'init',
                        'value': function _0x5ecf03(_0xbfa878, _0x4b4024, _0x2c7484, _0x37f5fe) {
                            var _0x39bbbd = this;
                            this['onTabChang' + 'e'] = _0xbfa878, this['onTabView'] = _0x4b4024, this['isCancel'] = _0x37f5fe, this['_curIdx'] = _0x2c7484;
                            var _0x149124 = function _0x255884(_0x1a85e4) {
                                var _0x1cc88f = _0x39bbbd['owner']['getChildAt'](_0x1a85e4);
                                _0x1cc88f['on'](Laya['Event']['CLICK'], null, function() {
                                    _0x39bbbd['curIdx'] = _0x1a85e4;
                                }), _0x39bbbd['onTabView'](_0x1cc88f, _0x1a85e4 == _0x2c7484, _0x1a85e4);
                            };
                            for (var _0x261c12 = 0x0; _0x261c12 < this['owner']['numChildre' + 'n']; _0x261c12++) {
                                _0x149124(_0x261c12);
                            } -
                            0x1 != _0x2c7484 && this['onTabChang' + 'e'](_0x2c7484, !0x0);
                        }
                    },
                    {
                        'key': 'force',
                        'value': function _0x49b8af(_0x4f524e) {
                            -0x1 == _0x4f524e && this['isCancel'] ? -0x1 != this['_curIdx'] && (this['onTabView'](this['owner']['getChildAt'](this['_curIdx']), !0x1, this['_curIdx']), this['_curIdx'] = -0x1) : this['_curIdx'] == _0x4f524e ? this['onTabChang' + 'e'](_0x4f524e, !0x0) : this['doChangeTa' + 'b'](_0x4f524e);
                        }
                    }
                ]), _0x40b021;
            }(Laya['Script']);
            _0x1a500a['PageTab'] = _0x58b822;
            var _0x361224 = function(_0x1092a8) {
                _inherits2(_0x334ff9, _0x1092a8);
                var _0x3d01f8 = _createSuper2(_0x334ff9);

                function _0x334ff9() {
                    return _classCallCheck2(this, _0x334ff9), _0x3d01f8['apply'](this, arguments);
                }
                return _createClass2(_0x334ff9, [{
                        'key': 'color',
                        'set': function _0x421f16(_0xb92fb9) {
                            this['nt']['color'] = _0xb92fb9;
                        }
                    },
                    {
                        'key': 'init',
                        'value': function _0x7d6c24() {
                            var _0x1c8598 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : this['dfFmt'],
                                _0x5848c1 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0xc8;
                            this['fmt'] = _0x1c8598, this['nt'] = this['owner'];
                            var _0xc72497 = 0.5 * this['nt']['width'],
                                _0x42b2d0 = 0.5 * this['nt']['height'];
                            this['nt']['pivot'](_0xc72497, _0x42b2d0), this['nt']['pos'](this['nt']['x'] + _0xc72497, this['nt']['y'] + _0x42b2d0), this['tScale'] = _0x52f3b6['tweenCust'](_0x5848c1, this, this['tweenScale'], this['tweenScale' + 'Cpl'], !0x0);
                        }
                    },
                    {
                        'key': 'dfFmt',
                        'value': function _0x1ad75e(_0x492aa8) {
                            return _0x492aa8;
                        }
                    },
                    {
                        'key': 'resetNum',
                        'value': function _0x177c2b(_0x455678) {
                            this['counter'] = 0x0, this['targV'] = this['curV'] = _0x455678, this['nt']['text'] = this['fmt'](_0x455678);
                        }
                    },
                    {
                        'key': 'setNum',
                        'value': function _0x4f7627(_0x36df3f) {
                            this['targV'] = _0x36df3f, this['tScale']['play']();
                        }
                    },
                    {
                        'key': 'addNum',
                        'value': function _0x4d7f03(_0x582a5b) {
                            this['targV'] += _0x582a5b, this['tScale']['play']();
                        }
                    },
                    {
                        'key': 'setNumFrom',
                        'value': function _0x4bcdb0(_0x2e053d, _0xbad624) {
                            this['resetNum'](_0xbad624), this['setNum'](_0x2e053d);
                        }
                    },
                    {
                        'key': 'tweenScale',
                        'value': function _0x381e01(_0x2c6206) {
                            var _0x39a971;
                            _0x39a971 = _0x2c6206['factor'] < 0.5 ? 0x1 + 0.3 * _0x2c6206['factor'] / 0.5 : 1.3 - 0.3 * (_0x2c6206['factor'] / 0.5 - 0x1), this['nt']['scale'](_0x39a971, _0x39a971);
                        }
                    },
                    {
                        'key': 'tweenScale' + 'Cpl',
                        'value': function _0x1f5c5e() {
                            this['nt']['scale'](0x1, 0x1);
                        }
                    },
                    {
                        'key': 'onUpdate',
                        'value': function _0x370d8f() {
                            if (this['curV'] != this['targV'] && (this['counter'] += Laya['timer']['delta'], this['counter'] >= 0x1e)) {
                                this['counter'] = 0x0;
                                var _0x53d813 = this['targV'] - this['curV'],
                                    _0x1cc76d = Math['floor'](_0x53d813 / 0x5);
                                0x0 == _0x1cc76d && (_0x1cc76d = _0x53d813 > 0x0 ? 0x1 : -0x1), this['curV'] += _0x1cc76d, this['nt']['text'] = this['fmt'](this['curV']);
                            }
                        }
                    }
                ]), _0x334ff9;
            }(Laya['Script']);
            _0x1a500a['SmartNumbe' + 'r'] = _0x361224;
        }(_0x2f6137 = _0x558c54['UI'] || (_0x558c54['UI'] = {})),
        function(_0x34906f) {
            _0x34906f['Mgr'] = function() {
                function _0x53d6b5() {
                    _classCallCheck2(this, _0x53d6b5);
                }
                return _createClass2(_0x53d6b5, [{
                        'key': 'init',
                        'value': function _0x3bef9d(_0x4be77b) {
                            _0x3aa0a2['isSubPkg'] ? (this['pkgFlag'] = 0x0, this['pkgInfo'] = _0x3aa0a2['subPkgInfo'], this['segment'] = _0x4be77b / this['pkgInfo']['length'], this['loadPkg_wx']()) : (_0x1e643b['notify']('preloadSte' + 'p', _0x4be77b), _0x7b6ddb['autoLoadNe' + 'xt']());
                        }
                    },
                    {
                        'key': 'loadPkg_wx',
                        'value': function _0x41d9a1() {
                            var _0x6b45d2 = this;
                            if (this['pkgFlag'] == this['pkgInfo']['length'])
                                _0x7b6ddb['autoLoadNe' + 'xt']();
                            else {
                                var _0x4c452b = this['pkgInfo'][this['pkgFlag']],
                                    _0x4d4e82 = _0x4c452b['name'],
                                    _0x596b67 = _0x4c452b['root'];
                                Laya['Browser']['window']['wx']['loadSubpac' + 'kage']({
                                    'name': _0x4d4e82,
                                    'success': function _0x4900f9(_0x64cd56) {
                                        _0x1e643b['notify']('preloadSte' + 'p', _0x6b45d2['segment']), Laya['MiniAdpter']['subNativeF' + 'iles'][_0x4d4e82] = _0x596b67, Laya['MiniAdpter']['nativefile' + 's']['push'](_0x596b67), _0x6b45d2['pkgFlag']++, _0x6b45d2['loadPkg_wx']();
                                    },
                                    'fail': function _0x4064f4(_0x57f821) {
                                        console['error']('load\x20' ['concat'](_0x4d4e82, '\x20err:\x20'), _0x57f821);
                                    }
                                });
                            }
                        }
                    }
                ]), _0x53d6b5;
            }();
        }(_0x2a3f62 = _0x558c54['SubPkg'] || (_0x558c54['SubPkg'] = {})),
        function(_0xc7b649) {
            _0xc7b649['BaseState'] = function() {
                function _0x469643() {
                    _classCallCheck2(this, _0x469643), this['inited'] = !0x1;
                }
                return _createClass2(_0x469643, [{
                    'key': 'tryEnter',
                    'value': function _0x2a27ac(_0x50571f) {
                        this['inited'] || (this['inited'] = !0x0, this['onInit']()), this['onEnter'](_0x50571f);
                    }
                }]), _0x469643;
            }(), _0xc7b649['StateMachi' + 'ne'] = function() {
                function _0x28284a(_0x3e54ae, _0x3557ac) {
                    _classCallCheck2(this, _0x28284a), (this['isStart'] = !0x1, this['stateMap'] = {});
                    for (var _0x2aa402 = 0x0; _0x2aa402 < _0x3557ac['length']; _0x2aa402++) {
                        var _0x45d470 = new(0x0, _0x3557ac[_0x2aa402])();
                        _0x45d470['host'] = _0x3e54ae, _0x45d470['fsm'] = this, this['stateMap'][_0x45d470['name']] = _0x45d470, 0x0 == _0x2aa402 && (this['curState'] = _0x45d470);
                    }
                }
                return _createClass2(_0x28284a, [{
                        'key': 'to',
                        'value': function _0xc61f3c(_0x5d9843, _0x5b3a7b) {
                            if (this['isStart'] && this['curState']['name'] != _0x5d9843) {
                                var _0x482d69 = this['stateMap'][_0x5d9843];
                                _0x482d69 && (this['curState']['onExit'](), this['curState'] = _0x482d69, this['curState']['tryEnter'](_0x5b3a7b));
                            }
                        }
                    },
                    {
                        'key': 'start',
                        'value': function _0x3da43c(_0x386021) {
                            this['isStart'] = !0x0, this['curState']['tryEnter'](_0x386021);
                        }
                    }
                ]), _0x28284a;
            }();
        }(_0x3ddaa5 = _0x558c54['Fsm'] || (_0x558c54['Fsm'] = {})),
        function(_0x3461b0) {
            var _0x31c9f4 = function() {
                function _0x2ee5c1() {
                    _classCallCheck2(this, _0x2ee5c1);
                }
                return _createClass2(_0x2ee5c1, null, [{
                        'key': 'start',
                        'value': function _0xa746ef() {
                            var _0x414310 = _createForOfIteratorHelper2(_0x2ee5c1['mgrs']),
                                _0x24ecb9;
                            try {
                                for (_0x414310['s'](); !(_0x24ecb9 = _0x414310['n']())['done'];) {
                                    var _0x2086dc = _0x24ecb9['value'];
                                    _0x2086dc['I'] = new _0x2086dc();
                                }
                            } catch (_0x5576cc) {
                                _0x414310['e'](_0x5576cc);
                            } finally {
                                _0x414310['f']();
                            }
                            _0x2ee5c1['fsm'] = new _0x22cf92(this, [
                                _0x10ed77['Game_Init'],
                                _0x10ed77['Game_Ready'],
                                _0x10ed77['Game_Main'],
                                _0x10ed77['Game_Settl' + 'e']
                            ]), _0x2ee5c1['fsm']['start']();
                        }
                    },
                    {
                        'key': 'readyAll',
                        'value': function _0x38d284() {
                            _0x2ee5c1['autoLoadNe' + 'xt']();
                        }
                    },
                    {
                        'key': 'autoLoadNe' + 'xt',
                        'value': function _0x3c8450() {
                            _0x2ee5c1['curLoadPos'] += 0x1;
                            var _0x4d183d = _0x2ee5c1['mgrs'][_0x2ee5c1['curLoadPos']];
                            _0x4d183d ? _0x4d183d['I']['init'](_0x2ee5c1['loadSeg'][_0x2ee5c1['curLoadPos']]) : Laya['timer']['once'](0x12c, null, function() {
                                _0x1e643b['notify']('preloadCpl');
                            });
                        }
                    },
                    {
                        'key': 'playSound',
                        'value': function _0x3fd18a(_0x44edc0) {
                            return Laya['SoundManag' + 'er']['playSound'](_0x3aa0a2['getSoundPa' + 'th'](_0x44edc0, 0x1));
                        }
                    },
                    {
                        'key': 'playMusic',
                        'value': function _0x307d09(_0x35bb46) {}
                    },
                    {
                        'key': 'checkSign',
                        'value': function _0x52eb74() {
                            var _0x2134dd = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x0,
                                _0x491140 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x7,
                                _0x8bf247 = 0x0,
                                _0x5de6a3 = _0x347ed4['getPlayerD' + 'ata']('lastSignTs');
                            if (_0x5de6a3) {
                                var _0xff3db4 = _0x347ed4['getPlayerD' + 'ata']('signTimes'),
                                    _0x5c998d = _0x4a6d92['checkNewDa' + 'y'](_0x5de6a3);
                                _0x2134dd && _0x5c998d && _0xff3db4 == _0x491140 && (_0x347ed4['setValue']('signTimes', 0x0), _0xff3db4 = 0x0), _0x8bf247 = _0xff3db4 < _0x491140 ? _0x5c998d ? 0x1 : 0x2 : 0x3;
                            } else
                                _0x8bf247 = 0x1;
                            return _0x8bf247;
                        }
                    },
                    {
                        'key': 'signWithou' + 'tReward',
                        'value': function _0x182155() {
                            _0x347ed4['setValue']('lastSignTs', Date['now']()), _0x347ed4['deltaNum']('signTimes', 0x1);
                        }
                    },
                    {
                        'key': 'sign',
                        'value': function _0x5bffeb(_0x1ea40f) {
                            var _0x4816c6 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x1,
                                _0x1e004c = _0x347ed4['getPlayerD' + 'ata']('signTimes'),
                                _0x38ebfc = _0x4816c6 * _0x35167b['SignConf']['arr'][_0x1e004c]['reward'];
                            return _0x347ed4['deltaNum'](_0x1ea40f, _0x38ebfc), _0x2ee5c1['signWithou' + 'tReward'](), _0x38ebfc;
                        }
                    }
                ]), _0x2ee5c1;
            }();
            _0x31c9f4['mgrs'] = [
                _0x2a3f62['Mgr'],
                _0x71c609['Mgr'],
                _0x5d5646['Mgr'],
                _0x41f321['Mgr'],
                _0x436dc0['Mgr'],
                _0x2f6137['Mgr'],
                _0x1df2ef['Mgr']
            ], _0x31c9f4['loadSeg'] = [
                0.3,
                0.02,
                0.02,
                0.4,
                0.02,
                0.1,
                0.14
            ], _0x31c9f4['curLoadPos'] = -0x1, _0x3461b0['Mgr'] = _0x31c9f4;
        }(_0x43c458 = _0x558c54['Game'] || (_0x558c54['Game'] = {}));
    }(_0x3675a5 || (_0x3675a5 = {})), _0x3675a5['SubPkg']['Mgr'];
    var _0x1e643b = _0x3675a5['Event']['Mgr'],
        _0x52f3b6 = _0x3675a5['Tween']['Mgr'],
        _0x2eda85 = (_0x3675a5['Tween']['Tweener'], _0x3675a5['Resource']['Mgr']),
        _0x347ed4 = _0x3675a5['Data']['Mgr'],
        _0x4bf231 = _0x3675a5['Scene']['Mgr'],
        _0x339081 = _0x3675a5['UI']['Mgr'],
        _0x15bf21 = _0x3675a5['UI']['UIBase'],
        _0x5ab522 = (_0x3675a5['UI']['UIDebug'], _0x3675a5['UI']['UITop'], _0x3675a5['UI']['UIPromo'], _0x3675a5['UI']['OpenType']),
        _0x7b6ddb = _0x3675a5['Game']['Mgr'],
        _0x22cf92 = _0x3675a5['Fsm']['StateMachi' + 'ne'],
        _0x9bd6c0 = _0x3675a5['Fsm']['BaseState'],
        _0x3ec987 = _0x3675a5['Resource']['BaseObj'],
        _0x419bea = _0x3675a5['Resource']['ObjPool'],
        _0x4c25f8 = function() {
            function _0x231977() {
                _classCallCheck2(this, _0x231977);
            }
            return _createClass2(_0x231977, null, [{
                    'key': 'init',
                    'value': function _0x277198() {
                        _0x231977['initShare'](), _0x231977['initNative'](), _0x231977['checkShort' + 'cut'](), _0x231977['initWx']();
                    }
                },
                {
                    'key': 'showReward',
                    'value': function _0x368c59(_0x2be1f6) {
                        platform['getInstanc' + 'e']()['showReward'](_0x2be1f6);
                        return;
                        _0x3aa0a2['debug'] && _0x2be1f6();
                        var _0x13bb7a = new TJ['API']['AdService']['Param']();
                        _0x13bb7a['cbi']['Add'](TJ['Define']['Event']['Reward'], function() {
                            _0x2be1f6(), _0x7b6ddb['playMusic']('bgm');
                        }), _0x13bb7a['cbi']['Add'](TJ['Define']['Event']['NoAds'], function() {
                            _0x7b6ddb['playMusic']('bgm'), _0x339081['tip']('暂无视频');
                        }), _0x13bb7a['cbi']['Add'](TJ['Define']['Event']['Close'], function() {
                            _0x7b6ddb['playMusic']('bgm');
                        }), TJ['API']['AdService']['ShowReward'](_0x13bb7a), _0x7b6ddb['playMusic']('bgm');
                    }
                },
                {
                    'key': 'ShowCustom' + 'Param',
                    'value': function _0xebbd3d() {
                        var _0x460e7a = this;
                        console['log']('ShowCustom' + 'Param');
                        var _0x9a2312 = new TJ['Platform']['AppRt']['Extern']['WX']['CreateCust' + 'omAdParam']();
                        _0x9a2312['adUnitId'] = 'adunit-ea1' + 'd3b711cd19' + '235', _0x9a2312['top'] = 0x14, _0x9a2312['left'] = 0x14, this['Custombann' + 'er'] = TJ['Platform']['AppRt']['Extern']['WX']['CreateCust' + 'omAd'](_0x9a2312), this['Custombann' + 'er']['OnError'](function(_0x50caa9) {
                            console['log']('ShowCustom' + 'Param\x20OnEr' + 'ror', JSON['stringify'](_0x50caa9));
                        }), this['Custombann' + 'er']['OnLoad'](function(_0x52a20e) {
                            console['log']('ShowCustom' + 'Param\x20OnLo' + 'ad', JSON['stringify'](_0x52a20e)), _0x460e7a['Custombann' + 'er']['Show']();
                        });
                    }
                },
                {
                    'key': 'CloseCusto' + 'mParam',
                    'value': function _0x1f1016() {
                        console['log']('CloseCusto' + 'mParam'), this['Custombann' + 'er']['Destroy']();
                    }
                },
                {
                    'key': 'showInsert',
                    'value': function _0x22c52d() {
                        TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['VIVO_AppRt'] ? _0x339081['show']('UISubTest8') : TJ['API']['AdService']['ShowNormal'](new TJ['API']['AdService']['Param']());
                    }
                },
                {
                    'key': 'showNormal' + '2',
                    'value': function _0x11030f() {
                        TJ['API']['AdService']['ShowNormal'](new TJ['API']['AdService']['Param']());
                    }
                },
                {
                    'key': 'showBanner',
                    'value': function _0x4320c2() {
                        TJ['API']['AdService']['ShowBanner'](new TJ['API']['AdService']['Param']());
                    }
                },
                {
                    'key': 'hideBanner',
                    'value': function _0x1d61be() {
                        TJ['API']['AdService']['RemoveBann' + 'er'](new TJ['API']['AdService']['Param']());
                    }
                },
                {
                    'key': 'initNative',
                    'value': function _0x3a9ca6() {}
                },
                {
                    'key': 'showNative',
                    'value': function _0x2ef6d5() {}
                },
                {
                    'key': 'recoardEv',
                    'value': function _0x2b218a(_0x2b0435) {}
                },
                {
                    'key': 'checkShort' + 'cut',
                    'value': function _0x38e09f(_0x10dd6b) {}
                },
                {
                    'key': 'installSho' + 'rtcut',
                    'value': function _0x3c9eb2(_0x32e8d5) {}
                },
                {
                    'key': 'initWx',
                    'value': function _0x1f944b() {
                        _0x3aa0a2['onWx'] && (_0x231977['wxAdapter'] = new _0x2f0373['Adapter']());
                    }
                },
                {
                    'key': 'wxBanner',
                    'value': function _0x10d0dc() {
                        var _0x4bf784 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0x1;
                        _0x3aa0a2['onWx'] && (_0x4bf784 ? _0x231977['showBanner']() : _0x231977['hideBanner']());
                    }
                },
                {
                    'key': 'lureShare',
                    'value': function _0x3d5ab9(_0x473cc3) {
                        if (TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['SQ_AppRt'])
                            _0x231977['ShowSQShar' + 'e'](_0x473cc3);
                        else {
                            if (!_0x3aa0a2['onWx'])
                                return;
                            _0x231977['wxAdapter']['doLureShar' + 'e'](_0x473cc3);
                        }
                    }
                },
                {
                    'key': 'wxShare',
                    'value': function _0x24131a() {
                        TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['SQ_AppRt'] && _0x231977['ShowSQShar' + 'e'](null), TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && this['wx']['shareAppMe' + 'ssage']({
                            'title': this['shareConte' + 'nt'],
                            'imageUrl': this['shareImgUr' + 'l'],
                            'query': ''
                        });
                    }
                },
                {
                    'key': 'wxShareApp' + 'Mes',
                    'value': function _0x837003() {
                        TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && this['wx']['shareAppMe' + 'ssage']({
                            'title': this['shareConte' + 'nt'],
                            'imageUrl': this['shareImgUr' + 'l'],
                            'query': ''
                        });
                    }
                },
                {
                    'key': 'isWxVideo',
                    'value': function _0x722b40() {
                        if (_0x3aa0a2['onWx'])
                            return _0x231977['wxAdapter']['isVideo'];
                    }
                },
                {
                    'key': 'initShare',
                    'value': function _0x10f6f8() {
                        var _0x1cd768 = this;
                        TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && (this['wx']['onShareApp' + 'Message'](function() {
                            return {
                                'title': _0x1cd768['shareConte' + 'nt'],
                                'imageUrl': _0x1cd768['shareImgUr' + 'l'],
                                'query': ''
                            };
                        }), this['wx']['showShareM' + 'enu']({
                            'withShareTicket': !0x0,
                            'success': null,
                            'fail': null,
                            'complete': null
                        }));
                    }
                },
                {
                    'key': 'ShowSQShar' + 'e',
                    'value': function _0x1b226d(_0x138a99) {
                        console['log']('点击手Q分享》》》》' + '》》》》》');
                        var _0x1e69b9 = new TJ['Platform']['AppRt']['Extern']['QQ']['ShareAppMe' + 'ssageParam']();
                        _0x1e69b9['title'] = '当二维的消除，立体了' + '起来，你确定还会玩吗' + '？', _0x1e69b9['imageUrl'] = 'http://h5.' + 'tomatojoy.' + 'cn/wx/shar' + 'epic/qq/im' + 'g/ppl.jpg', _0x1e69b9['success'] = function() {
                            _0x138a99();
                        }, _0x1e69b9['fail'] = function() {}, TJ['Platform']['AppRt']['Extern']['QQ']['ShareAppMe' + 'ssage'](_0x1e69b9);
                    }
                }
            ]), _0x231977;
        }(),
        _0x2f0373;
    _0x4c25f8['Guide'] = 0x0, _0x4c25f8['SkinRed'] = 0x1, _0x4c25f8['havenewski' + 'n'] = 0x0, _0x4c25f8['normalturn'] = !0x0, _0x4c25f8['wx'] = Laya['Browser']['window']['wx'], _0x4c25f8['shareImgUr' + 'l'] = 'http://h5.' + 'tomatojoy.' + 'cn/wx/shar' + 'epic/qq/im' + 'g/ppl.jpg', _0x4c25f8['shareConte' + 'nt'] = '当二维的消除，立体了' + '起来，你确定还会玩吗' + '？',
        function(_0x575fbc) {
            _0x575fbc['Adapter'] = function() {
                function _0x45d3f0() {
                    _classCallCheck2(this, _0x45d3f0), (this['shareItv'] = 0x36ee80, this['shareTimes'] = 0x0, this['lastShareT' + 's'] = 0x0, this['prk_init'] = 'platform_i' + 'nit', this['prk_shareT' + 'imes'] = 'platform_s' + 'hareTimes', this['prk_shareT' + 's'] = 'platform_s' + 'hareTs', this['confNum'] = 0x0, this['started'] = !0x1, this['shieldScen' + 'es'] = [
                        0x3e8,
                        0x3ed,
                        0x3ee,
                        0x3f3,
                        0x3f4,
                        0x3f5,
                        0x3f9,
                        0x401,
                        0x406,
                        0x407,
                        0x408,
                        0x412,
                        0x417,
                        0x418,
                        0x419,
                        0x41e,
                        0x452
                    ], this['shieldVers' + 'ion'] = !0x1, this['shieldArea'] = !0x1, this['shieldtime'] = !0x1, this['showVideo'] = [], this['shieldUser'] = !0x1, this['GetGameCfg']());
                }
                return _createClass2(_0x45d3f0, [{
                        'key': 'GetGameCfg',
                        'value': function() {
                            var _0x1c6eb1 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x483841() {
                                var _0x1f83d0, _0x5cbf24;
                                return _regenerator['default']['wrap'](function _0x36a0d0(_0x45ee2d) {
                                    while (0x1) {
                                        switch (_0x45ee2d['prev'] = _0x45ee2d['next']) {
                                            case 0x0:
                                                _0x1f83d0 = 0x0;
                                            case 0x1:
                                                if (!(_0x1f83d0 < 0x3)) {
                                                    _0x45ee2d['next'] = 0xb;
                                                    break;
                                                }
                                                _0x45ee2d['next'] = 0x4;
                                                return TJ['Develop']['Yun']['Config']['GameCfg']();
                                            case 0x4:
                                                _0x5cbf24 = _0x45ee2d['sent'];
                                                if (!(null != _0x5cbf24)) {
                                                    _0x45ee2d['next'] = 0x8;
                                                    break;
                                                }
                                                this['onGameCfgS' + 'uccess'](_0x5cbf24);
                                                return _0x45ee2d['abrupt']('break', 0xb);
                                            case 0x8:
                                                _0x1f83d0++, _0x45ee2d['next'] = 0x1;
                                                break;
                                            case 0xb:
                                            case 'end':
                                                return _0x45ee2d['stop']();
                                        }
                                    }
                                }, _0x483841, this);
                            }));

                            function _0x3f779e() {
                                return _0x1c6eb1['apply'](this, arguments);
                            }
                            return _0x3f779e;
                        }()
                    },
                    {
                        'key': 'onGameCfgS' + 'uccess',
                        'value': function _0x2898f3(_0x290775) {
                            this['configInfo'] = _0x290775, this['confNum']++, 0x1 == this['confNum'] && this['start']();
                        }
                    },
                    {
                        'key': 'wx',
                        'get': function _0xbc742() {
                            return Laya['Browser']['window']['wx'];
                        }
                    },
                    {
                        'key': 'start',
                        'value': function _0x44ddf4() {
                            var _0x32cf7f = this;
                            if (this['configInfo']['status'] && (this['shieldVers' + 'ion'] = TJ['API']['AppInfo']['VersionNam' + 'e']() == this['configInfo']['codeVer']), null != TJ['Develop']['Yun']['Location']['ip']) {
                                var _0x39f74b = TJ['Develop']['Yun']['Location']['city'];
                                if ('' != this['configInfo']['sharemodec' + 'ity']) {
                                    if ('all' == this['configInfo']['sharemodec' + 'ity'])
                                        this['shieldArea'] = !0x0;
                                    else {
                                        this['shieldArea'] = !0x1;
                                        var _0x4daea4 = this['configInfo']['sharemodec' + 'ity']['split'](',');
                                        for (var _0x2ad3bb = 0x0; _0x2ad3bb < _0x4daea4['length']; _0x2ad3bb++) {
                                            if (_0x39f74b['indexOf'](_0x4daea4[_0x2ad3bb]) >= 0x0) {
                                                this['shieldArea'] = !0x0;
                                                break;
                                            }
                                        }
                                    }
                                } else
                                    this['shieldArea'] = !0x1;
                            } else
                                this['shieldArea'] = !0x0;
                            if (this['configInfo']['sharemodet' + 'ime']['status']) {
                                var _0x111ead = this['configInfo']['sharemodet' + 'ime']['time']['split']('-'),
                                    _0x23e29c = new Date();
                                _0x23e29c['getHours']() >= Number(_0x111ead[0x0]) && _0x23e29c['getHours']() <= Number(_0x111ead[0x1]) ? this['shieldtime'] = !0x0 : this['shieldtime'] = !0x1;
                            } else
                                this['shieldtime'] = !0x1;
                            var _0x34f4d9 = this['configInfo']['usingShare' + 'ID']['split']('|'),
                                _0x594168 = [],
                                _0x48f94e = [],
                                _0x2405af = 0x0;
                            for (_0x2ad3bb = 0x0; _0x2ad3bb < _0x34f4d9['length']; _0x2ad3bb++) {
                                var _0x275e30 = _0x34f4d9[_0x2ad3bb]['split'](':');
                                _0x594168['push'](_0x275e30[0x0]), _0x48f94e['push'](Number(_0x275e30[0x1])), _0x2405af += _0x48f94e[_0x48f94e['length'] - 0x1];
                            }
                            var _0x53b4cf = _0x4a6d92['randomInRa' + 'nge_i'](0x0, _0x2405af - 0x1),
                                _0x59cf81 = '',
                                _0x70776e = 0x0;
                            for (var _0x4e4dde = 0x0; _0x4e4dde < _0x48f94e['length']; _0x4e4dde++) {
                                if (_0x53b4cf > _0x70776e && _0x53b4cf < _0x70776e + _0x48f94e[_0x4e4dde]) {
                                    _0x59cf81 = _0x594168[_0x4e4dde];
                                    break;
                                }
                                _0x70776e += _0x48f94e[_0x4e4dde];
                            }
                            var _0x17a377 = this['configInfo']['sharepoint']['split']('|');
                            for (var _0x40d76b = 0x0; _0x40d76b < _0x17a377['length']; _0x40d76b++) {
                                var _0x1ebb47 = _0x17a377[_0x40d76b]['split']('0');
                                for (var _0x2246d9 = 0x0; _0x2246d9 < Number(_0x1ebb47[0x1]); _0x2246d9++) {
                                    this['showVideo']['push']('2' == _0x1ebb47[0x0]);
                                }
                            }
                            for (_0x2ad3bb = 0x0; _0x2ad3bb < this['configInfo']['shareconte' + 'nt']['length']; _0x2ad3bb++) {
                                this['configInfo']['shareconte' + 'nt'][_0x2ad3bb]['shareID'] == _0x59cf81 && (this['shareConte' + 'nt'] = this['configInfo']['shareconte' + 'nt'][_0x2ad3bb]['text'], this['shareImgUr' + 'l'] = this['configInfo']['shareconte' + 'nt'][_0x2ad3bb]['image']);
                            }
                            var _0x56aa10 = this['wx']['getLaunchO' + 'ptionsSync']();
                            this['shieldUser'] = this['shieldScen' + 'es']['indexOf'](_0x56aa10['scene']) >= 0x0, this['wx']['onShow'](function(_0x3ee3d8, _0x3f050e, _0xa848a6, _0x4ec974) {
                                _0x32cf7f['lureShareI' + 'nfo'] && _0x32cf7f['lureShareI' + 'nfo']['cb']['call'](_0x32cf7f, _0x32cf7f['lureShareI' + 'nfo']['ts'], _0x32cf7f['lureShareI' + 'nfo']['onSuc']), _0x32cf7f['lureShareI' + 'nfo'] = null;
                            }), this['wx']['onShareApp' + 'Message'](function() {
                                return {
                                    'title': _0x32cf7f['shareConte' + 'nt'],
                                    'imageUrl': _0x32cf7f['shareImgUr' + 'l'],
                                    'query': ''
                                };
                            }), this['wx']['showShareM' + 'enu']({
                                'withShareTicket': !0x0,
                                'success': null,
                                'fail': null,
                                'complete': null
                            }), this['initData'](), this['started'] = !0x0;
                        }
                    },
                    {
                        'key': 'initData',
                        'value': function _0x46c2f8() {
                            Laya['LocalStora' + 'ge']['getItem'](this['prk_init']) || (Laya['LocalStora' + 'ge']['setItem'](this['prk_init'], '1'), Laya['LocalStora' + 'ge']['setItem'](this['prk_shareT' + 'imes'], '0'), Laya['LocalStora' + 'ge']['setItem'](this['prk_shareT' + 's'], Date['now']()['toString']()));
                            var _0x3db1dc = Number(Laya['LocalStora' + 'ge']['getItem'](this['prk_shareT' + 'imes'])),
                                _0x51fd25 = Number(Laya['LocalStora' + 'ge']['getItem'](this['prk_shareT' + 's']));
                            this['shareTimes'] = _0x3db1dc, this['lastShareT' + 's'] = _0x51fd25;
                        }
                    },
                    {
                        'key': 'isSheild',
                        'get': function _0x4dc0dd() {
                            return this['shieldArea'] || this['shieldUser'] || this['shieldVers' + 'ion'] || this['shieldtime'];
                        }
                    },
                    {
                        'key': 'isVideo',
                        'get': function _0x921006() {
                            return !(this['started'] && !this['isSheild'] && (this['shareTimes']++, !this['showVideo'][this['shareTimes'] % this['showVideo']['length']]));
                        }
                    },
                    {
                        'key': 'doLureShar' + 'e',
                        'value': function _0x4a9ca2(_0x5e4729) {
                            var _0x1adb34 = Date['now']();
                            _0x1adb34 - this['lastShareT' + 's'] >= this['shareItv'] && (this['shareTimes'] = 0x0, this['lastShareT' + 's'] = _0x1adb34), this['lureShareI' + 'nfo'] = {
                                'cb': this['onLureShar' + 'eFinish'],
                                'ts': Date['now'](),
                                'onSuc': _0x5e4729
                            }, this['share']();
                        }
                    },
                    {
                        'key': 'share',
                        'value': function _0x23323d() {
                            this['wx']['shareAppMe' + 'ssage']({
                                'title': this['shareConte' + 'nt'],
                                'imageUrl': this['shareImgUr' + 'l'],
                                'query': ''
                            });
                        }
                    },
                    {
                        'key': 'onLureShar' + 'eFinish',
                        'value': function _0x54fd1f(_0x5b2b25, _0xab890c) {
                            var _0x4ee696 = !0x1;
                            Date['now']() - _0x5b2b25 > 0xbb8 && Math['random']() < 0.7 && (_0x4ee696 = !0x0, Laya['LocalStora' + 'ge']['setItem'](this['prk_shareT' + 's'], this['lastShareT' + 's']['toString']())), _0x4ee696 ? _0xab890c() : _0x339081['tip']('分享失败，求助群友试' + '试吧~');
                        }
                    },
                    {
                        'key': 'IsNewDAY',
                        'value': function _0x3359a5() {
                            var _0x48131f = 0x0,
                                _0x3abd35 = _0x347ed4['getPlayerD' + 'ata']('lastDay'),
                                _0x2a65af = new Date();
                            return _0x3abd35 ? (_0x48131f = _0x347ed4['getPlayerD' + 'ata']('lastDay')) > _0x2a65af['getDate']() ? (console['log']('新的一天'), _0x347ed4['setValue']('lastDay', _0x2a65af['getDate']()), !0x0) : _0x48131f == _0x2a65af['getDate']() ? (console['log']('当前天'), !0x1) : (console['log']('新的一天'), _0x347ed4['setValue']('lastDay', _0x2a65af['getDate']()), !0x0) : (0x1 == _0x2a65af['getDate']() ? _0x347ed4['setValue']('lastDay', 0x1f) : _0x347ed4['setValue']('lastDay', 0x1), !0x0);
                        }
                    }
                ]), _0x45d3f0;
            }();
        }(_0x2f0373 || (_0x2f0373 = {}));
    var _0x538e42 = function() {
        function _0x4b66d1() {
            _classCallCheck2(this, _0x4b66d1);
        }
        return _createClass2(_0x4b66d1, null, [{
                'key': 'checkUnloc' + 'kSkin',
                'value': function _0x517ba0() {
                    console['log']('侦测皮肤，+++++' + '++++++++++' + '++++++');
                    var _0x42e78f = _0x347ed4['getPlayerD' + 'ata']('skinList'),
                        _0x4ed7f3 = _0x347ed4['getPlayerD' + 'ata']('lv'),
                        _0x4ee73c = _0x339081['get']('UIMain')['score'],
                        _0x2ee02e = _0x347ed4['getPlayerD' + 'ata']('best'),
                        _0x5cec17 = [];
                    _0x4ee73c > _0x2ee02e && (_0x2ee02e = _0x4ee73c);
                    var _0x2bd802 = _createForOfIteratorHelper2(_0x35167b['SkinConf']['arr']),
                        _0xc35e9;
                    try {
                        for (_0x2bd802['s'](); !(_0xc35e9 = _0x2bd802['n']())['done'];) {
                            var _0x21d8bd = _0xc35e9['value'],
                                _0x28b00f = _0x42e78f[_0x21d8bd['id']]; -
                            0x1 != _0x28b00f && (0x2 == _0x21d8bd['cond'] ? (_0x28b00f = _0x2ee02e >= _0x21d8bd['norm'] ? -0x1 : _0x2ee02e, _0x42e78f[_0x21d8bd['id']] = _0x28b00f) : 0x3 == _0x21d8bd['cond'] && (_0x28b00f = _0x4ed7f3 >= _0x21d8bd['norm'] ? -0x1 : _0x4ed7f3, _0x42e78f[_0x21d8bd['id']] = _0x28b00f), -0x1 == _0x28b00f && _0x5cec17['push'](_0x21d8bd['name']));
                        }
                    } catch (_0x483a7f) {
                        _0x2bd802['e'](_0x483a7f);
                    } finally {
                        _0x2bd802['f']();
                    }
                    if (_0x347ed4['setObject']('skinList'), _0x5cec17['length'] > 0x0) {
                        var _0x374e0d = 0x0,
                            _0xd19c3c = {
                                'update': function _0x5da958() {
                                    if (_0x5cec17['length'] > 0x0) {
                                        if ((_0x374e0d += Laya['timer']['delta']) > 0xfa) {
                                            _0x374e0d = 0x0, _0x339081['tip']('Unlocked\x20' ['concat'](_0x5cec17['pop']()));
                                            var _0x412268 = _0x347ed4['getPlayerD' + 'ata']('guide');
                                            null == _0x412268 && (_0x347ed4['setValue']('guide', 0x1), _0x412268 = _0x347ed4['getPlayerD' + 'ata']('guide')), _0x4c25f8['havenewski' + 'n'] = 0x1, _0x4c25f8['Guide'] = _0x412268, console['log']('当前有是否有引导\x20\x20' + 'guide', _0x412268, 'Sdk.Guide', _0x4c25f8['Guide']);
                                        }
                                    } else
                                        Laya['timer']['clearAll'](_0xd19c3c);
                                }
                            };
                        Laya['timer']['frameLoop'](0x1, _0xd19c3c, _0xd19c3c['update']);
                    }
                }
            },
            {
                'key': 'checkBest',
                'value': function _0x5b114d() {
                    console['log']('回到主页2');
                    var _0x7c36b3 = _0x339081['get']('UIMain')['score'];
                    console['log']('回到主页3'), (_0x7c36b3 > _0x347ed4['getPlayerD' + 'ata']('best') && _0x347ed4['setValue']('best', _0x7c36b3), _0x7b6ddb['fsm']['to']('Game_Settl' + 'e')), console['log']('回到主页4');
                }
            },
            {
                'key': 'vosWx',
                'value': function _0x5519d0(_0x16e0a4) {
                    var _0x151034;
                    _0x151034 = !_0x3aa0a2['onWx'] || _0x4c25f8['isWxVideo'](), _0x16e0a4['skin'] = _0x151034 ? 'game/vedio' + '.png' : 'game/wx2.p' + 'ng', _0x16e0a4['vos_state'] = _0x151034;
                }
            }
        ]), _0x4b66d1;
    }();
    _0x538e42['layerScore'] = 0x4, _0x538e42['upLvExp'] = 0x4, _0x538e42['clearItv'] = 0xa, _0x538e42['smokeColor'] = new Laya['Vector4'](0x1, 0x1, 0x1, 0x1), _0x538e42['colorGroup'] = [
        [
            [
                0.82,
                0.5,
                0.47
            ],
            [
                0.9,
                0.8,
                0.62
            ],
            '#796345'
        ],
        [
            [
                0.34,
                0.85,
                0.63
            ],
            [
                0x1,
                0.74,
                0.51
            ],
            '#745339'
        ],
        [
            [
                0.27,
                0.67,
                0.57
            ],
            [
                0.44,
                0.69,
                0.75
            ],
            '#2E616F'
        ],
        [
            [
                0.52,
                0.74,
                0.61
            ],
            [
                0.63,
                0.81,
                0.8
            ],
            '#3C6862'
        ],
        [
            [
                0.98,
                0.67,
                0.44
            ],
            [
                0.88,
                0.9,
                0.78
            ],
            '#AB7141'
        ],
        [
            [
                0.27,
                0.61,
                0.98
            ],
            [
                0.55,
                0.8,
                0.86
            ],
            '#3161A0'
        ],
        [
            [
                0x1,
                0.5,
                0.55
            ],
            [
                0.34,
                0.87,
                0.87
            ],
            '#436F6F'
        ],
        [
            [
                0.51,
                0.75,
                0.96
            ],
            [
                0.96,
                0.6,
                0.37
            ],
            '#875B3F'
        ],
        [
            [
                0x1,
                0.84,
                0.38
            ],
            [
                0x1,
                0.4,
                0.44
            ],
            '#743233'
        ]
    ];
    var _0x1f67fa = function(_0x471d72) {
        _inherits2(_0x20f20a, _0x471d72);
        var _0x5bfaca = _createSuper2(_0x20f20a);

        function _0x20f20a() {
            var _0x484945;
            return _classCallCheck2(this, _0x20f20a), (_0x484945 = _0x5bfaca['apply'](this, arguments), _0x484945['others'] = []), _0x484945;
        }
        return _createClass2(_0x20f20a, [{
                'key': 'onInit',
                'value': function _0x46c46b() {}
            },
            {
                'key': 'onRecover',
                'value': function _0x5a8738(_0x723752) {
                    var _0x3abd47, _0x154ffb;
                    _0x1e643b['reg'](_0x1c7f6f['changeSkin'], this, this['setSkin']), this['obj'] = _0x2eda85['getLh']('Stack1'), _0x20f20a['heightUnit'] || (_0x20f20a['heightUnit'] = this['trans']['localScale' + 'Y']), _0x3abd47 = _0x723752, _0x154ffb = _slicedToArray2(_0x3abd47, 0x3), this['coordLayer'] = _0x154ffb[0x0], this['coordIndex'] = _0x154ffb[0x1], this['isFree'] = _0x154ffb[0x2], _0x3abd47, this['variation'] = 0x0, this['others']['length'] = 0x0, this['setSkin'](_0x538e42['runningSki' + 'n']), this['trans']['localRotat' + 'ionEuler']['setValue'](0x0, 0x0, 0x0);
                }
            },
            {
                'key': 'setSkin',
                'value': function _0x3b8124(_0x3dee27) {
                    var _0x30a7e6 = this['obj']['getChildAt'](0x0),
                        _0x2d2bea = _0x20f20a['getMesh'](_0x3dee27);
                    _0x2d2bea['id'] != _0x30a7e6['meshFilter']['sharedMesh']['id'] && (_0x30a7e6['meshFilter']['sharedMesh'] = _0x2d2bea);
                    var _0x4d832a = _0x30a7e6['meshRender' + 'er']['material'],
                        _0x3d01dd = _0x20f20a['getTex'](_0x3dee27);
                    _0x3d01dd['id'] != _0x4d832a['albedoText' + 'ure']['id'] && (_0x4d832a['albedoText' + 'ure'] = _0x3d01dd), _0x30a7e6['meshRender' + 'er']['castShadow'] = !0x0, _0x30a7e6['meshRender' + 'er']['receiveSha' + 'dow'] = !0x0;
                }
            },
            {
                'key': 'onRecycle',
                'value': function _0x4a0507() {
                    _get2(_getPrototypeOf2(_0x20f20a['prototype']), 'onRecycle', this)['call'](this), _0x1e643b['offCaller'](this);
                }
            },
            {
                'key': 'checkFree',
                'value': function _0x5d3ee5() {
                    if (this['others']['length'] > 0x0) {
                        var _0x24f146 = _createForOfIteratorHelper2(this['others']),
                            _0x272ed5;
                        try {
                            for (_0x24f146['s'](); !(_0x272ed5 = _0x24f146['n']())['done'];) {
                                var _0x277398 = _0x272ed5['value'];
                                _0x277398['isFree'] = !0x0;
                            }
                        } catch (_0x519f30) {
                            _0x24f146['e'](_0x519f30);
                        } finally {
                            _0x24f146['f']();
                        }
                        this['others']['length'] = 0x0;
                    }
                }
            }
        ], [{
                'key': 'getTex',
                'value': function _0x40c9f4(_0x38be1e) {
                    var _0x263eb0 = _0x20f20a['_texList'][_0x38be1e];
                    if (!_0x263eb0) {
                        var _0x40304c = _0x35167b['SkinConf']['map'][_0x38be1e]['tex'];
                        _0x263eb0 = _0x20f20a['_texList'][_0x38be1e] = Laya['loader']['getRes'](('res3d/Asse' + 'ts/StackRe' + 's/uv/uv_')['concat'](_0x40304c, '.jpg'));
                    }
                    return _0x263eb0;
                }
            },
            {
                'key': 'getMesh',
                'value': function _0xea2322(_0x393ece) {
                    var _0x1ca90f = _0x35167b['SkinConf']['map'][_0x393ece]['column'] ? 0x1 : 0x0;
                    return 0x0 == _0x20f20a['_meshList']['length'] && (_0x20f20a['_meshList']['push'](Laya['loader']['getRes']('res3d/Asse' + 'ts/StackRe' + 's/shuiguo-' + '_polySurfa' + 'ce12.lm')), _0x20f20a['_meshList']['push'](Laya['loader']['getRes']('res3d/Asse' + 'ts/StackRe' + 's/pisa-pol' + 'ySurface52' + '.lm'))), _0x20f20a['_meshList'][_0x1ca90f];
                }
            },
            {
                'key': 'rotRight',
                'value': function _0x3b7311(_0x536c20) {
                    _0x536c20['coordIndex'] = (_0x536c20['coordIndex'] + 0x1) % 0x4;
                }
            },
            {
                'key': 'rotLeft',
                'value': function _0x8b0916(_0x492c3a) {
                    _0x492c3a['coordIndex'] = 0x0 == _0x492c3a['coordIndex'] ? 0x3 : _0x492c3a['coordIndex'] - 0x1;
                }
            },
            {
                'key': 'rotVx',
                'value': function _0x34f7b1(_0x262c68, _0xc5452b) {
                    _0x262c68['coordLayer'] = _0xc5452b - _0x262c68['coordLayer'], _0x262c68['coordIndex'] = _0x20f20a['xMap'][_0x262c68['coordIndex']];
                }
            },
            {
                'key': 'rotVz',
                'value': function _0x59c4e4(_0x4fac3a, _0x585820) {
                    _0x4fac3a['coordLayer'] = _0x585820 - _0x4fac3a['coordLayer'], _0x4fac3a['coordIndex'] = _0x20f20a['zMap'][_0x4fac3a['coordIndex']];
                }
            },
            {
                'key': 'getRandCom' + 'bo',
                'value': function _0x937705() {
                    var _0x35085e = [],
                        _0x3b1109 = Math['random'](),
                        _0x205c9d = _0x3b1109 >= 0.85;
                    for (var _0x136c31 = 0x0, _0x35ecf4 = _0x4a6d92['randomInRa' + 'nge_i'](0x1, 0x4); _0x136c31 < _0x35ecf4; _0x136c31++) {
                        _0x35085e[_0x136c31] = [_0x419bea['get'](_0x20f20a, [
                            _0x136c31,
                            0x0,
                            _0x205c9d
                        ])];
                    }
                    var _0x1ca3e0 = _0x4a6d92['randomInRa' + 'nge_i'](0x0, _0x35085e['length'] - 0x1),
                        _0x195685 = _0x35085e[_0x1ca3e0];
                    if (_0x339081['get']('UIMain') && TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['OPPO_AppRt'] ? (console['log']('>>>>>>>>>>' + '>>>', _0x339081['get']('UIMain')['score']), _0x339081['get']('UIMain')['score'] < 0x64 ? (console['log']('>>>>>>>>>>' + '>>>难度一'), _0x3b1109 < 0.3 ? _0x195685[0x0] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x0,
                            _0x205c9d
                        ]) : _0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ])) : _0x339081['get']('UIMain')['score'] < 0xc8 ? (console['log']('>>>>>>>>>>' + '>>>难度二'), _0x3b1109 < 0.3 ? _0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.6 ? _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]) : _0x195685[0x0] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x0,
                            _0x205c9d
                        ])) : _0x339081['get']('UIMain')['score'] < 0x12c ? (console['log']('>>>>>>>>>>' + '>>>难度三'), _0x3b1109 < 0.25 ? _0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.5 ? _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.7 ? (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x2] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x2,
                            _0x205c9d
                        ])) : _0x195685[0x0] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x0,
                            _0x205c9d
                        ])) : _0x339081['get']('UIMain')['score'] < 0x190 ? (console['log']('>>>>>>>>>>' + '>>>难度四'), _0x3b1109 < 0.23 ? _0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.45 ? _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.7 ? (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x2] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x2,
                            _0x205c9d
                        ])) : (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]))) : (console['log']('>>>>>>>>>>' + '>>>难度五'), _0x3b1109 < 0.17 ? _0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.34 ? _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.51 ? (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x2] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x2,
                            _0x205c9d
                        ])) : _0x3b1109 < 0.68 ? (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ])) : _0x3b1109 < 0.85 && (_0x195685[0x2] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x2,
                            _0x205c9d
                        ]), _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ])))) : (console['log']('<<<<<<<<<<' + '>>>>>>>>>>' + '>>>>>>>>>>' + '>>>'), _0x3b1109 < 0.17 ? _0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.34 ? _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]) : _0x3b1109 < 0.51 ? (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x2] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x2,
                            _0x205c9d
                        ])) : _0x3b1109 < 0.68 ? (_0x195685[0x1] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x1,
                            _0x205c9d
                        ]), _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ])) : _0x3b1109 < 0.85 && (_0x195685[0x2] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x2,
                            _0x205c9d
                        ]), _0x195685[0x3] = _0x419bea['get'](_0x20f20a, [
                            _0x1ca3e0,
                            0x3,
                            _0x205c9d
                        ]))), !_0x205c9d) {
                        var _0x19a55c = _0x195685[0x0]['others'];
                        for (var _0x1e128e = 0x0; _0x1e128e < _0x35085e['length']; _0x1e128e++) {
                            _0x1e128e != _0x1ca3e0 && _0x19a55c['push'](_0x35085e[_0x1e128e][0x0]);
                        }
                    }
                    return _0x35085e;
                }
            },
            {
                'key': 'calcCrest',
                'value': function _0x5adbfd(_0x5aab7a, _0x22b457) {
                    for (var _0x195d1f = 0x0; _0x195d1f < 0x4; _0x195d1f++) {
                        _0x22b457[_0x195d1f] = 0x0;
                    }
                    for (var _0x230919 = _0x5aab7a['length'] - 0x1; _0x230919 >= 0x0; _0x230919--) {
                        var _0xff20f6 = _0x5aab7a[_0x230919],
                            _0x584bf7 = 0x0;
                        for (var _0x3d4055 = 0x0; _0x3d4055 < 0x4; _0x3d4055++) {
                            _0x22b457[_0x3d4055] ? _0x584bf7++ : _0xff20f6[_0x3d4055] && (_0x22b457[_0x3d4055] = _0xff20f6[_0x3d4055]['coordLayer']);
                        }
                        if (0x4 == _0x584bf7)
                            break;
                    }
                }
            },
            {
                'key': 'calcTrough',
                'value': function _0x2ef007(_0xbd88ae, _0x4c989f) {
                    for (var _0x28dc33 = 0x0; _0x28dc33 < 0x4; _0x28dc33++) {
                        _0x4c989f[_0x28dc33] = 0x0;
                    }
                    var _0x5e60f3 = 0x0;
                    for (var _0xd3a2fe = 0x0, _0x57ead1 = _0xbd88ae['length']; _0xd3a2fe < _0x57ead1; _0xd3a2fe++) {
                        var _0x2a4b55 = _0xbd88ae[_0xd3a2fe],
                            _0x393ebd = 0x0;
                        for (var _0x1a0514 = 0x0; _0x1a0514 < 0x4; _0x1a0514++) {
                            _0x2a4b55[_0x1a0514] && (_0x393ebd++, _0x4c989f[_0x1a0514]++);
                        }
                        if (_0x393ebd > 0x1) {
                            _0x5e60f3 = _0xd3a2fe;
                            break;
                        }
                    }
                    return _0x5e60f3;
                }
            },
            {
                'key': 'calcSliceA' + 'ng',
                'value': function _0x57a776(_0x412400) {
                    return 0x5a * _0x412400 - 0x5a;
                }
            }
        ]), _0x20f20a;
    }(_0x3ec987);
    _0x1f67fa['_cls'] = 'Slice', _0x1f67fa['xMap'] = [
        0x3,
        0x2,
        0x1,
        0x0
    ], _0x1f67fa['zMap'] = [
        0x1,
        0x0,
        0x3,
        0x2
    ], _0x1f67fa['_texList'] = [], _0x1f67fa['_meshList'] = [];
    var _0x325382 = function(_0x1985d3) {
        _inherits2(_0x13b1c1, _0x1985d3);
        var _0x5a635d = _createSuper2(_0x13b1c1);

        function _0x13b1c1() {
            var _0x55481c;
            return _classCallCheck2(this, _0x13b1c1), (_0x55481c = _0x5a635d['apply'](this, arguments), _0x55481c['velocity'] = new Laya['Vector3'](), _0x55481c['deltaTime'] = 0.02), _0x55481c;
        }
        return _createClass2(_0x13b1c1, [{
                'key': 'onInit',
                'value': function _0x47c62e() {}
            },
            {
                'key': 'onRecover',
                'value': function _0x1474a6(_0x1d5b8e) {
                    this['obj'] = _0x2eda85['getLh']('Piece1');
                    var _0x43a020 = this['obj']['meshRender' + 'er']['material'],
                        _0x3b6d76 = _0x13b1c1['getMat'](_0x538e42['runningSki' + 'n']);
                    _0x3b6d76['albedoText' + 'ure']['id'] != _0x43a020['albedoText' + 'ure']['id'] && (_0x43a020['albedoText' + 'ure'] = _0x3b6d76['albedoText' + 'ure'], _0x43a020['albedoColo' + 'r'] = _0x3b6d76['albedoColo' + 'r']);
                    var _0x436b08 = _0x4a6d92['randomInRa' + 'nge_f'](-_0x13b1c1['xzRange'], _0x13b1c1['xzRange']),
                        _0x5a1f05 = _0x4a6d92['randomInRa' + 'nge_f'](-_0x13b1c1['xzRange'], _0x13b1c1['xzRange']);
                    _0x4bf231['addObj'](this['obj']), this['trans']['localPosit' + 'ion']['setValue'](_0x436b08, _0x1d5b8e, _0x5a1f05), _0x4a6d92['setVec3'](this['trans'], 'localRotat' + 'ionEuler', 0x0, 0x0, 0x0), this['useUpdate']();
                    var _0x39003f = 0x2 * Math['random']() * Math['PI'];
                    this['velocity']['setValue'](2.5 * Math['cos'](_0x39003f), 2.1, 2.5 * Math['sin'](_0x39003f)), this['rotAxis'] = Math['random']() > 0.5, this['rotStep'] = _0x4a6d92['randomInRa' + 'nge_f'](0x3, 0x8), Math['random']() > 0.5 && (this['rotStep'] *= -0x1);
                }
            },
            {
                'key': 'onUpdate',
                'value': function _0x334d28() {
                    this['simulateTh' + 'row']();
                }
            },
            {
                'key': 'simulateTh' + 'row',
                'value': function _0x5728ef() {
                    var _0x4a7543 = this['trans']['localPosit' + 'ion'],
                        _0x388201 = _0x4a7543['x'] + this['velocity']['x'] * this['deltaTime'],
                        _0x323d56 = _0x4a7543['y'] + this['velocity']['y'] * this['deltaTime'],
                        _0x267af1 = _0x4a7543['z'] + this['velocity']['z'] * this['deltaTime'],
                        _0xb79220 = this['velocity']['x'];
                    _0xb79220 > 0x0 ? (_0xb79220 -= _0x13b1c1['hFade']) <= 0x0 && (_0xb79220 = 0x0) : _0xb79220 < 0x0 && (_0xb79220 += _0x13b1c1['hFade']) >= 0x0 && (_0xb79220 = 0x0), this['velocity']['x'] = _0xb79220;
                    var _0x1270c8 = this['velocity']['z'];
                    _0x1270c8 > 0x0 ? (_0x1270c8 -= _0x13b1c1['hFade']) <= 0x0 && (_0x1270c8 = 0x0) : _0x1270c8 < 0x0 && (_0x1270c8 += _0x13b1c1['hFade']) >= 0x0 && (_0x1270c8 = 0x0), this['velocity']['z'] = _0x1270c8, this['velocity']['y'] -= 0.1, this['trans']['localPosit' + 'ion']['setValue'](_0x388201, _0x323d56, _0x267af1), this['rotAxis'] ? this['trans']['localRotat' + 'ionEulerX'] += this['rotStep'] : this['trans']['localRotat' + 'ionEulerZ'] += this['rotStep'], _0x323d56 < -0x1 && this['recycle']();
                }
            }
        ], [{
            'key': 'getMat',
            'value': function _0x127388(_0x4535af) {
                var _0x14e7ad = _0x13b1c1['_texMat'][_0x4535af];
                if (!_0x14e7ad) {
                    var _0x1c66e6 = _0x35167b['SkinConf']['map'][_0x4535af]['tex'];
                    _0x14e7ad = _0x13b1c1['_texMat'][_0x4535af] = Laya['loader']['getRes'](('res3d/Asse' + 'ts/StackRe' + 's/piece/ma' + 't_')['concat'](_0x1c66e6, '.lmat'));
                }
                return _0x14e7ad;
            }
        }]), _0x13b1c1;
    }(_0x3ec987);
    _0x325382['_cls'] = 'Piece', _0x325382['xzRange'] = 0.5, _0x325382['hFade'] = 0.005, _0x325382['_texMat'] = [];
    var _0x47a010 = function(_0x5db569) {
        _inherits2(_0x1ec341, _0x5db569);
        var _0x59ed9d = _createSuper2(_0x1ec341);

        function _0x1ec341() {
            var _0x4efa04;
            return _classCallCheck2(this, _0x1ec341), (_0x4efa04 = _0x59ed9d['apply'](this, arguments), _0x4efa04['hi'] = -0.014, _0x4efa04['xzPos'] = [
                [-_0x4efa04['hi'],
                    _0x4efa04['hi']
                ],
                [
                    _0x4efa04['hi'],
                    _0x4efa04['hi']
                ],
                [
                    _0x4efa04['hi'], -_0x4efa04['hi']
                ],
                [-_0x4efa04['hi'], -_0x4efa04['hi']]
            ], _0x4efa04['riseVelSco' + 're'] = 0xc8, _0x4efa04['riseStep'] = 0.00006, _0x4efa04['riseMax'] = 0x6, _0x4efa04['rewardEfx'] = [], _0x4efa04['frameMats'] = [], _0x4efa04['crest4'] = [], _0x4efa04['trough4'] = [], _0x4efa04['removeLaye' + 'rs'] = [], _0x4efa04['cacheCol1'] = new Laya['Vector4'](), _0x4efa04['cacheCol2'] = new Laya['Vector4'](), _0x4efa04['specialCol'] = 0x2), _0x4efa04;
        }
        return _createClass2(_0x1ec341, [{
                'key': 'onInit',
                'value': function _0x48d740() {
                    this['root'] = _0x4bf231['addObj'](new Laya['Sprite3D']('Root')), this['top'] = this['root']['addChild'](new Laya['Sprite3D']('Top')), this['setting'] = this['root']['addChild'](new Laya['Sprite3D']('Setting')), this['cam'] = _0x4bf231['getNode']('Camera'), this['cam']['orthograph' + 'ic'] = !0x0, this['cam']['orthograph' + 'icVertical' + 'Size'] = 0x9, this['cam']['transform']['localRotat' + 'ionEulerX'] = -0x19, this['cFrame'] = _0x2eda85['getLh']('Frame'), this['bFrame'] = _0x2eda85['getLh']('Frame'), this['root']['addChild'](this['cFrame']), this['setting']['addChild'](this['bFrame']), _0x4a6d92['setVec3'](this['cFrame']['transform'], 'localPosit' + 'ion', 0x0, 7.5, 0x0);
                    for (var _0x358564 = 0x0; _0x358564 < this['bFrame']['numChildre' + 'n']; _0x358564++) {
                        this['frameMats']['push'](this['bFrame']['getChildAt'](_0x358564)['meshRender' + 'er']['material']);
                    }
                    for (var _0x3589d7 = 0x0; _0x3589d7 < this['cFrame']['numChildre' + 'n']; _0x3589d7++) {
                        this['frameMats']['push'](this['cFrame']['getChildAt'](_0x3589d7)['meshRender' + 'er']['material']);
                    }
                    this['light'] = new Laya['DirectionL' + 'ight'](), this['light']['shadowMode'] = Laya['ShadowMode']['SoftHigh'], this['light']['shadowDist' + 'ance'] = 0x32, this['light']['shadowReso' + 'lution'] = 0x800, this['light']['shadowStre' + 'ngth'] = 0.65, this['light']['shadowCasc' + 'adesMode'] = Laya['ShadowCasc' + 'adesMode']['FourCascad' + 'es'], _0x4bf231['addObj'](this['light']), _0x4a6d92['setVec3'](this['light']['transform'], 'localRotat' + 'ionEuler', -0x32, -0xb, 0x0);
                    var _0x2f3480 = _0x2eda85['getLh']('Quad');
                    this['cam']['addChild'](_0x2f3480), _0x2f3480['transform']['localPosit' + 'ion']['setValue'](0x0, 0x0, -0xe), _0x2f3480['transform']['localScale']['setValue'](0xb, 0x9, 0x1), _0x4a6d92['setVec3'](_0x2f3480['transform'], 'localRotat' + 'ionEuler', 0xb4, 0x0, 0x0), this['bgMat'] = _0x2f3480['meshRender' + 'er']['material'];
                    var _0x110961 = _0x2eda85['getLh']('Reward');
                    for (var _0x1e29fd = 0x0; _0x1e29fd < _0x110961['numChildre' + 'n']; _0x1e29fd++) {
                        var _0x12ed53 = _0x110961['getChildAt'](_0x1e29fd);
                        this['rewardEfx']['push'](_0x12ed53['particleSy' + 'stem']);
                    }
                    this['cam']['addChild'](_0x110961), _0x110961['transform']['localPosit' + 'ion']['setValue'](2.4, -1.4, -0.5), _0x110961['transform']['localScale']['setValue'](1.5, 1.5, 0x1), _0x4a6d92['setVec3'](_0x110961['transform'], 'localRotat' + 'ionEuler', 0x0, 0xb4, 0x0);
                }
            },
            {
                'key': 'playReward' + 'Efx',
                'value': function _0x3ee8c6() {
                    for (var _0x49d0b8 = 0x1; _0x49d0b8 < this['rewardEfx']['length']; _0x49d0b8++) {
                        this['rewardEfx'][_0x49d0b8]['play']();
                    }
                }
            },
            {
                'key': 'setBgColor',
                'value': function _0x2b86af(_0x4cfb46) {
                    var _0x4739c7 = this,
                        _0x415a3c = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : !0x0;
                    if (this['colorId'] != _0x4cfb46) {
                        this['colorId'] = _0x4cfb46;
                        var _0x461cd7 = _0x538e42['colorGroup'][_0x4cfb46],
                            _0x24ae30 = _0x461cd7[0x0],
                            _0x5350b8 = _0x461cd7[0x1];
                        return _0x415a3c ? (this['cacheCol1']['setValue'](_0x24ae30[0x0], _0x24ae30[0x1], _0x24ae30[0x2], 0x1), this['cacheCol2']['setValue'](_0x5350b8[0x0], _0x5350b8[0x1], _0x5350b8[0x2], 0x1), _0x52f3b6['tweenTiny'](0x1f4, null, function(_0x16e78f) {
                            _0x52f3b6['lerp_Vec4'](_0x4739c7['bgMat']['albedoColo' + 'r'], _0x4739c7['cacheCol1'], _0x16e78f, 0x0), _0x52f3b6['lerp_Vec4'](_0x4739c7['cam']['clearColor'], _0x4739c7['cacheCol2'], _0x16e78f, 0x1), _0x4a6d92['setVec4'](_0x4739c7['bgMat'], 'albedoColo' + 'r', _0x16e78f['outParams'][0x0][0x0], _0x16e78f['outParams'][0x0][0x1], _0x16e78f['outParams'][0x0][0x2]), _0x4a6d92['setVec4'](_0x4739c7['cam'], 'clearColor', _0x16e78f['outParams'][0x1][0x0], _0x16e78f['outParams'][0x1][0x1], _0x16e78f['outParams'][0x1][0x2]);
                        })) : (_0x4a6d92['setVec4'](this['bgMat'], 'albedoColo' + 'r', _0x24ae30[0x0], _0x24ae30[0x1], _0x24ae30[0x2], 0x1), _0x4a6d92['setVec4'](this['cam'], 'clearColor', _0x5350b8[0x0], _0x5350b8[0x1], _0x5350b8[0x2], 0x1)), !0x0;
                    }
                }
            },
            {
                'key': 'onRecover',
                'value': function _0x313580() {
                    var _0x13bad3 = this;
                    this['colorId'] = -0x1, this['setBgColor'](0x0, !0x1);
                    var _0x5bcd76 = _createForOfIteratorHelper2(this['frameMats']),
                        _0x241710;
                    try {
                        for (_0x5bcd76['s'](); !(_0x241710 = _0x5bcd76['n']())['done'];) {
                            var _0x14fd9c = _0x241710['value'];
                            _0x4a6d92['setVec4'](_0x14fd9c, 'albedoColo' + 'r', 0x1, 0x1, 0x1, 0x1);
                        }
                    } catch (_0x4d4bac) {
                        _0x5bcd76['e'](_0x4d4bac);
                    } finally {
                        _0x5bcd76['f']();
                    }
                    this['living'] = !0x0, this['allowCheck'] = !0x0, this['pausing'] = !0x0, this['rewardNum'] = 0x0, _0x1e643b['reg'](_0x1c7f6f['pause'], this, this['onPause']), _0x1e643b['reg'](_0x1c7f6f['changeSkin'], this, function(_0xb7fc7) {
                        _0x1ec341['setLightCo' + 'lor'](_0x13bad3['light'], _0xb7fc7);
                    }), console['log']('tgislight+' + '++++++', this['light']), _0x1ec341['setLightCo' + 'lor'](this['light'], _0x538e42['runningSki' + 'n']), this['root']['transform']['localPosit' + 'ion']['setValue'](0x0, 0x1, 0x0), this['root']['transform']['localRotat' + 'ionEulerY'] = 0x28, this['cam']['transform']['localPosit' + 'ion']['setValue'](0x0, 8.5, 0x6), this['top']['transform']['localPosit' + 'ion']['setValue'](0x0, this['cFrame']['transform']['localPosit' + 'ionY'], 0x0), _0x4a6d92['setVec3'](this['top']['transform'], 'localRotat' + 'ionEuler', 0x0, 0x0, 0x0), this['setting']['transform']['localPosit' + 'ion']['setValue'](0x0, 0x0, 0x0), _0x4a6d92['setVec3'](this['setting']['transform'], 'localRotat' + 'ionEuler', 0x0, 0x0, 0x0), this['cFrame']['active'] = this['bFrame']['active'] = !0x1, this['tTL'] = _0x52f3b6['tweenCust'](0xdc, this, this['tweenTL'], this['tweenRotCp' + 'l'], !0x0), this['tTR'] = _0x52f3b6['tweenCust'](0xdc, this, this['tweenTR'], this['tweenRotCp' + 'l'], !0x0), this['tOTx'] = _0x52f3b6['tweenCust'](0x12c, this, this['tweenOTx'], this['tweenRotCp' + 'l'], !0x0), this['tOTz'] = _0x52f3b6['tweenCust'](0x12c, this, this['tweenOTz'], this['tweenRotCp' + 'l'], !0x0), this['tBFrame'] = _0x52f3b6['tweenCust'](0x78, this, this['tweenBFram' + 'e'], this['tweenBFram' + 'eCpl'], !0x0), this['tTop'] = _0x52f3b6['tweenCust'](0xc8, this, this['tweenTop'], null, !0x0, _0x4a6d92['custBackOu' + 't'](2.7)), this['preCmd'] = null, this['crest4']['length'] = 0x0, this['trough4']['length'] = 0x0, this['curCombo'] = null, this['nextCombo'] = null, this['tower'] = null, this['isTransfor' + 'm'] = !0x1, this['baseY'] = -2.5, this['rewardLv'] = Math['floor'](_0x347ed4['getPlayerD' + 'ata']('lv') / _0x538e42['clearItv']), this['riseLv'] = 0x0, this['riseVel'] = 0.0002, this['reviveTime' + 's'] = 0x1, this['alertDir'] = 0x1, this['alertFacto' + 'r'] = 0x0, this['removeLaye' + 'rs']['length'] = 0x0, this['clearNum'] = 0x0, this['moveSliceN' + 'um'] = 0x0, this['createSett' + 'ing'](), this['createComb' + 'o'](), this['useUpdate'](), this['top']['active'] = !0x1, _0x4bf231['shakeNode'](0.01, 0x1e);
                }
            },
            {
                'key': 'onRecycle',
                'value': function _0x37beee() {
                    _get2(_getPrototypeOf2(_0x1ec341['prototype']), 'onRecycle', this)['call'](this), this['cFrame']['active'] = this['bFrame']['active'] = !0x1, _0x1e643b['offCaller'](this), this['tTL']['discard'](), this['tTR']['discard'](), this['tOTx']['discard'](), this['tOTz']['discard'](), this['tBFrame']['discard'](), this['tTop']['discard']();
                }
            },
            {
                'key': 'onUpdate',
                'value': function _0x6f21c1() {
                    if (this['pausing'] || this['rewardNum'])
                        return;
                    var _0x3dcfe4 = this['bFrame']['transform']['position']['y'],
                        _0x353104 = this['cFrame']['transform']['position']['y'] - _0x3dcfe4,
                        _0x84868d = this['riseVel'];
                    if (_0x353104 > 5.3 && (_0x84868d = 0.012), this['setting']['transform']['localPosit' + 'ionY'] += _0x84868d, this['root']['transform']['localRotat' + 'ionEulerY'] -= 0.06, this['allowCheck'] && _0x353104 < 0.3 && this['living'] && (this['living'] = !0x1, this['defeat']()), _0x353104 < 0x2) {
                        var _0x1d3418 = 0.01 + 0.06 * _0x4a6d92['clamp'](1.6 * (0x1 - _0x353104 / 1.2), 0x0, 0x1);
                        this['alertFacto' + 'r'] += _0x1d3418 * this['alertDir'], this['alertFacto' + 'r'] >= 0x1 ? (this['alertFacto' + 'r'] = 0x1, this['alertDir'] *= -0x1) : this['alertFacto' + 'r'] <= 0x0 && (this['alertFacto' + 'r'] = 0x0, this['alertDir'] *= -0x1);
                        var _0x9af4dd = _createForOfIteratorHelper2(this['frameMats']),
                            _0xd98f92;
                        try {
                            for (_0x9af4dd['s'](); !(_0xd98f92 = _0x9af4dd['n']())['done'];) {
                                var _0x2b346c = _0xd98f92['value'];
                                _0x4a6d92['setVec4'](_0x2b346c, 'albedoColo' + 'r', 0x1, this['alertFacto' + 'r'], this['alertFacto' + 'r'], 0x1);
                            }
                        } catch (_0x493937) {
                            _0x9af4dd['e'](_0x493937);
                        } finally {
                            _0x9af4dd['f']();
                        }
                    } else {
                        if (0x1 != this['alertFacto' + 'r']) {
                            this['alertFacto' + 'r'] = 0x1;
                            var _0x41e752 = _createForOfIteratorHelper2(this['frameMats']),
                                _0x4dda6f;
                            try {
                                for (_0x41e752['s'](); !(_0x4dda6f = _0x41e752['n']())['done'];) {
                                    var _0x19684a = _0x4dda6f['value'];
                                    _0x4a6d92['setVec4'](_0x19684a, 'albedoColo' + 'r', 0x1, this['alertFacto' + 'r'], this['alertFacto' + 'r'], 0x1);
                                }
                            } catch (_0x56b477) {
                                _0x41e752['e'](_0x56b477);
                            } finally {
                                _0x41e752['f']();
                            }
                        }
                    }
                    this['getUI']()['ctrlBubble'](_0x353104 < 1.5);
                }
            },
            {
                'key': 'onPause',
                'value': function _0x26feb1(_0x318812) {
                    this['pausing'] = _0x318812;
                }
            },
            {
                'key': 'dealCmd',
                'value': function _0x1e4de9(_0x130b39) {
                    switch (_0x130b39) {
                        case 'tl':
                            this['turnLeft']();
                            break;
                        case 'tr':
                            this['turnRight']();
                            break;
                        case 'ot':
                            this['overturn']();
                            break;
                        case 'pl':
                            this['place']();
                    }
                }
            },
            {
                'key': 'setPos',
                'value': function _0x5354b7(_0x2ee4c3) {
                    var _0x3131e3 = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : 0x0,
                        _0x4af33 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : !0x1,
                        _0x422d0c = this['xzPos'][_0x2ee4c3['coordIndex']],
                        _0x349d61 = _0x422d0c[0x0],
                        _0x2386d8 = _0x3131e3 + _0x2ee4c3['coordLayer'] * _0x1f67fa['heightUnit'],
                        _0x2a4fd5 = _0x422d0c[0x1];
                    _0x4af33 ? _0x52f3b6['tweenTiny'](0x12c, this, function(_0x31ea7a) {
                        _0x52f3b6['lerp_Num'](_0x2ee4c3['trans']['localPosit' + 'ionY'], _0x2386d8, _0x31ea7a), _0x2ee4c3['obj']['transform']['localPosit' + 'ionY'] = _0x31ea7a['outParams'][0x0][0x0];
                    }, this['tweenPosCp' + 'l']) : (_0x2ee4c3['obj']['transform']['localPosit' + 'ion']['setValue'](_0x349d61, _0x2386d8, _0x2a4fd5), _0x2ee4c3['trans']['localRotat' + 'ionEulerY'] = _0x1f67fa['calcSliceA' + 'ng'](_0x2ee4c3['coordIndex']));
                }
            },
            {
                'key': 'tweenPosCp' + 'l',
                'value': function _0x4931fa() {
                    this['moveSliceN' + 'um']--, 0x0 == this['moveSliceN' + 'um'] && this['moveCpl']();
                }
            },
            {
                'key': 'createComb' + 'o',
                'value': function _0x3306d6() {
                    if (this['preCmd'] = null, this['curCombo'])
                        return;
                    var _0x5a8014 = _0x538e42['guide'] ? this['fixedTop']() : _0x1f67fa['getRandCom' + 'bo']();
                    this['nextCombo'] ? (this['curCombo'] = this['nextCombo'], this['nextCombo'] = _0x5a8014) : (this['curCombo'] = _0x5a8014, this['nextCombo'] = _0x538e42['guide'] ? this['fixedTop']() : _0x1f67fa['getRandCom' + 'bo']());
                    var _0x443764 = _createForOfIteratorHelper2(this['curCombo']),
                        _0x1bb384;
                    try {
                        for (_0x443764['s'](); !(_0x1bb384 = _0x443764['n']())['done'];) {
                            var _0x106129 = _0x1bb384['value'],
                                _0x37b1c5 = _createForOfIteratorHelper2(_0x106129),
                                _0x2926fd;
                            try {
                                for (_0x37b1c5['s'](); !(_0x2926fd = _0x37b1c5['n']())['done'];) {
                                    var _0x208d8b = _0x2926fd['value'];
                                    _0x208d8b && (this['top']['addChild'](_0x208d8b['obj']), this['setPos'](_0x208d8b));
                                }
                            } catch (_0x5037cc) {
                                _0x37b1c5['e'](_0x5037cc);
                            } finally {
                                _0x37b1c5['f']();
                            }
                        }
                    } catch (_0x6600b2) {
                        _0x443764['e'](_0x6600b2);
                    } finally {
                        _0x443764['f']();
                    }
                    _0x1e643b['notify'](_0x1c7f6f['renderNext']), this['tTop']['play']();
                }
            },
            {
                'key': 'tweenTop',
                'value': function _0x3616e6(_0x3562ef) {
                    _0x4a6d92['setVec3'](this['top']['transform'], 'localScale', _0x3562ef['factor'], _0x3562ef['factor'], _0x3562ef['factor']);
                }
            },
            {
                'key': 'genSetting' + 's',
                'value': function _0x487adc(_0x154f36) {
                    var _0x585890 = [],
                        _0x11254f = _0x4a6d92['randomInRa' + 'nge_i'](0x0, 0x3),
                        _0x7467df = [];
                    for (var _0x295640 = 0x0; _0x295640 < _0x154f36; _0x295640++) {
                        var _0x5794d0 = void 0x0,
                            _0x1c83b5 = Math['random']();
                        _0x5794d0 = _0x1c83b5 < 0.2 ? 0x1 : _0x1c83b5 < 0.6 ? 0x2 : 0x3, _0x7467df['length'] = 0x0;
                        var _0x1e2117 = _0x585890[_0x295640] = [];
                        for (var _0x357b9b = 0x0; _0x357b9b < _0x5794d0; _0x357b9b++) {
                            var _0x3ee2c6 = (_0x357b9b + _0x11254f) % 0x4;
                            _0x7467df['push'](_0x3ee2c6);
                            var _0xb68ada = _0x1e2117[_0x3ee2c6] = _0x419bea['get'](_0x1f67fa, [
                                _0x295640,
                                _0x3ee2c6, !0x1
                            ]);
                            this['setting']['addChild'](_0xb68ada['obj']), this['setPos'](_0xb68ada, this['baseY']);
                        }
                        _0x11254f = _0x7467df[_0x4a6d92['randomInRa' + 'nge_i'](0x0, _0x5794d0 - 0x1)];
                    }
                    return _0x585890;
                }
            },
            {
                'key': 'createSett' + 'ing',
                'value': function _0x3c2505() {
                    this['tower'] = _0x538e42['guide'] ? this['fixedSetti' + 'ng'](_0x1ec341['initHeight']) : this['genSetting' + 's'](_0x1ec341['initHeight']), this['bFrame']['transform']['localPosit' + 'ionY'] = this['baseY'] + (_0x1ec341['initHeight'] + 0.5) * _0x1f67fa['heightUnit'];
                }
            },
            {
                'key': 'tweenTL',
                'value': function _0x5e2e96(_0xd2a892) {
                    var _0x4148c6 = this['top']['transform']['localRotat' + 'ionEulerY'];
                    _0x52f3b6['lerp_Num'](_0x4148c6, _0x4148c6 + 0x5a, _0xd2a892), this['top']['transform']['localRotat' + 'ionEulerY'] = _0xd2a892['outParams'][0x0][0x0];
                }
            },
            {
                'key': 'tweenTR',
                'value': function _0x597926(_0x1d0c68) {
                    var _0xd1a423 = this['top']['transform']['localRotat' + 'ionEulerY'];
                    _0x52f3b6['lerp_Num'](_0xd1a423, _0xd1a423 - 0x5a, _0x1d0c68), this['top']['transform']['localRotat' + 'ionEulerY'] = _0x1d0c68['outParams'][0x0][0x0];
                }
            },
            {
                'key': 'tweenRotCp' + 'l',
                'value': function _0x1db46a() {
                    this['isTransfor' + 'm'] = !0x1, this['preCmd'] && (this['dealCmd'](this['preCmd']), this['preCmd'] = null);
                }
            },
            {
                'key': 'tweenOTx',
                'value': function _0x4aac65(_0x543ea8) {
                    var _0x1defb3 = this['top']['transform']['localRotat' + 'ionEulerX'];
                    _0x52f3b6['lerp_Num'](_0x1defb3, _0x1defb3 + 0xb4, _0x543ea8), this['top']['transform']['localRotat' + 'ionEulerX'] = _0x543ea8['outParams'][0x0][0x0];
                }
            },
            {
                'key': 'tweenOTz',
                'value': function _0x330c9d(_0x525a0d) {
                    var _0x274ed6 = this['top']['transform']['localRotat' + 'ionEulerZ'];
                    _0x52f3b6['lerp_Num'](_0x274ed6, _0x274ed6 + 0xb4, _0x525a0d), this['top']['transform']['localRotat' + 'ionEulerZ'] = _0x525a0d['outParams'][0x0][0x0];
                }
            },
            {
                'key': 'turnRight',
                'value': function _0x5bf46e() {
                    this['isTransfor' + 'm'] ? this['preCmd'] = 'tr' : (_0x7b6ddb['playSound']('rotate'), this['isTransfor' + 'm'] = !0x0, this['tTL']['play'](), this['dealCurCom' + 'bo'](_0x1f67fa['rotRight']));
                }
            },
            {
                'key': 'turnLeft',
                'value': function _0x37cd18() {
                    this['isTransfor' + 'm'] ? this['preCmd'] = 'tl' : (_0x7b6ddb['playSound']('rotate'), this['isTransfor' + 'm'] = !0x0, this['tTR']['play'](), this['dealCurCom' + 'bo'](_0x1f67fa['rotLeft']));
                }
            },
            {
                'key': 'overturn',
                'value': function _0x38500f() {
                    if (this['isTransfor' + 'm'])
                        this['preCmd'] = 'ot';
                    else {
                        _0x7b6ddb['playSound']('rotate'), this['isTransfor' + 'm'] = !0x0;
                        var _0x566d32 = this['top']['transform']['rotationEu' + 'ler']['y'],
                            _0x13d4db = this['top']['transform']['localRotat' + 'ionEulerY'] % 0x168;
                        _0x13d4db < 0x0 && (_0x13d4db += 0x168);
                        var _0x89fdf = 0x5a == _0x13d4db || 0x10e == _0x13d4db;
                        _0x566d32 > -0x87 && _0x566d32 < -0x2d || _0x566d32 > 0x2d && _0x566d32 < 0x87 ? this['tOTz']['play']() : (_0x89fdf = !_0x89fdf, this['tOTx']['play']()), _0x89fdf ? this['dealCurCom' + 'bo'](_0x1f67fa['rotVx']) : this['dealCurCom' + 'bo'](_0x1f67fa['rotVz']);
                    }
                }
            },
            {
                'key': 'dealCurCom' + 'bo',
                'value': function _0x86d0be(_0x16b985) {
                    var _0x24d67b = this['curCombo']['length'] - 0x1,
                        _0x64a901 = _createForOfIteratorHelper2(this['curCombo']),
                        _0x115c6d;
                    try {
                        for (_0x64a901['s'](); !(_0x115c6d = _0x64a901['n']())['done'];) {
                            var _0x5d7fb3 = _0x115c6d['value'],
                                _0x4ca5df = _createForOfIteratorHelper2(_0x5d7fb3),
                                _0x4f01a8;
                            try {
                                for (_0x4ca5df['s'](); !(_0x4f01a8 = _0x4ca5df['n']())['done'];) {
                                    var _0x1d8060 = _0x4f01a8['value'];
                                    _0x1d8060 && _0x16b985(_0x1d8060, _0x24d67b);
                                }
                            } catch (_0x4e3e97) {
                                _0x4ca5df['e'](_0x4e3e97);
                            } finally {
                                _0x4ca5df['f']();
                            }
                        }
                    } catch (_0x150595) {
                        _0x64a901['e'](_0x150595);
                    } finally {
                        _0x64a901['f']();
                    }
                }
            },
            {
                'key': 'place',
                'value': function _0x500768() {
                    this['isTransfor' + 'm'] || (_0x7b6ddb['playSound']('down'), _0x1f67fa['calcCrest'](this['tower'], this['crest4']), this['clearNum'] = 0x0, this['isTransfor' + 'm'] = !0x0, this['allowCheck'] = !0x1, this['transformC' + 'ombo'](), this['mergeCombo'](), this['curCombo'] = null);
                }
            },
            {
                'key': 'transformC' + 'ombo',
                'value': function _0x3e314f() {
                    var _0x639f7e = [],
                        _0x1eccc7 = _createForOfIteratorHelper2(this['curCombo']),
                        _0x1ff708;
                    try {
                        for (_0x1eccc7['s'](); !(_0x1ff708 = _0x1eccc7['n']())['done'];) {
                            var _0x1b9eff = _0x1ff708['value'],
                                _0x2b441f = _createForOfIteratorHelper2(_0x1b9eff),
                                _0x1f3dbb;
                            try {
                                for (_0x2b441f['s'](); !(_0x1f3dbb = _0x2b441f['n']())['done'];) {
                                    var _0x280f76 = _0x1f3dbb['value'];
                                    if (_0x280f76) {
                                        var _0x104de8 = _0x639f7e[_0x280f76['coordLayer']];
                                        _0x104de8 || (_0x104de8 = _0x639f7e[_0x280f76['coordLayer']] = []), _0x104de8[_0x280f76['coordIndex']] = _0x280f76;
                                    }
                                }
                            } catch (_0x3d2ec7) {
                                _0x2b441f['e'](_0x3d2ec7);
                            } finally {
                                _0x2b441f['f']();
                            }
                        }
                    } catch (_0x4748f5) {
                        _0x1eccc7['e'](_0x4748f5);
                    } finally {
                        _0x1eccc7['f']();
                    }
                    this['curCombo'] = _0x639f7e;
                }
            },
            {
                'key': 'mergeCombo',
                'value': function _0xe06e16() {
                    var _0x1c0528, _0x37ef4d = _0x1f67fa['calcTrough'](this['curCombo'], this['trough4']),
                        _0x43d3d9 = -0x1;
                    for (var _0x5afc4d = 0x0; _0x5afc4d < 0x4; _0x5afc4d++) {
                        if (this['trough4'][_0x5afc4d] > 0x0) {
                            var _0x1931dd = this['trough4'][_0x5afc4d] + this['crest4'][_0x5afc4d];
                            _0x1931dd > _0x43d3d9 && (_0x43d3d9 = _0x1931dd, _0x1c0528 = _0x5afc4d);
                        }
                    }
                    var _0x42190a = this['crest4'][_0x1c0528],
                        _0x3e4a42 = Math['max'](0x0, _0x37ef4d - this['trough4'][_0x1c0528] + 0x1);
                    this['moveSliceN' + 'um'] = 0x0;
                    for (var _0x1dbb90 = 0x0, _0x4120d6 = this['curCombo']['length']; _0x1dbb90 < _0x4120d6; _0x1dbb90++) {
                        var _0x199e58 = this['curCombo'][_0x1dbb90],
                            _0x2d0294 = _0x42190a + 0x1 - (_0x3e4a42 - _0x1dbb90),
                            _0x261c4a = this['tower'][_0x2d0294];
                        !_0x261c4a && (_0x261c4a = this['tower'][_0x2d0294] = []);
                        for (var _0x32a141 = 0x0; _0x32a141 < 0x4; _0x32a141++) {
                            var _0x19cdf8 = _0x199e58[_0x32a141];
                            if (_0x19cdf8) {
                                _0x19cdf8['coordLayer'] = _0x2d0294, _0x261c4a[_0x32a141] ? console['error']('repeat\x20con' + 'vert!') : _0x261c4a[_0x32a141] = _0x19cdf8;
                                var _0x720e72 = _0x19cdf8['trans']['position']['x'],
                                    _0x11bf96 = _0x19cdf8['trans']['position']['y'],
                                    _0x3dd0e4 = _0x19cdf8['trans']['position']['z'],
                                    _0x37be63 = _0x19cdf8['trans']['rotationEu' + 'ler']['x'],
                                    _0x166b79 = _0x19cdf8['trans']['rotationEu' + 'ler']['y'],
                                    _0x3fff6e = _0x19cdf8['trans']['rotationEu' + 'ler']['z'];
                                this['setting']['addChild'](_0x19cdf8['obj']), _0x4a6d92['setVec3'](_0x19cdf8['trans'], 'position', _0x720e72, _0x11bf96, _0x3dd0e4), _0x4a6d92['setVec3'](_0x19cdf8['trans'], 'rotationEu' + 'ler', _0x37be63, _0x166b79, _0x3fff6e), this['moveSliceN' + 'um']++, this['setPos'](_0x19cdf8, this['baseY'], !0x0);
                            }
                        }
                    }
                }
            },
            {
                'key': 'layerState',
                'value': function _0x532975(_0x5b89b7) {
                    var _0x3a5002 = this['tower'][_0x5b89b7],
                        _0xa0e505 = 0x0;
                    for (var _0x485851 = 0x0; _0x485851 < 0x4; _0x485851++) {
                        _0x3a5002[_0x485851] || _0xa0e505++;
                    }
                    return 0x4 == _0xa0e505 ? 0x1 : 0x0 == _0xa0e505 ? 0x2 : 0x0;
                }
            },
            {
                'key': 'clearLine',
                'value': function _0x5e927f() {
                    var _0x94fd3d = 0x0;
                    for (var _0x194fc7 = 0x0, _0x18b30a = this['tower']['length']; _0x194fc7 < _0x18b30a; _0x194fc7++) {
                        var _0x5d5724 = _0x194fc7 + _0x94fd3d;
                        if (this['layerState'](_0x5d5724)) {
                            var _0x3d7aee = _createForOfIteratorHelper2(this['tower'][_0x5d5724]),
                                _0x30aeb9;
                            try {
                                for (_0x3d7aee['s'](); !(_0x30aeb9 = _0x3d7aee['n']())['done'];) {
                                    var _0x1af732 = _0x30aeb9['value'];
                                    _0x1af732 && _0x1af732['checkFree']();
                                }
                            } catch (_0xe49fdf) {
                                _0x3d7aee['e'](_0xe49fdf);
                            } finally {
                                _0x3d7aee['f']();
                            }
                            var _0x1d26cc = _0x5d5724 + 0x1;
                            if (_0x1d26cc < this['tower']['length'])
                                for (var _0x1950d1 = _0x1d26cc, _0x5a013c = this['tower']['length']; _0x1950d1 < _0x5a013c; _0x1950d1++) {
                                    var _0x3b7d0f = _createForOfIteratorHelper2(this['tower'][_0x1950d1]),
                                        _0x15457a;
                                    try {
                                        for (_0x3b7d0f['s'](); !(_0x15457a = _0x3b7d0f['n']())['done'];) {
                                            var _0x403ebe = _0x15457a['value'];
                                            _0x403ebe && (_0x403ebe['variation'] += 0x1, _0x403ebe['coordLayer'] -= 0x1);
                                        }
                                    } catch (_0x53899e) {
                                        _0x3b7d0f['e'](_0x53899e);
                                    } finally {
                                        _0x3b7d0f['f']();
                                    }
                                }
                            this['removeLaye' + 'rs']['push'](this['tower'][_0x5d5724]), this['tower']['splice'](_0x5d5724, 0x1), _0x94fd3d--;
                        }
                    }
                    if (0x0 != _0x94fd3d)
                        for (var _0x529c71 = 0x0; _0x529c71 < 0x4; _0x529c71++) {
                            var _0x2f2e8 = 0x0,
                                _0xb8c23a = _0x529c71 + 0x1;
                            0x4 == _0xb8c23a && (_0xb8c23a = 0x0);
                            var _0x3f42c0 = _0x529c71 - 0x1; -
                            0x1 == _0x3f42c0 && (_0x3f42c0 = 0x3);
                            var _0x195428 = 0x0;
                            for (; _0x2f2e8 < this['tower']['length'];) {
                                if (this['tower'][_0x2f2e8][_0x529c71]) {
                                    if (_0x195428 > 0x0)
                                        for (;;) {
                                            var _0x4f34c5 = this['tower'][_0x2f2e8];
                                            if (!_0x4f34c5)
                                                break;
                                            var _0x4c6d77 = _0x4f34c5[_0x529c71];
                                            if (!_0x4c6d77)
                                                break;
                                            if (!_0x4c6d77['isFree'] && (_0x4f34c5[_0x3f42c0] || _0x4f34c5[_0xb8c23a]))
                                                break;
                                            _0x4c6d77['coordLayer'] -= _0x195428, _0x4c6d77['variation'] += _0x195428, this['tower'][_0x2f2e8][_0x529c71] = null, this['tower'][_0x4c6d77['coordLayer']][_0x529c71] = _0x4c6d77, _0x2f2e8++;
                                        }
                                    else
                                        _0x2f2e8++;
                                    _0x195428 = 0x0;
                                } else
                                    _0x2f2e8++, _0x195428++;
                            }
                        }
                }
            },
            {
                'key': 'moveCpl',
                'value': function _0x1db3db() {
                    if (!this['living'])
                        return;
                    this['clearLine']();
                    var _0xf32ad4 = this['removeLaye' + 'rs']['length'];
                    if (_0xf32ad4 > 0x0) {
                        this['clearNum'] += _0xf32ad4;
                        var _0x5d72b6 = _createForOfIteratorHelper2(this['removeLaye' + 'rs']),
                            _0x441e2c;
                        try {
                            for (_0x5d72b6['s'](); !(_0x441e2c = _0x5d72b6['n']())['done'];) {
                                var _0x4a026a = _0x441e2c['value'];
                                this['doClearSli' + 'ce'](_0x4a026a);
                            }
                        } catch (_0x3be5e9) {
                            _0x5d72b6['e'](_0x3be5e9);
                        } finally {
                            _0x5d72b6['f']();
                        }
                        this['getUI']()['clearLine'](_0xf32ad4, this['clearNum']), this['removeLaye' + 'rs']['length'] = 0x0, _0x4bf231['shakeNode'](), _0x4a6d92['vibrate'](), _0x7b6ddb['playSound'](Math['random']() > 0.5 ? 'crack1' : 'crack2'), Laya['timer']['once'](0x190, this, this['fallAnim']);
                    } else {
                        _0x4a6d92['setVec3'](this['top']['transform'], 'localRotat' + 'ionEuler', 0x0, 0x0, 0x0);
                        var _0x53171e = this['checkRewar' + 'd']();
                        _0x53171e > 0x0 ? (this['rewardNum'] = _0x53171e, this['playReward' + 'Efx'](), this['getUI']()['showReward'](_0x53171e)) : this['readyNextS' + 'tep']();
                    }
                }
            },
            {
                'key': 'doClearSli' + 'ce',
                'value': function _0xb828c5(_0x4b2aab) {
                    var _0x1db9dc, _0x51d6be = 0x0,
                        _0xf4e2dd = _createForOfIteratorHelper2(_0x4b2aab),
                        _0x322706;
                    try {
                        for (_0xf4e2dd['s'](); !(_0x322706 = _0xf4e2dd['n']())['done'];) {
                            var _0x2f13a3 = _0x322706['value'];
                            _0x2f13a3 && (!_0x1db9dc && (_0x1db9dc = _0x2f13a3['trans']['position']['y']), _0x2f13a3['recycle'](), _0x51d6be++);
                        }
                    } catch (_0x277f2d) {
                        _0xf4e2dd['e'](_0x277f2d);
                    } finally {
                        _0xf4e2dd['f']();
                    }
                    if (_0x51d6be > 0x0)
                        for (var _0x57775e = 0x0; _0x57775e < 0x5; _0x57775e++) {
                            _0x419bea['get'](_0x325382, _0x1db9dc);
                        }
                    _0x4bf231['addEfx']('Smoke', 0x0, _0x1db9dc, 0x0)['particleSy' + 'stem']['startColor' + 'Constant'] = _0x538e42['smokeColor'];
                }
            },
            {
                'key': 'rewardCpl',
                'value': function _0x504f82() {
                    var _0x22e349 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : 0x0;
                    _0x22e349 || (_0x22e349 = this['rewardNum']);
                    var _0x3b492b = this['tower']['length'] - 0x1;
                    for (var _0x43d2dc = 0x0; _0x43d2dc < _0x22e349; _0x43d2dc++) {
                        this['doClearSli' + 'ce'](this['tower'][_0x3b492b - _0x43d2dc]);
                    }
                    _0x7b6ddb['playSound']('crack2'), this['tower']['length'] -= _0x22e349, Laya['timer']['once'](0x190, this, this['readyNextS' + 'tep']);
                }
            },
            {
                'key': 'readyNextS' + 'tep',
                'value': function _0x2ac11f() {
                    if (!this['living'])
                        return;
                    this['checkSuppl' + 'ement'](), this['createComb' + 'o']();
                    var _0x4824d0 = this['tower']['length'] - 0x1;
                    this['bFrameY1'] = this['bFrame']['transform']['localPosit' + 'ionY'], this['bFrameY2'] = (_0x4824d0 + 0.5) * _0x1f67fa['heightUnit'] + this['baseY'], this['tBFrame']['play'](), this['checkRiseL' + 'v']();
                }
            },
            {
                'key': 'tweenBFram' + 'eCpl',
                'value': function _0x34cfb1() {
                    this['rewardNum'] = 0x0, this['isTransfor' + 'm'] = !0x1, this['allowCheck'] = !0x0;
                }
            },
            {
                'key': 'tweenBFram' + 'e',
                'value': function _0x215640(_0x33c4a6) {
                    _0x52f3b6['lerp_Num'](this['bFrameY1'], this['bFrameY2'], _0x33c4a6), this['bFrame']['transform']['localPosit' + 'ionY'] = _0x33c4a6['outParams'][0x0][0x0];
                }
            },
            {
                'key': 'checkRewar' + 'd',
                'value': function _0xd7a6() {
                    var _0x5a7783 = 0x0,
                        _0x3ad12c = this['getUI']()['calcReward' + 'Lv']();
                    if (_0x3ad12c > this['rewardLv']) {
                        this['rewardLv'] = _0x3ad12c;
                        var _0x21f564 = this['bFrame']['transform']['position']['y'],
                            _0x157c29 = this['cFrame']['transform']['position']['y'] - _0x21f564;
                        _0x157c29 < 4.3 && (_0x5a7783 = _0x4a6d92['clamp'](Math['ceil'](0x4 + 0xc * (0x1 - _0x157c29 / 3.8)), 0x4, 0x10));
                    }
                    return _0x5a7783;
                }
            },
            {
                'key': 'fallAnim',
                'value': function _0x5ab1a2() {
                    var _0x64073c = this;
                    if (!this['living'])
                        return;
                    var _0x106a78 = 0x0,
                        _0x2daa2a = _createForOfIteratorHelper2(this['tower']),
                        _0x25bf5b;
                    try {
                        for (_0x2daa2a['s'](); !(_0x25bf5b = _0x2daa2a['n']())['done'];) {
                            var _0x32516d = _0x25bf5b['value'],
                                _0x4e571f = _createForOfIteratorHelper2(_0x32516d),
                                _0x68185c;
                            try {
                                var _0x536c60 = function _0x26a6c6() {
                                    var _0x5680fe = _0x68185c['value'];
                                    if (_0x5680fe && _0x5680fe['variation']) {
                                        _0x106a78++;
                                        var _0x41e1b3 = _0x5680fe['trans']['localPosit' + 'ionY'],
                                            _0x7a1521 = _0x41e1b3 - _0x5680fe['variation'] * _0x1f67fa['heightUnit'];
                                        _0x5680fe['variation'] = 0x0, _0x52f3b6['tweenTiny'](0x96, null, function(_0x1322f5) {
                                            _0x52f3b6['lerp_Num'](_0x41e1b3, _0x7a1521, _0x1322f5), _0x5680fe['trans']['localPosit' + 'ionY'] = _0x1322f5['outParams'][0x0][0x0];
                                        }, function() {
                                            0x0 == --_0x106a78 && _0x64073c['moveCpl']();
                                        });
                                    }
                                };
                                for (_0x4e571f['s'](); !(_0x68185c = _0x4e571f['n']())['done'];) {
                                    _0x536c60();
                                }
                            } catch (_0x5ac125) {
                                _0x4e571f['e'](_0x5ac125);
                            } finally {
                                _0x4e571f['f']();
                            }
                        }
                    } catch (_0x2afae8) {
                        _0x2daa2a['e'](_0x2afae8);
                    } finally {
                        _0x2daa2a['f']();
                    }
                    0x0 == _0x106a78 && this['moveCpl']();
                }
            },
            {
                'key': 'checkSuppl' + 'ement',
                'value': function _0x5c721b() {
                    if (this['tower']['length'] < _0x1ec341['protHeight']) {
                        var _0x255a46 = _0x1ec341['initHeight'] - this['tower']['length'];
                        this['baseY'] -= _0x255a46 * _0x1f67fa['heightUnit'];
                        var _0x11bb37 = this['genSetting' + 's'](_0x255a46);
                        for (var _0x395214 = 0x0; _0x395214 < this['tower']['length']; _0x395214++) {
                            var _0x5c47b8 = this['tower'][_0x395214],
                                _0x11ef72 = _0x255a46 + _0x395214;
                            _0x11bb37[_0x11ef72] = _0x5c47b8;
                            var _0x1a29ba = _createForOfIteratorHelper2(_0x5c47b8),
                                _0x16c07f;
                            try {
                                for (_0x1a29ba['s'](); !(_0x16c07f = _0x1a29ba['n']())['done'];) {
                                    var _0x1d80b4 = _0x16c07f['value'];
                                    _0x1d80b4 && (_0x1d80b4['coordLayer'] = _0x11ef72);
                                }
                            } catch (_0x127096) {
                                _0x1a29ba['e'](_0x127096);
                            } finally {
                                _0x1a29ba['f']();
                            }
                        }
                        this['tower'] = _0x11bb37;
                    }
                }
            },
            {
                'key': 'start',
                'value': function _0x3c285f() {
                    this['top']['active'] = !0x0, this['bFrame']['active'] = this['cFrame']['active'] = !0x0, _0x1e643b['notify'](_0x1c7f6f['renderNext']), this['pausing'] = !0x1;
                }
            },
            {
                'key': 'defeat',
                'value': function _0x3be82() {
                    _0x1e643b['notify'](_0x1c7f6f['pause'], !0x0), _0x339081['show']('UISettle', this['reviveTime' + 's']);
                }
            },
            {
                'key': 'revive',
                'value': function _0x4d8cd0() {
                    _0x1e643b['notify'](_0x1c7f6f['pause'], !0x1), this['allowCheck'] = !0x1, this['isTransfor' + 'm'] = !0x0, this['living'] = !0x0, this['rewardCpl'](0xf), this['reviveTime' + 's'] = 0x0;
                }
            },
            {
                'key': 'getUI',
                'value': function _0x32e1bc() {
                    return _0x339081['get']('UIMain');
                }
            },
            {
                'key': 'checkRiseL' + 'v',
                'value': function _0x49dcd7() {
                    var _0x44d6a6 = _0x4a6d92['clamp'](Math['floor'](this['getUI']()['score'] / this['riseVelSco' + 're']), 0x0, this['riseMax']);
                    _0x44d6a6 != this['riseLv'] && (this['riseLv'] = _0x44d6a6, this['riseVel'] = _0x4a6d92['precision'](this['riseVel'] + this['riseStep'], 0x5));
                }
            },
            {
                'key': 'fixedSetti' + 'ng',
                'value': function _0xe1dcb8(_0x1ee24f) {
                    var _0x4ba362 = [
                            [
                                0x1,
                                0x1,
                                0x1
                            ],
                            [
                                0x1,
                                0x1,
                                0x0,
                                0x1
                            ],
                            [0x1],
                            [
                                0x0,
                                0x1,
                                0x1,
                                0x1
                            ],
                            [
                                0x0,
                                0x0,
                                0x1
                            ],
                            [
                                0x1,
                                0x1,
                                0x0,
                                0x1
                            ],
                            [0x1],
                            [
                                0x0,
                                0x1,
                                0x1,
                                0x1
                            ],
                            [
                                0x0,
                                0x1,
                                0x1,
                                0x1
                            ]
                        ],
                        _0xd83da6 = _0x1ee24f - _0x4ba362['length'],
                        _0x17dbac = this['genSetting' + 's'](_0xd83da6);
                    for (var _0x298c52 = 0x0; _0x298c52 < _0x4ba362['length']; _0x298c52++) {
                        var _0xfc165 = _0x4ba362[_0x298c52],
                            _0x32f0c4 = _0xd83da6 + _0x298c52,
                            _0x402c08 = [];
                        for (var _0x1ca53c = 0x0; _0x1ca53c < 0x4; _0x1ca53c++) {
                            if (_0xfc165[_0x1ca53c]) {
                                var _0x23515e = _0x402c08[_0x1ca53c] = _0x419bea['get'](_0x1f67fa, [
                                    _0x32f0c4,
                                    _0x1ca53c, !0x1
                                ]);
                                this['setting']['addChild'](_0x23515e['obj']), this['setPos'](_0x23515e, this['baseY']);
                            }
                        }
                        _0x17dbac['push'](_0x402c08);
                    }
                    return _0x17dbac;
                }
            },
            {
                'key': 'fixedTop',
                'value': function _0x373fb7() {
                    var _0x3334d6 = [],
                        _0x29f682 = _0x3334d6[0x0] = [];
                    return _0x29f682[this['specialCol']] = _0x419bea['get'](_0x1f67fa, [
                        0x0,
                        this['specialCol'], !0x1
                    ]), (_0x29f682 = _0x3334d6[0x1] = [])[this['specialCol']] = _0x419bea['get'](_0x1f67fa, [
                        0x1,
                        this['specialCol'], !0x1
                    ]), this['specialCol']++, _0x3334d6;
                }
            },
            {
                'key': 'changeCurC' + 'ombo',
                'value': function _0x474063() {
                    if (!this['isTransfor' + 'm']) {
                        _0x4a6d92['setVec3'](this['top']['transform'], 'localRotat' + 'ionEuler', 0x0, 0x0, 0x0), this['dealCurCom' + 'bo'](_0x1ec341['releaseTop' + 'Slice']), this['curCombo'] = _0x1f67fa['getRandCom' + 'bo']();
                        var _0x5be1ad = _createForOfIteratorHelper2(this['curCombo']),
                            _0x3c2af9;
                        try {
                            for (_0x5be1ad['s'](); !(_0x3c2af9 = _0x5be1ad['n']())['done'];) {
                                var _0x3a8983 = _0x3c2af9['value'],
                                    _0x31e2e8 = _createForOfIteratorHelper2(_0x3a8983),
                                    _0x156de6;
                                try {
                                    for (_0x31e2e8['s'](); !(_0x156de6 = _0x31e2e8['n']())['done'];) {
                                        var _0x3df961 = _0x156de6['value'];
                                        _0x3df961 && (this['top']['addChild'](_0x3df961['obj']), this['setPos'](_0x3df961));
                                    }
                                } catch (_0x1fb9ab) {
                                    _0x31e2e8['e'](_0x1fb9ab);
                                } finally {
                                    _0x31e2e8['f']();
                                }
                            }
                        } catch (_0x1a29d8) {
                            _0x5be1ad['e'](_0x1a29d8);
                        } finally {
                            _0x5be1ad['f']();
                        }
                        return this['tTop']['play'](), !0x0;
                    }
                }
            },
            {
                'key': 'makeCrack',
                'value': function _0x466609() {
                    if (!this['isTransfor' + 'm'])
                        return this['allowCheck'] = !0x1, this['isTransfor' + 'm'] = !0x0, this['living'] = !0x0, this['rewardCpl'](0xd), !0x0;
                }
            }
        ], [{
                'key': 'setLightCo' + 'lor',
                'value': function _0x2d6523(_0x223413, _0x7dd481) {
                    console['log'](_0x223413, _0x7dd481), _0x7dd481 && (_0x7dd481 = 0x1), 0x2 == _0x35167b['SkinConf']['map'][_0x7dd481]['light'] ? _0x223413['color'] = new Laya['Vector3'](0.76, 0.76, 0.75) : _0x223413['color'] = new Laya['Vector3'](0.86, 0.8, 0.5);
                }
            },
            {
                'key': 'releaseTop' + 'Slice',
                'value': function _0x53c982(_0x13ce54) {
                    _0x13ce54['recycle']();
                }
            }
        ]), _0x1ec341;
    }(_0x3ec987);
    _0x47a010['_cls'] = 'Player', _0x47a010['initHeight'] = 0x23, _0x47a010['protHeight'] = 0x1e;
    var _0x12e1b9 = function(_0x15f07e) {
            _inherits2(_0x4b5703, _0x15f07e);
            var _0x5467b4 = _createSuper2(_0x4b5703);

            function _0x4b5703() {
                var _0x31df9a;
                return _classCallCheck2(this, _0x4b5703), (_0x31df9a = _0x5467b4['apply'](this, arguments), _0x31df9a['bg1s'] = [
                    'promo/p102' + 'bgs/r.png',
                    'promo/p102' + 'bgs/p.png',
                    'promo/p102' + 'bgs/g.png',
                    'promo/p102' + 'bgs/y.png',
                    'promo/p102' + 'bgs/b.png'
                ], _0x31df9a['bg2s'] = [
                    'promo/p105' + 'bgs/b.png',
                    'promo/p105' + 'bgs/p.png',
                    'promo/p105' + 'bgs/r.png',
                    'promo/p105' + 'bgs/y.png'
                ]), _0x31df9a;
            }
            return _createClass2(_0x4b5703, [{
                    'key': 'obj',
                    'get': function _0x11dfe1() {
                        return this['owner'];
                    }
                },
                {
                    'key': 'setLiving',
                    'value': function _0x4812bb(_0x30aef8) {
                        this['_living'] = this['obj']['visible'] = this['obj']['active'] = _0x30aef8;
                    }
                }
            ]), _0x4b5703;
        }(Laya['Script']),
        _0x54b0d8 = function(_0x3cd5b0) {
            _inherits2(_0x48b988, _0x3cd5b0);
            var _0x286ade = _createSuper2(_0x48b988);

            function _0x48b988() {
                return _classCallCheck2(this, _0x48b988), _0x286ade['apply'](this, arguments);
            }
            return _createClass2(_0x48b988, [{
                    'key': 'onInit',
                    'value': function _0x4710fd() {}
                },
                {
                    'key': 'showPromo',
                    'value': function() {
                        var _0x410b5c = _asyncToGenerator2(_regenerator['default']['mark'](function _0x3cca34(_0x11ef8f) {
                            return _regenerator['default']['wrap'](function _0x252f12(_0x8df58a) {
                                while (0x1) {
                                    switch (_0x8df58a['prev'] = _0x8df58a['next']) {
                                        case 0x0:
                                        case 'end':
                                            return _0x8df58a['stop']();
                                    }
                                }
                            }, _0x3cca34);
                        }));

                        function _0x48e4b1(_0x470d87) {
                            return _0x410b5c['apply'](this, arguments);
                        }
                        return _0x48e4b1;
                    }()
                }
            ]), _0x48b988;
        }(_0x12e1b9);
    _0x54b0d8['style'] = 'P101';
    var _0x5c04b9 = function(_0x3175c6) {
        _inherits2(_0x3fe5a3, _0x3175c6);
        var _0x4b5c1d = _createSuper2(_0x3fe5a3);

        function _0x3fe5a3() {
            return _classCallCheck2(this, _0x3fe5a3), _0x4b5c1d['apply'](this, arguments);
        }
        return _createClass2(_0x3fe5a3, [{
                'key': 'onInit',
                'value': function _0x87dc0c() {}
            },
            {
                'key': 'showPromo',
                'value': function() {
                    var _0x224e5f = _asyncToGenerator2(_regenerator['default']['mark'](function _0x20f0a5() {
                        return _regenerator['default']['wrap'](function _0x57411f(_0x174524) {
                            while (0x1) {
                                switch (_0x174524['prev'] = _0x174524['next']) {
                                    case 0x0:
                                    case 'end':
                                        return _0x174524['stop']();
                                }
                            }
                        }, _0x20f0a5);
                    }));

                    function _0x104d63() {
                        return _0x224e5f['apply'](this, arguments);
                    }
                    return _0x104d63;
                }()
            }
        ]), _0x3fe5a3;
    }(_0x12e1b9);
    _0x5c04b9['style'] = 'P102';
    var _0xeb3924 = function(_0x365a51) {
        _inherits2(_0x1c6525, _0x365a51);
        var _0x3709fb = _createSuper2(_0x1c6525);

        function _0x1c6525() {
            return _classCallCheck2(this, _0x1c6525), _0x3709fb['apply'](this, arguments);
        }
        return _createClass2(_0x1c6525, [{
                'key': 'onInit',
                'value': function _0x298c5c() {}
            },
            {
                'key': 'showPromo',
                'value': function() {
                    var _0x1655f2 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x939a12() {
                        return _regenerator['default']['wrap'](function _0x5d9020(_0x16ef6e) {
                            while (0x1) {
                                switch (_0x16ef6e['prev'] = _0x16ef6e['next']) {
                                    case 0x0:
                                    case 'end':
                                        return _0x16ef6e['stop']();
                                }
                            }
                        }, _0x939a12);
                    }));

                    function _0x1a543e() {
                        return _0x1655f2['apply'](this, arguments);
                    }
                    return _0x1a543e;
                }()
            }
        ]), _0x1c6525;
    }(_0x12e1b9);
    _0xeb3924['style'] = 'P103';
    var _0x33df76 = function(_0x2ac690) {
        _inherits2(_0x50dd0f, _0x2ac690);
        var _0x4c6cb1 = _createSuper2(_0x50dd0f);

        function _0x50dd0f() {
            return _classCallCheck2(this, _0x50dd0f), _0x4c6cb1['apply'](this, arguments);
        }
        return _createClass2(_0x50dd0f, [{
                'key': 'onInit',
                'value': function _0x3f44d8() {}
            },
            {
                'key': 'showPromo',
                'value': function() {
                    var _0x374d73 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x26a18f() {
                        return _regenerator['default']['wrap'](function _0x3bfb71(_0x11ba53) {
                            while (0x1) {
                                switch (_0x11ba53['prev'] = _0x11ba53['next']) {
                                    case 0x0:
                                    case 'end':
                                        return _0x11ba53['stop']();
                                }
                            }
                        }, _0x26a18f);
                    }));

                    function _0x557211() {
                        return _0x374d73['apply'](this, arguments);
                    }
                    return _0x557211;
                }()
            }
        ]), _0x50dd0f;
    }(_0x12e1b9);
    _0x33df76['style'] = 'P104';
    var _0x37c39c = function(_0x10f225) {
        _inherits2(_0x494615, _0x10f225);
        var _0x2e2edb = _createSuper2(_0x494615);

        function _0x494615() {
            return _classCallCheck2(this, _0x494615), _0x2e2edb['apply'](this, arguments);
        }
        return _createClass2(_0x494615, [{
                'key': 'onInit',
                'value': function _0x3fb466() {}
            },
            {
                'key': 'showPromo',
                'value': function() {
                    var _0x2d7075 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x189d1c() {
                        var _0x2c3ce6, _0x51e624 = arguments;
                        return _regenerator['default']['wrap'](function _0x4e6212(_0x5550aa) {
                            while (0x1) {
                                switch (_0x5550aa['prev'] = _0x5550aa['next']) {
                                    case 0x0:
                                        _0x2c3ce6 = _0x51e624['length'] > 0x0 && _0x51e624[0x0] !== undefined ? _0x51e624[0x0] : 0x1d6;
                                    case 0x1:
                                    case 'end':
                                        return _0x5550aa['stop']();
                                }
                            }
                        }, _0x189d1c);
                    }));

                    function _0x276ab7() {
                        return _0x2d7075['apply'](this, arguments);
                    }
                    return _0x276ab7;
                }()
            }
        ]), _0x494615;
    }(_0x12e1b9);
    _0x37c39c['style'] = 'P105';
    var _0x1572a8 = function(_0x2b1ead) {
        _inherits2(_0x4f2722, _0x2b1ead);
        var _0x26c8e4 = _createSuper2(_0x4f2722);

        function _0x4f2722() {
            return _classCallCheck2(this, _0x4f2722), _0x26c8e4['apply'](this, arguments);
        }
        return _createClass2(_0x4f2722, [{
                'key': 'onInit',
                'value': function _0x31e46d() {}
            },
            {
                'key': 'showPromo',
                'value': function() {
                    var _0x1e1327 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x3e5b3e() {
                        return _regenerator['default']['wrap'](function _0xa19091(_0x210bdf) {
                            while (0x1) {
                                switch (_0x210bdf['prev'] = _0x210bdf['next']) {
                                    case 0x0:
                                    case 'end':
                                        return _0x210bdf['stop']();
                                }
                            }
                        }, _0x3e5b3e);
                    }));

                    function _0x586e38() {
                        return _0x1e1327['apply'](this, arguments);
                    }
                    return _0x586e38;
                }()
            }
        ]), _0x4f2722;
    }(_0x12e1b9);
    _0x1572a8['style'] = 'P106';
    var _0x33dbe3 = function() {
        function _0x473aad() {
            _classCallCheck2(this, _0x473aad), (this['GRV'] = null, this['isRecordVi' + 'deoing'] = !0x1, this['isVideoRec' + 'ord'] = !0x1, this['videoRecor' + 'dTimer'] = 0x0, this['isHasVideo' + 'Record'] = !0x1);
        }
        return _createClass2(_0x473aad, null, [{
                'key': 'Init',
                'value': function _0x2fbcc1() {
                    _0x473aad['grv'] = new TJ['Platform']['AppRt']['DevKit']['TT']['GameRecord' + 'erVideo']();
                }
            },
            {
                'key': 'startAutoR' + 'ecord',
                'value': function _0xfd8b27() {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && (null == _0x473aad['grv'] && _0x473aad['Init'](), _0x473aad['recording'] || (_0x473aad['autoRecord' + 'ing'] && this['stopAutoRe' + 'cord'](), _0x473aad['autoRecord' + 'ing'] = !0x0, console['log']('**********' + '********开始' + '录屏'), _0x473aad['_start'](), _0x473aad['lastRecord' + 'Time'] = Date['now']()));
                }
            },
            {
                'key': 'stopAutoRe' + 'cord',
                'value': function _0xdb9266() {
                    if (TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'])
                        return _0x473aad['autoRecord' + 'ing'] ? (_0x473aad['autoRecord' + 'ing'] = !0x1, _0x473aad['_end'](!0x1), Date['now']() - _0x473aad['lastRecord' + 'Time'] > 0x1770 || !(Date['now']() - _0x473aad['lastRecord' + 'Time'] < 0xbb8) || (console['log']('小于3秒'), !0x1)) : (console['log']('RecordMana' + 'ger.autoRe' + 'cording', _0x473aad['autoRecord' + 'ing']), !0x1);
                }
            },
            {
                'key': 'startRecor' + 'd',
                'value': function _0x84530() {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && (_0x473aad['autoRecord' + 'ing'] && this['stopAutoRe' + 'cord'](), _0x473aad['recording'] = !0x0, _0x473aad['_start'](), _0x473aad['lastRecord' + 'Time'] = Date['now']());
                }
            },
            {
                'key': 'stopRecord',
                'value': function _0x2de742() {
                    if (TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'])
                        return console['log']('time:' + (Date['now']() - _0x473aad['lastRecord' + 'Time'])), !(Date['now']() - _0x473aad['lastRecord' + 'Time'] <= 0xbb8) && (_0x473aad['recording'] = !0x1, _0x473aad['_end'](!0x0), !0x0);
                }
            },
            {
                'key': '_start',
                'value': function _0x4834e9() {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && (console['log']('**********' + '********18' + '0s\x20\x20？？？？？'), _0x473aad['grv']['Start'](0xb4));
                }
            },
            {
                'key': '_end',
                'value': function _0x22da27(_0x3f56ab) {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && (console['log']('**********' + '********18' + '0结束\x20？？？？？'), _0x473aad['grv']['Stop'](_0x3f56ab));
                }
            },
            {
                'key': '_share',
                'value': function _0x1319e4(_0x3f637d) {
                    var _0x1784fa = arguments['length'] > 0x1 && arguments[0x1] !== undefined ? arguments[0x1] : null,
                        _0x274280 = arguments['length'] > 0x2 && arguments[0x2] !== undefined ? arguments[0x2] : null;
                    if (TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt']) {
                        if (console['log']('**********' + '********吊起' + '分享\x20？？？？？', _0x473aad['grv'], _0x473aad['grv']['videoPath']), _0x473aad['grv']['videoPath']) {
                            var _0x10080b = new TJ['Platform']['AppRt']['Extern']['TT']['ShareAppMe' + 'ssageParam']();
                            _0x10080b['extra']['videoTopic' + 's'] = [
                                '甩锅给队友',
                                '回来吧刺激战场',
                                '番茄小游戏',
                                '抖音小游戏'
                            ], _0x10080b['channel'] = 'video', _0x10080b['success'] = function() {
                                _0x3f637d();
                            }, _0x10080b['fail'] = function() {
                                _0x274280();
                            }, _0x473aad['grv']['Share'](_0x10080b);
                        } else
                            _0x339081['tip']('暂无录屏，玩一局游戏' + '可以分享');
                    }
                }
            }
        ]), _0x473aad;
    }();
    _0x33dbe3['recording'] = !0x1, _0x33dbe3['autoRecord' + 'ing'] = !0x1, (_0x10ed77['Game_Init'] = function(_0x42edf2) {
        _inherits2(_0x1f2308, _0x42edf2);
        var _0x2ea77e = _createSuper2(_0x1f2308);

        function _0x1f2308() {
            var _0x22f284;
            return _classCallCheck2(this, _0x1f2308), (_0x22f284 = _0x2ea77e['apply'](this, arguments), _0x22f284['name'] = 'Game_Init'), _0x22f284;
        }
        return _createClass2(_0x1f2308, [{
                'key': 'onInit',
                'value': function _0xb51cdc() {
                    Laya['MouseManag' + 'er']['multiTouch' + 'Enabled'] = !0x1, _0x339081['show']('UIPreload');
                }
            },
            {
                'key': 'onEnter',
                'value': function _0x4d6981(_0x3eab6a) {}
            },
            {
                'key': 'onExit',
                'value': function _0x1d04df() {}
            }
        ]), _0x1f2308;
    }(_0x9bd6c0), _0x10ed77['Game_Ready'] = function(_0x2d9896) {
        _inherits2(_0x584491, _0x2d9896);
        var _0x1b0bd6 = _createSuper2(_0x584491);

        function _0x584491() {
            var _0x416b56;
            return _classCallCheck2(this, _0x584491), (_0x416b56 = _0x1b0bd6['apply'](this, arguments), _0x416b56['name'] = 'Game_Ready'), _0x416b56;
        }
        return _createClass2(_0x584491, [{
                'key': 'onInit',
                'value': function _0x3837be() {
                    if (_0x538e42['signFlag'] = _0x7b6ddb['checkSign'](), !_0x3aa0a2['onTT']) {
                        var _0x384d70 = _createForOfIteratorHelper2(_0x35167b['SkinConf']['arr']),
                            _0x54c20d;
                        try {
                            for (_0x384d70['s'](); !(_0x54c20d = _0x384d70['n']())['done'];) {
                                var _0x3f0392 = _0x54c20d['value'];
                                0x5 == _0x3f0392['cond'] && (_0x3f0392['cond'] = 0x4, _0x3f0392['norm'] = 0x2);
                            }
                        } catch (_0x4162ef) {
                            _0x384d70['e'](_0x4162ef);
                        } finally {
                            _0x384d70['f']();
                        }
                    }
                }
            },
            {
                'key': 'onEnter',
                'value': function _0x2f7350() {
                    console['log']('回到主页11'), (_0x538e42['runningSki' + 'n'] = _0x347ed4['getPlayerD' + 'ata']('skinId'), console['log']('回到主页12'), _0x538e42['player'] = _0x419bea['get'](_0x47a010), console['log']('回到主页13')), (_0x339081['show']('UIReady'), console['log']('回到主页14'));
                }
            },
            {
                'key': 'onExit',
                'value': function _0x459886() {}
            }
        ]), _0x584491;
    }(_0x9bd6c0), _0x10ed77['Game_Main'] = function(_0x567a08) {
        _inherits2(_0x5d2a66, _0x567a08);
        var _0x251270 = _createSuper2(_0x5d2a66);

        function _0x5d2a66() {
            var _0x38f129;
            return _classCallCheck2(this, _0x5d2a66), (_0x38f129 = _0x251270['apply'](this, arguments), _0x38f129['name'] = 'Game_Main'), _0x38f129;
        }
        return _createClass2(_0x5d2a66, [{
                'key': 'onInit',
                'value': function _0x94e278() {}
            },
            {
                'key': 'onEnter',
                'value': function _0x3478d6(_0x586b12) {
                    _0x339081['show']('UIMain');
                }
            },
            {
                'key': 'onExit',
                'value': function _0x4d8312() {}
            }
        ]), _0x5d2a66;
    }(_0x9bd6c0), _0x10ed77['Game_Settl' + 'e'] = function(_0x10ba3e) {
        _inherits2(_0x3a56fb, _0x10ba3e);
        var _0x3687be = _createSuper2(_0x3a56fb);

        function _0x3a56fb() {
            var _0x2691ab;
            return _classCallCheck2(this, _0x3a56fb), (_0x2691ab = _0x3687be['apply'](this, arguments), _0x2691ab['name'] = 'Game_Settl' + 'e'), _0x2691ab;
        }
        return _createClass2(_0x3a56fb, [{
                'key': 'onInit',
                'value': function _0x4e38e5() {}
            },
            {
                'key': 'onEnter',
                'value': function _0x5dfae0(_0x4110c2) {
                    console['log']('回到主页5'), (Laya['SoundManag' + 'er']['stopMusic'](), console['log']('回到主页6')), (_0x1e643b['notify'](_0x1c7f6f['save']), console['log']('回到主页7')), (_0x419bea['recycleAll'](), console['log']('回到主页8')), (_0x1e643b['notify'](_0x1c7f6f['pause'], !0x1), console['log']('回到主页9')), (console['log']('??????????' + '????', 0x6b14e7be22da14000), console['log']('回到主页10')), _0x339081['interim1'](function() {
                        _0x7b6ddb['fsm']['to']('Game_Ready');
                    });
                }
            },
            {
                'key': 'onExit',
                'value': function _0x556b5e() {}
            }
        ]), _0x3a56fb;
    }(_0x9bd6c0), _0x10ed77['P101'] = _0x54b0d8, _0x10ed77['P102'] = _0x5c04b9, _0x10ed77['P103'] = _0xeb3924, _0x10ed77['P104'] = _0x33df76, _0x10ed77['P105'] = _0x37c39c, _0x10ed77['P106'] = _0x1572a8, _0x10ed77['UIPreload'] = function(_0x1bcad6) {
        _inherits2(_0x145698, _0x1bcad6);
        var _0x1d657a = _createSuper2(_0x145698);

        function _0x145698() {
            var _0x57c76f;
            return _classCallCheck2(this, _0x145698), (_0x57c76f = _0x1d657a['apply'](this, arguments), _0x57c76f['_openType'] = _0x5ab522['Once'], _0x57c76f['_fadeIn'] = !0x1), _0x57c76f;
        }
        return _createClass2(_0x145698, [{
                'key': 'onInit',
                'value': function _0x565dc2() {
                    this['prg'] = this['initPrg']('Prg');
                }
            },
            {
                'key': 'onShow',
                'value': function _0x43aa4a() {
                    _0x1e643b['reg'](_0x1c7f6f['preloadSte' + 'p'], this, this['onLoadStep']), _0x1e643b['reg'](_0x1c7f6f['preloadCpl'], this, this['onLoadCpl']), _0x7b6ddb['readyAll'](), _0x7b6ddb['playMusic']('bgm');
                }
            },
            {
                'key': 'onHide',
                'value': function _0x44856f() {
                    _0x1e643b['offCaller'](this);
                }
            },
            {
                'key': 'onLoadStep',
                'value': function _0x2ac207(_0x5cb319) {
                    Laya['timer']['once'](0x2bc, this, () => {
                        this['prg']['addValue'](_0x5cb319);
                    });
                }
            },
            {
                'key': 'onLoadCpl',
                'value': function _0x31b66a() {
                    _0x538e42['guide'] = _0x3aa0a2['fstPlay'], _0x4c25f8['init'](), _0x7b6ddb['fsm']['to']('Game_Ready', 0x0), _0x4c25f8['recoardEv'](_0x3aa0a2['fstPlay'] ? 'NEW_LOAD_S' + 'TART' : 'OLD_LOAD_S' + 'TART');
                }
            }
        ]), _0x145698;
    }(_0x15bf21), _0x10ed77['UIReady'] = function(_0x3eed85) {
        _inherits2(_0x52f9f9, _0x3eed85);
        var _0x4f4a80 = _createSuper2(_0x52f9f9);

        function _0x52f9f9() {
            var _0x5a1936;
            return _classCallCheck2(this, _0x52f9f9), (_0x5a1936 = _0x4f4a80['apply'](this, arguments), _0x5a1936['dataSketch'] = []), _0x5a1936;
        }
        return _createClass2(_0x52f9f9, [{
                'key': 'onInit',
                'value': function _0x4bf567() {
                    window['box_adTwo'] && (window['box_adTwo']['visible'] = !![]), (this['gengduo'] = this['vars']('gengduo'), this['gengduo']['on'](Laya['Event']['MOUSE_DOWN'], this, this['ongengduo']), this['SkinRed'] = this['vars']('SkinRed'), this['MoreGame'] = this['vars']('MoreGame'), this['SkinGuide'] = this['vars']('SkinGuide'), this['Finger'] = this['vars']('Finger'), this['SkinGuide']['on'](Laya['Event']['CLICK'], this, function() {
                        console['log']('阻挡');
                    }), this['Finger']['visible'] = !0x1, this['btnShortcu' + 't'] = this['btnEv']('BtnShortcu' + 't', this['onClick_Bt' + 'nshortcut']), this['btnStart'] = this['btnEv']('BtnStart', this['onClick_Bt' + 'nStart'], this, !0x0, !0x1), this['zoomImgByO' + 'bj'](this['btnStart'], 0.001, 0.04), this['btnShop'] = this['btnEv']('BtnShop', this['onClick_Bt' + 'nShop']), this['btnSound'] = this['btnEv']('BtnSound', this['onClick_Bt' + 'nSound'])), this['Rank'] = this['vars']('Rank'), this['Score'] = this['vars']('Score'), this['Rank']['text'] = 'Rank:' + Laya['LocalStora' + 'ge']['getItem']('lv'), this['Score']['text'] = 'Score:' + Laya['LocalStora' + 'ge']['getItem']('best');
                    let _0x4a81f0 = Laya['LocalStora' + 'ge']['getItem']('sound');
                    _0x4a81f0 = Number(_0x4a81f0);
                    !_0x4a81f0 ? (window['WebAudioEn' + 'gine']['pause'] = !![], Laya['LocalStora' + 'ge']['setItem']('sound', 0x0), this['btnSound']['skin'] = 'game/off.p' + 'ng') : (window['WebAudioEn' + 'gine']['pause'] = ![], Laya['LocalStora' + 'ge']['setItem']('sound', 0x1), this['btnSound']['skin'] = 'game/on.pn' + 'g');
                    this['btnShare'] = this['btnEv']('BtnShare', this['onClick_Bt' + 'nShare']), this['btnShare']['visible'] = _0x3aa0a2['onWx'], this['btnBuy'] = this['btnEv']('BtnBuy', this['onClick_Bt' + 'nVedioBuy']), this['btnEv']('BtnClose', this['onClick_Bt' + 'nClose']), this['shop'] = this['vars']('Shop'), this['floatLight']('BtnBuy', -0x4b, 0xeb, 0x9);
                    var _0xcd3b50 = this['vars']('ShopSV');
                    this['shopSV'] = _0xcd3b50, _0xcd3b50['hScrollBar' + 'Skin'] = '', _0xcd3b50['renderHand' + 'ler'] = new Laya['Handler'](this, this['onWrapItem']), this['curtain'] = this['vars']('Curtain'), this['curtain']['on'](Laya['Event']['CLICK'], null, function() {
                        console['log']('Curtain__');
                    }), this['curtain']['visible'] = !0x1, this['svDots'] = [
                        this['vars']('D1'),
                        this['vars']('D2'),
                        this['vars']('D3')
                    ];
                    for (var _0x56c2ed = 0x0, _0x560d48 = Math['ceil'](_0x35167b['SkinConf']['arr']['length'] / 0x6); _0x56c2ed < _0x560d48; _0x56c2ed++) {
                        this['dataSketch'][_0x56c2ed] = _0x56c2ed;
                    }
                    _0x4c25f8['recoardEv'](_0x3aa0a2['fstPlay'] ? 'NEW_MAIN' : 'OLD_MAIN');
                }
            },
            {
                'key': 'ongengduo',
                'value': function _0x881f14() {
                    _0x339081['show']('UIHutui');
                }
            },
            {
                'key': 'onSVIn',
                'value': function _0x3b947a() {
                    this['downX'] = Laya['MouseManag' + 'er']['instance']['mouseX'];
                }
            },
            {
                'key': 'onSVOut',
                'value': function _0x3f74a9() {
                    if (null !== this['downX']) {
                        var _0x1230b4 = Laya['MouseManag' + 'er']['instance']['mouseX'] - this['downX'];
                        Math['abs'](_0x1230b4) > 0x2 && (this['downX'] = null, this['curtain']['visible'] = !0x1, _0x1230b4 > 0x50 ? this['pageId'] -= 0x1 : _0x1230b4 < -0x50 && (this['pageId'] += 0x1), this['pageId'] = _0x4a6d92['clamp'](this['pageId'], 0x0, this['shopSV']['dataSource']['length'] - 0x1), this['shopSV']['tweenTo'](this['pageId'], 0xc8, Laya['Handler']['create'](this, this['resetDot'])));
                    }
                }
            },
            {
                'key': 'resetDot',
                'value': function _0x25c45d() {
                    this['curtain']['visible'] = !0x1, this['checkBuyBt' + 'n']();
                }
            },
            {
                'key': 'onShow',
                'value': function _0xc2b0de() {
                    var _0x22fafb = this;
                    console['log']('回到主页15'), (console['log']('UIReady'), _0x7b6ddb['playMusic']('bgm'), _0x33dbe3['startAutoR' + 'ecord'](), this['SkinRed']['visible'] = 0x1 == _0x4c25f8['SkinRed'], 0x1 == _0x4c25f8['Guide'] && (_0x4c25f8['Guide'] = 0x0, _0x347ed4['setValue']('guide', 0x0), this['Finger']['visible'] = !0x0), 0x1 == _0x4c25f8['havenewski' + 'n'] && (_0x4c25f8['havenewski' + 'n'] = 0x0, this['SkinRed']['visible'] = !0x0), _0x4c25f8['checkShort' + 'cut'](function(_0x4aa9f8) {
                        _0x22fafb['btnShortcu' + 't']['visible'] = !_0x4aa9f8;
                    }), this['vars']('Best')['text'] = '' ['concat'](_0x347ed4['getPlayerD' + 'ata']('best')), this['vars']('Lv')['text'] = 'Rank：' ['concat'](_0x347ed4['getPlayerD' + 'ata']('lv')), this['ctrlShop'](!0x1), this['tShop'] = _0x52f3b6['tweenCust'](0x190, this, this['tweenShop'], null, !0x0, Laya['Ease']['backOut']), this['skinId'] = _0x347ed4['getPlayerD' + 'ata']('skinId'), this['skinList'] = []);
                    var _0x5c8e95 = _0x347ed4['getPlayerD' + 'ata']('skinList');
                    for (var _0x44f111 in _0x5c8e95) {
                        var _0x54d6bb = Number(_0x44f111),
                            _0x1b0bc1 = _0x5c8e95[_0x44f111];
                        this['skinList'][_0x54d6bb] = _0x1b0bc1;
                    }
                    Laya['timer']['once'](0x1f4, this, () => {
                        window['scrollList'] && (window['scrollList']['visible'] = ![]), window['box_adTwo'] && (window['box_adTwo']['visible'] = !![]);
                    });
                }
            },
            {
                'key': 'onHide',
                'value': function _0x78ba09() {}
            },
            {
                'key': 'onClick_Bt' + 'nshortcut',
                'value': function _0x254ce0() {}
            },
            {
                'key': 'onClick_Bt' + 'nStart',
                'value': function _0x227b3a() {
                    platform['getInstanc' + 'e']()['showInters' + 'titial'](() => {}), window['scrollList'] && (window['scrollList']['visible'] = ![]), window['box_adTwo'] && (window['box_adTwo']['visible'] = ![]);
                    var _0xb3ba28 = [],
                        _0x397563 = _0x347ed4['getPlayerD' + 'ata']('skinList'),
                        _0xa139b1 = _createForOfIteratorHelper2(_0x35167b['SkinConf']['arr']),
                        _0x117f92;
                    try {
                        for (_0xa139b1['s'](); !(_0x117f92 = _0xa139b1['n']())['done'];) {
                            var _0x15f677 = _0x117f92['value']; -
                            0x1 != _0x397563[_0x15f677['id']] && _0xb3ba28['push'](_0x15f677['id']);
                        }
                    } catch (_0x3a2856) {
                        _0xa139b1['e'](_0x3a2856);
                    } finally {
                        _0xa139b1['f']();
                    }
                    if (_0x538e42['guide'] || 0x0 == _0xb3ba28['length']) {
                        _0x538e42['runningSki' + 'n'] = this['skinId'];
                        var _0x515bd4 = _0x35167b['SkinConf']['map'][this['skinId']]['smoke'];
                        _0x538e42['smokeColor']['setValue'](_0x515bd4[0x0], _0x515bd4[0x1], _0x515bd4[0x2], 0x1), _0x339081['show']('UIFree', _0xb3ba28);
                    } else
                        _0x339081['show']('UIFree', _0xb3ba28);
                }
            },
            {
                'key': 'onClick_Bt' + 'nShop',
                'value': function _0x2a6f9f() {
                    platform['getInstanc' + 'e']()['showInters' + 'titial'](() => {}), window['scrollList'] && (window['scrollList']['visible'] = ![]), window['box_adTwo'] && (window['box_adTwo']['visible'] = ![]), this['Rank']['text'] = 'Rank:' + Laya['LocalStora' + 'ge']['getItem']('lv'), this['Score']['text'] = 'Score:' + Laya['LocalStora' + 'ge']['getItem']('best'), (this['SkinRed']['visible'] = !0x1, this['SkinGuide']['visible'] = !0x1, this['Finger']['visible'] = !0x1, _0x4c25f8['SkinRed'] = 0x0, this['ctrlShop'](!0x0), this['pageId'] = 0x0, this['resetDot'](), this['shopSV']['dataSource'] = this['dataSketch'], this['shopSV']['scrollTo'](0x0), _0x4c25f8['recoardEv']('MAIN_PAGE_' + '001'));
                }
            },
            {
                'key': 'onClick_Bt' + 'nShare',
                'value': function _0x4ce7c4() {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['SQ_AppRt'] ? (console['log']('Uiready分享按' + '钮》》》》》》》》》'), _0x4c25f8['ShowSQShar' + 'e'](function() {})) : TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && _0x4c25f8['wxShareApp' + 'Mes']();
                }
            },
            {
                'key': 'onClick_Bt' + 'nSound',
                'value': function _0x9e0c52() {
                    console['log']('sound_sw');
                    let _0x2c8aea = Laya['LocalStora' + 'ge']['getItem']('sound');
                    _0x2c8aea = Number(_0x2c8aea), _0x2c8aea ? (window['WebAudioEn' + 'gine']['pause'] = !window['WebAudioEn' + 'gine']['pause'], Laya['LocalStora' + 'ge']['setItem']('sound', 0x0), this['btnSound']['skin'] = 'game/off.p' + 'ng') : (window['WebAudioEn' + 'gine']['pause'] = !window['WebAudioEn' + 'gine']['pause'], Laya['LocalStora' + 'ge']['setItem']('sound', 0x1), this['btnSound']['skin'] = 'game/on.pn' + 'g');
                }
            },
            {
                'key': 'onClick_Bt' + 'nClose',
                'value': function _0x4ff73d() {
                    window['scrollList'] && (window['scrollList']['visible'] = ![]), window['box_adTwo'] && (window['box_adTwo']['visible'] = !![]), platform['getInstanc' + 'e']()['showInters' + 'titial'](() => {}), this['ctrlShop'](!0x1);
                }
            },
            {
                'key': 'ctrlShop',
                'value': function _0x277dd9(_0xfeac33) {
                    this['btnShop']['visible'] = this['btnStart']['visible'] = !_0xfeac33, _0x3aa0a2['onWx'] && (this['btnShare']['visible'] = !_0xfeac33), this['shop']['visible'] = _0xfeac33;
                }
            },
            {
                'key': 'tweenShop',
                'value': function _0x41dde6(_0x5d92a3) {
                    _0x52f3b6['lerp_Num'](-0x258, -0xa, _0x5d92a3), this['shop']['bottom'] = _0x5d92a3['outParams'][0x0][0x0];
                }
            },
            {
                'key': 'onWrapItem',
                'value': function _0x154e96(_0x487f45, _0x2e74df) {
                    _0x487f45['fill'](_0x2e74df, this);
                }
            },
            {
                'key': 'setCurSkin',
                'value': function _0x48fa5d(_0x37b9a3) {
                    this['skinId'] = _0x37b9a3, this['shopSV']['refresh'](), this['curtain']['visible'] = !0x1, _0x347ed4['setValue']('skinId', this['skinId']), _0x1e643b['notify'](_0x1c7f6f['changeSkin'], this['skinId']);
                }
            },
            {
                'key': 'geWillVedi' + 'oData',
                'value': function _0x40e681() {
                    var _0x508e13, _0x39e633 = 0x6 * 0x1,
                        _0x312d97 = _0x39e633 + 0x7;
                    for (var _0x260aae = _0x39e633; _0x260aae < _0x312d97; _0x260aae++) {
                        var _0x5f3421 = _0x35167b['SkinConf']['arr'][_0x260aae];
                        if (_0x5f3421 && 0x4 == _0x5f3421['cond']) {
                            var _0x5d58fb = this['skinList'][_0x5f3421['id']];
                            if (!_0x5d58fb || -0x1 != _0x5d58fb && _0x5d58fb < _0x5f3421['norm']) {
                                _0x508e13 = _0x5f3421;
                                break;
                            }
                        }
                    }
                    return _0x508e13;
                }
            },
            {
                'key': 'checkBuyBt' + 'n',
                'value': function _0x810746() {
                    this['btnBuy']['visible'] = ![];
                }
            },
            {
                'key': 'onClick_Bt' + 'nVedioBuy',
                'value': function _0x1fa8d1() {
                    console['log']('buy_______' + '_');
                    var _0x543552 = this;
                    _0x4c25f8['recoardEv']('ADV_RDA_CL' + 'ICK_001'), _0x4c25f8['showReward'](function() {
                        var _0x161c4a = _0x543552['geWillVedi' + 'oData']();
                        console['log']('taaaaaaaaa' + 'aaaaa', _0x161c4a);
                        if (_0x161c4a) {
                            var _0x28d244 = _0x161c4a['id'],
                                _0x396313 = (_0x543552['skinList'][_0x28d244] || 0x0) + 0x1;
                            _0x396313 >= _0x161c4a['norm'] && (_0x396313 = -0x1), _0x543552['skinList'][_0x28d244] = _0x396313, _0x347ed4['setObjItem']('skinList', _0x28d244, _0x396313), _0x543552['shopSV']['refresh'](), _0x543552['checkBuyBt' + 'n']();
                        }
                    });
                }
            }
        ]), _0x52f9f9;
    }(_0x15bf21), _0x10ed77['UIMain'] = function(_0x51d491) {
        _inherits2(_0x4f6bc5, _0x51d491);
        var _0xc3eefc = _createSuper2(_0x4f6bc5);

        function _0x4f6bc5() {
            var _0x49be92;
            return _classCallCheck2(this, _0x4f6bc5), (_0x49be92 = _0xc3eefc['apply'](this, arguments), _0x49be92['downInfo'] = [], _0x49be92['guideLocat' + 'ion'] = [
                [
                    0xbe, -0xba,
                    0xbe,
                    0x3c
                ],
                [
                    0x73, -0x4c, -0x73, -0x4c
                ],
                [-0x73, -0x4c,
                    0x73, -0x4c
                ],
                [
                    0xbe,
                    0x3c,
                    0xbe, -0xba
                ]
            ]), _0x49be92;
        }
        return _createClass2(_0x4f6bc5, [{
                'key': 'onInit',
                'value': function _0x410e03() {
                    this['scoreT'] = this['initSmartN' + 'um']('Score'), this['curLvT'] = this['vars']('CurLv'), this['nxtLvT'] = this['vars']('NxtLv'), this['hand'] = this['vars']('Hand'), this['expPrg'] = this['initPrg']('Prg');
                    var _0xbf6cdf = this['vars']('TouchArea');
                    _0xbf6cdf['on'](Laya['Event']['MOUSE_DOWN'], this, this['_mouseDown']), _0xbf6cdf['on'](Laya['Event']['MOUSE_UP'], this, this['_mouseUp']), this['btnEv']('BtnPause', this['onClick_Bt' + 'nPause']), this['btnEv']('BtnHome', this['onClick_Bt' + 'n_Home']), this['createRend' + 'erScene3d'](0x0, 0x0, -0x14, 0x19);
                    var _0x4436fe = new Laya['Vector3']();
                    this['screenToSc' + 'ene3d'](0x271, 0x118, _0x4436fe), this['remote'] = this['s3d']['addChild'](new Laya['Sprite3D']()), this['remote']['transform']['position'] = _0x4436fe, this['light'] = this['s3d']['addChild'](new Laya['DirectionL' + 'ight']()), _0x4a6d92['setVec3'](this['light']['transform'], 'localRotat' + 'ionEuler', -0x32, -0xb, 0x0), this['floatTip'] = this['vars']('Tip'), this['rewardImg'] = this['vars']('Reward'), this['btnEv']('BtnChange', this['onClick_Bt' + 'nChange']), this['btnEv']('BtnBomb', this['onClick_Bt' + 'nBomb']), this['bubble'] = this['vars']('Bubble'), this['tipX'] = this['floatTip']['x'], this['tipY'] = this['floatTip']['y'], this['unlockPrg'] = this['initPrg']('UnlockPrg'), this['autoTip'] = !0x0;
                }
            },
            {
                'key': 'Refreshnat' + 'ive',
                'value': function _0x164042() {
                    var _0x206550 = this['vars']('NativeRoot');
                    _0x206550['getCompone' + 'nt'](_0x51d72d), console['log']('UIMain\x20loo' + 'p\x20native\x20='), _0x206550['getCompone' + 'nt'](_0x51d72d)['Show']();
                }
            },
            {
                'key': 'onShow',
                'value': function _0x18e500(_0x551279) {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && _0x4c25f8['ShowCustom' + 'Param'](), Laya['SoundManag' + 'er']['stopAll'](), _0x7b6ddb['playMusic']('bgm'), _0x4c25f8['showInsert'](), TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['VIVO_AppRt'] && (Laya['timer']['once'](0xea60, this, function() {
                        _0x4c25f8['showInsert']();
                    }), Laya['timer']['loop'](0x3a98, this, this['Refreshnat' + 'ive']));
                    var _0x410d9c = this['vars']('NativeRoot');
                    _0x410d9c['getCompone' + 'nt'](_0x51d72d) && (console['log']('UIMain\x20ons' + 'how\x20native' + '\x20='), _0x410d9c['getCompone' + 'nt'](_0x51d72d)['Show']()), _0x339081['showP'](0x65, [
                        [
                            0x0,
                            0xd7
                        ]
                    ]), _0x1e643b['reg'](_0x1c7f6f['pause'], this, this['onPause']), _0x1e643b['reg'](_0x1c7f6f['save'], this, this['saveData']), _0x1e643b['reg'](_0x1c7f6f['renderNext'], this, this['renderNext']), this['unlockData'] = null;
                    var _0x1afca7 = _0x347ed4['getPlayerD' + 'ata']('skinList'),
                        _0x5e9b03 = _createForOfIteratorHelper2(_0x35167b['SkinConf']['arr']),
                        _0x2d0e32;
                    try {
                        for (_0x5e9b03['s'](); !(_0x2d0e32 = _0x5e9b03['n']())['done'];) {
                            var _0x4eb186 = _0x2d0e32['value'];
                            if (0x2 == _0x4eb186['cond'] && -0x1 != _0x1afca7[_0x4eb186['id']]) {
                                this['unlockData'] = _0x4eb186;
                                break;
                            }
                        }
                    } catch (_0x5c09b2) {
                        _0x5e9b03['e'](_0x5c09b2);
                    } finally {
                        _0x5e9b03['f']();
                    }
                    this['vars']('UnlockScor' + 'e')['visible'] = null != this['unlockData'], this['unlockData'] && (this['vars']('UnlockName')['text'] = this['unlockData']['name'], this['vars']('UnlockIcon')['skin'] = this['unlockData']['icon'], this['vars']('UnlockCond')['text'] = '' ['concat'](this['unlockData']['norm'], '\x20scores')), _0x47a010['setLightCo' + 'lor'](this['light'], _0x538e42['runningSki' + 'n']), this['counter'] = 0x0, this['score'] = 0x0, this['lv'] = _0x347ed4['getPlayerD' + 'ata']('lv'), this['exp'] = _0x347ed4['getPlayerD' + 'ata']('exp'), this['lastPrgVal'] = 0x0, this['setScore'](), this['tTip'] = _0x52f3b6['tweenCust'](0x320, this, this['tweenTip'], null, !0x0), this['tTip2'] = _0x52f3b6['tweenCust'](0x320, this, this['tweenTip2'], null, !0x0), this['floatTip']['alpha'] = 0x0, this['tReward'] = _0x52f3b6['tweenCust'](0xd48, this, this['tweenRewar' + 'd'], this['tweenRewar' + 'dCpl'], !0x0), this['rewardImg']['visible'] = !0x1, this['setTextCol' + 'or'](0x0), this['scoreT']['resetNum'](0x0), this['pausing'] = !0x1, _0x538e42['allowGRV'] = !0x0, _0x538e42['player']['start'](), this['newer'] = _0x538e42['guide'], this['vars']('GuideBox')['visible'] = _0x538e42['guide'], _0x538e42['guide'] ? (_0x4c25f8['recoardEv']('NEW_USER_G' + 'UIDE'), this['guideIdx'] = 0x1, _0x538e42['player']['pausing'] = !0x0, this['guideNext'](), this['tGuide'] = _0x52f3b6['tweenLoop'](0x384, this, this['tweenGuide'], 0x1, 0x1f4), this['tGuide']['play'](), _0x538e42['guide'] = !0x1) : this['guideIdx'] = -0x1, this['newer'] ? (this['bombOpport' + 'unity'] = 0x2, this['bombTimes'] = 0x1, this['changeTime' + 's'] = 0x3) : (this['bombOpport' + 'unity'] = 0x3, this['bombTimes'] = this['changeTime' + 's'] = 0x0), this['refreshPro' + 'ps'](), this['vars']('Ban')['visible'] = this['bubble']['visible'] = !0x1, this['tBubble'] = _0x52f3b6['tweenLoop'](0x320, this, this['tweenBubbl' + 'e'], 0x2);
                }
            },
            {
                'key': 'refreshUnl' + 'ockPrg',
                'value': function _0x13fcfd() {
                    if (this['unlockData']) {
                        var _0x34fe9e = this['score'] / this['unlockData']['norm'];
                        this['unlockPrg']['setValue'](_0x34fe9e), this['vars']('UnlockPrgT')['text'] = Math['floor'](0x64 * this['unlockPrg']['_value']) + '%', 0x1 == this['unlockPrg']['_value'] && (this['vars']('UnlockCond')['text'] = '' ['concat']('Unlocked'));
                    }
                }
            },
            {
                'key': 'refreshPro' + 'ps',
                'value': function _0xf943cf() {
                    this['vars']('BombT')['text'] = this['bombTimes'], this['vars']('ChangeT')['text'] = this['changeTime' + 's'];
                }
            },
            {
                'key': 'update',
                'value': function _0x580cd() {
                    this['pausing'] || (this['remote']['transform']['localRotat' + 'ionEulerY'] = _0x538e42['player']['root']['transform']['localRotat' + 'ionEulerY'], this['counter'] += 0x1, this['counter'] >= 0x1f4 && (this['counter'] = 0x0, this['saveData']()));
                }
            },
            {
                'key': 'onHide',
                'value': function _0x3a91c3() {
                    _0x1e643b['offCaller'](this), this['tTip']['discard'](), this['tTip2']['discard'](), this['tReward']['discard'](), this['tBubble']['discard'](), this['closeGuide']();
                }
            },
            {
                'key': 'closeGuide',
                'value': function _0xa458c0() {
                    this['tGuide'] && (this['tGuide']['discard'](), this['tGuide'] = null);
                }
            },
            {
                'key': 'onPause',
                'value': function _0x5e9a1d(_0x3af618) {
                    this['pausing'] = _0x3af618;
                }
            },
            {
                'key': '_mouseDown',
                'value': function _0x3740da() {
                    this['pausing'] || (this['downInfo'][0x0] = Laya['MouseManag' + 'er']['instance']['mouseX'], this['downInfo'][0x1] = Laya['MouseManag' + 'er']['instance']['mouseY']);
                }
            },
            {
                'key': '_mouseUp',
                'value': function _0x28c992() {
                    if (!this['pausing'] && this['downInfo']['length'] > 0x0) {
                        var _0x370038, _0x4c5a60 = _slicedToArray2(this['downInfo'], 0x2),
                            _0x2da31c = _0x4c5a60[0x0],
                            _0xff93fd = _0x4c5a60[0x1],
                            _0x3b07bc = Laya['MouseManag' + 'er']['instance']['mouseX'] - _0x2da31c,
                            _0x513b5d = Laya['MouseManag' + 'er']['instance']['mouseY'] - _0xff93fd;
                        Math['abs'](_0x3b07bc) > Math['abs'](_0x513b5d) ? _0x370038 = _0x3b07bc > 0x0 ? 'tr' : 'tl' : _0x513b5d > 0x2 ? _0x370038 = 'pl' : _0x513b5d < 0x0 && (_0x370038 = 'ot'), this['downInfo']['length'] = 0x0, _0x370038 && this['checkGuide'](_0x370038);
                    }
                }
            },
            {
                'key': 'checkGuide',
                'value': function _0x460a45(_0x5d956a) {
                    (-0x1 == this['guideIdx'] || 0x1 == this['guideIdx'] && 'pl' == _0x5d956a || 0x2 == this['guideIdx'] && 'tl' == _0x5d956a || 0x3 == this['guideIdx'] && 'tr' == _0x5d956a || 0x4 == this['guideIdx'] && 'ot' == _0x5d956a) && (_0x538e42['player']['dealCmd'](_0x5d956a), this['guideIdx'] > 0x1 && (this['guideIdx'] += 0x1, this['guideNext'](), 0x5 == this['guideIdx'] && (_0x538e42['player']['pausing'] = !0x1, this['vars']('GuideBox')['visible'] = !0x1, this['guideIdx'] = -0x1, this['closeGuide']())));
                }
            },
            {
                'key': 'onClick_Bt' + 'nPause',
                'value': function _0x6338ee() {
                    -0x1 == this['guideIdx'] && _0x339081['show']('UIPause');
                }
            },
            {
                'key': 'onClick_Bt' + 'n_Home',
                'value': function _0x30dc30() {
                    console['log']('回到主页1'), platform['getInstanc' + 'e']()['showInters' + 'titial'](() => {}), (_0x538e42['checkUnloc' + 'kSkin'](), _0x538e42['checkBest']());
                }
            },
            {
                'key': 'renderNext',
                'value': function _0x5bea5a() {
                    var _0x32374d = _createForOfIteratorHelper2(_0x538e42['player']['nextCombo']),
                        _0x36d37e;
                    try {
                        for (_0x32374d['s'](); !(_0x36d37e = _0x32374d['n']())['done'];) {
                            var _0x1bdfff = _0x36d37e['value'],
                                _0x19bc7d = _createForOfIteratorHelper2(_0x1bdfff),
                                _0xcfca5d;
                            try {
                                for (_0x19bc7d['s'](); !(_0xcfca5d = _0x19bc7d['n']())['done'];) {
                                    var _0x39bb05 = _0xcfca5d['value'];
                                    _0x39bb05 && (this['remote']['addChild'](_0x39bb05['obj']), _0x538e42['player']['setPos'](_0x39bb05));
                                }
                            } catch (_0x38294) {
                                _0x19bc7d['e'](_0x38294);
                            } finally {
                                _0x19bc7d['f']();
                            }
                        }
                    } catch (_0x3ac880) {
                        _0x32374d['e'](_0x3ac880);
                    } finally {
                        _0x32374d['f']();
                    }
                    this['guideIdx'] && -0x1 != this['guideIdx'] && (this['guideIdx'] += 0x1, this['guideNext']());
                }
            },
            {
                'key': 'setScore',
                'value': function _0x529ddc() {
                    if (this['scoreT']['setNum'](this['score']), this['curLvT']['text'] = 'Lv' ['concat'](this['lv']), this['nxtLvT']['text'] = 'Lv' ['concat'](this['lv'] + 0x1), this['lastPrgVal']) {
                        var _0x1b9089 = this['lv'] + this['exp'] / _0x538e42['upLvExp'] - this['lastPrgVal'];
                        this['expPrg']['addValue'](_0x1b9089, !0x0);
                    } else {
                        var _0x42c772 = this['exp'] / _0x538e42['upLvExp'];
                        this['expPrg']['setValue'](_0x42c772);
                    }
                    this['lastPrgVal'] = this['lv'] + this['exp'] / _0x538e42['upLvExp'];
                    var _0x28b460 = Math['floor'](this['score'] / 0x3c) % _0x538e42['colorGroup']['length'];
                    _0x538e42['player']['setBgColor'](_0x28b460) && this['setTextCol' + 'or'](_0x28b460), this['refreshUnl' + 'ockPrg']();
                }
            },
            {
                'key': 'setTextCol' + 'or',
                'value': function _0xfb2883(_0x52fd52) {
                    this['vars']('NextT')['color'] = this['scoreT']['color'] = this['curLvT']['color'] = this['nxtLvT']['color'] = _0x538e42['colorGroup'][_0x52fd52][0x2]['toString']();
                }
            },
            {
                'key': 'calcReward' + 'Lv',
                'value': function _0x187060() {
                    return Math['floor'](this['lv'] / _0x538e42['clearItv']);
                }
            },
            {
                'key': 'clearLine',
                'value': function _0x1661f3(_0x3b5cfe, _0x36bb1b) {
                    if (this['score'] += _0x3b5cfe * _0x538e42['layerScore'], this['exp'] += _0x3b5cfe, this['exp'] >= 0x4) {
                        var _0x1636ca = Math['floor'](this['exp'] / _0x538e42['upLvExp']);
                        this['lv'] += _0x1636ca, this['exp'] = this['exp'] - 0x4 * _0x1636ca;
                    }
                    var _0x227443;
                    this['setScore'](), (_0x227443 = _0x36bb1b < 0x4 ? _0x36bb1b - 0x1 : _0x36bb1b < 0x6 ? 0x3 : 0x4) > 0x0 && (this['floatTip']['skin'] = 'game/gt' ['concat'](_0x227443, '.png'), this['floatTip']['rotation'] *= -0x1, _0x227443 < 0x3 ? (this['tTip2']['stop'](), this['tTip']['play']()) : (this['tTip']['stop'](), this['tTip2']['play']())), TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && !this['newer'] && _0x36bb1b > 0x3 && _0x538e42['allowGRV'] && 0x1 == _0x538e42['signFlag'] && (_0x538e42['allowGRV'] = !0x1, _0x1e643b['notify'](_0x1c7f6f['pause'], !0x0), _0x33dbe3['stopAutoRe' + 'cord'](), Laya['timer']['once'](0x3e8, this, function() {
                        _0x339081['show']('UIShareGRV');
                    }));
                }
            },
            {
                'key': 'tweenTip',
                'value': function _0x2d1e6a(_0x4994cf) {
                    var _0x36f46e = 0.4 * _0x4994cf['factor'] + 0.8,
                        _0x43e8e1 = -0x5f * _0x4994cf['factor'] + 0x221;
                    this['floatTip']['scale'](_0x36f46e, _0x36f46e), this['floatTip']['y'] = _0x43e8e1, this['floatTip']['alpha'] = 0x1 - _0x4994cf['factor'];
                }
            },
            {
                'key': 'tweenTip2',
                'value': function _0x5b6c42(_0x3935cc) {
                    var _0x2908ec = _0x3935cc['factor'];
                    if (_0x2908ec < 0.5) {
                        _0x2908ec < 0.2 && (this['floatTip']['alpha'] = _0x2908ec / 0.2);
                        var _0x200cc4 = 0.7 + 0.7 * (_0x2908ec /= 0.5);
                        this['floatTip']['scale'](_0x200cc4, _0x200cc4);
                    } else {
                        if (_0x2908ec < 0.7) {
                            var _0x15330c = 1.4 - 0.4 * (_0x2908ec - 0.5) / 0.2;
                            this['floatTip']['scale'](_0x15330c, _0x15330c);
                        } else
                            this['floatTip']['alpha'] = 0x1 - (_0x2908ec - 0.8) / 0.2;
                    }
                }
            },
            {
                'key': 'saveData',
                'value': function _0x52beb4() {
                    _0x347ed4['setValue']('exp', this['exp']), _0x347ed4['setValue']('lv', this['lv']);
                }
            },
            {
                'key': 'showReward',
                'value': function _0x2a14cb(_0x250de3) {
                    this['vars']('RewardT')['text'] = ('Bonus\x20elim' + 'inate\x20')['concat'](_0x250de3, '\x20layers'), this['vars']('Reward')['visible'] = !0x0, this['tReward']['play']();
                }
            },
            {
                'key': 'tweenRewar' + 'd',
                'value': function _0x1cd987(_0x2d520e) {
                    var _0x286851 = _0x2d520e['factor'];
                    _0x286851 < 0.4 ? _0x286851 *= 2.5 : _0x286851 = _0x286851 > 0.6 ? 0x1 - 2.5 * (_0x286851 - 0.6) : 0x1, this['rewardImg']['alpha'] = _0x286851;
                }
            },
            {
                'key': 'tweenRewar' + 'dCpl',
                'value': function _0x5ec677() {
                    _0x538e42['player']['rewardCpl']();
                }
            },
            {
                'key': 'guideNext',
                'value': function _0x111f00() {
                    var _0x2a100a = this['vars']('GuideBox');
                    for (var _0x33a3d5 = 0x0; _0x33a3d5 < 0x4; _0x33a3d5++) {
                        _0x2a100a['getChildAt'](_0x33a3d5)['visible'] = _0x33a3d5 == this['guideIdx'] - 0x1;
                    }
                }
            },
            {
                'key': 'tweenGuide',
                'value': function _0x4ac464(_0x5ba649) {
                    var _0x2bfdd3 = this['guideLocat' + 'ion'][this['guideIdx'] - 0x1],
                        _0x5d8245 = _0x2bfdd3[0x0] + (_0x2bfdd3[0x2] - _0x2bfdd3[0x0]) * _0x5ba649['factor'],
                        _0x528c43 = _0x2bfdd3[0x1] + (_0x2bfdd3[0x3] - _0x2bfdd3[0x1]) * _0x5ba649['factor'];
                    this['hand']['pos'](_0x5d8245, _0x528c43);
                }
            },
            {
                'key': 'addBomb',
                'value': function _0x12b996() {
                    this['bombTimes'] = 0x1, this['refreshPro' + 'ps']();
                }
            },
            {
                'key': 'addChange',
                'value': function _0x2900a9() {
                    this['changeTime' + 's'] += 0x3, this['refreshPro' + 'ps']();
                }
            },
            {
                'key': 'onClick_Bt' + 'nChange',
                'value': function _0x358fad() {
                    var _0x21808d = this; -
                    0x1 == this['guideIdx'] && (this['changeTime' + 's'] > 0x0 ? _0x538e42['player']['changeCurC' + 'ombo']() && (this['changeTime' + 's'] -= 0x1, this['refreshPro' + 'ps'](), _0x4c25f8['recoardEv']('ITEM_USE_0' + '02')) : _0x4c25f8['showReward'](function() {
                        _0x21808d['addChange']();
                    }));
                }
            },
            {
                'key': 'onClick_Bt' + 'nBomb',
                'value': function _0x541e88() {
                    var _0x5d4c34 = this; -
                    0x1 == this['guideIdx'] && (this['bombTimes'] > 0x0 ? _0x538e42['player']['makeCrack']() && (this['vars']('Ban')['visible'] = 0x0 == this['bombOpport' + 'unity'], this['bombTimes'] -= 0x1, this['refreshPro' + 'ps'](), _0x4c25f8['recoardEv']('ITEM_USE_0' + '01')) : this['bombOpport' + 'unity'] > 0x0 ? _0x4c25f8['showReward'](function() {
                        _0x5d4c34['addBomb']();
                    }) : _0x339081['tip']('Limit\x20of\x203' + '\x20times\x20in\x20' + 'a\x20game~'));
                }
            },
            {
                'key': 'showBombUI',
                'value': function _0x1d5673() {
                    _0x1e643b['notify'](_0x1c7f6f['pause'], !0x0), _0x339081['show']('UIProps', 0x2);
                }
            },
            {
                'key': 'ctrlBubble',
                'value': function _0x575d0c(_0x3cc12c) {
                    this['bubble']['visible'] != _0x3cc12c && (_0x3cc12c ? ((this['bombOpport' + 'unity'] > 0x0 || this['bombTimes'] > 0x0) && (this['bubble']['visible'] = !0x0, this['tBubble']['play']()), this['autoTip'] && this['bombOpport' + 'unity'] > 0x0 && 0x0 == this['bombTimes'] && this['showBombUI']()) : this['bubble']['visible'] = !0x1);
                }
            },
            {
                'key': 'tweenBubbl' + 'e',
                'value': function _0xf25cbb(_0x238e32) {
                    _0x52f3b6['lerp_Num'](0.95, 1.05, _0x238e32);
                    var _0x25706d = _0x238e32['outParams'][0x0][0x0];
                    this['bubble']['scale'](_0x25706d, _0x25706d);
                }
            },
            {
                'key': 'ratioAutoT' + 'ip',
                'value': function _0x24b4ff() {
                    return this['autoTip'] = !this['autoTip'], this['autoTip'];
                }
            }
        ]), _0x4f6bc5;
    }(_0x15bf21), _0x10ed77['UISettle'] = function(_0x368316) {
        _inherits2(_0x229990, _0x368316);
        var _0x68fcdb = _createSuper2(_0x229990);

        function _0x229990() {
            var _0x50531c;
            return _classCallCheck2(this, _0x229990), (_0x50531c = _0x68fcdb['apply'](this, arguments), _0x50531c['_openType'] = _0x5ab522['Attach'], _0x50531c['_forceShow' + 'Promo'] = !0x0, _0x50531c['waitTime'] = 0xfa0, _0x50531c['normalCans' + 'how'] = !0x0), _0x50531c;
        }
        return _createClass2(_0x229990, [{
                'key': 'onInit',
                'value': function _0x26f2ad() {
                    this['btnRevive'] = this['btnEv']('BtnRevive', this['onClick_Bt' + 'nRevive'], this, !0x0, !0x1), this['btnHome'] = this['btnEv']('BtnHome', this['onClick_Bt' + 'nReplay'], this, !0x0, !0x1), this['timePrg'] = this['initPrg']('Prg', 0x0, !0x0), this['timeT'] = this['vars']('TimeT'), this['gameover_t' + 'xt'] = this['vars']('gameover_t' + 'xt'), this['floatLight']('BtnRevive', -0x5a, 0x154, 0xa), this['zoomImgByO' + 'bj'](this['btnRevive'], 0.002, 0.05), this['zoomImgByO' + 'bj'](this['btnHome'], 0.001, 0.04), this['thisT'] = this['initSmartN' + 'um']('ThisT', function(_0x46cab2) {
                        return 'Score：' ['concat'](_0x46cab2);
                    }), this['vos'] = this['vars']('VOS');
                }
            },
            {
                'key': 'onShow',
                'value': function _0x5d9336(_0x3db72c) {
                    window['scrollList'] && (window['scrollList']['visible'] = !![]), this['gameover_t' + 'xt']['visible'] = ![], (TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && _0x4c25f8['ShowCustom' + 'Param'](), _0x33dbe3['stopAutoRe' + 'cord'](), this['score'] = _0x339081['get']('UIMain')['score'], this['thisT']['setNumFrom'](this['score'], 0x0), this['vars']('BestT')['text'] = 'Highest：' ['concat'](_0x347ed4['getPlayerD' + 'ata']('best')), this['allowChang' + 'e'] = _0x3db72c > 0x0, this['exchange'](), _0x538e42['vosWx'](this['vos']), _0x339081['showP'](0x65, [
                        [
                            0xf,
                            0x140
                        ]
                    ]), _0x4c25f8['recoardEv']('ADV_RDA_SH' + 'OW_002'), this['normalCans' + 'how'] = !0x0, Laya['timer']['once'](0x1388, this, this['shownormal']));
                }
            },
            {
                'key': 'shownormal',
                'value': function _0x25dd82() {
                    this['normalCans' + 'how'] && _0x4c25f8['showInsert']();
                }
            },
            {
                'key': 'exchange',
                'value': function _0x144d61() {
                    this['timePrg']['bg']['visible'] = this['btnRevive']['visible'] = this['allowChang' + 'e'], this['gameover_t' + 'xt']['visible'] = this['btnHome']['visible'] = !this['allowChang' + 'e'], this['allowChang' + 'e'] ? (this['counter'] = this['waitTime'], this['setTime']()) : TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'] && (_0x538e42['checkUnloc' + 'kSkin'](), _0x538e42['allowGRV'] && _0x339081['show']('UIShareGRV'));
                }
            },
            {
                'key': 'setTime',
                'value': function _0x579fd3() {
                    this['timeT']['text'] = Math['ceil'](this['counter'] / 0x3e8)['toString'](), this['timePrg']['setValue'](this['counter'] / this['waitTime']);
                }
            },
            {
                'key': 'update',
                'value': function _0x43fb16() {
                    this['allowChang' + 'e'] && (this['counter'] -= Laya['timer']['delta'], this['counter'] <= 0x0 && (this['counter'] = 0x0), this['setTime'](), 0x0 == this['counter'] && (this['allowChang' + 'e'] = !0x1, this['exchange']()));
                }
            },
            {
                'key': 'onClick_Bt' + 'nReplay',
                'value': function _0x4209d8() {
                    platform['getInstanc' + 'e']()['showInters' + 'titial'](() => {}), (_0x538e42['checkUnloc' + 'kSkin'](), _0x538e42['checkBest']());
                }
            },
            {
                'key': 'onClick_Bt' + 'nRevive',
                'value': function _0x35d866() {
                    var _0x483955 = this;
                    this['normalCans' + 'how'] = !0x1, Laya['timer']['clear'](this, this['shownormal']), _0x4c25f8['recoardEv']('ADV_RDA_CL' + 'ICK_002');
                    var _0x30c986 = function _0xae5d39() {
                        window['scrollList'] && (window['scrollList']['visible'] = ![]), (_0x483955['hide'](), _0x538e42['player']['revive']());
                    };
                    this['vos']['vos_state'] ? _0x4c25f8['showReward'](_0x30c986) : _0x4c25f8['lureShare'](_0x30c986);
                }
            }
        ]), _0x229990;
    }(_0x15bf21), _0x10ed77['UIShareGRV'] = function(_0x1f6e8c) {
        _inherits2(_0x377986, _0x1f6e8c);
        var _0x2470b7 = _createSuper2(_0x377986);

        function _0x377986() {
            var _0x11403d;
            return _classCallCheck2(this, _0x377986), (_0x11403d = _0x2470b7['apply'](this, arguments), _0x11403d['_openType'] = _0x5ab522['Attach']), _0x11403d;
        }
        return _createClass2(_0x377986, [{
                'key': 'onInit',
                'value': function _0x3b81e3() {
                    this['btnEv']('BtnClose', this['onClick_Bt' + 'nClose']), this['btnEv']('BtnShare', this['onClick_Bt' + 'nShare'], this, !0x0, !0x1), this['floatLight']('BtnShare', -0xe6, 0x28a), this['zoomImgByN' + 'ame']('BtnShare', 0.001, 0.03), this['btnEv']('BtnShare2', this['onClick_Bt' + 'nShare'], this, !0x0, !0x1), this['floatLight']('BtnShare2', -0xe6, 0x28a), this['zoomImgByN' + 'ame']('BtnShare2', 0.001, 0.03);
                    var _0x5aaef8 = _createForOfIteratorHelper2(_0x35167b['SkinConf']['arr']),
                        _0x58eadf;
                    try {
                        for (_0x5aaef8['s'](); !(_0x58eadf = _0x5aaef8['n']())['done'];) {
                            var _0x43029c = _0x58eadf['value'];
                            if (0x5 == _0x43029c['cond']) {
                                this['specialSki' + 'nId'] = _0x43029c['id'];
                                break;
                            }
                        }
                    } catch (_0x4ef671) {
                        _0x5aaef8['e'](_0x4ef671);
                    } finally {
                        _0x5aaef8['f']();
                    }
                }
            },
            {
                'key': 'onShow',
                'value': function _0x1053a6() {
                    _0x4c25f8['recoardEv']('VID_RDA_SH' + 'OW_001');
                    var _0x3c97d4 = _0x347ed4['getPlayerD' + 'ata']('skinList')[this['specialSki' + 'nId']];
                    this['ownSpecial' + 'Skin'] = -0x1 == _0x3c97d4, this['vars']('BtnShare')['visible'] = this['ownSpecial' + 'Skin'], this['vars']('BtnShare2')['visible'] = !this['ownSpecial' + 'Skin'];
                }
            },
            {
                'key': 'onHide',
                'value': function _0x2080bc() {
                    _0x538e42['player']['living'] && _0x1e643b['notify'](_0x1c7f6f['pause'], !0x1);
                }
            },
            {
                'key': 'onClick_Bt' + 'nClose',
                'value': function _0x5a8982() {
                    this['hide']();
                }
            },
            {
                'key': 'onClick_Bt' + 'nShare',
                'value': function _0x5323a9() {
                    var _0x2e585d = this;
                    _0x4c25f8['recoardEv']('VID_RDA_CL' + 'ICK_001'), _0x33dbe3['_share'](function() {
                        0x1 == _0x538e42['signFlag'] && (_0x7b6ddb['signWithou' + 'tReward'](), _0x538e42['signFlag'] = _0x7b6ddb['checkSign']()), _0x2e585d['ownSpecial' + 'Skin'] || (_0x339081['tip']('Special\x20sk' + 'in!'), _0x33dbe3['startAutoR' + 'ecord'](), _0x347ed4['setObjItem']('skinList', _0x2e585d['specialSki' + 'nId']['toString'](), -0x1)), _0x2e585d['hide']();
                    }, function() {}, function() {
                        _0x339081['tip']('视频分享成功后才可获' + '得对应奖励');
                    });
                }
            }
        ]), _0x377986;
    }(_0x15bf21), _0x10ed77['UIPause'] = function(_0xd6d18) {
        _inherits2(_0x149ca1, _0xd6d18);
        var _0x124bb7 = _createSuper2(_0x149ca1);

        function _0x149ca1() {
            var _0x552c9c;
            return _classCallCheck2(this, _0x149ca1), (_0x552c9c = _0x124bb7['apply'](this, arguments), _0x552c9c['_openType'] = _0x5ab522['Attach'], _0x552c9c['downInfo'] = []), _0x552c9c;
        }
        return _createClass2(_0x149ca1, [{
                'key': 'onInit',
                'value': function _0x34d0ce() {
                    this['btnEv']('BtnHome', this['onClick_Bt' + 'nHome']), this['btnEv']('BtnResume', this['onClick_Bt' + 'nResume']);
                }
            },
            {
                'key': 'onShow',
                'value': function _0xbb6e24(_0x1bb1cc) {}
            },
            {
                'key': 'onHide',
                'value': function _0x1cf1ea() {}
            },
            {
                'key': 'onClick_Bt' + 'nResume',
                'value': function _0x81bdd0() {
                    _0x1e643b['notify'](_0x1c7f6f['pause'], !0x1), this['hide']();
                }
            },
            {
                'key': 'onClick_Bt' + 'nHome',
                'value': function _0x5ccab1() {
                    window['scrollList'] && (window['scrollList']['visible'] = ![]), window['box_adTwo'] && (window['box_adTwo']['visible'] = !![]), platform['getInstanc' + 'e']()['showInters' + 'titial'](() => {}), console['log']('回到主页0'), (_0x538e42['checkUnloc' + 'kSkin'](), _0x538e42['checkBest']());
                }
            }
        ]), _0x149ca1;
    }(_0x15bf21), _0x10ed77['UIFree'] = function(_0x34a99c) {
        _inherits2(_0x229892, _0x34a99c);
        var _0x33a8f9 = _createSuper2(_0x229892);

        function _0x229892() {
            var _0x4a262b;
            return _classCallCheck2(this, _0x229892), (_0x4a262b = _0x33a8f9['apply'](this, arguments), _0x4a262b['_openType'] = _0x5ab522['Attach'], _0x4a262b['DefaultVid' + 'eo'] = !0x1), _0x4a262b;
        }
        return _createClass2(_0x229892, [{
                'key': 'onInit',
                'value': function _0x3b0c29() {
                    this['AD1'] = this['vars']('AD1'), this['watch'] = this['vars']('watch'), this['nowatch'] = this['vars']('nowatch'), this['Tog'] = this['vars']('Tog'), this['BtnRefuse'] = this['vars']('BtnRefuse');
                    var _0x1fca9a = this['btnEv']('BtnVedio', this['onClick_Bt' + 'nVedio'], this, !0x0, !0x1);
                    this['btnEv']('Tog', this['ToggleChec' + 'k']), this['btnEv']('AD1', this['onClick_Bt' + 'nVedio'], this, !0x0, !0x1), this['btnEv']('nowatch', this['onClick_Bt' + 'nRefuse']), this['btnEv']('watch', this['onClick_Bt' + 'nVedio'], this, !0x0, !0x1), this['zoomImgByO' + 'bj'](_0x1fca9a, 0.004, 0.05), this['floatLight']('BtnVedio', -0x46, 0x104), this['btnEv']('BtnRefuse', this['onClick_Bt' + 'nRefuse']), this['vos'] = this['vars']('VOS');
                }
            },
            {
                'key': 'ToggleChec' + 'k',
                'value': function _0x2b97cd() {
                    this['Tog']['getChildAt'](0x0)['visible'] = !this['Tog']['getChildAt'](0x0)['visible'], this['AD1']['visible'] = !this['AD1']['visible'], this['BtnRefuse']['visible'] = !this['BtnRefuse']['visible'], this['watch']['visible'] = !this['watch']['visible'], this['nowatch']['visible'] = !this['nowatch']['visible'];
                }
            },
            {
                'key': 'onShow',
                'value': function _0x5007da(_0x5e173e) {
                    var _0x3e2bca = _0x5e173e[_0x4a6d92['randomInRa' + 'nge_i'](0x0, _0x5e173e['length'] - 0x1)];
                    this['freeData'] = _0x35167b['SkinConf']['map'][_0x3e2bca], this['vars']('ItemName')['text'] = this['freeData']['name'], this['vars']('ItemIcon')['skin'] = this['freeData']['icon'], this['skinId'] = _0x347ed4['getPlayerD' + 'ata']('skinId'), _0x538e42['vosWx'](this['vos']);
                }
            },
            {
                'key': 'onClick_Bt' + 'nVedio',
                'value': function _0x18f176() {
                    var _0x1dbd96 = this,
                        _0x1f24bd = function _0x53340c() {
                            _0x1dbd96['applyResul' + 't'](_0x1dbd96['freeData']['id']);
                        };
                    this['vos']['vos_state'] ? _0x4c25f8['showReward'](_0x1f24bd) : _0x4c25f8['lureShare'](_0x1f24bd);
                }
            },
            {
                'key': 'applyResul' + 't',
                'value': function _0x11d2ac(_0x44e27d) {
                    this['skinId'] != _0x44e27d && _0x1e643b['notify'](_0x1c7f6f['changeSkin'], _0x44e27d), _0x538e42['runningSki' + 'n'] = this['skinId'] = _0x44e27d;
                    var _0x326b84 = _0x35167b['SkinConf']['map'][this['skinId']]['smoke'];
                    _0x538e42['smokeColor']['setValue'](_0x326b84[0x0], _0x326b84[0x1], _0x326b84[0x2], 0x1), _0x7b6ddb['fsm']['to']('Game_Main');
                }
            },
            {
                'key': 'onClick_Bt' + 'nRefuse',
                'value': function _0x35d624() {
                    this['applyResul' + 't'](this['skinId']);
                }
            }
        ]), _0x229892;
    }(_0x15bf21), _0x10ed77['UIProps'] = function(_0x427274) {
        _inherits2(_0x1147db, _0x427274);
        var _0x35f9c7 = _createSuper2(_0x1147db);

        function _0x1147db() {
            var _0x2a74d9;
            return _classCallCheck2(this, _0x1147db), (_0x2a74d9 = _0x35f9c7['apply'](this, arguments), _0x2a74d9['_openType'] = _0x5ab522['Attach']), _0x2a74d9;
        }
        return _createClass2(_0x1147db, [{
                'key': 'onInit',
                'value': function _0x331ddc() {
                    var _0x31abb6 = this['btnEv']('BtnVedio', this['onClick_Bt' + 'nVedio'], this, !0x0, !0x1);
                    this['zoomImgByO' + 'bj'](_0x31abb6, 0.004, 0.05), this['floatLight']('BtnVedio', -0x46, 0x104), this['btnEv']('BtnRefuse', this['onClick_Bt' + 'nRefuse']), this['vos'] = this['vars']('VOS'), this['btnEv']('NoTip', this['onClick_Ra' + 'tio']);
                }
            },
            {
                'key': 'onShow',
                'value': function _0x25fd38(_0x25af17) {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && _0x4c25f8['ShowCustom' + 'Param']();
                    var _0x391e1a = this['vars']('NativeRoot');
                    this['isChange'] = 0x1 == _0x25af17, this['vars']('Change')['visible'] = ![], this['vars']('LeftT')['visible'] = this['vars']('NoTip')['visible'] = this['vars']('Bomb')['visible'] = ![], _0x4c25f8['recoardEv'](this['isChange'] ? 'ADV_RDA_SH' + 'OW_004' : 'ADV_RDA_SH' + 'OW_003'), _0x538e42['vosWx'](this['vos']), this['isChange'] || (this['vars']('LeftT')['text'] = ('Remaining\x20' + 'bomb\x20times' + '：\x20')['concat'](this['getMain']()['bombOpport' + 'unity']), this['vars']('Ratio')['visible'] = this['getMain']()['autoTip']);
                }
            },
            {
                'key': 'onHide',
                'value': function _0x3cbb65() {
                    _0x1e643b['notify'](_0x1c7f6f['pause'], !0x1);
                }
            },
            {
                'key': 'onClick_Bt' + 'nVedio',
                'value': function _0x3f2b2f() {
                    this['isChange'] ? this['vedio_chan' + 'ge']() : this['vedio_bomb']();
                }
            },
            {
                'key': 'onClick_Bt' + 'nRefuse',
                'value': function _0x3cf664() {
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['VIVO_AppRt'] && _0x4c25f8['showInsert'](), this['hide']();
                }
            },
            {
                'key': 'onClick_Ra' + 'tio',
                'value': function _0x5ddf03() {
                    this['vars']('Ratio')['visible'] = this['getMain']()['ratioAutoT' + 'ip']();
                }
            },
            {
                'key': 'vedio_bomb',
                'value': function _0x225651() {
                    var _0x587899 = this,
                        _0x3133ce = function _0x46ce76() {
                            _0x339081['tip']('Super\x20bomb', 0x2), _0x587899['getMain']()['addBomb'](), _0x587899['hide']();
                        };
                    this['vos']['vos_state'] ? _0x4c25f8['showReward'](_0x3133ce) : _0x4c25f8['lureShare'](_0x3133ce), _0x4c25f8['recoardEv']('ADV_RDA_CL' + 'ICK_003');
                }
            },
            {
                'key': 'vedio_chan' + 'ge',
                'value': function _0x420a90() {
                    var _0x2788c8 = this,
                        _0x5eec0b = function _0x211e38() {
                            _0x339081['tip']('Change', 0x2), _0x2788c8['getMain']()['addChange'](), _0x2788c8['hide']();
                        };
                    this['vos']['vos_state'] ? _0x4c25f8['showReward'](_0x5eec0b) : _0x4c25f8['lureShare'](_0x5eec0b), _0x4c25f8['recoardEv']('ADV_RDA_CL' + 'ICK_004');
                }
            },
            {
                'key': 'getMain',
                'value': function _0x11f94a() {
                    return _0x339081['get']('UIMain');
                }
            }
        ]), _0x1147db;
    }(_0x15bf21), _0x10ed77['UISubTest7'] = function(_0x2ad146) {
        _inherits2(_0x4b6a87, _0x2ad146);
        var _0x29b020 = _createSuper2(_0x4b6a87);

        function _0x4b6a87() {
            var _0x114723;
            return _classCallCheck2(this, _0x4b6a87), (_0x114723 = _0x29b020['apply'](this, arguments), _0x114723['_openType'] = _0x5ab522['Attach'], _0x114723['_scalerIn'] = !0x1, _0x114723['_fadeIn'] = !0x1, _0x114723['defaultNod' + 'e'] = null, _0x114723['nativeInse' + 'rtNode'] = null, _0x114723['insertIcon'] = null, _0x114723['insertTitl' + 'e'] = null, _0x114723['insertDes'] = null, _0x114723['insertCont' + 'ant'] = null, _0x114723['insertClos' + 'e'] = null, _0x114723['event_para' + 'm'] = ''), _0x114723;
        }
        return _createClass2(_0x4b6a87, [{
                'key': 'onInit',
                'value': function _0x1aaa72() {
                    this['defaultNod' + 'e'] = this['vars']('defaultNod' + 'e'), this['nativeInse' + 'rtNode'] = this['vars']('nativeInse' + 'rtNode'), this['insertIcon'] = this['vars']('insertIcon'), this['insertTitl' + 'e'] = this['vars']('insertTitl' + 'e'), this['insertDes'] = this['vars']('insertDes'), this['insertCont' + 'ant'] = this['vars']('insertCont' + 'ant'), this['insertClos' + 'e'] = this['vars']('insertClos' + 'e'), this['Chakan'] = this['vars']('Chakan'), this['nativeInse' + 'rtNode']['on'](Laya['Event']['CLICK'], this, this['ClickNativ' + 'eInsert']), this['Chakan']['on'](Laya['Event']['CLICK'], this, this['ClickNativ' + 'eInsert']), this['insertClos' + 'e']['on'](Laya['Event']['CLICK'], this, this['ClickClose']), this['floatLight']('Chakan', -0x3d, 0xa8, 0xa);
                }
            },
            {
                'key': 'onShow',
                'value': function _0x265944(_0x14d266) {
                    console['log']('nad-------' + '-mes------' + '------', _0x14d266), this['nativeAd'] = _0x14d266, this['Show']();
                }
            },
            {
                'key': 'Show',
                'value': function _0x4427e1() {
                    this['ShowNative' + 'Insert']();
                }
            },
            {
                'key': 'ShowNative' + 'Insert',
                'value': function _0x55bd13() {
                    this['owner']['visible'] = !0x0, this['defaultNod' + 'e']['visible'] = !0x1, this['nativeInse' + 'rtNode']['visible'] = !0x0, this['nativeAd']['OnShow'](), this['insertIcon']['skin'] = this['nativeAd']['iconUrl'], this['insertCont' + 'ant']['skin'] = this['nativeAd']['imgUrl'], this['insertTitl' + 'e']['text'] = this['nativeAd']['title'], this['insertDes']['text'] = this['nativeAd']['desc'];
                }
            },
            {
                'key': 'ClickClose',
                'value': function _0x1d1e58() {
                    this['hide']();
                }
            },
            {
                'key': 'ClickNativ' + 'eInsert',
                'value': function _0x2291ca() {
                    console['log']('ClickNativ' + 'eInsert'), this['nativeInse' + 'rtNode']['visible'] && this['nativeAd']['OnClick'](), this['ClickClose']();
                }
            },
            {
                'key': 'Event',
                'value': function _0x1886a7(_0xbb0e40) {
                    console['log']('event:' + _0xbb0e40);
                    var _0x5d1d49 = new TJ['GSA']['Param']();
                    _0x5d1d49['id'] = _0xbb0e40, TJ['GSA']['Api']['Event'](_0x5d1d49);
                }
            }
        ]), _0x4b6a87;
    }(_0x15bf21), _0x10ed77['UISubTest8'] = function(_0x36393a) {
        _inherits2(_0x481022, _0x36393a);
        var _0xbcdd14 = _createSuper2(_0x481022);

        function _0x481022() {
            var _0x501c99;
            return _classCallCheck2(this, _0x481022), (_0x501c99 = _0xbcdd14['apply'](this, arguments), _0x501c99['_openType'] = _0x5ab522['Attach'], _0x501c99['defaultNod' + 'e'] = null, _0x501c99['nativetNod' + 'e'] = null, _0x501c99['icon'] = null, _0x501c99['title'] = null, _0x501c99['desc'] = null, _0x501c99['contant'] = null, _0x501c99['NativeRoot'] = null, _0x501c99['WatchAD'] = null, _0x501c99['Close'] = null, _0x501c99['Bg'] = null), _0x501c99;
        }
        return _createClass2(_0x481022, [{
                'key': 'onInit',
                'value': function _0x363adb() {
                    console['log']('normal\x20\x208=' + '==========' + '=='), this['defaultNod' + 'e'] = this['vars']('defaultNod' + 'e'), this['nativetNod' + 'e'] = this['vars']('nativeNode'), this['NativeRoot'] = this['vars']('NativeRoot'), this['Bg'] = this['vars']('Bg'), this['icon'] = this['vars']('Icon'), this['title'] = this['vars']('Title'), this['desc'] = this['vars']('Des'), this['WatchAD'] = this['vars']('WatchAD'), this['Close'] = this['vars']('Close'), this['contant'] = this['vars']('Contant'), this['btnEv']('Close', this['CloseAll']), this['WatchAD'] && this['WatchAD']['on'](Laya['Event']['CLICK'], this, this['Click']), this['Bg']['visible'] = !0x1, this['nativetNod' + 'e']['on'](Laya['Event']['CLICK'], this, this['Click']), this['NativeRoot']['visible'] = !0x1;
                }
            },
            {
                'key': 'onShow',
                'value': function _0x2143d0() {
                    this['Show']();
                }
            },
            {
                'key': 'CloseAll',
                'value': function _0x1c7e79() {
                    this['hide']();
                }
            },
            {
                'key': 'Show',
                'value': function _0x22f231() {
                    console['log']('展示原生插屏');
                    var _0x16cae5 = new TJ['API']['AdService']['Param']();
                    this['nativeAd'] = TJ['API']['AdService']['LoadNative'](_0x16cae5), console['log']('展示原生插屏?\x20na' + 'tive=', this['nativeAd']), null != this['nativeAd'] ? (console['log']('可以展示原生插屏?\x20' + 'native=', this['nativeAd']), this['NativeRoot']['visible'] = !0x0, this['Bg']['visible'] = !0x0, this['nativeAd'] && (console['log']('原生插屏this.n' + 'ativeAd\x20=\x20', this['nativeAd']), this['nativeAd']['OnShow'](), this['icon']['skin'] = this['nativeAd']['iconUrl'], this['title']['text'] = this['nativeAd']['title'], this['desc']['text'] = this['nativeAd']['desc'], this['contant']['skin'] = this['nativeAd']['imgUrl'])) : (console['log']('展示原生插屏失败na' + 'tive'), this['NativeRoot']['visible'] = !0x1, this['Bg']['visible'] = !0x1, this['CloseAll'](), _0x4c25f8['showNormal' + '2']());
                }
            },
            {
                'key': 'Click',
                'value': function _0xf97632() {
                    null != this['nativeAd'] && this['nativeAd']['OnClick'](), this['CloseAll']();
                }
            }
        ]), _0x481022;
    }(_0x15bf21), _0x10ed77['UIHutui'] = function(_0x1d06b8) {
        _inherits2(_0x4c5ab7, _0x1d06b8);
        var _0x1b7bb5 = _createSuper2(_0x4c5ab7);

        function _0x4c5ab7() {
            var _0x2c48f6;
            return _classCallCheck2(this, _0x4c5ab7), (_0x2c48f6 = _0x1b7bb5['apply'](this, arguments), _0x2c48f6['_openType'] = _0x5ab522['Attach']), _0x2c48f6;
        }
        return _createClass2(_0x4c5ab7, [{
                'key': 'onShow',
                'value': function _0x398fd3() {
                    var _0x3fee2e = this;
                    TJ['API']['AppInfo']['Channel']() == TJ['Define']['Channel']['AppRt']['WX_AppRt'] && _0x4c25f8['ShowCustom' + 'Param'](), this['guanbi'] = this['vars']('guanbi'), this['guanbi']['visible'] = !0x1, Laya['timer']['once'](0x7d0, this, function() {
                        _0x3fee2e['guanbi']['visible'] = !0x0;
                    }), this['btnEv']('guanbi', this['onClick_gu' + 'anbi']);
                }
            },
            {
                'key': 'onClick_gu' + 'anbi',
                'value': function _0xecd42a() {
                    this['hide']();
                }
            },
            {
                'key': 'onHide',
                'value': function _0x365f78() {}
            }
        ]), _0x4c5ab7;
    }(_0x15bf21));
    var _0x2207ac = function(_0x1f67a6) {
            _inherits2(_0x532d35, _0x1f67a6);
            var _0x4a8d06 = _createSuper2(_0x532d35);

            function _0x532d35() {
                return _classCallCheck2(this, _0x532d35), _0x4a8d06['call'](this);
            }
            return _createClass2(_0x532d35, [{
                'key': 'onOpened',
                'value': function _0x5657e1() {
                    _0x7b6ddb['start']();
                }
            }]), _0x532d35;
        }(Laya['View']),
        _0x9bcd82 = function() {
            function _0x3bdd48() {
                _classCallCheck2(this, _0x3bdd48);
            }
            return _createClass2(_0x3bdd48, [{
                    'key': 'icon',
                    'get': function _0x2217b2() {
                        return 'https://h5' + '.tomatojoy' + '.cn/png/' + this['iconMD5'] + '.png';
                    }
                },
                {
                    'key': 'formatLogS' + 'tyle',
                    'get': function _0x24365b() {
                        return _0x3bdd48['FormatLogS' + 'tyle'](this['style']);
                    }
                },
                {
                    'key': 'formatLogP' + 'romo',
                    'get': function _0x89cab2() {
                        var _0x4085f8 = this['promoGuid'];
                        return null == _0x4085f8 && (_0x4085f8 = ''), 'promo{' + _0x4085f8 + '}';
                    }
                },
                {
                    'key': 'formatLogI' + 'con',
                    'get': function _0x33984e() {
                        var _0x2d8d10 = this['iconMD5'];
                        return null == _0x2d8d10 && (_0x2d8d10 = ''), 'icon{' + _0x2d8d10 + '}';
                    }
                },
                {
                    'key': 'ReportLoad',
                    'value': function _0x1f5d3a() {
                        this['Event']('Load');
                    }
                },
                {
                    'key': 'ReportShow',
                    'value': function _0x13d114() {
                        this['Event']('Show');
                    }
                },
                {
                    'key': 'ReportHide',
                    'value': function _0x5b0b7f() {
                        this['Event']('Hide');
                    }
                },
                {
                    'key': 'ReportClic' + 'k',
                    'value': function _0x23a457() {
                        this['Event']('Click');
                    }
                },
                {
                    'key': 'ReportOpen',
                    'value': function _0x9dcb30() {
                        this['Event']('Open');
                    }
                },
                {
                    'key': 'Event',
                    'value': function _0x507e2d(_0x4dbcab) {
                        var _0x48965d = new TJ['API']['TA']['Param']();
                        _0x48965d['id'] = this['promoGuid'], _0x48965d['type'] = _0x4dbcab, _0x48965d['style'] = this['style'], _0x48965d['icon'] = this['iconMD5'], TJ['API']['TA']['PromoEvent'](_0x48965d);
                    }
                },
                {
                    'key': 'Load',
                    'value': function _0x33f527() {
                        if (this['iconList']['length'] > 0x0) {
                            var _0x299da6 = Math['random']() * this['iconList']['length'];
                            _0x299da6 = Math['floor'](_0x299da6), this['iconMD5'] = this['iconList'][_0x299da6];
                        } else
                            this['iconMD5'] = null;
                        this['ReportLoad']();
                    }
                },
                {
                    'key': 'Click',
                    'value': function _0x1ebd4a() {
                        this['ReportClic' + 'k']();
                        var _0x2a0ccc = new TJ['API']['Promo']['Param']();
                        _0x2a0ccc['appId'] = this['appId'], _0x2a0ccc['appPackage'] = this['appPackage' + 'Name'], _0x2a0ccc['storePacka' + 'ge'] = this['channelPac' + 'kageName'], _0x2a0ccc['extraData'] = {
                            'TJ_Promo': this['promoGuid']
                        }, _0x2a0ccc['uri'] = TJ['Common']['String_']['Format'](this['channelRul' + 'e'], this['appPackage' + 'Name']), _0x2a0ccc['cbi']['Add'](TJ['Define']['Event']['Success'], function() {
                            this['ReportOpen']();
                        }), TJ['API']['Promo']['Pop'](_0x2a0ccc);
                    }
                }
            ], [{
                    'key': 'dataUrl',
                    'get': function _0x57d29c() {
                        return 'https://h5' + '.tomatojoy' + '.cn/res/' + TJ['API']['AppInfo']['AppGuid']() + ('/promo/con' + 'fig.json');
                    }
                },
                {
                    'key': 'LoadList',
                    'value': function() {
                        var _0x1d136b = _asyncToGenerator2(_regenerator['default']['mark'](function _0x43631f() {
                            var _0x443883, _0x3244f7, _0xf6662d, _0x2a999d, _0x40efd4, _0x384377, _0x1a36fd, _0x56f703, _0x161085 = arguments;
                            return _regenerator['default']['wrap'](function _0x14fa15(_0x7cb108) {
                                while (0x1) {
                                    switch (_0x7cb108['prev'] = _0x7cb108['next']) {
                                        case 0x0:
                                            _0x443883 = _0x161085['length'] > 0x0 && _0x161085[0x0] !== undefined ? _0x161085[0x0] : null, null == this['www'] && (this['www'] = new TJ['Common']['WWW'](this['dataUrl'])), _0x7cb108['t0'] = null == this['www']['text'];
                                            if (!_0x7cb108['t0']) {
                                                _0x7cb108['next'] = 0x8;
                                                break;
                                            }
                                            null == this['send'] && (this['send'] = this['www']['Send']()), _0x7cb108['next'] = 0x7;
                                            return this['send'];
                                        case 0x7:
                                            this['send'] = null;
                                        case 0x8:
                                            _0x3244f7 = [];
                                            if (null != this['www']['text']) {
                                                _0xf6662d = JSON['parse'](this['www']['text']);
                                                if (null != _0xf6662d) {
                                                    _0x2a999d = _createForOfIteratorHelper2(_0xf6662d);
                                                    try {
                                                        for (_0x2a999d['s'](); !(_0x40efd4 = _0x2a999d['n']())['done'];) {
                                                            _0x384377 = _0x40efd4['value'];
                                                            if (null == _0x443883 || null == _0x384377['promoStyle'] || 0x0 != _0x384377['promoStyle'][_0x443883]) {
                                                                _0x1a36fd = new _0x3bdd48(), _0x1a36fd['style'] = _0x443883;
                                                                for (_0x56f703 in _0x384377) {
                                                                    _0x1a36fd[_0x56f703] = _0x384377[_0x56f703];
                                                                }
                                                                _0x3244f7['push'](_0x1a36fd);
                                                            }
                                                        }
                                                    } catch (_0x2a477c) {
                                                        _0x2a999d['e'](_0x2a477c);
                                                    } finally {
                                                        _0x2a999d['f']();
                                                    }
                                                }
                                            }
                                            return _0x7cb108['abrupt']('return', _0x3244f7);
                                        case 0xb:
                                        case 'end':
                                            return _0x7cb108['stop']();
                                    }
                                }
                            }, _0x43631f, this);
                        }));

                        function _0x49f58b() {
                            return _0x1d136b['apply'](this, arguments);
                        }
                        return _0x49f58b;
                    }()
                },
                {
                    'key': 'formatLogA' + 'pp',
                    'get': function _0x19e879() {
                        var _0x6c98e5 = TJ['API']['AppInfo']['AppGuid']();
                        return null == _0x6c98e5 && (_0x6c98e5 = ''), 'app{' + _0x6c98e5 + '}';
                    }
                },
                {
                    'key': 'FormatLogS' + 'tyle',
                    'value': function _0xbcaf31(_0x3769cd) {
                        return null == _0x3769cd && (_0x3769cd = ''), 'style{' + _0x3769cd + '}';
                    }
                },
                {
                    'key': 'FormatLogE' + 'vent',
                    'value': function _0x397b1b(_0xfdbf37) {
                        return null == _0xfdbf37 && (_0xfdbf37 = ''), 'event{' + _0xfdbf37 + '}';
                    }
                },
                {
                    'key': 'ReportAwak' + 'e',
                    'value': function _0x48ab36() {
                        var _0x3b73f2 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                        this['Event'](_0x3b73f2, 'Awake');
                    }
                },
                {
                    'key': 'ReportStar' + 't',
                    'value': function _0x38b3d3() {
                        var _0x56673b = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : null;
                        this['Event'](_0x56673b, 'Start');
                    }
                },
                {
                    'key': 'Event',
                    'value': function _0x12749b(_0x3de1b6, _0x17bd72) {
                        var _0x460560 = new TJ['API']['TA']['Param']();
                        _0x460560['type'] = _0x17bd72, _0x460560['style'] = _0x3de1b6, TJ['API']['TA']['PromoEvent'](_0x460560);
                    }
                }
            ]), _0x3bdd48;
        }();
    setTimeout(function() {}, 0x0);
    var _0x22bfcf = function() {
            function _0x3d3621() {
                _classCallCheck2(this, _0x3d3621), (this['datas'] = [], this['loaded'] = []);
            }
            return _createClass2(_0x3d3621, [{
                    'key': 'Add',
                    'value': function _0x575133(_0x431a60) {
                        if (null == _0x431a60)
                            return;
                        this['datas']['indexOf'](_0x431a60) < 0x0 && this['datas']['push'](_0x431a60);
                    }
                },
                {
                    'key': 'Remove',
                    'value': function _0x51b76a(_0x37b5bf) {
                        if (null == _0x37b5bf)
                            return;
                        var _0x2c3c32 = this['datas']['indexOf'](_0x37b5bf);
                        _0x2c3c32 >= 0x0 && this['datas']['splice'](_0x2c3c32, 0x1);
                    }
                },
                {
                    'key': 'count',
                    'get': function _0x1da25d() {
                        return this['datas']['length'];
                    }
                },
                {
                    'key': 'Load',
                    'value': function _0x2c757c() {
                        var _0x2a9d92 = arguments['length'] > 0x0 && arguments[0x0] !== undefined ? arguments[0x0] : !0x1,
                            _0x2621e7, _0x2a6be2 = [],
                            _0x450245 = _createForOfIteratorHelper2(this['datas']),
                            _0x48669e;
                        try {
                            for (_0x450245['s'](); !(_0x48669e = _0x450245['n']())['done'];) {
                                var _0x43a95a = _0x48669e['value'];
                                this['loaded']['indexOf'](_0x43a95a) < 0x0 && _0x2a6be2['push'](_0x43a95a);
                            }
                        } catch (_0x1b5d38) {
                            _0x450245['e'](_0x1b5d38);
                        } finally {
                            _0x450245['f']();
                        }
                        if (_0x2a6be2['length'] > 0x0) {
                            var _0x5a6210 = [],
                                _0x11b1f2 = _createForOfIteratorHelper2(_0x2a6be2),
                                _0x5d2a08;
                            try {
                                for (_0x11b1f2['s'](); !(_0x5d2a08 = _0x11b1f2['n']())['done'];) {
                                    var _0x3e2b7f = _0x5d2a08['value'];
                                    _0x5a6210['push'](_0x3e2b7f['weight']);
                                }
                            } catch (_0x4ff17b) {
                                _0x11b1f2['e'](_0x4ff17b);
                            } finally {
                                _0x11b1f2['f']();
                            }
                            _0x2621e7 = _0x2a6be2[_0x3d3621['Random'](_0x5a6210)];
                        }
                        return null != _0x2621e7 && (_0x2621e7['Load'](), !_0x2a9d92) && (this['loaded']['indexOf'](_0x2621e7) < 0x0 && this['loaded']['push'](_0x2621e7)), _0x2621e7;
                    }
                },
                {
                    'key': 'Unload',
                    'value': function _0x5e99e5(_0x125700) {
                        if (null == _0x125700)
                            return;
                        var _0x15ec47 = this['loaded']['indexOf'](_0x125700);
                        _0x15ec47 >= 0x0 && this['loaded']['splice'](_0x15ec47, 0x1);
                    }
                }
            ], [{
                    'key': 'Random',
                    'value': function _0x136c63(_0x2f5c43) {
                        if (null != _0x2f5c43) {
                            var _0x313e84 = 0x0,
                                _0x1602c2 = 0x0,
                                _0x2ad280 = _createForOfIteratorHelper2(_0x2f5c43),
                                _0x832481;
                            try {
                                for (_0x2ad280['s'](); !(_0x832481 = _0x2ad280['n']())['done'];) {
                                    var _0x35c2e9 = _0x832481['value'];
                                    _0x313e84 += _0x35c2e9;
                                }
                            } catch (_0x248ff7) {
                                _0x2ad280['e'](_0x248ff7);
                            } finally {
                                _0x2ad280['f']();
                            }
                            var _0x2c305a = Math['random']() * _0x313e84;
                            for (var _0x57f546 = 0x0; _0x57f546 < _0x2f5c43['length']; _0x57f546++) {
                                if ((_0x1602c2 += _0x2f5c43[_0x57f546]) > _0x2c305a)
                                    return _0x57f546;
                            }
                        }
                        return 0x0;
                    }
                },
                {
                    'key': 'Get',
                    'value': function() {
                        var _0x52597f = _asyncToGenerator2(_regenerator['default']['mark'](function _0x475659() {
                            var _0x32f9d1, _0x46ad1e, _0x3d07ed, _0x378c07, _0x397a7a, _0x174703 = arguments;
                            return _regenerator['default']['wrap'](function _0x5c3df7(_0xfadfc1) {
                                while (0x1) {
                                    switch (_0xfadfc1['prev'] = _0xfadfc1['next']) {
                                        case 0x0:
                                            _0x32f9d1 = _0x174703['length'] > 0x0 && _0x174703[0x0] !== undefined ? _0x174703[0x0] : null, _0x46ad1e = new _0x3d3621(), _0xfadfc1['t0'] = _createForOfIteratorHelper2, _0xfadfc1['next'] = 0x5;
                                            return _0x9bcd82['LoadList'](_0x32f9d1);
                                        case 0x5:
                                            _0xfadfc1['t1'] = _0xfadfc1['sent'], _0x3d07ed = (0x0, _0xfadfc1['t0'])(_0xfadfc1['t1']);
                                            try {
                                                for (_0x3d07ed['s'](); !(_0x378c07 = _0x3d07ed['n']())['done'];) {
                                                    _0x397a7a = _0x378c07['value'], _0x46ad1e['Add'](_0x397a7a);
                                                }
                                            } catch (_0x46cf56) {
                                                _0x3d07ed['e'](_0x46cf56);
                                            } finally {
                                                _0x3d07ed['f']();
                                            }
                                            return _0xfadfc1['abrupt']('return', _0x46ad1e);
                                        case 0x9:
                                        case 'end':
                                            return _0xfadfc1['stop']();
                                    }
                                }
                            }, _0x475659);
                        }));

                        function _0x2d39ae() {
                            return _0x52597f['apply'](this, arguments);
                        }
                        return _0x2d39ae;
                    }()
                }
            ]), _0x3d3621;
        }(),
        _0x27f70b = function(_0x376de2) {
            _inherits2(_0x4a1b57, _0x376de2);
            var _0x563463 = _createSuper2(_0x4a1b57);

            function _0x4a1b57() {
                var _0x16f555;
                return _classCallCheck2(this, _0x4a1b57), (_0x16f555 = _0x563463['apply'](this, arguments), _0x16f555['IsHaveBtn'] = !0x1), _0x16f555;
            }
            return _createClass2(_0x4a1b57, [{
                    'key': 'onStart',
                    'value': function() {
                        var _0x3683e9 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x2bb17c() {
                            var _0x30671d, _0x3007bc, _0x553b90, _0x45a8a6;
                            return _regenerator['default']['wrap'](function _0xf1b27d(_0x5d7af1) {
                                while (0x1) {
                                    switch (_0x5d7af1['prev'] = _0x5d7af1['next']) {
                                        case 0x0:
                                            if (!(TJ['API']['AppInfo']['Channel']() != TJ['Define']['Channel']['AppRt']['ZJTD_AppRt'])) {
                                                _0x5d7af1['next'] = 0x2;
                                                break;
                                            }
                                            return _0x5d7af1['abrupt']('return');
                                        case 0x2:
                                            _0x5d7af1['next'] = 0x4;
                                            return _0x22bfcf['Get']();
                                        case 0x4:
                                            _0x30671d = _0x5d7af1['sent'];
                                            if (!(null == _0x4a1b57['promoList'])) {
                                                _0x5d7af1['next'] = 0xd;
                                                break;
                                            }
                                            _0x5d7af1['t0'] = _createForOfIteratorHelper2, _0x5d7af1['next'] = 0x9;
                                            return _0x9bcd82['LoadList']();
                                        case 0x9:
                                            _0x5d7af1['t1'] = _0x5d7af1['sent'], _0x3007bc = (0x0, _0x5d7af1['t0'])(_0x5d7af1['t1']);
                                            try {
                                                for (_0x3007bc['s'](); !(_0x553b90 = _0x3007bc['n']())['done'];) {
                                                    _0x45a8a6 = _0x553b90['value'], _0x4a1b57['apps']['push'](_0x45a8a6['appId']);
                                                }
                                            } catch (_0x172dc3) {
                                                _0x3007bc['e'](_0x172dc3);
                                            } finally {
                                                _0x3007bc['f']();
                                            }
                                            _0x4a1b57['promoList'] = _0x30671d;
                                        case 0xd:
                                            this['rect'];
                                        case 0xe:
                                        case 'end':
                                            return _0x5d7af1['stop']();
                                    }
                                }
                            }, _0x2bb17c, this);
                        }));

                        function _0x88d8b2() {
                            return _0x3683e9['apply'](this, arguments);
                        }
                        return _0x88d8b2;
                    }()
                },
                {
                    'key': 'onEnable',
                    'value': function _0x2210d2() {
                        null != _0x4a1b57['promoList'] && (this['btn'] = null);
                    }
                },
                {
                    'key': 'onDisable',
                    'value': function _0x2a791a() {
                        null != _0x4a1b57['promoList'] && this['DestroyBut' + 'ton']();
                    }
                },
                {
                    'key': 'onUpdate',
                    'value': function _0x5e6303() {
                        var _0x27aa6a = this;
                        setTimeout(function() {
                            null != _0x4a1b57['promoList'] && _0x27aa6a['CreateButt' + 'on']();
                        }, 0x0);
                    }
                },
                {
                    'key': 'CreateButt' + 'on',
                    'value': function() {
                        var _0x198af1 = _asyncToGenerator2(_regenerator['default']['mark'](function _0x36e520() {
                            var _0x1c4418 = this,
                                _0x3c70f5, _0x174b91, _0x308ce3, _0x4d7e48, _0xaf9276;
                            return _regenerator['default']['wrap'](function _0x5dfca1(_0x473712) {
                                while (0x1) {
                                    switch (_0x473712['prev'] = _0x473712['next']) {
                                        case 0x0:
                                            if (null == this['btn']) {
                                                if (this['pd'] = _0x4a1b57['promoList']['Load'](), null != this['pd']) {
                                                    _0x3c70f5 = [], _0x174b91 = _createForOfIteratorHelper2(_0x4a1b57['apps']);
                                                    try {
                                                        for (_0x174b91['s'](); !(_0x308ce3 = _0x174b91['n']())['done'];) {
                                                            _0x4d7e48 = _0x308ce3['value'], _0x3c70f5['push']({
                                                                'appId': _0x4d7e48,
                                                                'extraData': {
                                                                    'TJ_Promo': this['pd']['promoGuid']
                                                                }
                                                            });
                                                        }
                                                    } catch (_0x3af9e0) {
                                                        _0x174b91['e'](_0x3af9e0);
                                                    } finally {
                                                        _0x174b91['f']();
                                                    }
                                                    this['IsHaveBtn'] = !0x0, _0xaf9276 = this['rect'], (this['btn'] = new TJ['Platform']['AppRt']['DevKit']['TT']['MoreGamesB' + 'utton'](_0x3c70f5, _0xaf9276['x'], _0xaf9276['y'], _0xaf9276['w'], _0xaf9276['h'], this['pd']['icon']), this['btn']['onTap'] = function(_0x47903f) {
                                                        null != _0x1c4418['pd'] && _0x1c4418['pd']['ReportClic' + 'k']();
                                                    });
                                                } else
                                                    this['IsHaveBtn'] = !0x1;
                                            }
                                        case 0x1:
                                        case 'end':
                                            return _0x473712['stop']();
                                    }
                                }
                            }, _0x36e520, this);
                        }));

                        function _0x2f1a4c() {
                            return _0x198af1['apply'](this, arguments);
                        }
                        return _0x2f1a4c;
                    }()
                },
                {
                    'key': 'DestroyBut' + 'ton',
                    'value': function _0x417ab5() {
                        null != this['btn'] && (_0x4a1b57['promoList']['Unload'](this['pd']), this['btn']['Destroy']());
                    }
                },
                {
                    'key': 'rect',
                    'get': function _0x349f30() {
                        var _0x483bab = this['owner'],
                            _0x4cb948 = _0x483bab['x'],
                            _0x405dca = _0x483bab['y'],
                            _0x2747ba = _0x483bab['width'],
                            _0x35e949 = _0x483bab['height'];
                        _0x4cb948 += _0x2747ba / 0x2, _0x405dca += _0x35e949 / 0x2;
                        var _0x48fe6a = Laya['stage']['width'],
                            _0x249400 = Laya['stage']['height'];
                        _0x405dca = _0x249400 / 0x2 - _0x405dca;
                        var _0x2258d9 = _0x2747ba / _0x35e949;
                        return {
                            'x': _0x4cb948 = (_0x4cb948 -= _0x48fe6a / 0x2) / _0x48fe6a * Laya['Browser']['clientWidt' + 'h'],
                            'y': _0x405dca = _0x405dca / _0x249400 * Laya['Browser']['clientHeig' + 'ht'],
                            'w': _0x2747ba = _0x2747ba / _0x48fe6a * Laya['Browser']['clientWidt' + 'h'],
                            'h': _0x35e949 = _0x2747ba / _0x2258d9
                        };
                    }
                }
            ]), _0x4a1b57;
        }(Laya['Script']);
    _0x27f70b['promoList'] = null, _0x27f70b['apps'] = [];
    var _0x42fcc5 = function(_0x52ea92) {
            _inherits2(_0x5e5c7e, _0x52ea92);
            var _0x484197 = _createSuper2(_0x5e5c7e);

            function _0x5e5c7e() {
                var _0x1450df;
                return _classCallCheck2(this, _0x5e5c7e), (_0x1450df = _0x484197['apply'](this, arguments), _0x1450df['comps'] = []), _0x1450df;
            }
            return _createClass2(_0x5e5c7e, [{
                    'key': 'onAwake',
                    'value': function _0x9e260f() {
                        var _0x508372 = this,
                            _0xcad613 = function _0x2090f9(_0xfced99) {
                                var _0x3593e8 = _0x508372['comps'][_0xfced99] = {},
                                    _0x18e9e3 = _0x508372['getChildAt'](_0xfced99);
                                _0x3593e8['node'] = _0x18e9e3, _0x3593e8['hl'] = _0x18e9e3['getChildBy' + 'Name']('HL'), _0x3593e8['icon'] = _0x18e9e3['getChildBy' + 'Name']('Icon'), _0x3593e8['cond'] = _0x18e9e3['getChildBy' + 'Name']('Cond'), _0x3593e8['vedio'] = _0x18e9e3['getChildBy' + 'Name']('Vedio'), _0x18e9e3['on'](Laya['Event']['CLICK'], null, function() {
                                    _0x508372['onClick_Gr' + 'id'](_0x18e9e3['gridId']);
                                });
                            };
                        for (var _0x1f062a = 0x0; _0x1f062a < this['numChildre' + 'n']; _0x1f062a++) {
                            _0xcad613(_0x1f062a);
                        }
                    }
                },
                {
                    'key': 'fill',
                    'value': function _0x1f56b1(_0x2cfa2c, _0x4b463e) {
                        this['belongUI'] = _0x4b463e;
                        for (var _0x387162 = 0x0; _0x387162 < this['comps']['length']; _0x387162++) {
                            var _0x14b250 = 0x6 * _0x2cfa2c + _0x387162,
                                _0x11d89c = _0x35167b['SkinConf']['arr'][_0x14b250],
                                _0x888789 = this['comps'][_0x387162];
                            if (_0x888789['node']['visible'] = null != _0x11d89c, _0x11d89c) {
                                _0x888789['node']['gridId'] = _0x11d89c['id'], _0x888789['icon']['skin'] = _0x11d89c['icon'], _0x888789['hl']['visible'] = _0x11d89c['id'] == this['belongUI']['skinId'];
                                var _0x2385f6 = this['belongUI']['skinList'][_0x11d89c['id']];
                                _0x888789['vedio']['visible'] = ![];
                                if (-0x1 == _0x2385f6)
                                    _0x888789['cond']['text'] = 'use';
                                else {
                                    _0x888789['icon']['skin'] = _0x11d89c['icon2'];
                                    var _0x3c7aee = '';
                                    switch (_0x11d89c['cond']) {
                                        case 0x2:
                                            _0x3c7aee = 'Score\x20' ['concat'](_0x11d89c['norm']);
                                            break;
                                        case 0x3:
                                            _0x3c7aee = 'Rank\x20' ['concat'](_0x11d89c['norm']);
                                            break;
                                        case 0x4:
                                            _0x3c7aee = 'Video\x20' ['concat'](_0x2385f6 || 0x0, '/')['concat'](_0x11d89c['norm']), _0x888789['vedio']['visible'] = !![];
                                            break;
                                        case 0x5:
                                            _0x3c7aee = '分享录屏';
                                    }
                                    _0x888789['cond']['text'] = _0x3c7aee;
                                }
                                let _0x17fc96 = Number(Laya['LocalStora' + 'ge']['getItem']('skinId'));
                                if (-0x1 == _0x2385f6 && _0x14b250 + 0x1 == _0x17fc96)
                                    _0x888789['cond']['text'] = 'used';
                            }
                        }
                    }
                },
                {
                    'key': 'onClick_Gr' + 'id',
                    'value': function _0x3d3d7e(_0x58c979) {
                        if (-0x1 == this['belongUI']['skinList'][_0x58c979])
                            this['belongUI']['skinId'] != _0x58c979 && this['belongUI']['setCurSkin'](_0x58c979);
                        else {
                            var _0x8e4499 = _0x35167b['SkinConf']['arr'][_0x58c979 - 0x1];
                            switch (_0x8e4499['cond']) {
                                case 0x2:
                                    console['log']('分数'), _0x339081['tip']('Not\x20enough' + '\x20score');
                                    break;
                                case 0x3:
                                    console['log']('等级'), _0x339081['tip']('\x20Not\x20enoug' + 'h\x20rank');
                                    break;
                                case 0x4:
                                    console['log']('视频');
                                    var _0x3dee6a = this;
                                    _0x4c25f8['showReward'](function() {
                                        var _0x3f8c4b = (_0x3dee6a['belongUI']['skinList'][_0x58c979] || 0x0) + 0x1;
                                        _0x3f8c4b >= _0x8e4499['norm'] && (_0x3f8c4b = -0x1), _0x3dee6a['belongUI']['skinList'][_0x58c979] = _0x3f8c4b, _0x347ed4['setObjItem']('skinList', _0x58c979, _0x3f8c4b), _0x3dee6a['belongUI']['shopSV']['refresh']();
                                    });
                                    break;
                            }
                        }
                    }
                }
            ]), _0x5e5c7e;
        }(Laya['Box']),
        _0x55dd0b = function(_0x26bc53) {
            _inherits2(_0x2920ab, _0x26bc53);
            var _0xc42c67 = _createSuper2(_0x2920ab);

            function _0x2920ab() {
                var _0x3825a5;
                return _classCallCheck2(this, _0x2920ab), (_0x3825a5 = _0xc42c67['apply'](this, arguments), _0x3825a5['tobig'] = !0x0), _0x3825a5;
            }
            return _createClass2(_0x2920ab, [{
                    'key': 'onAwake',
                    'value': function _0x4d29ee() {
                        this['fingeR'] = this['owner'], console['log']('this.finge' + 'r', this['fingeR']);
                    }
                },
                {
                    'key': 'onUpdate',
                    'value': function _0x42d0ea() {
                        this['tobig'] ? (this['fingeR']['scaleX'] += 0.02, this['fingeR']['scaleY'] += 0.02, this['fingeR']['scaleX'] > 1.2 && (this['fingeR']['scaleX'] = 1.2, this['fingeR']['scaleY'] = 1.2, this['tobig'] = !this['tobig'])) : (this['fingeR']['scaleX'] -= 0.02, this['fingeR']['scaleY'] -= 0x0, this['fingeR']['scaleX'] < 0.8 && (this['fingeR']['scaleX'] = 0.8, this['fingeR']['scaleY'] = 0.8, this['tobig'] = !this['tobig']));
                    }
                }
            ]), _0x2920ab;
        }(Laya['Script']),
        _0x7d84f8 = function(_0x37c52a) {
            _inherits2(_0x2e5a34, _0x37c52a);
            var _0x5180fa = _createSuper2(_0x2e5a34);

            function _0x2e5a34() {
                return _classCallCheck2(this, _0x2e5a34), _0x5180fa['apply'](this, arguments);
            }
            return _createClass2(_0x2e5a34, [{
                    'key': 'onAwake',
                    'value': function _0x336d38() {
                        this['BtnImage'] = this['owner'], this['BtnImage']['on'](Laya['Event']['CLICK'], this, this['Click']);
                    }
                },
                {
                    'key': 'Show',
                    'value': function _0x23b594() {}
                },
                {
                    'key': 'Click',
                    'value': function _0x34b9f2() {}
                }
            ]), _0x2e5a34;
        }(Laya['Script']),
        _0x10a9aa = function() {
            function _0x3357a9() {
                _classCallCheck2(this, _0x3357a9);
            }
            return _createClass2(_0x3357a9, null, [{
                'key': 'init',
                'value': function _0x82e6() {
                    var _0x517a8f = Laya['ClassUtils']['regClass'];
                    _0x517a8f('TJ/Promo/s' + 'cript/Prom' + 'oOpen.ts', _0x260c7e), _0x517a8f('TJ/Promo/s' + 'cript/Butt' + 'onScale.ts', _0x4b42d2), _0x517a8f('TJ/Promo/s' + 'cript/Prom' + 'oItem.ts', _0xd0b4f5), _0x517a8f('TJ/Promo/s' + 'cript/P201' + '.ts', _0x5721bd), _0x517a8f('TJ/Promo/s' + 'cript/P202' + '.ts', _0x2bb3b7), _0x517a8f('TJ/Promo/s' + 'cript/P103' + '.ts', _0x4ca895), _0x517a8f('TJ/Promo/s' + 'cript/P204' + '.ts', _0x2c4907), _0x517a8f('TJ/Promo/s' + 'cript/P205' + '.ts', _0x58bea2), _0x517a8f('TJ/Promo/s' + 'cript/P106' + '.ts', _0x4f9e6a), _0x517a8f('script/Gam' + 'e/UI/Nativ' + 'eAd2.ts', _0x51d72d), _0x517a8f('script/App' + 'Facade.ts', _0x2207ac), _0x517a8f('script/Fra' + 'me/Promo/T' + 'TMoreGameB' + 'utton.ts', _0x27f70b), _0x517a8f('script/Gam' + 'e/UI/ShopP' + 'age.ts', _0x42fcc5), _0x517a8f('script/Gam' + 'e/Actor/Fi' + 'nger.ts', _0x55dd0b), _0x517a8f('script/Gam' + 'e/UI/SQMor' + 'eGame.ts', _0x7d84f8);
                }
            }]), _0x3357a9;
        }();
    _0x10a9aa['width'] = 0x2d0, _0x10a9aa['height'] = 0x500, _0x10a9aa['scaleMode'] = 'showall', _0x10a9aa['screenMode'] = 'none', _0x10a9aa['alignV'] = 'middle', _0x10a9aa['alignH'] = 'center', _0x10a9aa['startScene'] = 'sys/UIInit' + '.scene', _0x10a9aa['sceneRoot'] = '', _0x10a9aa['debug'] = !0x1, _0x10a9aa['stat'] = !0x1, _0x10a9aa['physicsDeb' + 'ug'] = !0x1, _0x10a9aa['exportScen' + 'eToJson'] = !0x0, _0x10a9aa['init'](), new(function() {
        function _0x299e18() {
            _classCallCheck2(this, _0x299e18), (window['Laya3D'] ? Laya3D['init'](_0x10a9aa['width'], _0x10a9aa['height']) : Laya['init'](_0x10a9aa['width'], _0x10a9aa['height'], Laya['WebGL']), Laya['Physics'] && Laya['Physics']['enable'](), Laya['DebugPanel'] && Laya['DebugPanel']['enable'](), Laya['stage']['scaleMode'] = _0x10a9aa['scaleMode'], Laya['stage']['screenMode'] = _0x10a9aa['screenMode'], Laya['stage']['alignV'] = _0x10a9aa['alignV'], Laya['stage']['alignH'] = _0x10a9aa['alignH'], Laya['URL']['exportScen' + 'eToJson'] = _0x10a9aa['exportScen' + 'eToJson'], (_0x10a9aa['debug'] || 'true' == Laya['Utils']['getQuerySt' + 'ring']('debug')) && Laya['enableDebu' + 'gPanel'](), _0x10a9aa['physicsDeb' + 'ug'] && Laya['PhysicsDeb' + 'ugDraw'] && Laya['PhysicsDeb' + 'ugDraw']['enable'](), _0x10a9aa['stat'] && Laya['Stat']['show'](), Laya['ResourceVe' + 'rsion']['enable']('version.js' + 'on', Laya['Handler']['create'](this, this['onVersionL' + 'oaded']), Laya['ResourceVe' + 'rsion']['FILENAME_V' + 'ERSION']));
        }
        return _createClass2(_0x299e18, [{
                'key': 'onVersionL' + 'oaded',
                'value': function _0x2fc66a() {
                    Laya['AtlasInfoM' + 'anager']['enable']('fileconfig' + '.json', Laya['Handler']['create'](this, this['onConfigLo' + 'aded']));
                }
            },
            {
                'key': 'onConfigLo' + 'aded',
                'value': function _0x1c6ebb() {
                    platform['getInstanc' + 'e']()['puzzlegame' + 'startup']('Block-Stac' + 'king', () => {
                        window['yad']['scale'](0.9, 0.9), window['yad']['right'] = 0xa, window['yad']['top'] = 0x0, console['log']('yad1'), Laya['stage']['addChild'](window['box_adTwo']), Laya['stage']['addChild'](window['scrollList']), window['box_adTwo']['setSpaceX'](0x1c2), window['box_adTwo']['top'] = 0x208, window['box_adTwo']['left'] = NaN, window['box_adTwo']['centerX'] = 0x0, window['box_adTwo']['scaleX'] = 0.7, window['box_adTwo']['scaleY'] = 0.7, window['scrollList']['bottom'] = 0xa, window['scrollList']['scaleX'] = 0.83, window['scrollList']['scaleY'] = 0.83, window['box_adTwo']['visible'] = ![], window['scrollList']['visible'] = ![], console['log']('puzzlegame' + '登录完成');
                        if (window['scrollList']['visible']) {} else {}
                    }), _0x10a9aa['startScene'] && Laya['Scene']['open'](_0x10a9aa['startScene']);
                }
            }
        ]), _0x299e18;
    }())();
}();
JumpGame.startup("phqz51ly7300bw16gwvmreop5i8gkhi3");