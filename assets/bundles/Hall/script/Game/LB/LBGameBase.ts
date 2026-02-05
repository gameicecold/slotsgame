/**
* 快速：开启的话 默认无跳过，全部一起停止
* @param {*} bQuick
*/
import { _decorator, Node, Label, Component, Button, log, Tween, tween, v3, Toggle } from 'cc';
import { LBRollPanel } from './LBRollPanel';
import { GlobalUserItem } from '../../../../../Script/Model/GlobalUserItem';
import GameTool from '../../../../../Script/Game/GameTool';
import { AudioPlay } from '../../../../../Script/External/AudioPlay';

const { ccclass, property } = _decorator;
const GAME_FREE = 0;                    //无
const GAME_PLAYING = 1;                 //游戏中
const GAME_END = 2;                     //游戏结束
const GAME_PLAYSCOREING = 3;            //表现分数增加中
const GAME_GAMEEND = 4;                 //游戏真正结束
@ccclass('LBGameBase')
export class LBGameBase extends Component {
    @property(Node)
    public rollNode:Node = null;
    @property(Label)
    public playerScore:Label = null;
    @property(Node)
    public recordPanel:Node = null;
    @property(Node)
    public recordContent:Node = null;
    @property(Node)
    public recordClone:Node = null;
    @property(Node)
    public backPanel:Node = null;
    @property(Node)
    public setPanel:Node = null;
    @property(Node)
    public resultNode:Node = null;
    @property(Node)
    public guideNode:Node = null;
    @property(Node)
    public autoSelectNode: Node = null;
    @property(Node)
    public betNode:Node = null;
    @property(Node)
    public startBtn:Node = null;
    @property(Node)
    public stopBtn:Node = null;
    @property(Node)
    public skipBtn:Node = null;
    @property(Node)
    public addBtn:Node = null;
    @property(Node)
    public delBtn:Node = null;
    @property(Node)
    public maxBtn:Node = null;
    @property(Node)
    public stopAutoBtn:Node = null;
    @property(Node)
    public quickBtn:Node = null;
    @property(Node)
    public homeBtn:Node = null;
    @property(Node)
    public ruleBtn:Node = null;
    @property(Node)
    public recordBtn:Node = null;
    @property(Node)
    public setBtn:Node = null;
    @property(Node)
    public goldBtn:Node = null;
    @property
    public LG_PATH_SC = '';
    @property
    public LP_PATH_SC = 'LB-Public/';
    @property
    public MAX_LINE = 50;
    public _gameEnd = true;
    public _backHome = false;
    public _gameState = 0;
    public _bQuickGame = false;
    public _bAutoGame = false;
    public _bSpecialGame = false;
    public _nAutoCount = 0;
    public _bFreeGame = false;
    public _nFreeCount = 0;
    public _nFreeTotal = 0;
    public _bFreeState = 0;
    public _nFreeWin = 0;
    public _currentScore = 0;
    public _lastScore = 0;
    public _nowBet = 0;
    public _playingAudioID = -1;
    public _startTouchStart = 0;
    public _bFirstIn = true;
    public _showControl = true;

    public rollPanel: LBRollPanel = null;
    public gameConfig: any = null;
    public autoCount = [30, 50, 100, 500, -1];
    public bets = [];

    onLoad() {
        this.rollPanel = this.rollNode.getComponent(LBRollPanel);
        this.gameConfig = {};
        this.autoCount = [30, 50, 100, 500, -1];
        this.bets = [];
        this.addSetBtnListener();
    }

    public _gameRecords = [];
    public curBetIndex = 0;

    start() {
        // this.node.parent = director.getScene().getChildByName("Canvas"); 
        this.node.setPosition(0, 0);
        // vv.audioMgr.stopBackMusic(); 
        this._gameEnd = true;
        this._backHome = false;
        this.changeGameState(GAME_FREE);
        this._bFirstIn = true;
        this._gameRecords = [];
        this.changeBtnState(false);
        this._lastScore = GlobalUserItem.lUserScore;
        this.upPlayerScore(this._lastScore);
        this.curBetIndex = 0;
        this._playingAudioID = -1;
        this.upBetAddOrDelState();
        this.addNormalButtonListener();
        this.initStartTouchEvent();
        this._showControl = true;
    }

    onDisable() {
    }

    testResult() {
        // let data = {}; 
        // data.cbFreeAdd = 0; 
        // data.cbFreeTime = 0; 
        // data.m_berserk_data1 = []; 
        // data.m_berserk_data2 = []; 
        // data.m_chair_id = 0; 
        // data.m_chip_size = this.bets[this.curBetIndex]; 
        // data.m_deposit_lotttery = 0; 
        // data.m_is_berserk = 0; 
        // data.m_kongming = 0; 
        // data.m_ruyi = 0; 
        // data.m_lottery_size = 0; 
        // data.lCurScore = this._currentScore; 
        // data.m_line_count = 0; 
        // data.m_line_icon = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_line_id = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_line_size = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_line_times = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_desk_data = [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]; 
        // for(let i = 0; i < 3; ++i) { 
        // for(let j = 0; j < 5; ++j) { 
        // data.m_desk_data[i][j] = this.getRandomValue(j); 
        // } 
        // } 
        // let iconTimes = [ 
        // [0,0,5,10,25], 
        // [0,0,5,10,25], 
        // [0,0,5,10,25], 
        // [0,0,5,15,30], 
        // [0,0,5,15,30], 
        // [0,0,10,20,40], 
        // [0,0,10,20,40], 
        // [0,0,10,20,50], 
        // [0,0,10,25,70], 
        // [0,0,10,25,80] 
        // ] 
        // let linesArr = this.rollPanel.linesArr; 
        // let win = 0; 
        // for(let i = 0; i < 50; ++i) { 
        // let lineArr = linesArr[i]; 
        // let count = 1; 
        // let startV = -1; 
        // for(let j = 0; j < lineArr.length; ++j) { 
        // let idx = lineArr[j]; 
        // let x = idx % 10; 
        // let y = Math.floor(idx/10); 
        // let value = data.m_desk_data[y][x]; 
        // if(j == 0) { 
        // startV = value; 
        // }else{ 
        // if(value == 11 || value == startV) { 
        // count++; 
        // }else{ 
        // break; 
        // } 
        // } 
        // } 
        // if(count >= 3) { 
        // data.m_line_id[data.m_line_count] = i; 
        // data.m_line_size[data.m_line_count] = count; 
        // data.m_line_icon[data.m_line_count] = startV; 
        // data.m_line_times[data.m_line_count] = iconTimes[startV][count-1]; 
        // win += data.m_line_times[data.m_line_count]; 
        // data.m_line_count++; 
        // } 
        // } 
        // data.m_lottery_size = Global.unify(win*data.m_chip_size/50); 
        // data.lCurScore = this._currentScore + data.m_lottery_size; 
        // this._lastScore = data.lCurScore; 
        // vv.globalUserInfo.setUserScore(this._lastScore*100); 
        // setTimeout(()=>{ 
        // this.onRollEndInfo(data); 
        // }, 300); 
    }

    getRandomValue(i: any) {
        if (i == 0) {
            return this.rollPanel.getRandomValue();
        }
        let ddd = Math.floor(Math.random() * 100);
        if (ddd > 90) {
            return 11;
        }
        return ddd % 10;
    }

    addNormalButtonListener() {
        this.stopBtn.on(Node.EventType.TOUCH_END, this.onClickStop, this)
        this.skipBtn.on(Node.EventType.TOUCH_END, this.onClickSkip, this)
        this.quickBtn.on(Node.EventType.TOUCH_END, this.onClickQuick, this)
        this.addBtn.on(Node.EventType.TOUCH_END, this.onClickAdd, this)
        this.delBtn.on(Node.EventType.TOUCH_END, this.onClickDel, this)
        this.maxBtn.on(Node.EventType.TOUCH_END, this.onClickMax, this)
        this.stopAutoBtn.on(Node.EventType.TOUCH_END, this.onClickStopAuto, this)
        this.homeBtn.on(Node.EventType.TOUCH_END, this.onClickHome, this)
        this.ruleBtn.on(Node.EventType.TOUCH_END, this.onClickRule, this)
        this.recordBtn.on(Node.EventType.TOUCH_END, this.onClickRecord, this)
        this.setBtn.on(Node.EventType.TOUCH_END, this.onClickSet, this)
        this.goldBtn.on(Node.EventType.TOUCH_END, this.onClickGoldBuy, this)

        for (let i = 1; i < 6; ++i) {
            let btn = this.autoSelectNode.getChildByName("auto" + i);
            if (btn) {
                btn.on(Node.EventType.TOUCH_END, this.onClickAuto, this)
            }
        }
    }

    public isShowAuto = false;
    public clickSuss = false;
    public delayStartTouchShowAuto = null;

    initStartTouchEvent() {
        this.isShowAuto = false;
        this.clickSuss = false;
        this.delayStartTouchShowAuto = () => {
            this.unschedule(this.delayStartTouchShowAuto);
            this.isShowAuto = true;
            this.onShowAuto();
        }
        this.unschedule(this.delayStartTouchShowAuto);
        this.startBtn.on(Node.EventType.TOUCH_START, (event) => {
            this.isShowAuto = false;
            this.clickSuss = false;
            if (!this._gameEnd) {
                return false;
            }
            if (this.delayStartTouchShowAuto) {
                this.unschedule(this.delayStartTouchShowAuto);
            }
            if (!this._bAutoGame && !this._bSpecialGame && this._gameEnd)
                this.schedule(this.delayStartTouchShowAuto, 1.5);
            this.clickSuss = true;
            return true;
        });
        this.startBtn.on(Node.EventType.TOUCH_END, (event) => {
            if (this.delayStartTouchShowAuto) {
                this.unschedule(this.delayStartTouchShowAuto);
            }
            if (this.isShowAuto) {
                this.isShowAuto = false;
                return;
            }
            if (this.autoSelectNode.scale.y >= 1) {
                this.onHideAuto();
                return;
            }
            if (!this.clickSuss) return;
            this.onClickStart();
        });
    }

    refrushBet() {
        this.upBetAddOrDelState();
        let bet = this.bets[this.curBetIndex];
        this.betNode.getChildByName("allbet").getComponent(Label).string = GameTool.formatString2Score(bet);
        this.betNode.getChildByName("bet").getComponent(Label).string = "" + this.MAX_LINE + " x " + GameTool.formatString2Score(bet / this.MAX_LINE);
    }

    onClickCloseControlInfo() {
        this._showControl = false;
        this.node.getChildByName("ControlInfo").active = false;
    }

    onSubSendControlInfo(data: any) {
        // if(BaseDefine.LOCALTEST && this._showControl) { 
        // Global.print(data); 
        // this.node.getChildByName("ControlInfo").active = true; 
        // this._controlInfo = data; 
        // this.showControlInfo(); 
        // } 
    }

    showControlInfo() {
        // const infoNode = find("ControlInfo/info", this.node); 
        // if(!infoNode.active) return; 
        // let data = this._controlInfo; 
        // let txt = `<b>` 
        // + `<color=#ffffff>房间杀率：${parseFloat(data.RoomSha/100.0).toFixed(2)}%</c> ` 
        // + `<color=#ffffff>触发系统赢：${parseFloat(data.RoomWin/100.0).toFixed(2)}%</c> ` 
        // + `<color=#ffffff>触发系统输：${parseFloat(data.RoomLost/100.0).toFixed(2)}%</c>\n` 
        // + ( 
        // (!!data.IsDanKong) ? ( 
        // `<color=#ffffff>单控有</c>  ` 
        // + `<color=#ffffff>单控玩家${(data.DanType==1)? "输" : ((data.DanType==2)? "赢": "无")}</c> ` 
        // + `<color=#ffffff>随到${data.RoomSuiRate}%</c> ` 
        // + `<color=#ffffff>玩家: ${data.szNickName}</c> ` 
        // + `<color=#ffffff>门槛: ${data.DanMinBet}</c>` 
        // ): ( 
        // (!!data.QunState) ? ( 
        // `<color=#ffffff>群控${(data.RoomResult==1)? "系统赢" : ((data.RoomResult==2)? "系统输": "无控制")}</c>` 
        // + `<color=#ffffff>随到概率${parseFloat(data.RoomSuiRate/100.0).toFixed(2)}%</c>\t` 
        // ): ( 
        // `<color=#ffffff>单控无, 群控无</c>` 
        // ) 
        // ) 
        // ) 
        // + `<color=#ffffff>  控制值${data.cbControlValue}</c>` 
        // infoNode.getChildByName("label").getComponent(RichText).string = txt; 
    }

    onSocketUpdateUniqueCode(data: any) {
        // Global.print(`收到唯一对局码: (${data.strUniqueCode})`); 
        // if(!data.strUniqueCode) {return;} 
    }

    judgeCannotRollGame() {
        log("[judgeCannotRollGame] todo")
        // return true
        if(!this.bets || !this.gameConfig || !this.gameConfig.nJetton || this.curBetIndex == null) { 
            return false; 
        }
        if(this._nFreeCount > 0) { 
            return true; 
        } 
        let curBet = parseFloat(GameTool.formatString2Score(this.bets[this.curBetIndex]));
        if(this._lastScore < curBet) { 
            this.showLowLackMoney(); 
            return false; 
        } 
        this._currentScore = (this._lastScore - curBet)
        this.upPlayerScore(this._currentScore);
        return true; 
    }
    showLowLackMoney(){
        log("[LBGameBase] showLowLackMoney todo")
    }
    onStartRoll() {
        if (!this._gameEnd) return;
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        this.resetGameView();
        // vv.audioMgr.stopAllEffects();
        AudioPlay.getInstance().stopEffect()
        if (!this.judgeCannotRollGame()) {
            return;
        }
        this._gameEnd = false;
        this.changeGameState(GAME_PLAYING);
        // if (!vv.audioMgr.resumeBackMusic()) {
        //     vv.audioMgr.playBGM("bgm");
        // }
        this.upLeftCount();
        this.onSendRoll();
        this.showCenterNormal();
        this.onGameStart();
        this.rollPanel.startRollActions();
    }

    onSendRoll() {
        log("[onSendRoll] todo")
    }

    showCenterNormal() {
        log("[showCenterNormal] todo")
    }

    onStopRoll() {
        if (this._gameEnd) {
            return;
        }
        this.rollPanel.openPrizes(true, this._bQuickGame);
        this.onGameEnd();
    }

    public gameEndData: any = null;
    onRollEndInfo(data: any) {
        if (!this._bQuickGame){
            this.changeBtnState(true);
        }
            
        this.gameEndData = data;
        this.rollPanel.setRollDatas(data);
        this.rollPanel.openPrizes(false, this._bQuickGame);
    }

    onCancelAutoRoll() {
        this._bAutoGame = false;
        this._nAutoCount = 0;
        if (this._gameState == GAME_FREE) {
            this.resetAllBtn();
        }
        if(this.stopAutoBtn){
            this.stopAutoBtn.active = false;
        }
    }

    onStartAutoRoll(autoC: any) {
        this._nAutoCount = autoC;
        this._bAutoGame = true;
        this.stopAutoBtn.active = true;
        this.onStartRoll();
    }

    upLeftCount() {
        if (!this._bAutoGame) return;
        this._nAutoCount--;
        this._bAutoGame = this._nAutoCount != 0;
        this.stopAutoBtn.active = this._bAutoGame;
        let left = this.stopAutoBtn.getChildByName("l");
        left.active = this._nAutoCount > 0;
        left.getComponent(Label).string = this._nAutoCount + "";
        this.stopAutoBtn.getChildByName("ll").active = this._nAutoCount < 0;
    }

    resetGameView() {
        this.hideResultPanel();
        this.hideGuideNode();
    }

    hideResultPanel() {
        log("[hideResultPanel] todo")
    }

    resetAllBtn() {
        if (this._bAutoGame || this._bSpecialGame) return;
        this.upBtnInteractable(this.startBtn, true);
        this.upBtnInteractable(this.stopBtn, true);
        this.upBtnInteractable(this.maxBtn, true);
        this.upBetAddOrDelState();
    }

    onGameStart() {
        this.upBtnInteractable(this.startBtn, false);
        this.upBtnInteractable(this.addBtn, false);
        this.upBtnInteractable(this.delBtn, false);
        this.upBtnInteractable(this.maxBtn, false);
    }

    onGameEnd() {
        this.changeBtnState(false);
    }

    showGameEnd() {
        this._gameEnd = true;
        this.changeGameState(GAME_END);
        setTimeout(() => {
            if (this._gameEnd && !this._backHome) {
                // vv.audioMgr.pauseBackMusic();
                AudioPlay.getInstance().pauseMusic()
            }
        }, 3000);
    }

    public needPlayinfScore = 0;
    public upScoreLabel: any = null;

    playScoreAddAni(sLabel: any, sLabel2: any) {
        let start = 0;
        let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = Number(GameTool.formatString2Score(this.needPlayinfScore));
        let add = bet / 100 / this.MAX_LINE;
        this.upScoreLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipScoreAdd(sLabel, sLabel2);
            } else {
                sLabel.string = Math.floor(start);
                sLabel2.string = (((start - Math.floor(start)).toFixed(2)).toString()).slice(1);
            }
        }
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        this.schedule(this.upScoreLabel, 0.01);
    }

    skipScoreAdd(sLabel: any, sLabel2: any) {
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        let score = Number(GameTool.formatString2Score(this.needPlayinfScore));
        sLabel.string = Math.floor(score);
        sLabel2.string = (((score - Math.floor(score)).toFixed(2)).toString()).slice(1);
        this.changeSkipBtnState(false);
        this.delayStartNextRoll(1);
    }

    delayStartNextRoll(delayTime: any) {
        this.changeGameState(GAME_FREE);
        this.resetAllBtn();
        // this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        tween(this.node)
            .delay(delayTime)
            .call(() => {
                if (this._bAutoGame || this._bSpecialGame) {    //自动游戏时 
                    this.onStartRoll();
                }
            })
            .start()
    }

    onShowAuto() {
        // this.autoSelectNode.stopAllActions();
        Tween.stopAllByTarget(this.autoSelectNode)
        tween(this.autoSelectNode)
            .to(0.1, { scale: v3(this.autoSelectNode.scale.x, 1,1) })
            .start()
    }

    onHideAuto() {
        // this.autoSelectNode.stopAllActions(); 
        Tween.stopAllByTarget(this.autoSelectNode)
        tween(this.autoSelectNode)
            .to(0.1, { scale: v3(this.autoSelectNode.scale.x, 0, 0) })
            .start()
    }

    ShowGuideNode() {
        // if(vv.config.ReviewApk) return; 
        log("[ShowGuideNode] todo")
        // this.guideNode.active = true; 
    }

    hideRecordsPanel() {
        this.playButtonEffect();
        this.recordPanel.active = false;
    }

    hideGuideNode() {
        // this.guideNode.active = false; 
    }

    addSetBtnListener() {
        let node = this.setPanel.getChildByName("mask");
        node.getChildByName("music_off").on(Node.EventType.TOUCH_END, this.onClickSetAudio, this)
        node.getChildByName("music_on").on(Node.EventType.TOUCH_END, this.onClickSetAudio, this)
        node.getChildByName("effect_off").on(Node.EventType.TOUCH_END, this.onClickSetAudio, this)
        node.getChildByName("effect_on").on(Node.EventType.TOUCH_END, this.onClickSetAudio, this)
        node.getChildByName("btn-gb").on(Node.EventType.TOUCH_END, this.hideSetNode, this)
    }

    hideSetNode() {
        this.playButtonEffect();
        this.setPanel.active = false;
    }

    onClickSetAudio(event: any, data: any) {
        if (data == '1') {
            // vv.audioMgr.setBGMVolume(1, false, true);
            AudioPlay.getInstance().setMusicEnable(true)
        } else if (data == '2') {
            // vv.audioMgr.setBGMVolume(0, false, true);
            AudioPlay.getInstance().setMusicEnable(false)
        } else if (data == '3') {
            // vv.audioMgr.setSFXVolume(1);
            AudioPlay.getInstance().setEffectEnable(true)
        } else if (data == '4') {
            // vv.audioMgr.setSFXVolume(0);
            AudioPlay.getInstance().setEffectEnable(false)
        }
        this.changeAudioBtnState();
    }

    changeAudioBtnState() {
        let sfxVolume = GlobalUserItem.bEffectAble;
        let bgmVolume = GlobalUserItem.bSoundAble;
        let node = this.setPanel.getChildByName("mask");
        node.getChildByName("music_off").active = !bgmVolume;
        node.getChildByName("music_on").active = bgmVolume;
        node.getChildByName("effect_off").active = !sfxVolume;
        node.getChildByName("effect_on").active = sfxVolume;
    }

    changeGameState(state: any) {
        this._gameState = state;
    }

    changeSkipBtnState(bShow: boolean) {
        this.skipBtn.active = bShow;
    }

    changeBtnState(bEnd: boolean) {
        this.stopBtn.active = bEnd;
        this.startBtn.active = !bEnd;
    }

    upBetAddOrDelState() {
        this.upBtnInteractable(this.delBtn, this.curBetIndex > 0);
        this.upBtnInteractable(this.addBtn, this.curBetIndex < this.bets.length - 1);
    }

    upBtnInteractable(btn: any, state: boolean) {
        btn.getComponent(Button).interactable = state;
    }
    getBtnInteractable(btn:Node){
        if(btn && btn.getComponent(Button)){
            return btn.getComponent(Button).interactable
        }
        return false
    }

    onChangeQuick(bQuick: boolean) {
        this._bQuickGame = bQuick;
    }

    getQuickState() {
        return this._bQuickGame;
    }

    upPlayerScore(score: any) {
        // this.playerScore.string = GameTool.formatString2Score(Math.ceil(score*100)) + "";
        log("[LBGameBase] upPlayerScore", score)
        this.playerScore.string = Number(score).toFixed(2) + ""
    }

    onUserEnter(clientUserItem: any) {
        // this._currentScore = clientUserItem.GetUserScore(); 
        // this._lastScore = this._currentScore; 
        // this.upPlayerScore(this._lastScore); 
    }

    upPlayerInfo(score: number) {
        log("[LBGameBase] upPlayerInfo", score)
        this._lastScore = score;
    }

    onClickStart(event = null) {
        if(event && !this.getBtnInteractable(event.target)){
            log("[onClickStart] limit")
            return
        }

        this.playButtonEffect();
        this.onStartRoll();
    }

    onClickStop(event) {
        this.playButtonEffect();
        this.onStopRoll();
    }

    onClickSkip(event) {
    }

    onClickAdd(event) {
        if(!this.getBtnInteractable(event.target)){
            log("[onClickAdd] limit")
            return
        }
        this.curBetIndex++;
        this.playButtonEffect();
        this.refrushBet();
    }

    onClickDel(event) {
        if(!this.getBtnInteractable(event.target)){
            log("[onClickDel] limit")
            return
        }
        this.curBetIndex--;
        this.playButtonEffect();
        this.refrushBet();
    }

    onClickMax() {
        this.curBetIndex = this.bets.length - 1;
        this.playButtonEffect();
        this.refrushBet();
    }

    onClickStopAuto(event) {
        this.playButtonEffect();
        this.onCancelAutoRoll();
    }

    onClickAuto(event: any, eventdata: any) {
        log("[onClickAuto] eventdata", eventdata)
        log("[onClickAuto] this.autoCount", this.autoCount)
        if (eventdata >= this.autoCount.length) {
            return;
        }
        this.playButtonEffect();
        this.onHideAuto();
        this.onStartAutoRoll(this.autoCount[eventdata]);
    }

    onClickQuick(event: any) {
        this.playButtonEffect(); 
        this.onChangeQuick(!event.target.getComponent(Toggle).isChecked); 
    }

    onClickHome(event) {
        log("[onClickHome] todo")
    }

    onClickRule() {
        log("[onClickRule] todo")
    }

    onClickRecord() {
        log("[onClickRecord] todo")
    }

    onClickSet() {
        log("[onClickSet] todo")
    }

    onClickGoldBuy() {
        log("[onClickGoldBuy] todo")
    }

    playButtonEffect() {
        log("[playButtonEffect] todo")
    }

    playEffect(effName: any, needStop = false) {
        log("[playEffect] todo")
        // if(needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName);  
    }

    playLPEffect(effName: string, needStop = false) {
        // if(needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName); 
        AudioPlay.getInstance().playEffect(`sound/LB/audio/${effName}`)
    }

    getJackpotRecord(){
        log("[getJackpotRecord] send msg")
    }
}
