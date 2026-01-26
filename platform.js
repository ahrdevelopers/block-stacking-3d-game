! function() {
    class _0x1a1a50 {
        constructor() {
                this['beEnabled'] = ![], this['isMuted'] = ![], this['bePauseSou' + 'nd'] = ![], this['bePauseMus' + 'ic'] = ![], this['tryToResum' + 'eIntervalI' + 'd'] = -0x1, this['isVisibili' + 'tyMuted'] = ![], this['adShowing'] = ![];
            }
            ['init']() {
                return new Promise((_0x8105eb, _0x2f6c8a) => {
                    try {
                        this['musicAudio'] = new _0x3548e7(), this['soundAudio'] = new _0x3548e7(), window['document']['addEventLi' + 'stener']('mousedown', () => {
                            setTimeout(() => {
                                if (this['adShowing']) {} else
                                    this['tryToResum' + 'eAudioCont' + 'ext']();
                            }, 0x64);
                        }, !![]), window['document']['addEventLi' + 'stener']('touchstart', () => {
                            setTimeout(() => {
                                if (this['adShowing']) {} else
                                    this['tryToResum' + 'eAudioCont' + 'ext']();
                            }, 0x64);
                        }, !![]), window['document']['addEventLi' + 'stener']('visibility' + 'change', this['onVisibili' + 'tychange']['bind'](this)), this['musicAudio']['getContext']()['onstatecha' + 'nge'] = this['onMusicSta' + 'techange']['bind'](this), this['soundAudio']['getContext']()['onstatecha' + 'nge'] = this['onSoundSta' + 'techange']['bind'](this), this['beEnabled'] = !![], this['musicVolum' + 'e'] = 0x3c, this['isFocusOn'] = ![], this['tryToResum' + 'eAudioCont' + 'ext'](), _0x8105eb(!![]);
                    } catch (_0x550f4e) {
                        console['log']('Web\x20Audio\x20' + 'API', _0x550f4e), alert('Web\x20Audio\x20' + 'API\x20is\x20not' + '\x20supported' + '\x20in\x20this\x20b' + 'rowser'), _0x8105eb(![]);
                    }
                });
            }
            ['onVisibili' + 'tychange']() {
                if (this['adShowing'])
                    return;
                if (document['visibility' + 'State'] == 'hidden')
                    !this['isMuted'] && (this['isVisibili' + 'tyMuted'] = this['muted'] = !![]), Laya['timer']['scale'] = 0x0, Laya['stage']['renderingE' + 'nabled'] = ![], Laya['updateTime' + 'r'] && Laya['updateTime' + 'r']['pause'](), Laya['physicsTim' + 'er'] && Laya['physicsTim' + 'er']['pause']();
                else
                    document['visibility' + 'State'] == 'visible' && (this['isVisibili' + 'tyMuted'] && (this['isVisibili' + 'tyMuted'] = this['muted'] = ![]), Laya['timer']['scale'] = 0x1, Laya['stage']['renderingE' + 'nabled'] = !![], Laya['updateTime' + 'r'] && Laya['updateTime' + 'r']['resume'](), Laya['physicsTim' + 'er'] && Laya['physicsTim' + 'er']['resume']());
            }
            ['onDBInstan' + 'ceMuted']() {}
            ['tryToResum' + 'eAudioCont' + 'ext']() {
                if (this['adShowing'])
                    return;
                if (this['isMuted'])
                    return;
                this['musicAudio']['isSuspend']() && !this['bePauseMus' + 'ic'] && !this['isMuted'] && this['musicAudio']['resume'](), this['soundAudio']['isSuspend']() && !this['bePauseSou' + 'nd'] && !this['isMuted'] && this['soundAudio']['resume'](), (!this['musicAudio']['isSuspend']() || !this['soundAudio']['isSuspend']()) && (window['document']['removeEven' + 'tListener']('mousedown', this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), !![]), window['document']['removeEven' + 'tListener']('touchstart', this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), !![]), clearInterval(this['tryToResum' + 'eIntervalI' + 'd']), this['tryToResum' + 'eIntervalI' + 'd'] = -0x1);
            }
            ['onMusicSta' + 'techange']() {
                this['musicAudio']['isSuspend']() && !this['isMuted'] && !this['bePauseMus' + 'ic'] && this['tryToResum' + 'eIntervalI' + 'd'] === -0x1 && (window['document']['addEventLi' + 'stener']('mousedown', this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), !![]), window['document']['addEventLi' + 'stener']('touchstart', this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), !![]), this['tryToResum' + 'eIntervalI' + 'd'] = setInterval(this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), 0xc8));
            }
            ['onSoundSta' + 'techange']() {
                this['soundAudio']['isSuspend']() && !this['isMuted'] && !this['bePauseSou' + 'nd'] && this['tryToResum' + 'eIntervalI' + 'd'] === -0x1 && (window['document']['addEventLi' + 'stener']('mousedown', this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), !![]), window['document']['addEventLi' + 'stener']('touchstart', this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), !![]), this['tryToResum' + 'eIntervalI' + 'd'] = setInterval(this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), 0xc8));
            }
        set['muted'](_0x1bf235) {
            this['isMuted'] = _0x1bf235, this['isMuted'] ? (this['musicAudio']['suspend'](), this['soundAudio']['suspend']()) : this['tryToResum' + 'eIntervalI' + 'd'] == -0x1 && (this['tryToResum' + 'eIntervalI' + 'd'] = setInterval(this['tryToResum' + 'eAudioCont' + 'ext']['bind'](this), 0xc8));
        }
        get['muted']() {
            return this['isMuted'];
        }
        set['pause'](_0x2a5e35) {
            this['pauseSound'] = _0x2a5e35, this['pauseMusic'] = _0x2a5e35, !_0x2a5e35 && this['soundAudio']['stopAllNoL' + 'oop']();
        }
        get['pause']() {
            return this['pauseSound'] || this['pauseMusic'];
        }
        set['pauseSound'](_0x10b0eb) {
            this['bePauseSou' + 'nd'] = _0x10b0eb;
            if (this['bePauseSou' + 'nd'])
                this['soundAudio']['suspend']();
            else {
                if (this['isMuted'])
                    return;
                this['soundAudio']['resume']();
            }
        }
        get['pauseSound']() {
            return this['bePauseSou' + 'nd'];
        }
        get['pauseMusic']() {
            return this['bePauseMus' + 'ic'];
        }
        set['pauseMusic'](_0x22bec2) {
                this['bePauseMus' + 'ic'] = _0x22bec2;
                if (this['bePauseMus' + 'ic'])
                    this['musicAudio']['suspend']();
                else {
                    if (this['isMuted'])
                        return;
                    this['musicAudio']['resume']();
                }
            }
            ['stopAll']() {
                this['musicAudio']['stopAll'](), this['soundAudio']['stopAll']();
            }
            ['parse'](_0x538fb3, _0xfa1cc3, _0x5c8e65) {
                this['soundAudio']['parse'](_0x538fb3, _0xfa1cc3);
            }
            ['playMusic'](_0x69ef02) {
                this['musicAudio']['stopAll'](), this['musicAudio']['playMusic'](_0x69ef02);
            }
            ['stopMusic']() {
                this['musicAudio']['stopAll']();
            }
            ['stopSound'](_0x7c7353) {
                this['soundAudio']['stop'](_0x7c7353);
            }
        set['musicVolum' + 'e'](_0x2324b1) {
            this['musicAudio']['musicVolum' + 'e'] = _0x2324b1;
        }
        get['musicVolum' + 'e']() {
                return this['musicAudio']['musicVolum' + 'e'];
            }
            ['playSound'](_0x35f6f6, _0x1a0b5a = ![], _0x2127da = ![]) {
                if (!this['beEnabled'])
                    return;
                this['soundAudio']['play'](_0x35f6f6, _0x1a0b5a, _0x2127da);
            }
    }
    class _0x28c54f {}
    class _0x3548e7 {
        constructor() {
                this['volume'] = 0x64, this['_audioInst' + 'ances'] = new Map(), this['_musicVolu' + 'me'] = 0x64, window['AudioConte' + 'xt'] = window['AudioConte' + 'xt'] || window['webkitAudi' + 'oContext'], this['context'] = new AudioContext();
            }
            ['getContext']() {
                return this['context'];
            }
            ['isSuspend']() {
                return this['context']['state'] === 'suspended';
            }
            ['suspend']() {
                return this['context']['suspend']();
            }
            ['resume']() {
                return this['context']['resume']();
            }
            ['stopAllNoL' + 'oop']() {
                const _0x3e05b4 = this['_audioInst' + 'ances']['values']();
                for (const _0x25ebfc of _0x3e05b4) {
                    const _0x464c05 = _0x25ebfc['instance'];
                    if (_0x464c05['source']['buffer'] && !_0x464c05['source']['loop']) {
                        try {
                            _0x464c05['source']['stop'](this['context']['currentTim' + 'e']);
                        } catch (_0x2b29db) {
                            _0x464c05['source']['disconnect']();
                        }
                        _0x464c05['source']['onended'] = function() {}, _0x464c05['setup']();
                    }
                }
            }
            ['stopAll']() {
                const _0x4f6c5c = this['_audioInst' + 'ances']['values']();
                for (const _0xe651ef of _0x4f6c5c) {
                    const _0xcc249f = _0xe651ef['instance'];
                    if (_0xcc249f['source']['buffer']) {
                        try {
                            _0xcc249f['source']['stop'](this['context']['currentTim' + 'e']);
                        } catch (_0x5e8551) {
                            _0xcc249f['source']['disconnect']();
                        }
                        _0xcc249f['source']['onended'] = function() {}, _0xcc249f['setup']();
                    }
                }
            }
            ['stop'](_0x3405a4) {
                if (this['_audioInst' + 'ances']['has'](_0x3405a4)) {
                    const _0x23a191 = this['_audioInst' + 'ances']['get'](_0x3405a4);
                    this['_stopSound'](_0x23a191);
                }
            }
            ['_stopSound'](_0x44f6f6) {
                const _0x571b2f = _0x44f6f6['instance'];
                if (_0x571b2f['source']['buffer']) {
                    try {
                        _0x571b2f['source']['stop'](this['context']['currentTim' + 'e']);
                    } catch (_0x5757ff) {
                        _0x571b2f['source']['disconnect']();
                    }
                    _0x571b2f['source']['onended'] = function() {}, _0x571b2f['setup']();
                }
            }
            ['playMusic'](_0x225d62) {
                this['_music'] && this['_stopSound'](this['_music']), this['_audioInst' + 'ances']['has'](_0x225d62) ? (this['_music'] = this['_audioInst' + 'ances']['get'](_0x225d62), this['musicVolum' + 'e'] = this['_musicVolu' + 'me'], this['play'](_0x225d62, !![])) : this['downloadAr' + 'rayBuffer'](_0x225d62, () => {
                    this['playMusic'](_0x225d62);
                });
            }
            ['stopMusic']() {
                this['_music'] && this['_stopSound'](this['_music']);
            }
        set['musicVolum' + 'e'](_0x881ce8) {
            this['_musicVolu' + 'me'] = _0x881ce8, this['_music'] && (this['_music']['instance']['gain']['gain']['value'] = this['_musicVolu' + 'me'] / 0x64);
        }
        get['musicVolum' + 'e']() {
                return this['_musicVolu' + 'me'];
            }
            ['play'](_0x3e6a18, _0xf75dfb = ![], _0x5b768a = ![]) {
                if (this['_audioInst' + 'ances']['has'](_0x3e6a18)) {
                    const _0x26c837 = this['_audioInst' + 'ances']['get'](_0x3e6a18),
                        _0x17d7d5 = _0x26c837['instance'];
                    if (_0x5b768a && !_0x17d7d5['ended'])
                        return;
                    this['stop'](_0x3e6a18);
                    if (_0x26c837['buffer'])
                        try {
                            if (window['WebAudioEn' + 'gine']['pause'] && !_0xf75dfb)
                                return;
                            _0x17d7d5['playBuffer'](this['context']['currentTim' + 'e'], _0x26c837['buffer']), _0x17d7d5['source']['loop'] = _0xf75dfb;
                        } catch (_0x1d3a86) {
                            console['error']('playBuffer' + '\x20error.\x20Ex' + 'ception:\x20' + _0x1d3a86);
                        }
                } else
                    this['downloadAr' + 'rayBuffer'](_0x3e6a18, () => {
                        this['play'](_0x3e6a18, _0xf75dfb);
                    });
            }
            ['load'](_0x17bc19, _0x2adf94) {
                let _0x5dc7a7 = _0x17bc19['length'],
                    _0x4e595e = 0x0;
                for (let _0x1aca64 = 0x0; _0x1aca64 < _0x17bc19['length']; _0x1aca64++) {
                    const _0x579207 = _0x17bc19[_0x1aca64];
                    this['downloadAr' + 'rayBuffer'](_0x579207, () => {
                        _0x4e595e++, _0x4e595e >= _0x5dc7a7 && (_0x2adf94 && _0x2adf94());
                    });
                }
            }
            ['setThreeD'](_0x2edf20) {
                if (this['_audioInst' + 'ances']['has'](_0x2edf20)) {
                    const _0x16d8a3 = this['_audioInst' + 'ances']['get'](_0x2edf20);
                    _0x16d8a3['instance']['threeD'] = !![];
                }
            }
            ['createSoun' + 'dInstance']() {
                let _0x31b0b8 = this['context'];
                const _0x1ad6e2 = {
                    'gain': _0x31b0b8['createGain'](),
                    'panner': _0x31b0b8['createPann' + 'er'](),
                    'threeD': ![],
                    'ended': ![],
                    'playBuffer': function(_0x4e12b2, _0x50dfbc, _0x304214) {
                        this['source']['buffer'] = _0x50dfbc;
                        var _0x22f5f3 = this;
                        this['ended'] = ![], this['source']['onended'] = function() {
                            _0x22f5f3['setup'](), _0x22f5f3['ended'] = !![];
                        }, this['source']['start'](_0x4e12b2, _0x304214);
                    },
                    'setup': function() {
                        this['source'] = _0x31b0b8['createBuff' + 'erSource'](), this['setupPanni' + 'ng']();
                    },
                    'setupPanning': function() {
                        this['threeD'] ? (this['source']['disconnect'](), this['source']['connect'](this['panner']), this['panner']['connect'](this['gain'])) : (this['panner']['disconnect'](), this['source']['connect'](this['gain']));
                    }
                };
                return _0x1ad6e2['panner']['rolloffFac' + 'tor'] = 0x0, _0x1ad6e2['gain']['connect'](this['context']['destinatio' + 'n']), _0x1ad6e2['setup'](), _0x1ad6e2;
            }
            ['parse'](_0xf2263e, _0x58b5e3, _0x38853b) {
                const _0x24b461 = new _0x28c54f();
                _0x24b461['url'] = _0xf2263e, _0x24b461['instance'] = this['createSoun' + 'dInstance'](), this['_audioInst' + 'ances']['set'](_0xf2263e, _0x24b461), this['context']['decodeAudi' + 'oData'](_0x58b5e3, function(_0x1bc45b) {
                    _0x24b461['buffer'] = _0x1bc45b, _0x38853b && _0x38853b();
                }, function(_0x2c50ad) {
                    _0x24b461['error'] = !![], _0x38853b && _0x38853b(), console['log']('Decode\x20err' + 'or.' + _0x24b461['url']);
                });
            }
            ['downloadAr' + 'rayBuffer'](_0x4cd042, _0x35a49d) {
                if (this['_audioInst' + 'ances']['has'](_0x4cd042)) {
                    _0x35a49d && _0x35a49d();
                    return;
                }
                const _0x4c4d3f = this;
                var _0x41a95b = new XMLHttpRequest();
                _0x41a95b['open']('GET', _0x4cd042, !![]), _0x41a95b['responseTy' + 'pe'] = 'arraybuffe' + 'r', _0x41a95b['onload'] = function() {
                    if (_0x41a95b['status'] === 0xc8 || _0x41a95b['status'] === 0x0)
                        _0x4c4d3f['parse'](_0x4cd042, _0x41a95b['response'], _0x35a49d);
                    else
                        throw 'no\x20respons' + 'e';
                }, _0x41a95b['onerror'] = function() {
                    _0x35a49d && _0x35a49d();
                    throw 'no\x20respons' + 'e';
                }, _0x41a95b['ontimeout'] = function() {
                    _0x35a49d && _0x35a49d();
                }, _0x41a95b['onabort'] = function() {
                    _0x35a49d && _0x35a49d();
                }, _0x41a95b['send'](null);
            }
    }
    const _0x152190 = window['WebAudioEn' + 'gine'] = new _0x1a1a50();
    class _0x6dd3be {
        constructor() {
            this['canNavigat' + 'eActive_'] = ![], this['screen_'] = '', this['action_'] = '', this['to_'] = '', this['prompt_'] = null, this['initialize' + 'd_'] = ![], this['needStartU' + 'p'] = !![], this['initData']();
        }
        static['getInstanc' + 'e']() {
                return !this['_instance'] && (this['_instance'] = new _0x6dd3be()), this['_instance'];
            }
            ['initData']() {
                let _0x107d2a = document['getElement' + 'ById']('layaCanvas');
                _0x107d2a && (_0x107d2a['addEventLi' + 'stener']('mouseup', this['onNavigate' + '_']['bind'](this)), _0x107d2a['addEventLi' + 'stener']('touchend', this['onNavigate' + '_']['bind'](this)));
            }
            ['onNavigate' + '_']() {
          }
            ['getStorage' + 'Sync'](_0x32e2e6) {
                let _0x2d3a48 = null;
                try {
                    let _0x5cc692 = Laya['LocalStora' + 'ge']['getItem'](_0x32e2e6);
                    _0x2d3a48 = JSON['parse'](_0x5cc692);
                } catch (_0x5e842f) {}
                return _0x2d3a48;
            }
            ['setStorage' + 'Sync'](_0x2ba330, _0x1ac878) {
                return Laya['LocalStora' + 'ge']['setItem'](_0x2ba330, JSON['stringify'](_0x1ac878));
            }
            ['navigate'](_0x14f432, _0x23c9f9, _0x24ea85) {
                this['canNavigat' + 'eActive_'] === ![] && (this['screen_'] = _0x14f432, this['action_'] = _0x23c9f9, this['to_'] = _0x24ea85, this['canNavigat' + 'eActive_'] = !![]);
            }
            ['onblur']() {
                setTimeout(() => {
                    _0x152190['muted'] = !![];
                }, 0x64);
            }
            ['onfocus']() {
                setTimeout(() => {
                    _0x152190['muted'] = ![];
                }, 0x64);
            }
            ['showInters' + 'titial'](_0x37868b) {

                window['focus'](), this['onfocus'](), window['WebAudioEn' + 'gine']['adShowing'] = ![], Laya['timer']['scale'] = 0x1, Laya['stage']['renderingE' + 'nabled'] = !![], Laya['updateTime' + 'r'] && Laya['updateTime' + 'r']['resume'](), Laya['physicsTim' + 'er'] && Laya['physicsTim' + 'er']['resume'](), _0x37868b && _0x37868b();
                JumpGame.showInterstitial({
                    beforeShowAd: function() {
                        // window['WebAudioEn' + 'gine']['adShowing'] = !![], this['onblur'](), Laya['timer']['scale'] = 0x0, Laya['stage']['renderingE' + 'nabled'] = ![], Laya['updateTime' + 'r'] && Laya['updateTime' + 'r']['pause'](), Laya['physicsTim' + 'er'] && Laya['physicsTim' + 'er']['pause']();
                    },
                    afterShowAd: function() {
                        
                    }
                })
            }
            ['showReward'](_0x129510, _0x4c913f, _0x449e32) {
                JumpGame.showReward({
                    beforeShowAd: function() {
                        // window['WebAudioEn' + 'gine']['adShowing'] = !![], this['onblur'](), Laya['timer']['scale'] = 0x0, Laya['stage']['renderingE' + 'nabled'] = ![], Laya['updateTime' + 'r'] && Laya['updateTime' + 'r']['pause'](), Laya['physicsTim' + 'er'] && Laya['physicsTim' + 'er']['pause']();
                    },
                    afterShowAd: function() {
                        _0x129510 && _0x129510(), _0x449e32 && _0x449e32(), _0x449e32 = null, _0x129510 = null;
                    },
                });
                window['focus'](), this['onfocus'](), window['WebAudioEn' + 'gine']['adShowing'] = ![], Laya['timer']['scale'] = 0x1, Laya['stage']['renderingE' + 'nabled'] = !![], Laya['updateTime' + 'r'] && Laya['updateTime' + 'r']['resume'](), Laya['physicsTim' + 'er'] && Laya['physicsTim' + 'er']['resume']();



            }
            ['initList'](_0x372e66) {}
            ['prompt'](_0x1828d2, _0x6e3ca2) {
                !this['prompt_'] && (this['prompt_'] = document['createElem' + 'ent']('div'), this['prompt_']['style']['cssText'] = 'overflow:\x20' + 'hidden;wor' + 'd-break:\x20b' + 'reak-all;w' + 'ord-wrap:\x20' + 'break-word' + ';font-fami' + 'ly:siyuan;' + 'padding:10' + 'px\x2010px\x2010' + 'px\x2010px;mi' + 'n-height:4' + '0px;color:' + '\x20rgb(255,\x20' + '255,\x20255);' + 'line-heigh' + 't:\x2020px;te' + 'xt-align:c' + 'enter;bord' + 'er-radius:' + '\x204px;posit' + 'ion:\x20fixed' + ';top:\x2040%;' + 'left:\x2050%;' + 'transform:' + '\x20translate' + '(-50%,\x20-50' + '%);z-index' + ':\x20999999;b' + 'ackground:' + '\x20rgba(0,\x200' + ',\x200,.7);fo' + 'nt-size:\x201' + '6px;', document['body']['appendChil' + 'd'](this['prompt_']));
                const _0x1c1ad6 = Laya['stage']['designWidt' + 'h'],
                    _0x5c0e88 = Laya['stage']['designHeig' + 'ht'];
                var _0x14ac3f = window['innerWidth'],
                    _0x55ef0b = window['innerHeigh' + 't'],
                    _0x4151c4, _0x2d6ce8;
                _0x14ac3f / _0x55ef0b > _0x1c1ad6 / _0x5c0e88 ? (_0x4151c4 = _0x55ef0b, _0x2d6ce8 = _0x4151c4 * _0x1c1ad6 / _0x5c0e88) : (_0x2d6ce8 = _0x14ac3f, _0x4151c4 = _0x2d6ce8 * _0x5c0e88 / _0x1c1ad6), this['prompt_']['style']['width'] = _0x2d6ce8 - 0x32 + 'px', this['prompt_']['innerHTML'] = _0x1828d2, _0x6e3ca2 = isNaN(_0x6e3ca2) ? 0x7d0 : _0x6e3ca2, this['prompt_']['style']['display'] = 'inline', this['prompt_']['style']['opacity'] = '1', setTimeout(function() {
                    var _0x5a7972 = 0.5;
                    this['prompt_']['style']['webkitTran' + 'sition'] = '-webkit-tr' + 'ansform\x20' + _0x5a7972 + ('s\x20ease-in,' + '\x20opacity\x20') + _0x5a7972 + 's\x20ease-in', this['prompt_']['style']['opacity'] = '0', this['prompt_']['style']['display'] = 'none';
                }['bind'](this), _0x6e3ca2);
            }
            ['getForgame' + 's']() {

                return null;
            }
            ['createLogo']() {
                if (!Laya || !Laya['Image'])
                    return null;
                if (!window['yad']) {
                    const _0x40bf90 = new Laya['Image']();
                    _0x40bf90['skin'] = 'yad.png', _0x40bf90['zOrder'] = 0x30d40, window['yad'] = _0x40bf90;
                }
                return window['yad'];
            }
            ['yadstartup'](_0xcc5924, _0x53fe56) {
                !this['needStartU' + 'p'] && (_0x53fe56 && _0x53fe56());
                if (this['initialize' + 'd_'])
                    return;
                _0x6dd3be['getInstanc' + 'e']()['showSplash'](), _0x6dd3be['getInstanc' + 'e']()['createLogo'](), this['createNoVi' + 'deo'](), this['createLoad' + 'ing'](), window['WebAudioEn' + 'gine']['init']()['then'](() => {
                    Laya['SoundManag' + 'er']['playMusic'] = function(_0x5f41ec) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['playMusic'](_0x5f41ec);
                    }, Laya['SoundManag' + 'er']['playSound'] = function(_0x1bbf7f, _0x34c88a = ![]) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['playSound'](_0x1bbf7f);
                    }, Laya['SoundManag' + 'er']['stopMusic'] = function() {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['stopMusic']();
                    }, Laya['SoundManag' + 'er']['stopSound'] = function(_0x46397b) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['stopSound'](_0x46397b);
                    };
                }), this['initialize' + 'd_'] = !![], Laya['loader']['load']('cnf.json', Laya['Handler']['create'](this, _0x3a0200 => {

                            window['scrollList'] = this['scrollList'](), window['box_adTwo'] = this['box_adTwo']();

                            this['needStartU' + 'p'] = ![], _0x53fe56 && _0x53fe56();
                      
                }));
            }
            ['showBanner'](_0x509581) {
                
            }
            ['hideBanner']() {
          
            }
            ['showSplash'](_0x3b35c9) {
               
            }
            ['hideSplash']() {
            }
            ['cargamesst' + 'artup'](_0x15923f, _0x2ce152) {
                !this['needStartU' + 'p'] && (_0x2ce152 && _0x2ce152());
                if (this['initialize' + 'd_'])
                    return;
                _0x6dd3be['getInstanc' + 'e']()['showSplash'](), _0x6dd3be['getInstanc' + 'e']()['createLogo'](), this['createNoVi' + 'deo'](), this['createLoad' + 'ing'](), window['WebAudioEn' + 'gine']['init']()['then'](() => {
                    Laya['SoundManag' + 'er']['playMusic'] = function(_0x428848) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['playMusic'](_0x428848);
                    }, Laya['SoundManag' + 'er']['playSound'] = function(_0x2b9093, _0x572123 = ![]) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['playSound'](_0x2b9093);
                    }, Laya['SoundManag' + 'er']['stopMusic'] = function() {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['stopMusic']();
                    }, Laya['SoundManag' + 'er']['stopSound'] = function(_0x5ac3f5) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['stopSound'](_0x5ac3f5);
                    };
                }), this['initialize' + 'd_'] = !![], Laya['loader']['load']('cnf.json', Laya['Handler']['create'](this, _0x378bf7 => {

                            window['scrollList'] = this['scrollList'](), window['box_adTwo'] = this['box_adTwo']();

                            this['needStartU' + 'p'] = ![], _0x2ce152 && _0x2ce152();
                   
                }));
            }
            ['puzzlegame' + 'startup'](_0x35b9e0, _0x479401) {
                !this['needStartU' + 'p'] && (_0x479401 && _0x479401());
                if (this['initialize' + 'd_'])
                    return;
                _0x6dd3be['getInstanc' + 'e']()['createLogo'](), this['createNoVi' + 'deo'](), this['createLoad' + 'ing'](), window['WebAudioEn' + 'gine']['init']()['then'](() => {
                    Laya['SoundManag' + 'er']['playMusic'] = function(_0x15cbe9) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['playMusic'](_0x15cbe9);
                    }, Laya['SoundManag' + 'er']['playSound'] = function(_0x2166af) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['playSound'](_0x2166af);
                    }, Laya['SoundManag' + 'er']['stopMusic'] = function(_0xa2b43c) {
                        window['WebAudioEn' + 'gine'] && window['WebAudioEn' + 'gine']['stopMusic']();
                    };
                }), this['initialize' + 'd_'] = !![], Laya['loader']['load']('cnf.json', Laya['Handler']['create'](this, _0x154edc => {

                            window['scrollList'] = this['scrollList'](), window['box_adTwo'] = this['box_adTwo']();

                            this['needStartU' + 'p'] = ![], _0x479401 && _0x479401();
                    
                }));
            }
            ['createNoVi' + 'deo']() {
                if (!Laya['Prefab'] || !Laya['Script'])
                    return;
                let _0x1eee7f = {
                    'x': 0x0,
                    'type': 'Box',
                    'selectedBox': 0x3,
                    'selecteID': 0x4,
                    'searchKey': 'Box',
                    'props': {
                        'y': 0x0,
                        'x': 0x0,
                        'top': 0x0,
                        'right': 0x0,
                        'presetID': 0x1,
                        'preset': 'laya/pages' + '/Prefab/No' + 'Video.pref' + 'ab',
                        'mouseEnabled': !![],
                        'left': 0x0,
                        'isPresetRoot': !![],
                        'bottom': 0x0
                    },
                    'nodeParent': -0x1,
                    'maxID': 0xa,
                    'label': 'Box(NoVide' + 'o)',
                    'isOpen': !![],
                    'isDirectory': !![],
                    'isAniNode': !![],
                    'hasChild': !![],
                    'compId': 0x3,
                    'child': [{
                        'x': 0xf,
                        'type': 'Sprite',
                        'searchKey': 'Sprite,spr' + '_tip,spr_t' + 'ip',
                        'props': {
                            'y': 0x12c,
                            'x': 0x190,
                            'width': 0x2e4,
                            'var': 'spr_tip',
                            'presetID': 0x2,
                            'preset': 'laya/pages' + '/Prefab/No' + 'Video.pref' + 'ab',
                            'pivotY': 0x10e,
                            'pivotX': 0x172,
                            'name': 'spr_tip',
                            'height': 0x21c
                        },
                        'nodeParent': 0x3,
                        'label': 'spr_tip',
                        'isOpen': !![],
                        'isDirectory': !![],
                        'isAniNode': !![],
                        'hasChild': !![],
                        'compId': 0x4,
                        'child': [{
                                'x': 0x1e,
                                'type': 'Rect',
                                'searchKey': 'Rect',
                                'props': {
                                    'y': 0x0,
                                    'x': 0x0,
                                    'width': 0x2e4,
                                    'presetID': 0x3,
                                    'preset': 'laya/pages' + '/Prefab/No' + 'Video.pref' + 'ab',
                                    'height': 0x21c,
                                    'fillColor': '#000000'
                                },
                                'nodeParent': 0x4,
                                'label': 'Rect(NoVid' + 'eo)',
                                'isDirectory': ![],
                                'isAniNode': !![],
                                'hasChild': ![],
                                'compId': 0x6,
                                'child': []
                            },
                            {
                                'x': 0x1e,
                                'type': 'Label',
                                'searchKey': 'Label',
                                'props': {
                                    'y': 0x1e,
                                    'x': 0x0,
                                    'width': 0x2e4,
                                    'valign': 'middle',
                                    'text': 'VIDEO',
                                    'presetID': 0x4,
                                    'preset': 'laya/pages' + '/Prefab/No' + 'Video.pref' + 'ab',
                                    'height': 0x4c,
                                    'fontSize': 0x50,
                                    'color': '#ffffff',
                                    'align': 'center'
                                },
                                'nodeParent': 0x4,
                                'label': 'Label(NoVi' + 'deo)',
                                'isDirectory': ![],
                                'isAniNode': !![],
                                'hasChild': ![],
                                'compId': 0x7,
                                'child': []
                            },
                            {
                                'x': 0x1e,
                                'type': 'Label',
                                'searchKey': 'Label',
                                'props': {
                                    'y': 0xa3,
                                    'x': 0x0,
                                    'width': 0x2e4,
                                    'valign': 'middle',
                                    'text': 'No\x20Video\x20A' + 'vailable',
                                    'presetID': 0x5,
                                    'preset': 'laya/pages' + '/Prefab/No' + 'Video.pref' + 'ab',
                                    'height': 0xaa,
                                    'fontSize': 0x28,
                                    'color': '#ffffff',
                                    'align': 'center'
                                },
                                'nodeParent': 0x4,
                                'label': 'Label(NoVi' + 'deo)',
                                'isDirectory': ![],
                                'isAniNode': !![],
                                'hasChild': ![],
                                'compId': 0x8,
                                'child': []
                            },
                            {
                                'x': 0x1e,
                                'type': 'Label',
                                'searchKey': 'Label',
                                'props': {
                                    'y': 0x164,
                                    'x': 0x0,
                                    'width': 0x2e4,
                                    'valign': 'middle',
                                    'text': 'Click\x20anyw' + 'here\x20to\x20cl' + 'ose',
                                    'presetID': 0x6,
                                    'preset': 'laya/pages' + '/Prefab/No' + 'Video.pref' + 'ab',
                                    'height': 0xaa,
                                    'fontSize': 0x23,
                                    'color': '#ffffff',
                                    'align': 'center'
                                },
                                'nodeParent': 0x4,
                                'label': 'Label(NoVi' + 'deo)',
                                'isDirectory': ![],
                                'isAniNode': !![],
                                'hasChild': ![],
                                'compId': 0x9,
                                'child': []
                            }
                        ]
                    }],
                    'animations': [{
                        'nodes': [],
                        'name': 'ani1',
                        'id': 0x1,
                        'frameRate': 0x18,
                        'action': 0x0
                    }]
                };
                class _0x187153 extends Laya['Script'] {
                    constructor() {
                            super();
                        }
                        ['onEnable']() {
                            this['owner']['top'] = 0x0, this['owner']['bottom'] = 0x0, this['owner']['left'] = 0x0, this['owner']['right'] = 0x0, this['spr_tip'] = this['owner']['getChildBy' + 'Name']('spr_tip'), this['owner']['width'] > this['owner']['height'] ? this['spr_tip']['scale'](this['owner']['height'] / 0x780, this['owner']['height'] / 0x780) : this['spr_tip']['scale'](this['owner']['width'] / 0x438, this['owner']['width'] / 0x438), this['spr_tip']['pos'](this['owner']['width'] / 0x2, this['owner']['height'] / 0x2), this['owner']['on'](Laya['Event']['CLICK'], this, this['closePer']);
                        }
                        ['closePer']() {
                            _0x6dd3be['getInstanc' + 'e']()['closeNoVid' + 'eo']();
                        }
                }
                let _0x3e1bf5 = new Laya['Prefab']();
                _0x3e1bf5['json'] = _0x1eee7f, this['noVideoPer'] = _0x3e1bf5['create'](), this['noVideoPer']['zOrder'] = 0x30d3f, this['noVideoPer']['addCompone' + 'nt'](_0x187153);
            }
            ['showNoVide' + 'o']() {
                this['noVideoPer'] && Laya['stage']['addChild'](this['noVideoPer']);
            }
            ['closeNoVid' + 'eo']() {
                this['noVideoPer'] && this['noVideoPer']['removeSelf']();
            }
            ['createLoad' + 'ing']() {
                if (!Laya['Prefab'] || !Laya['Script'])
                    return;
                let _0x4d2711 = {
                    'x': 0xf,
                    'type': 'Box',
                    'searchKey': 'Box,box_cl' + 'ickLayer',
                    'props': {
                        'var': 'box_clickL' + 'ayer',
                        'top': 0x0,
                        'right': 0x0,
                        'mouseEnabled': !![],
                        'left': 0x0,
                        'bottom': 0x0
                    },
                    'nodeParent': 0x2,
                    'label': 'box_clickL' + 'ayer',
                    'isOpen': !![],
                    'isDirectory': !![],
                    'isAniNode': !![],
                    'hasChild': !![],
                    'compId': 0x83,
                    'child': [{
                            'x': 0x1e,
                            'type': 'Box',
                            'searchKey': 'Box',
                            'props': {
                                'top': 0x0,
                                'right': 0x0,
                                'left': 0x0,
                                'bottom': 0x0,
                                'bgColor': '#000000',
                                'alpha': 0.5
                            },
                            'nodeParent': 0x83,
                            'label': 'Box',
                            'isOpen': !![],
                            'isDirectory': ![],
                            'isAniNode': !![],
                            'hasChild': ![],
                            'compId': 0x84,
                            'child': []
                        },
                        {
                            'x': 0x1e,
                            'type': 'Label',
                            'searchKey': 'Label',
                            'props': {
                                'y': 0x0,
                                'x': 0x0,
                                'valign': 'middle',
                                'text': 'LOADING\x5cnP' + 'LEASE\x20WAIT' + '…',
                                'right': 0x0,
                                'left': 0x0,
                                'fontSize': 0x32,
                                'color': '#ffffff',
                                'centerY': 0x0,
                                'align': 'center'
                            },
                            'nodeParent': 0x83,
                            'label': 'Label',
                            'isDirectory': ![],
                            'isAniNode': !![],
                            'hasChild': ![],
                            'compId': 0x85,
                            'child': []
                        }
                    ]
                };
                class _0x1e5b42 extends Laya['Script'] {
                    constructor() {
                            super();
                        }
                        ['onEnable']() {}
                        ['closePer']() {
                            _0x6dd3be['getInstanc' + 'e']()['closeNoVid' + 'eo']();
                        }
                }
                let _0x4ee842 = new Laya['Prefab']();
                _0x4ee842['json'] = _0x4d2711, this['loadingPer'] = _0x4ee842['create'](), this['loadingPer']['zOrder'] = 0x30d3e, this['loadingPer']['addCompone' + 'nt'](_0x1e5b42);
            }
            ['showLoadin' + 'g']() {
                this['loadingPer'] && Laya['stage']['addChild'](this['loadingPer']);
            }
            ['closeLoadi' + 'ng']() {
                this['loadingPer'] && this['loadingPer']['removeSelf']();
            }
            ['createList']() {
                class _0x12da0e extends Laya['Box'] {
                    constructor() {
                        super(), this['img'] = new Laya['Image'](), this['img']['name'] = 'thumb', this['size'](0x190, 0x12c), this['img']['size'](0x190, 0x12c), this['addChild'](this['img']);
                    }
                }
                let _0x5a989b = new Laya['List']();
                return _0x5a989b['size'](0x320, 0x258), _0x5a989b['itemRender'] = _0x12da0e, _0x5a989b;
            }
            ['scrollList']() {
                if (!Laya || !Laya['stage'])
                    return null;

                if (!this['_scrollLis' + 't']) {
                    let _0x59fcad = {
                        'x': 0x0,
                        'type': 'List',
                        'selectedBox': 0x90,
                        'selecteID': 0x78,
                        'searchKey': 'List,scrol' + 'lAdList',
                        'props': {
                            'y': 0x0,
                            'x': 0x0,
                            'width': 0x370,
                            'repeatY': 0x1,
                            'presetID': 0x1,
                            'preset': 'laya/pages' + '/prefab/sc' + 'rollList.p' + 'refab',
                            'name': 'scrollAdLi' + 'st',
                            'isPresetRoot': !![],
                            'height': 0xaa,
                            'hScrollBarSkin': '\x20',
                            'anchorY': 0.5,
                            'anchorX': 0.5
                        },
                        'nodeParent': -0x1,
                        'maxID': 0x91,
                        'label': 'scrollAdLi' + 'st',
                        'isOpen': !![],
                        'isDirectory': !![],
                        'isAniNode': !![],
                        'hasChild': !![],
                        'compId': 0x90,
                        'child': [{
                                'x': 0xf,
                                'type': 'Image',
                                'searchKey': 'Image,img_' + 'ListBg',
                                'props': {
                                    'zOrder': -0xa,
                                    'width': 0x384,
                                    'skin': 'di2.png',
                                    'sizeGrid': '30,\x2030,\x2030' + ',\x2030',
                                    'presetID': 0x2,
                                    'preset': 'laya/pages' + '/prefab/sc' + 'rollList.p' + 'refab',
                                    'name': 'img_ListBg',
                                    'height': 0xbe,
                                    'centerY': 0x0,
                                    'centerX': 0x0
                                },
                                'nodeParent': 0x90,
                                'label': 'img_ListBg',
                                'isDirectory': ![],
                                'isAniNode': ![],
                                'hasChild': ![],
                                'compId': 0x78,
                                'child': []
                            },
                            {
                                'x': 0xf,
                                'type': 'Box',
                                'searchKey': 'Box',
                                'props': {
                                    'x': 0x0,
                                    'width': 0xdc,
                                    'renderType': 'render',
                                    'presetID': 0x3,
                                    'preset': 'laya/pages' + '/prefab/sc' + 'rollList.p' + 'refab',
                                    'height': 0xaa
                                },
                                'nodeParent': 0x90,
                                'label': 'Box(scroll' + 'List)',
                                'isOpen': !![],
                                'isDirectory': !![],
                                'isAniNode': ![],
                                'hasChild': !![],
                                'compId': 0x77,
                                'child': [{
                                    'x': 0x1e,
                                    'type': 'Image',
                                    'searchKey': 'Image,thum' + 'b',
                                    'props': {
                                        'width': 0xc8,
                                        'presetID': 0x4,
                                        'preset': 'laya/pages' + '/prefab/sc' + 'rollList.p' + 'refab',
                                        'name': 'thumb',
                                        'height': 0x96,
                                        'centerY': 0x0,
                                        'centerX': 0x0,
                                        'anchorY': 0.5,
                                        'anchorX': 0.5
                                    },
                                    'nodeParent': 0x77,
                                    'label': 'thumb',
                                    'isOpen': !![],
                                    'isDirectory': !![],
                                    'isAniNode': ![],
                                    'hasChild': !![],
                                    'compId': 0x79,
                                    'child': [{
                                        'x': 0x2d,
                                        'type': 'Image',
                                        'searchKey': 'Image',
                                        'props': {
                                            'y': 0x4b,
                                            'x': 0x64,
                                            'width': 0,
                                            'skin': 'di1.png',
                                            'sizeGrid': '30,30,30,3' + '0',
                                            'renderType': 'mask',
                                            'presetID': 0x5,
                                            'preset': 'laya/pages' + '/prefab/sc' + 'rollList.p' + 'refab',
                                            'height': 0,
                                            'anchorY': 0.5,
                                            'anchorX': 0.5
                                        },
                                        'nodeParent': 0x79,
                                        'label': 'Image(scro' + 'llList)',
                                        'isDirectory': ![],
                                        'isAniNode': ![],
                                        'hasChild': ![],
                                        'compId': 0x7a,
                                        'child': []
                                    }]
                                }]
                            }
                        ],
                        'animations': [{
                            'nodes': [],
                            'name': 'ani1',
                            'id': 0x1,
                            'frameRate': 0x18,
                            'action': 0x0
                        }]
                    };
                    class _0x42403c extends Laya['Script'] {
                        constructor() {
                                super(), this['imgArr'] = [], this['scaleNum'] = [
                                    0.83,
                                    0.83
                                ], this['sizeTran'] = [
                                    0xc8,
                                    0xc8, !![]
                                ];
                            }
                            ['onEnable']() {
                                this['img_ListBg'] = this['owner']['getChildBy' + 'Name']('img_ListBg'), this['owner']['visible'] = ![], !this['owner']['renderHand' + 'ler'] && (this['owner']['renderHand' + 'ler'] = new Laya['Handler'](this, this['itemRender' + 'Fun']));
                                if (this['imgArr']['length']) {
                                    let _0x444a1e = JSON['parse'](JSON['stringify'](this['imgArr']));
                                    Laya['loader']['clearRes'](_0x444a1e);
                                }
                                this['setSize'](this['sizeTran'][0x0], this['sizeTran'][0x1], this['sizeTran'][0x2]), this['owner']['scrollBar']['mouseWheel' + 'Enable'] = ![], this['owner']['scrollBar']['mouseEnabl' + 'ed'] = ![], this['owner']['scrollBar']['touchScrol' + 'lEnable'] = ![];
            
                                    return;
                                this['listArray'] = JSON['parse'](JSON['stringify'](_0x8c2ba2)), this['listArray'] = this['listArray']['concat'](this['listArray']['slice'](0x0, 0x4)), this['owner']['centerX'] = 0x0, this['owner']['array'] = this['listArray'], Laya['timer']['frameLoop'](0x1, this, this['loopList']), this['owner']['visible'] = !![];
                            }
                            ['itemRender' + 'Fun'](_0x36449c, _0x3c0601) {
                                let _0x1bba57 = _0x36449c['getChildBy' + 'Name']('thumb');
                                _0x36449c['offAll'](), _0x1bba57['offAll'](), _0x36449c['on'](Laya['Event']['MOUSE_OVER'], _0x36449c, () => {
                                    _0x36449c['zOrder'] = 0x64;
                                }), _0x36449c['on'](Laya['Event']['MOUSE_OUT'], _0x36449c, () => {
                                    _0x36449c['zOrder'] = _0x3c0601;
                                }), _0x1bba57['on'](Laya['Event']['MOUSE_OVER'], _0x36449c, () => {
                                    _0x1bba57['scale'](1.1, 1.1), this['endAni']();
                                }), _0x1bba57['on'](Laya['Event']['MOUSE_OUT'], _0x36449c, () => {
                                    _0x1bba57['scale'](0x1, 0x1), Laya['timer']['frameLoop'](0x1, this, this['loopList']);
                                }), _0x1bba57['on'](Laya['Event']['MOUSE_DOWN'], _0x36449c, _0x218a12 => {
                                    _0x218a12['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0x36449c['dataSource']['id']);
                                });
                                let _0x32a015 = _0x1bba57['mask'];
                                _0x36449c['width'] = this['sizeTran'][0x0] + 0x14, _0x36449c['height'] = this['sizeTran'][0x1] + 0x14, _0x36449c['x'] = (this['sizeTran'][0x0] + 0x14) * _0x3c0601;
                                if (this['sizeTran'][0x2])
                                    _0x32a015['width'] = _0x1bba57['width'] = this['sizeTran'][0x0], _0x32a015['height'] = _0x1bba57['height'] = this['sizeTran'][0x1];
                                else {
                                    let _0x1524f7 = 0xc8 / this['sizeTran'][0x0] < 0x96 / this['sizeTran'][0x1] ? 0xc8 / this['sizeTran'][0x0] : 0x96 / this['sizeTran'][0x1];
                                    _0x1bba57['width'] = 0xc8 / _0x1524f7, _0x1bba57['height'] = 0x96 / _0x1524f7, _0x32a015['width'] = this['sizeTran'][0x0], _0x32a015['height'] = this['sizeTran'][0x1];
                                }
                                _0x32a015['x'] = _0x1bba57['width'] / 0x2, _0x32a015['y'] = _0x1bba57['height'] / 0x2;
                            }
                            ['setSize'](_0x4c6b38, _0x3276ac, _0x125edb = ![]) {
                                this['sizeTran'] = [
                                    _0x4c6b38,
                                    _0x3276ac,
                                    _0x125edb
                                ], this['img_ListBg'] && (this['owner']['width'] = (_0x4c6b38 + 0x14) * 0x4, this['owner']['height'] = _0x3276ac + 0x14, this['img_ListBg']['width'] = (_0x4c6b38 + 0x14) * 0x4 + 0x14, this['img_ListBg']['height'] = _0x3276ac + 0x28, this['owner']['array'] = [], this['owner']['array'] = this['listArray']);
                            }
                            ['loopList']() {
                                this['owner']['scrollBar']['value'] += 0x1, this['owner']['scrollBar']['value'] >= this['owner']['scrollBar']['max'] && (this['owner']['scrollBar']['value'] = 0x0);
                            }
                            ['endAni']() {
                                Laya['timer']['clearAll'](this), Laya['Tween']['clearAll'](this['owner']['scrollBar']);
                            }
                            ['checkPoint' + 's'](_0x49e4cd) {}
                            ['onDisable']() {
                                if (this['imgArr']['length']) {
                                    let _0x338bcd = JSON['parse'](JSON['stringify'](this['imgArr']));
                                    Laya['loader']['clearRes'](_0x338bcd);
                                }
                                this['imgArr'] = [], this['endAni'](), this['owner']['array'] = [];
                            }
                    }
                    let _0x327925 = new Laya['Prefab']();
                    _0x327925['json'] = _0x59fcad, this['_scrollLis' + 't'] = _0x327925['create'](), this['_scrollLis' + 't']['zOrder'] = 0x30d3f, this['_scrollLis' + 't']['addCompone' + 'nt'](_0x42403c), this['_scrollLis' + 't']['setSize'] = this['_scrollLis' + 't']['getCompone' + 'nt'](_0x42403c)['setSize']['bind'](this['_scrollLis' + 't']['getCompone' + 'nt'](_0x42403c));
                }
                return this['_scrollLis' + 't'];
            }
            ['box_adTwo']() {
                if (!Laya || !Laya['stage'])
                    return null;

                if (!this['_box_adTwo']) {
                    let _0x197eb6 = {
                        'x': 0x0,
                        'type': 'Box',
                        'selectedBox': 0x96,
                        'selecteID': 0x98,
                        'searchKey': 'Box,box_ad' + 'Two',
                        'props': {
                            'y': 0x0,
                            'x': 0x0,
                            'width': 0x1,
                            'presetID': 0x1,
                            'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                            'name': 'box_adTwo',
                            'isPresetRoot': !![],
                            'height': 0x1,
                            'centerX': 0x0,
                            'anchorY': 0.5,
                            'anchorX': 0.5
                        },
                        'nodeParent': -0x1,
                        'maxID': 0x99,
                        'label': 'box_adTwo',
                        'isOpen': !![],
                        'isDirectory': !![],
                        'isAniNode': !![],
                        'hasChild': !![],
                        'compId': 0x92,
                        'child': [{
                                'x': 0xf,
                                'type': 'Image',
                                'searchKey': 'Image,img_' + 'ad0',
                                'props': {
                                    'y': 0x0,
                                    'x': -0x136,
                                    'width': 0,
                                    'skin': 'di1.png',
                                    'sizeGrid': '30,30,30,3' + '0',
                                    'presetID': 0x2,
                                    'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                                    'name': 'img_ad0',
                                    'height': 0
                                },
                                'nodeParent': 0x92,
                                'label': 'img_ad0',
                                'isOpen': !![],
                                'isDirectory': !![],
                                'isAniNode': !![],
                                'hasChild': !![],
                                'compId': 0x93,
                                'child': [{
                                    'x': 0x1e,
                                    'type': 'Image',
                                    'searchKey': 'Image,img_' + 'adImg',
                                    'props': {
                                        'width': 0xc8,
                                        'presetID': 0x3,
                                        'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                                        'name': 'img_adImg',
                                        'height': 0x96,
                                        'centerY': 0x0,
                                        'centerX': 0x0
                                    },
                                    'nodeParent': 0x93,
                                    'label': 'img_adImg',
                                    'isOpen': !![],
                                    'isDirectory': !![],
                                    'isAniNode': !![],
                                    'hasChild': !![],
                                    'compId': 0x95,
                                    'child': [{
                                        'x': 0x2d,
                                        'type': 'Image',
                                        'searchKey': 'Image',
                                        'props': {
                                            'width': 0,
                                            'skin': 'di1.png',
                                            'sizeGrid': '30,30,30,3' + '0',
                                            'renderType': 'mask',
                                            'presetID': 0x4,
                                            'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                                            'height': 0,
                                            'anchorY': 0.5,
                                            'anchorX': 0.5
                                        },
                                        'nodeParent': 0x95,
                                        'label': 'Image(box_' + 'adTwo)',
                                        'isDirectory': ![],
                                        'isAniNode': !![],
                                        'hasChild': ![],
                                        'compId': 0x97,
                                        'child': []
                                    }]
                                }]
                            },
                            {
                                'x': 0xf,
                                'type': 'Image',
                                'searchKey': 'Image,img_' + 'ad1',
                                'props': {
                                    'y': 0x0,
                                    'x': 0x5a,
                                    'width': 0,
                                    'skin': 'di1.png',
                                    'sizeGrid': '30,30,30,3' + '0',
                                    'presetID': 0x5,
                                    'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                                    'name': 'img_ad1',
                                    'height': 0
                                },
                                'nodeParent': 0x92,
                                'label': 'img_ad1',
                                'isOpen': !![],
                                'isDirectory': !![],
                                'isAniNode': !![],
                                'hasChild': !![],
                                'compId': 0x94,
                                'child': [{
                                    'x': 0x1e,
                                    'type': 'Image',
                                    'searchKey': 'Image,img_' + 'adImg',
                                    'props': {
                                        'width': 0xc8,
                                        'presetID': 0x6,
                                        'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                                        'name': 'img_adImg',
                                        'height': 0x96,
                                        'centerY': 0x0,
                                        'centerX': 0x0
                                    },
                                    'nodeParent': 0x94,
                                    'label': 'img_adImg',
                                    'isOpen': !![],
                                    'isDirectory': !![],
                                    'isAniNode': !![],
                                    'hasChild': !![],
                                    'compId': 0x96,
                                    'child': [{
                                        'x': 0x2d,
                                        'type': 'Image',
                                        'searchKey': 'Image',
                                        'props': {
                                            'width': 0,
                                            'skin': 'di1.png',
                                            'sizeGrid': '30,30,30,3' + '0',
                                            'renderType': 'mask',
                                            'presetID': 0x7,
                                            'preset': 'laya/pages' + '/prefab/bo' + 'x_adTwo.pr' + 'efab',
                                            'height': 0,
                                            'anchorY': 0.5,
                                            'anchorX': 0.5
                                        },
                                        'nodeParent': 0x96,
                                        'label': 'Image(box_' + 'adTwo)',
                                        'isDirectory': ![],
                                        'isAniNode': !![],
                                        'hasChild': ![],
                                        'compId': 0x98,
                                        'child': []
                                    }]
                                }]
                            }
                        ],
                        'animations': [{
                            'nodes': [],
                            'name': 'ani1',
                            'id': 0x1,
                            'frameRate': 0x18,
                            'action': 0x0
                        }]
                    };
                    class _0x1e7676 extends Laya['Script'] {
                        constructor() {
                                super(), this['imgArr'] = [], this['spaceNum'] = 0x0, this['sizeTran'] = [
                                    0xc8,
                                    0xc8, !![]
                                ];
                            }
                            ['onEnable']() {
                                !this['img_ad0'] && (this['img_ad0'] = this['owner']['getChildBy' + 'Name']('img_ad0')), !this['img_ad1'] && (this['img_ad1'] = this['owner']['getChildBy' + 'Name']('img_ad1')), !this['img_ad0Ad'] && (this['img_ad0Ad'] = this['img_ad0']['getChildBy' + 'Name']('img_adImg')), !this['img_ad1Ad'] && (this['img_ad1Ad'] = this['img_ad1']['getChildBy' + 'Name']('img_adImg')), !this['img_ad0AdM' + 'ask'] && (this['img_ad0AdM' + 'ask'] = this['img_ad0Ad']['mask']), !this['img_ad1AdM' + 'ask'] && (this['img_ad1AdM' + 'ask'] = this['img_ad1Ad']['mask']), this['owner']['visible'] = ![];
                              
                                    return;
                                let _0xd3b770 = JSON['parse'](JSON['stringify'](_0x4b8d7b));
                                if (this['imgArr']['length']) {
                                    let _0x490912 = JSON['parse'](JSON['stringify'](this['imgArr']));
                                    Laya['loader']['clearRes'](_0x490912);
                                }
                                this['setSpaceX'](this['spaceNum']), this['setSize'](this['sizeTran'][0x0], this['sizeTran'][0x1], this['sizeTran'][0x2]), this['img_ad0']['offAll'](), this['img_ad1']['offAll'](), this['owner']['visible'] = !![], this['img_ad0']['getChildBy' + 'Name']('img_adImg')['skin'] = _0xd3b770[0x0]['thumb'], this['img_ad1']['getChildBy' + 'Name']('img_adImg')['skin'] = _0xd3b770[0x1]['thumb'], this['img_ad0']['on'](Laya['Event']['MOUSE_DOWN'], this, _0x5157e4 => {
                                    _0x5157e4['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0xd3b770[0x0]['id']);
                                }), this['img_ad1']['on'](Laya['Event']['MOUSE_DOWN'], this, _0x2d3552 => {
                                    _0x2d3552['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0xd3b770[0x1]['id']);
                                });
                            }
                            ['setSpaceX'](_0x13a63c) {
                                this['spaceNum'] = _0x13a63c, this['img_ad0'] && (this['img_ad0']['x'] = -this['img_ad0']['width'] - this['spaceNum'] / 0x2, this['img_ad1']['x'] = this['spaceNum'] / 0x2);
                            }
                            ['onDisable']() {
                                if (this['imgArr']['length']) {
                                    let _0x329921 = JSON['parse'](JSON['stringify'](this['imgArr']));
                                    Laya['loader']['clearRes'](_0x329921);
                                }
                                this['imgArr'] = [];
                            }
                            ['setSize'](_0x35a1f0, _0x1a7f20, _0x310feb = ![]) {
                                this['sizeTran'] = [
                                    _0x35a1f0,
                                    _0x1a7f20,
                                    _0x310feb
                                ];
                                if (this['img_ad0']) {
                                    this['img_ad0']['width'] = this['img_ad1']['width'] = _0x35a1f0 + 0x14, this['img_ad0']['height'] = this['img_ad1']['height'] = _0x1a7f20 + 0x14;
                                    if (_0x310feb)
                                        this['img_ad0AdM' + 'ask']['width'] = this['img_ad1AdM' + 'ask']['width'] = this['img_ad0Ad']['width'] = this['img_ad1Ad']['width'] = _0x35a1f0, this['img_ad0AdM' + 'ask']['height'] = this['img_ad1AdM' + 'ask']['height'] = this['img_ad0Ad']['height'] = this['img_ad1Ad']['height'] = _0x1a7f20;
                                    else {
                                        let _0x36f8dc = 0xc8 / _0x35a1f0 < 0x96 / _0x1a7f20 ? 0xc8 / _0x35a1f0 : 0x96 / _0x1a7f20;
                                        this['img_ad0Ad']['width'] = this['img_ad1Ad']['width'] = 0xc8 / _0x36f8dc, this['img_ad0Ad']['height'] = this['img_ad1Ad']['height'] = 0x96 / _0x36f8dc, this['img_ad0AdM' + 'ask']['width'] = this['img_ad1AdM' + 'ask']['width'] = _0x35a1f0, this['img_ad0AdM' + 'ask']['height'] = this['img_ad1AdM' + 'ask']['height'] = _0x1a7f20;
                                    }
                                    this['img_ad0AdM' + 'ask']['x'] = this['img_ad1AdM' + 'ask']['x'] = this['img_ad0Ad']['width'] / 0x2, this['img_ad0AdM' + 'ask']['y'] = this['img_ad1AdM' + 'ask']['y'] = this['img_ad0Ad']['height'] / 0x2, this['setSpaceX'](this['spaceNum']);
                                }
                            }
                    }
                    let _0x1e19a8 = new Laya['Prefab']();
                    _0x1e19a8['json'] = _0x197eb6, this['_box_adTwo'] = _0x1e19a8['create'](), this['_box_adTwo']['zOrder'] = 0x30d3f, this['_box_adTwo']['addCompone' + 'nt'](_0x1e7676), this['_box_adTwo']['setSpaceX'] = this['_box_adTwo']['getCompone' + 'nt'](_0x1e7676)['setSpaceX']['bind'](this['_box_adTwo']['getCompone' + 'nt'](_0x1e7676)), this['_box_adTwo']['setSize'] = this['_box_adTwo']['getCompone' + 'nt'](_0x1e7676)['setSize']['bind'](this['_box_adTwo']['getCompone' + 'nt'](_0x1e7676));
                }
                return this['_box_adTwo'];
            }
    }
    _0x6dd3be['_instance'] = null, window['platform'] = _0x6dd3be;
    class _0x4a17d1 {
        constructor() {
            this['_box_adTwo' + '0'] = null, this['_scrollLis' + 't'] = null, _0x4a17d1['_inst'] = this;
        }
        static get['inst']() {
                return !_0x4a17d1['_inst'] && new _0x4a17d1(), _0x4a17d1['_inst'];
            }
            ['box_adTwo']() {
                if (!Laya || !Laya['stage'])
                    return null;

                if (!this['_box_adTwo' + '0']) {
                    this['_box_adTwo' + '0'] = new Laya['Box'](), this['_box_adTwo' + '0']['name'] = '_box_adTwo' + '0', this['_box_adTwo' + '0']['anchorX'] = this['_box_adTwo' + '0']['anchorY'] = 0.5, this['_box_adTwo' + '0']['zOrder'] = 0x30d3f, this['_box_adTwo' + '0']['spaceXNum'] = 0x0;
                    let _0x3b3b84 = new Laya['Image']();
                    _0x3b3b84['name'] = 'leftAdBg', _0x3b3b84['sizeGrid'] = '30,30,30,3' + '0', _0x3b3b84['size'](0xdc, 0xaa), _0x3b3b84['skin'] = 'di1.png';
                    let _0x4ee678 = new Laya['Image']();
                    _0x4ee678['name'] = 'leftAdMask', _0x4ee678['size'](0xc8, 0x96), _0x4ee678['sizeGrid'] = '30,30,30,3' + '0', _0x4ee678['anchorX'] = _0x4ee678['anchorY'] = 0.5, _0x4ee678['skin'] = 'di1.png';
                    let _0x1535cb = new Laya['Image']();
                    _0x1535cb['name'] = 'leftAd', _0x1535cb['size'](0xc8, 0x96), _0x1535cb['anchorX'] = _0x1535cb['anchorY'] = 0.5, _0x1535cb['skin'] = '', _0x1535cb['mask'] = _0x4ee678, _0x3b3b84['addChild'](_0x1535cb), _0x3b3b84['pos'](0x0, 0x0), _0x1535cb['pos'](_0x3b3b84['width'] / 0x2, _0x3b3b84['height'] / 0x2), _0x4ee678['pos'](_0x1535cb['width'] / 0x2, _0x1535cb['height'] / 0x2);
                    let _0x15061f = new Laya['Image']();
                    _0x15061f['name'] = 'rightAdBg', _0x15061f['sizeGrid'] = '30,30,30,3' + '0', _0x15061f['size'](0xdc, 0xaa), _0x15061f['skin'] = 'di1.png';
                    let _0x3d0b32 = new Laya['Image']();
                    _0x3d0b32['name'] = 'rightAdMas' + 'k', _0x3d0b32['size'](0xc8, 0x96), _0x3d0b32['sizeGrid'] = '30,30,30,3' + '0', _0x3d0b32['anchorX'] = _0x3d0b32['anchorY'] = 0.5, _0x3d0b32['skin'] = 'di1.png';
                    let _0x458a84 = new Laya['Image']();
                    _0x458a84['name'] = 'rightAd', _0x458a84['size'](0xc8, 0x96), _0x458a84['anchorX'] = _0x458a84['anchorY'] = 0.5, _0x458a84['skin'] = '', _0x458a84['mask'] = _0x3d0b32, _0x15061f['addChild'](_0x458a84), _0x15061f['pos'](_0x3b3b84['width'], 0x0), _0x458a84['pos'](_0x15061f['width'] / 0x2, _0x15061f['height'] / 0x2), _0x3d0b32['pos'](_0x458a84['width'] / 0x2, _0x458a84['height'] / 0x2), this['_box_adTwo' + '0']['centerX'] = 0x0, this['_box_adTwo' + '0']['width'] = _0x3b3b84['width'] + _0x15061f['width'], this['_box_adTwo' + '0']['addChild'](_0x3b3b84), this['_box_adTwo' + '0']['addChild'](_0x15061f), this['_box_adTwo' + '0']['setSpaceX'] = this['setSpaceX']['bind'](this['_box_adTwo' + '0']), this['_box_adTwo' + '0']['setSize'] = this['setSize']['bind'](this['_box_adTwo' + '0']);

                        return;
                    let _0x4b89a5 = JSON['parse'](JSON['stringify'](_0xed8707));
                    _0x1535cb['offAll'](), _0x458a84['offAll'](), _0x1535cb['skin'] = _0x4b89a5[0x0]['thumb'], _0x458a84['skin'] = _0x4b89a5[0x1]['thumb'], _0x1535cb['on'](Laya['Event']['MOUSE_DOWN'], this, _0x179ca9 => {
                        _0x179ca9['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0x4b89a5[0x0]['id']);
                    }), _0x458a84['on'](Laya['Event']['MOUSE_DOWN'], this, _0x1f2d89 => {
                        _0x1f2d89['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0x4b89a5[0x1]['id']);
                    }), this['_box_adTwo' + '0']['visible'] = ![];
                }
                return this['_box_adTwo' + '0'];
            }
            ['setSize'](_0x33c04a = 0xc8, _0x56c9d4 = 0x96, _0x17a304 = ![], _0x58b61d = !![]) {
                let _0x21a6d3 = 0xc8;
                _0x33c04a / 0xc8 > _0x56c9d4 / 0x96 ? _0x21a6d3 = _0x33c04a / 0xc8 : _0x21a6d3 = _0x56c9d4 / 0x96;
                let _0x3b74c1 = 0xc8;
                if (this['name'] == '_box_adTwo' + '0') {
                    let _0x755c4d = this['getChildBy' + 'Name']('leftAdBg'),
                        _0x418f4b = this['getChildBy' + 'Name']('rightAdBg'),
                        _0x37329b = _0x755c4d['getChildBy' + 'Name']('leftAd'),
                        _0x4f7208 = _0x418f4b['getChildBy' + 'Name']('rightAd');
                    _0x58b61d && (_0x755c4d['size'](0xdc, 0xaa), _0x418f4b['size'](0xdc, 0xaa), _0x37329b['size'](0xc8, 0x96), _0x4f7208['size'](0xc8, 0x96), _0x37329b['mask']['size'](0xc8, 0x96), _0x4f7208['mask']['size'](0xc8, 0x96), _0x755c4d['scale'](0x1, 0x1), _0x418f4b['scale'](0x1, 0x1), _0x37329b['scale'](0x1, 0x1), _0x4f7208['scale'](0x1, 0x1), _0x37329b['mask']['scale'](0x1, 0x1), _0x4f7208['mask']['scale'](0x1, 0x1));
                    let _0x56194b = 0xc8 * _0x56c9d4 / _0x33c04a;
                    _0x755c4d['size'](_0x3b74c1 + 0x14, _0x56194b + 0x14), _0x418f4b['size'](_0x3b74c1 + 0x14, _0x56194b + 0x14), _0x37329b['mask']['size'](_0x3b74c1, _0x56194b), _0x4f7208['mask']['size'](_0x3b74c1, _0x56194b), !_0x17a304 ? (_0x37329b['size'](_0x3b74c1, _0x56194b), _0x4f7208['size'](_0x3b74c1, _0x56194b)) : (_0x37329b['size'](0xc8 * _0x21a6d3, 0x96 * _0x21a6d3), _0x4f7208['size'](0xc8 * _0x21a6d3, 0x96 * _0x21a6d3)), _0x37329b['pos'](_0x755c4d['width'] / 0x2, _0x755c4d['height'] / 0x2), _0x37329b['mask']['pos'](_0x37329b['width'] / 0x2, _0x37329b['height'] / 0x2), _0x4f7208['pos'](_0x418f4b['width'] / 0x2, _0x418f4b['height'] / 0x2), _0x4f7208['mask']['pos'](_0x4f7208['width'] / 0x2, _0x4f7208['height'] / 0x2), this['setSpaceX'](this['spaceXNum']);
                } else
                    this['name'] == '_scrollLis' + 't' && (this['sizeArr'] = [
                        _0x33c04a,
                        _0x56c9d4,
                        _0x17a304,
                        _0x58b61d
                    ]);
            }
            ['scrollList']() {
                if (!Laya || !Laya['stage'])
                    return null;

                if (!this['_scrollLis' + 't']) {
                    this['_scrollLis' + 't'] = new Laya['Image'](), this['_scrollLis' + 't']['name'] = '_scrollLis' + 't', this['_scrollLis' + 't']['skin'] = 'di2.png', this['_scrollLis' + 't']['sizeGrid'] = '30,30,30,3' + '0', this['_scrollLis' + 't']['size'](0x384, 0xbe), this['_scrollLis' + 't']['zOrder'] = 0x30d3f, this['_scrollLis' + 't']['centerX'] = 0x0, this['_scrollLis' + 't']['sizeArr'] = [
                        0xc8,
                        0x96, ![], !![]
                    ];
                    class _0x4d4f8d extends Laya['Box'] {
                        constructor() {
                            super(), this['centerY'] = 0x0, this['img'] = new Laya['Image'](), this['img']['name'] = 'img', this['img']['anchorX'] = this['img']['anchorY'] = 0.5, this['size'](0xdc, 0xaa), this['img']['size'](0xc8, 0x96), this['addChild'](this['img']), this['imgMask'] = new Laya['Image'](), this['imgMask']['sizeGrid'] = '30,30,30,3' + '0', this['imgMask']['name'] = 'imgMask', this['imgMask']['anchorX'] = this['imgMask']['anchorY'] = 0.5, this['imgMask']['skin'] = 'di1.png', this['imgMask']['size'](0xc8, 0x96), this['img']['mask'] = this['imgMask'], this['img']['pos'](this['width'] / 0x2, this['height'] / 0x2), this['imgMask']['pos'](this['img']['width'] / 0x2, this['img']['height'] / 0x2);
                        }
                    }
                    let _0x2e2aa4 = new Laya['List']();
                    _0x2e2aa4['hScrollBar' + 'Skin'] = '\x20', _0x2e2aa4['name'] = 'listAd', _0x2e2aa4['anchorX'] = _0x2e2aa4['anchorY'] = 0.5, _0x2e2aa4['size'](0x370, 0xaa), _0x2e2aa4['scrollBar']['mouseWheel' + 'Enable'] = ![], _0x2e2aa4['scrollBar']['mouseEnabl' + 'ed'] = ![], _0x2e2aa4['scrollBar']['touchScrol' + 'lEnable'] = ![], _0x2e2aa4['itemRender'] = _0x4d4f8d, _0x2e2aa4['renderHand' + 'ler'] = new Laya['Handler'](this, this['renderADHa' + 'ndler']), this['_scrollLis' + 't']['addChild'](_0x2e2aa4), _0x2e2aa4['pos'](this['_scrollLis' + 't']['width'] / 0x2, this['_scrollLis' + 't']['height'] / 0x2);

                        return;
                    let _0x21eca7 = JSON['parse'](JSON['stringify'](_0x5a4c60));
                    _0x21eca7 = _0x21eca7['concat'](_0x21eca7['slice'](0x0, 0x4)), _0x2e2aa4['array'] = _0x21eca7, Laya['timer']['frameLoop'](0x1, this, this['loopList']), Laya['timer']['once'](0x64, this, () => {
                        _0x2e2aa4['refresh']();
                    }), this['_scrollLis' + 't']['visible'] = ![], this['_scrollLis' + 't']['setSize'] = this['setSize']['bind'](this['_scrollLis' + 't']);
                }
                return this['_scrollLis' + 't'];
            }
            ['renderADHa' + 'ndler'](_0x59b416, _0x40e276) {
                let _0x417d8f = _0x59b416['dataSource'],
                    _0x4eb554 = _0x59b416['getChildBy' + 'Name']('img'),
                    _0x4ce7b7 = _0x4eb554['mask'];
                _0x4eb554['skin'] = _0x417d8f['thumb'];
                this['_scrollLis' + 't']['sizeArr'][0x3] && (_0x59b416['size'](0xdc, 0xaa), _0x59b416['img']['size'](0xc8, 0x96), _0x4ce7b7['size'](0xc8, 0x96), _0x59b416['scale'](0x1, 0x1), _0x59b416['scale'](0x1, 0x1), _0x4ce7b7['scale'](0x1, 0x1));
                _0x59b416['offAll'](), _0x4eb554['offAll'](), _0x59b416['on'](Laya['Event']['MOUSE_OVER'], _0x59b416, () => {
                    _0x59b416['zOrder'] = 0x64;
                }), _0x59b416['on'](Laya['Event']['MOUSE_OUT'], _0x59b416, () => {
                    _0x59b416['zOrder'] = _0x40e276;
                }), _0x4eb554['on'](Laya['Event']['MOUSE_OVER'], _0x59b416, () => {
                    _0x4eb554['scale'](_0x4eb554['scaleX'] + 0.1, _0x4eb554['scaleY'] + 0.1), this['endAni']();
                }), _0x4eb554['on'](Laya['Event']['MOUSE_OUT'], _0x59b416, () => {
                    _0x4eb554['scale'](_0x4eb554['scaleX'] - 0.1, _0x4eb554['scaleY'] - 0.1), Laya['timer']['frameLoop'](0x1, this, this['loopList']);
                }), _0x4eb554['on'](Laya['Event']['MOUSE_DOWN'], _0x59b416, _0x46cb8d => {
                    _0x46cb8d['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0x417d8f['id']);
                });
                let _0xf2179f = 0xc8;
                this['_scrollLis' + 't']['sizeArr'][0x0] / 0xc8 > this['_scrollLis' + 't']['sizeArr'][0x1] / 0x96 ? _0xf2179f = this['_scrollLis' + 't']['sizeArr'][0x0] / 0xc8 : _0xf2179f = this['_scrollLis' + 't']['sizeArr'][0x1] / 0x96;
                let _0x2bcf7f = 0xc8,
                    _0x4bf0cc = 0xc8 * this['_scrollLis' + 't']['sizeArr'][0x1] / this['_scrollLis' + 't']['sizeArr'][0x0];
                _0x59b416['size'](_0x2bcf7f + 0x14, _0x4bf0cc + 0x14), _0x4ce7b7['size'](_0x2bcf7f, _0x4bf0cc), !this['_scrollLis' + 't']['sizeArr'][0x2] ? _0x59b416['img']['size'](_0x2bcf7f, _0x4bf0cc) : (leftAd['size'](0xc8 * _0xf2179f, 0x96 * _0xf2179f), rightAd['size'](0xc8 * _0xf2179f, 0x96 * _0xf2179f)), _0x4eb554['pos'](_0x59b416['width'] / 0x2, _0x59b416['height'] / 0x2), _0x4ce7b7['pos'](_0x4eb554['width'] / 0x2, _0x4eb554['height'] / 0x2);
            }
            ['endAni']() {
                Laya['timer']['clearAll'](this, this['loopList']);
            }
            ['loopList']() {
                if (!this['_scrollLis' + 't']) {
                    this['endAni']();
                    return;
                }
                let _0x3638b4 = this['_scrollLis' + 't']['getChildBy' + 'Name']('listAd');
                _0x3638b4['scrollBar']['value'] += 0x1, _0x3638b4['scrollBar']['value'] >= _0x3638b4['scrollBar']['max'] && (_0x3638b4['scrollBar']['value'] = 0x0);
            }
            ['visibleCha' + 'ngeFun'](_0x3e9a12) {
                if (_0x3e9a12['name'] == '_box_adTwo' + '0') {
                    let _0x1317e8 = _0x3e9a12['getChildBy' + 'Name']('leftAdBg'),
                        _0x19d8bb = _0x3e9a12['getChildBy' + 'Name']('rightAdBg');

                        return;
                    let _0x32ce65 = JSON['parse'](JSON['stringify'](_0x3577b0));
                    _0x1317e8['offAll'](), _0x19d8bb['offAll'](), _0x1317e8['getChildBy' + 'Name']('leftAd')['skin'] = _0x32ce65[0x0]['thumb'], _0x19d8bb['getChildBy' + 'Name']('rightAd')['skin'] = _0x32ce65[0x1]['thumb'], _0x1317e8['on'](Laya['Event']['MOUSE_DOWN'], _0x3e9a12, _0x1a2d0f => {
                        _0x1a2d0f['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0x32ce65[0x0]['id']);
                    }), _0x19d8bb['on'](Laya['Event']['MOUSE_DOWN'], _0x3e9a12, _0x45649d => {
                        _0x45649d['stopPropag' + 'ation'](), _0x6dd3be['getInstanc' + 'e']()['navigate']('GAME', 'MORE', _0x32ce65[0x1]['id']);
                    });
                }
            }
            ['setSpaceX'](_0x2dc516) {
                if (this['name'] == '_box_adTwo' + '0') {
                    let _0x2a21c9 = this['getChildBy' + 'Name']('leftAdBg'),
                        _0x41b830 = this['getChildBy' + 'Name']('rightAdBg');
                    _0x41b830['pos'](_0x2a21c9['width'] + _0x2dc516, 0x0), this['width'] = _0x2a21c9['width'] + _0x41b830['width'] + _0x2dc516, this['spaceXNum'] = _0x2dc516;
                }
            }
    }
    _0x4a17d1['_inst'] = null;
}();