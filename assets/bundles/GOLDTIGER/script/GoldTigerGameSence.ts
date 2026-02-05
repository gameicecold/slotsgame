import { _decorator, sp, Label, AudioClip, Node, Prefab, SpriteAtlas, Component, log, Button, tween, v3, find, RichText, Sprite, UITransform, Toggle, UIOpacity, instantiate, Color, UIRenderer, Tween } from 'cc';


//import { CMD_O_ControlInfo, CMD_O_GameConfig, CMD_O_GameResult, CMD_O_JackpotReset, GameProtocol, GOLDTIGER_BUNDLE_NAME, GOLDTIGER_EVENT_CONFIG } from './GoldTigerGameConfig';
import { CMD_GC_GameConfig, CMD_GC_GameResult, CMD_S_User_Rechange_Success, GOLD_TIGER_BD_NAME, GoldTigerGameProtocol } from './GoldTigerGameProtocol';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { GoldTigerSocketManager } from './manager/GoldTigerSocketManager';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { GameMenu } from '../../Hall/prefabs/game/GameMenu';
import GameTool from '../../../Script/Game/GameTool';
import { GoldTigerRollPanel } from './GoldTigerRollPanel';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { GoldTigerEventManager } from './manager/GoldTigerEventManager';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import { PublicDefine } from '../../../Script/Model/PublicDefine';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { LBGameBase } from '../../Hall/script/Game/LB/LBGameBase';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { GoldTigerRule } from './GoldTigerRule';
import { Logic } from '../../FruitSlot/script/DataManager/SlotsLogic';
import SceneManager from '../../../Script/Model/SceneManager';


// import { GameBase } from "..\..\..\Lobby\scripts\Base\Game\GameBase";
// import { ProtocolGameServer } from '..\..\..\Lobby\scripts\Base\ProtocolGameServer';
// import { GameProtocol } from './GoldTigerGameProtocol';
// import { AnalyzeXieYi } from './AnalyzeGoldTigerXieYi';
// import { MakeXieYi } from './MakeGoldTigerXieYi';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
// import { topTipMsg } from '..\..\..\Lobby\scripts\homesence\topTipMsg';
// import { UIHelper } from 'UIHelper';
const { ccclass, menu, property } = _decorator;

// import { CServerItem } from 'CServerItem'
// import GameManagerBase from 'GameManagerBase'
// import ScenceManager from 'HNScenceManager'
const ShowNextJackpotTime = 10;
@ccclass('GoldTigerGameSence')
// @menu('Game/GoldTiger/GameSence')
export class GoldTigerGameSence extends LBGameBase {
    @property([sp.SkeletonData])
    public winSpineData = [];
    @property(Label)
    public winScore: Label = null;
    @property(sp.Skeleton)
    public scoreAni: sp.Skeleton = null;
    @property([AudioClip])
    public audioArr: Array<AudioClip> = [];
    @property(AudioClip)
    public freeWinAudio: AudioClip = null;
    @property(Node)
    public autoBtn: Node = null;
    @property(Prefab)
    public ruleNode: Prefab = null;
    @property(Label)
    public betScoreLabel: Label = null;
    @property(Node)
    public funcBtnNode: Node = null;
    @property(SpriteAtlas)
    public hintTextSpriteFrame: SpriteAtlas = null;
    @property(AudioClip)
    public gameAudioClip: AudioClip = null;


    public LG_PATH_SC = "LB-GoldTiger/";
    public stopBackMusicTimes = 10;
    public showHintTextTime = 8;
    public showHintTextIndex = 1;
    public nowPlayBgm = "bgm_mg";
    public noPlayBgm = "noplaybgm";
    public _curGameState = 0;
    public bgmVolume = 0
    public sfxVolume = 0
    public bgmAudioID = undefined;
    public _musicFile = '';
    public isClickResultMask = false;
    public isInResultPanel = false;
    public isWheelRuning = false;
    public addWin = 0;
    public isBonus = false;

    public rollPanel: GoldTigerRollPanel = null;
    onLoad() {
        //this._super(); 
        super.onLoad();
        this.rollPanel = this.rollNode.getComponent(GoldTigerRollPanel);
        this.LG_PATH_SC = "LB-GoldTiger/";
        this.stopBackMusicTimes = 10;
        this.showHintTextTime = 8;
        this.showHintTextIndex = 1;
        this.nowPlayBgm = "bgm_mg";
        this.noPlayBgm = "noplaybgm";
        this._curGameState = 0;
        // this.bgmVolume = parseFloat(Global.getLocalStorageVaule("bgmVolume", 0.5)); 
        // this.sfxVolume = parseFloat(Global.getLocalStorageVaule("sfxVolume", 0.5)); 

        this.bgmVolume = 1
        this.sfxVolume = 1
        GoldTigerGameProtocol.SOUNDIDS = new Map();
        // cc.vv.audioMgr.stopAllEffects(); 
        AudioPlay.getInstance().stopEffect()


        this.bgmAudioID = undefined;
        this._musicFile = '';
        this.isClickResultMask = false;
        this.isInResultPanel = false;
        this.isWheelRuning = false;
        this.addWin = 0;
        this.isBonus = false;
    }


    public _lastScore = 0;
    public allWinScore = 0;
    public _gameEnd = true;
    public nowShowIdx = 0;
    public delayNextTime = 0;
    public winScoreNode: Node = null
    public spriteLabelNode: Node = null
    public btnStartAni: sp.Skeleton = null
    public btnStartLoopAni1: sp.Skeleton = null
    public btnStartLoopAni2: sp.Skeleton = null
    public slotBgAni: Node = null
    start() {
        // this._super(); 
        // let player = this.getSelfPlayer(); 
        // if(player) 
        //     this._lastScore = player.getUserScore(); 
        //  this.upPlayerScore(this._lastScore); 

        super.start()
        this.allWinScore = 0;
        this.nowShowIdx = 0;
        this.delayNextTime = ShowNextJackpotTime;
        this.winScoreNode = this.node.getChildByName("Bg").getChildByName("winScoreBg");
        this.spriteLabelNode = this.winScoreNode.getChildByName("spriteLabelNode");
        let normalNode = this.spriteLabelNode.getChildByName("normalNode");
        normalNode.active = true;
        this.btnStartAni = this.startBtn.getChildByName("anim").getComponent(sp.Skeleton);
        this.showStartLoopAniState(true);
        this.btnStartLoopAni1 = this.funcBtnNode.getChildByName("controlNode").getChildByName("btnStartLoopAni1").getComponent(sp.Skeleton);
        this.btnStartLoopAni1.node.active = true
        this.btnStartLoopAni1.setAnimation(0, "anniu_yuan", false);
        this.btnStartLoopAni2 = this.funcBtnNode.getChildByName("controlNode").getChildByName("btnStartLoopAni2").getComponent(sp.Skeleton);
        this.slotBgAni = this.rollNode.getChildByName("slotBgAni");
        this.stopBGM();
        this.playBGM("bgm_mg", true, 0.5);
        this.setBGMVolume(this.bgmVolume > 0 ? 0.5 : 0);
        this.setEffectsVolume(this.sfxVolume);

        GoldTigerEventManager.instance.registerMsg("GOLD_TIGER_GAME_RESULT", this.resultCB, this)
        GoldTigerEventManager.instance.registerMsg("GOLD_TIGER_CONFIG", this.configCB, this)
        GoldTigerEventManager.instance.registerMsg("RECHARGE_SUCCESS", this.RechangeSuccessCB, this)
    }

    RechangeSuccessCB(event: MyEvent) {
        let ret: CMD_S_User_Rechange_Success = event.detail as CMD_S_User_Rechange_Success;
        log("老虎 收到充值成功 消息")
        this._currentScore = ret.lScore
        this.upPlayerScore(this._currentScore);
    }

    resultCB(event: MyEvent) {
        let ret: CMD_GC_GameResult = event.detail as CMD_GC_GameResult;
        this.onRollEndInfo(ret)
    }
    configCB(event: MyEvent) {
        let ret: CMD_GC_GameConfig = event.detail as CMD_GC_GameConfig;

        this.gameConfig = ret;
        log("[configCB] ret", ret);
        this.updateJackpot(this.gameConfig);
        this.curBetIndex = 0;
        this.bets = this.gameConfig.nJetton;
        this.refrushBet();
        this.rollPanel.resetView();
    }

    addNormalButtonListener() {
        this.stopBtn.on(Node.EventType.TOUCH_END, this.onClickStop, this)
        this.quickBtn.on(Node.EventType.TOUCH_END, this.onClickQuick, this)
        this.addBtn.on(Node.EventType.TOUCH_END, this.onClickAdd, this)
        this.delBtn.on(Node.EventType.TOUCH_END, this.onClickDel, this)
        this.stopAutoBtn.on(Node.EventType.TOUCH_END, this.onClickStopAuto, this)
        this.homeBtn.on(Node.EventType.TOUCH_END, this.onClickHome, this)

        for (let i = 1; i < 6; ++i) {
            let btn = this.autoSelectNode.getChildByName("auto" + i);
            if (btn) {
                btn["autoIndex"] = i - 1;
                btn.on(Node.EventType.TOUCH_END, this.onClickAuto, this)
            }
        }

    }
    public clickSuccess = false
    initStartTouchEvent() {
        this.isShowAuto = false;
        this.clickSuccess = false;
        this.delayStartTouchShowAuto = () => {
            this.unschedule(this.delayStartTouchShowAuto);
            this.isShowAuto = true;
            this.onShowAuto();
        }
        this.unschedule(this.delayStartTouchShowAuto);
        this.startBtn.on(Node.EventType.TOUCH_START, (event) => {
            this.isShowAuto = false;
            this.clickSuccess = false;
            if (!this._gameEnd) {
                return false;
            }
            if (this.delayStartTouchShowAuto) {
                this.unschedule(this.delayStartTouchShowAuto);
            }
            if (!this._bAutoGame && !this._bSpecialGame && this._gameEnd)
                this.schedule(this.delayStartTouchShowAuto, 1.0);
            this.clickSuccess = true;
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
            if (!this.clickSuccess) return;

            this.onClickStart();
        });
    }

    onClickStart() {
        log(" onClickStart")
        this.playEffect("btnStartClick");
        this.showStartAni();
        this.onStartRoll();
    }

    onClickStopAuto(event) {
        log(" onClickStopAuto")
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickStopAuto] not click")
            return
        }
        this.playButtonEffect();
        this.onCancelAutoRoll();
        this.startBtn.active = true;
        this.btnStartLoopAni1.node.active = true;
        this.btnStartLoopAni2.node.active = true;
    }

    onClickAuto(event: any) {
        log(" onClickAuto")
        //this._super(event, eventdata); 
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickAuto] error")
            return
        }
        // this._super(event, eventdata); 
        let eventdata = Number(event.target["autoIndex"])
        log("[onClickAuto] eventdata", eventdata)
        super.onClickAuto(event, eventdata);
    }

    showStartAni() {
        log(" showStartAni")
        this.btnStartLoopAni1.node.active = true;
        this.btnStartLoopAni1.clearTracks();
        this.btnStartLoopAni1.setToSetupPose();
        this.btnStartLoopAni1.setAnimation(0, "anniu_yuan", false);
        this.btnStartLoopAni1.setCompleteListener((event) => {
            this.btnStartLoopAni1.setCompleteListener(null)
            if (event.animation.name == "anniu_yuan") {
                this.btnStartLoopAni1.node.active = false;
            }
        });
        this.btnStartLoopAni2.node.active = true;
        this.btnStartLoopAni2.clearTracks();
        this.btnStartLoopAni2.setToSetupPose();
        this.btnStartLoopAni2.setAnimation(0, "anniu_yuan_shangglow2", false);
        this.btnStartLoopAni2.setCompleteListener((event) => {
            this.btnStartLoopAni2.setCompleteListener(null)
            if (event.animation.name == "anniu_yuan_shangglow2") {
                this.btnStartLoopAni2.node.active = false;
            }
        });
        this.showSlotBgStartAni();
    }

    showSlotBgStartAni() {
        this.slotBgAni.active = true;
        this.slotBgAni.getComponent(sp.Skeleton).setAnimation(0, "kuang_glow", false);
        this.slotBgAni.getComponent(sp.Skeleton).setCompleteListener((event) => {
            this.slotBgAni.getComponent(sp.Skeleton).setCompleteListener(null)
            let animName = event.animation.name;
            if (animName == "kuang_glow") {
                this.slotBgAni.active = false;
            }
        });
    }

    showStartLoopAniState(isEnabled: any) {
        this.btnStartAni.clearTracks();
        this.btnStartAni.setToSetupPose();
        this.btnStartAni.setAnimation(0, isEnabled ? "anniu_jin_man" : "anniu_yin_man", true);
    }

    showEnterScatter() {
        log("showEnterScatter()")
        let topBgNode = this.node.getChildByName("Bg").getChildByName("bg_top");
        tween(topBgNode)
            .to(0.5, { scale: v3(0.95, 0.95, 0.95) })
            .start();
        this.rollPanel.showEnterScatter();
    }

    refrushBet() {
        this.upBetAddOrDelState();
        let bet = this.bets[this.curBetIndex];
        this.betScoreLabel.string = GameTool.formatString2Score(bet);
    }

    addSetBtnListener() {
    }

    getRandomValue(i: any) {
        if (i == 0) {
            return this.rollPanel.getRandomValue();
        }
        let ddd = Math.floor(Math.random() * 100);
        if (ddd > 90) {
            return 11;
        }
        return ddd % 8;
    }

    onClickConnect() {
        this.node.getChildByName("ControlInfo").active = false;
    }
    public testMode = true
    public _sunGameInfo = null
    public testIdx = 0;
    public testResult = null
    onClickTest() {
        this.testMode = true;
        this.testResult = [
            { "m_chair_id": 0, "m_chip_size": 50, "m_desk_data": [[3, 10, 13, 11, 12], [12, 9, 1, 12, 0], [1, 11, 1, 11, 2]], "m_is_berserk": 0, "m_berserk_data1": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_berserk_data2": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 3, "m_line_id": [2, 6, 38, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [4, 4, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_kongming": 1, "m_ruyi": 0, "m_lottery_size": 25, "m_deposit_lotttery": 0, "lCurScore": 15540618, "cbFreeTime": 5, "cbFreeAdd": 5 },
            { "m_chair_id": 0, "m_chip_size": 0, "m_desk_data": [[0, 5, 11, 11, 10], [5, 8, 3, 5, 0], [0, 12, 11, 0, 2]], "m_is_berserk": 0, "m_berserk_data1": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_berserk_data2": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 4, "m_line_id": [8, 15, 33, 43, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [4, 4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [30, 30, 30, 30, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_kongming": 0, "m_ruyi": 0, "m_lottery_size": 120, "m_deposit_lotttery": 0, "lCurScore": 15540726, "cbFreeTime": 4, "cbFreeAdd": 0 },
            { "m_chair_id": 0, "m_chip_size": 0, "m_desk_data": [[1, 5, 5, 2, 0], [1, 8, 11, 6, 8], [7, 11, 11, 0, 11]], "m_is_berserk": 0, "m_berserk_data1": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_berserk_data2": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 9, "m_line_id": [2, 6, 12, 16, 17, 26, 27, 38, 44, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [3, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [7, 7, 1, 1, 1, 1, 1, 7, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [15, 15, 5, 5, 5, 5, 5, 15, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_kongming": 0, "m_ruyi": 0, "m_lottery_size": 75, "m_deposit_lotttery": 0, "lCurScore": 15540794, "cbFreeTime": 3, "cbFreeAdd": 0 },
            { "m_chair_id": 0, "m_chip_size": 0, "m_desk_data": [[1, 11, 0, 2, 9], [6, 11, 10, 0, 4], [5, 12, 11, 2, 0]], "m_is_berserk": 0, "m_berserk_data1": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_berserk_data2": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 13, "m_line_id": [3, 8, 10, 19, 22, 24, 30, 32, 33, 36, 42, 46, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [1, 6, 5, 1, 6, 5, 1, 5, 6, 1, 1, 6, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [5, 15, 15, 5, 15, 15, 5, 15, 15, 5, 5, 15, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_kongming": 0, "m_ruyi": 0, "m_lottery_size": 135, "m_deposit_lotttery": 0, "lCurScore": 15540812, "cbFreeTime": 2, "cbFreeAdd": 0 },
            { "m_chair_id": 0, "m_chip_size": 0, "m_desk_data": [[2, 11, 1, 2, 13], [13, 13, 13, 11, 4], [8, 3, 8, 4, 0]], "m_is_berserk": 0, "m_berserk_data1": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_berserk_data2": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 1, "m_line_id": [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_kongming": 0, "m_ruyi": 1, "m_lottery_size": 0, "m_deposit_lotttery": 250, "lCurScore": 15540812, "cbFreeTime": 1, "cbFreeAdd": 0 },
            { "m_chair_id": 0, "m_chip_size": 0, "m_desk_data": [[3, 11, 11, 1, 4], [12, 11, 1, 10, 1], [10, 12, 11, 1, 6]], "m_is_berserk": 0, "m_berserk_data1": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_berserk_data2": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 9, "m_line_id": [0, 3, 9, 19, 30, 31, 36, 42, 48, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [3, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [3, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [10, 10, 10, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_kongming": 0, "m_ruyi": 0, "m_lottery_size": 90, "m_deposit_lotttery": 0, "lCurScore": 15540893, "cbFreeTime": 0, "cbFreeAdd": 0 },
        ]
        this._sunGameInfo = { "cbSunData": [[[10, 10, 10, 10, 10], [10, 6, 11, 11, 10], [2, 1, 1, 11, 0]], [[10, 10, 10, 10, 10], [10, 11, 11, 1, 10], [7, 2, 0, 11, 1]], [[10, 10, 10, 10, 10], [10, 13, 0, 0, 10], [10, 11, 11, 2, 6]], [[10, 10, 10, 10, 10], [10, 7, 3, 1, 10], [10, 7, 11, 2, 9]], [[10, 10, 10, 10, 10], [10, 11, 10, 9, 10], [10, 11, 11, 7, 3]], [[10, 10, 10, 10, 10], [10, 7, 10, 11, 10], [10, 11, 11, 6, 8]], [[10, 10, 10, 10, 10], [10, 1, 10, 12, 10], [10, 7, 13, 2, 3]], [[10, 10, 10, 10, 10], [10, 9, 10, 1, 10], [10, 10, 8, 10, 9]], [[10, 10, 10, 10, 10], [10, 4, 10, 0, 10], [10, 10, 11, 10, 2]], [[10, 10, 10, 10, 10], [10, 12, 10, 12, 10], [10, 10, 11, 10, 10]], [[10, 10, 10, 10, 10], [10, 11, 10, 11, 10], [10, 10, 7, 10, 10]], [[10, 10, 10, 10, 10], [10, 11, 10, 2, 10], [10, 10, 11, 10, 10]], [[10, 10, 10, 10, 10], [10, 11, 10, 1, 10], [10, 10, 11, 10, 10]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]], "wSunIconMulti": [[100, 200, 100, 500, 100], [50, 0, 100, 0, 200], [200, 200, 0, 50, 200]], "cbSunIconCount": 12, "cbSunDataCount": 13, "cbLeftCount": [3, 3, 2, 3, 2, 3, 2, 1, 3, 2, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "nTotaltimes": 2000 };
        this.testIdx = 0;
    }

    onEventSceneMessage(gameStatus: any, lookonUser: any, data: any) {
        // log("GameSence onEventSceneMessage 场景消息  "); 
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // this.gameConfig = AnalyzeXieYi.analyze_GameConfig(dataView); 
        // log(this.gameConfig); 
        // this.updateJackpot(this.gameConfig); 
        // this.curBetIndex = 0; 
        // this.bets = this.gameConfig.nJetton; 
        // this.refrushBet(); 
        // this.rollPanel.resetView(); 
    }

    onEventGameMessage(data: any) {
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // var msg = AnalyzeXieYi.analyzeData(msgHead.m, msgHead.s, dataView); 
        // switch (msgHead.s) { 
        // case GameProtocol.SUB_S_REBACK_LOTTERY: {     // 操作记录 
        // Global.print("SGLB::结果"); 
        // this.onRollEndInfo(msg); 
        // } 
        // break; 
        // case GameProtocol.SUB_S_JACKPOT_RESET: {     // 操作记录 
        // Global.print("JACKPOT");  
        // this.updateJackpot(msg); 
        // } 
        // break; 
        // case GameProtocol.SUB_S_SEND_CONTROL_INFO: { 
        // Global.print("SUB_S_SEND_CONTROL_INFO");  
        // this.onSubSendControlInfo(msg); 
        // } 
        // break; 
        // case GameProtocol.SUB_S_SUNGAME_INFO: { 
        // Global.print("SUB_S_SUNGAME_INFO");  
        // Global.print(JSON.stringify(msg));  
        // this._sunGameInfo = msg; 
        // } 
        // break; 
        // default: { 
        // Global.print("SGLBGameSence onEventGameMessage error "); 
        // } 
        // break; 
        // } 
    }

    getNeedShowValue(val: any) {
        let str = '' + val;
        if (val < 100) {
            if (val < 10) {
                str = '00' + val;
            } else {
                str = '0' + val;
            }
        }
        return str;
    }

    updateJackpot(data: any) {
        log("JACKPOT:" + JSON.stringify(data));
    }

    showDebugRewardInfo() {
        // let count = this.gameEndData.m_line_count; 
        // let lineid = this.gameEndData.m_line_index; 
        // let times = this.gameEndData.m_lottery_size / this.getSingleLineBet(); 
        // let betTimes = this.gameEndData.m_lottery_size / this.gameEndData.m_chip_size; 
        // let str = "中奖信息：" + count + "条线["; 
        // for(let i = 0; i < count; ++i) { 
        //     str += (lineid[i]+1) + ','; 
        // } 
        // str += ']'; 
        // str += this.gameEndData.m_isBonus == 1 ? "\n中Bonus单线倍数:" + times + ", 下注倍数:" + betTimes: "中倍数:" + times + ", 下注倍数:" + betTimes; 
        // str += '\n 总输赢：'+GameTool.formatString2Score(this.gameEndData.m_lottery_size); 
        // const infoNode = find("ControlInfo/info", this.node); 
        // infoNode.getChildByName("reward").getComponent(RichText).string = str; 
    }

    onEventGameRecord(data: any) {
        // let dd = AnalyzeXieYi.analyze_Record(data); 
        // this._gameRecords.push(dd); 
        // this.addOneRecord(dd); 
    }

    onEventJackpotRecord(data: any) {
    }

    onSocketHorseMessage(data: any) {
    }

    showWithNowIdx() {
    }

    jumpNextJackpot() {
    }

    setItemInfos(node: any, info: any) {
        if (!node || !info) {
            return;
        }
        log("[setItemInfos] info", info)
        node.active = true;
        // node.getChildByName("head").getChildByName("spr").getComponent(Sprite).spriteFrame = vv.globalUserInfo.getHeadSpriteFrameByFaceID(info.cbFaceID);
        let uItem = {
            dwUserID: 0, dwCustomID: 0, wFaceID: info.cbFaceID
        }
        HeadSprite.showHeadImg(node.getChildByName("head").getChildByName("spr"), uItem)
        node.getChildByName("name").getComponent(Label).string = info.szNickName;
        node.getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + GameTool.formatString2Score(info.lLotteryMoney);
    }

    onClickShowJackpotUser() {
    }

    onClickHideJackpotUser() {
    }

    backHome() {
        // if (CServerItem.get()) { 
        //      CServerItem.get().PerformStandUpAction(1); 
        // } else { 
        //     this.exitGame(); 
        // } 
        // this._backHome = true; 
        // ScenceManager.Instance().gameBackScence(); 
        // GameManagerBase.Instance().setInGameServerID(-1); 
    }

    onClickHome(event) {
        // this.exitGameWhenPlaying(); 
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickHome] click not")
            return
        }
        log("[onClickHome]")
        // this.exitGameWhenPlaying(); 
        GameFrameEngine.getInstance().StandUp(1)
        SceneManager.getInstance().showWaitLayer()
    }

    onClickStop(event) {
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickStop] click not")
            return
        }
        this.playButtonEffect();
        this.onStopRoll();
    }

    onStopRoll() {
        this.stopBtn.active = false;
        if (this._gameEnd || this.isBonus) {
            return;
        }
        this.rollPanel.openPrizes(true, this._bQuickGame);
    }

    onClickAutoButton() {
        log("[onClickAutoButton]")
        if (this.autoSelectNode.scale.y >= 1) {
            this.isShowAuto = false;
            this.onHideAuto();
            return;
        } else {
            this.isShowAuto = true;
            this.onShowAuto();
        }
    }

    onClickSettingMenu() {
        this.showControlBtnNode(false);
    }

    onClickSound() {
        log("[onClickSound]")
        // if(vv.audioMgr.bgmVolume > 0 || vv.audioMgr.sfxVolume > 0 || vv.audioMgr.shakeOpen > 0) { 
        // vv.audioMgr.setBGMVolume(0, false, true); 
        // vv.audioMgr.setSFXVolume(0, false, true); 
        // vv.audioMgr.setShakeOpen(0); 
        // }else{ 
        // vv.audioMgr.setBGMVolume(0.5, false, true); 
        // vv.audioMgr.setSFXVolume(1, false, true); 
        // vv.audioMgr.setShakeOpen(1); 
        // } 
        // todo
        GlobalUserItem.bSoundAble = !GlobalUserItem.bSoundAble
        // AudioPlay.getInstance().setMusicEnable(GlobalUserItem.bSoundAble)
        if (!GlobalUserItem.bSoundAble) {
            AudioPlay.getInstance().stopMusic()
        } else {
            AudioPlay.getInstance().resumeMusic()
        }
        this.funcBtnNode.getChildByName("menuNode").getChildByName("btnSound").getChildByName("on").active = GlobalUserItem.bSoundAble;
        this.funcBtnNode.getChildByName("menuNode").getChildByName("btnSound").getChildByName("off").active = !GlobalUserItem.bSoundAble;
    }

    onClikcMenuClose() {
        this.showControlBtnNode(true);
    }

    showControlBtnNode(isShow: any) {
        this.funcBtnNode.getChildByName("menuNode").active = !isShow;
        this.funcBtnNode.getChildByName("controlNode").active = isShow;
        // this.funcBtnNode.getChildByName("menuNode").getChildByName("btnSound").getChildByName("on").active = cc.vv.audioMgr.bgmVolume > 0; 
        // this.funcBtnNode.getChildByName("menuNode").getChildByName("btnSound").getChildByName("off").active = cc.vv.audioMgr.bgmVolume <= 0; 
        this.funcBtnNode.getChildByName("menuNode").getChildByName("btnSound").getChildByName("on").active = GlobalUserItem.bSoundAble;
        this.funcBtnNode.getChildByName("menuNode").getChildByName("btnSound").getChildByName("off").active = !GlobalUserItem.bSoundAble;
    }

    exitGameWhenPlaying() {
        // if(!this._gameEnd || this._nFreeCount > 0) { 
        //     //topTipMsg.showTopTipMsg("O jogo está em andamento e não pode ser encerrado."); 
        //     ExternalFun.getTipLayer().showTip("O jogo está em andamento e não pode ser encerrado.",null,2);
        //     return; 
        // } 
        // if(cc.vv.config.ReviewApk) { 
        //     cc.game.end(); 
        //     return; 
        // } 
        // this.goldGameLeave(); 
    }

    onClickGoldBuy() {
        // if(cc.vv.config.ReviewApk) return; 
        // this.onClickHome(); 
    }

    showBackTips() {
    }

    hideBackTips() {
        this.playEffect("button");
    }

    getSingleLineBet() {
        return this.gameConfig.nJetton[this.curBetIndex] / this.MAX_LINE;
    }

    public _bFreeEnd = false
    // onRollEndInfo (data: any) {
    onRollEndInfo(data: CMD_GC_GameResult) {
        log(" GOLD Tiger[onRollEndInfo] data", JSON.stringify(data));

        if (!this._bQuickGame)
            this.changeBtnState(true);
        this.gameEndData = data;
        if (this._nFreeCount > 0) {
            this.upFreeCount();
        } else {
            this._nFreeTotal = 0;
            this.allWinScore = 0;
        }
        this._bFreeEnd = false;
        this.isBonus = data.m_isBonus == 1;
        this.rollPanel.setRollDatas(data);
        if (this.isBonus) {
            this.showEnterScatter();
        } else {
            this.rollPanel.openPrizes(false, this._bQuickGame);
        }
        this.showDebugRewardInfo();
    }

    makeXieYi(m: any, s: any, data: any) {
        // if(m == ProtocolGameServer.MDM_GF_FRAME) { 
        // return //new DataView(arrayBuffer) 
        // } 
        // return MakeXieYi.makeRoll(data); 
    }

    onClickRecord() {
        this.recordContent.removeAllChildren();
        this._gameRecords.splice(0);
        this.recordPanel.active = true;
        //  this.getGameRecord(); 
    }

    onSendRoll() {
        // let t = {}; 
        // t.nJetton = this.gameConfig.nJetton[this.curBetIndex]; 
        // this.SendGameSocketData(GameProtocol.SUB_C_LOTTERY, t); 

        let nJetton = this.gameConfig.nJetton[this.curBetIndex];
        GoldTigerSocketManager.instance.sendGetRoll(nJetton);
    }

    upLeftCount() {
        // this._super(); 
        super.upLeftCount()
        this.startBtn.active = !this.stopAutoBtn.active;
    }

    upFreeCount() {
        let funcNode = this.node.getChildByName("FuncBtnNode");
        let left = funcNode.getChildByName("btn_left");
        left.active = this._nFreeCount > 0;
        left.getChildByName("left").getComponent(Label).string = (this._nFreeCount - 1) + '/' + this._nFreeTotal;
    }

    resetGameView() {
        this.hideResultPanel();
    }

    resetAllBtn() {
        if (this._bAutoGame || this._bSpecialGame) return;
        this.upBtnInteractable(this.startBtn, true);
        this.upBtnInteractable(this.stopBtn, true);
        this.upBtnInteractable(this.autoBtn, true);
        this.upBetAddOrDelState();
        this.showStartLoopAniState(true);
    }

    onGameStart() {
        log("  onGameStart")
        this.upBtnInteractable(this.startBtn, false);
        this.upBtnInteractable(this.addBtn, false);
        this.upBtnInteractable(this.delBtn, false);
        this.upBtnInteractable(this.autoBtn, false);
        this.showStartLoopAniState(false);
    }

    changeBtnState(bEnd: any) {

        this.stopBtn.active = bEnd;
        //  this.startBtn.active = !bEnd; 
        this.startBtn.getComponent(Button).interactable = !bEnd;
        //  this.startBtn.enabled = !bEnd; 
    }

    public playingEffectID = -1
    onStartRoll() {
        if (!this._gameEnd) return;
        if (!this.judgeCannotRollGame()) {
            return;
        }
        // tween(this.node).stop()
        Tween.stopAllByTarget(this.node)
        this.resetGameView();
        if (this.playingEffectID != -1) {
            //  cc.vv.audioMgr.stopSFX(this.playingEffectID); 
            AudioPlay.getInstance().stopEffect()
        }

        this._gameEnd = false;
        this.changeGameState(1);
        this.upLeftCount();
        this.onSendRoll();
        this.showCenterNormal();
        this.onGameStart();
        this.rollPanel.startRollActions();
        this.showSlotBgStartAni();
        this.hideNormalWin();
        this.stopBackMusicTimes = 0;
    }


    showGameEnd() {
        log(" showGameEnd ")
        this._gameEnd = true;
        this.changeGameState(2);
        this.stopBackMusicTimes = 5;
        if (this._bFreeState == 1) {
        } else if (this._bFreeEnd) {
        } else if (this.winAniIdx < 0) {
            if (this.gameEndData.m_lottery_size > 0)
                this.delayStartNextRoll(0.5);
            else
                this.delayStartNextRoll(0.5);
        }
    }

    onClickSkip() {
        this.playButtonEffect();
        let scoreNode = this.resultNode.getChildByName("mask").getChildByName("scoreNode");
        this.skipScoreAdd(scoreNode.getChildByName("score").getComponent(Label), scoreNode.getChildByName("score2").getComponent(Label))
    }

    onClickQuick(event: any) {
        log(" onClickQuick")
        this.playButtonEffect();
        let tg = event.target
        this.onChangeQuick(!this.getQuickState())

        tg.getChildByName("bg").active = !this.getQuickState();
        tg.getChildByName("Background").active = this.getQuickState();
        // this.onChangeQuick(!event.target.getComponent(Toggle).isChecked); 
        log("[onClickQuick] this.getQuickState()", this.getQuickState())
    }

    onCancelAutoRoll() {
        //this._super(); 
        super.onCancelAutoRoll();
        this.startBtn.active = true;
    }

    onStartAutoRoll(autoC: any) {
        // this._super(autoC); 
        super.onStartAutoRoll(autoC)
        this.startBtn.active = !this.stopAutoBtn.active;
    }

    showItemTimesDetail(isShow: any) {
        this.rollPanel.showItemTimesDetail(isShow);
    }
    public isPlayingScoreAddAni = false;
    showResultPanel() {
        this.playEffect("bgm_bigwin_main", true);
        this.playEffect("bgm_bigwin_firework", false);
        this.playEffect("bgm_bigwin_coins", false);
        this.changeGameState(3);
        this.resultNode.active = true;
        let node = this.resultNode.getChildByName("mask");
        let goldNode = node.getChildByName("goldani");
        let ssNode = node.getChildByName("scoreNode");
        let sNode = ssNode.getChildByName("score");
        let sNode2 = ssNode.getChildByName("score2");
        let sLabel = sNode.getComponent(Label);
        let sLabel2 = sNode2.getComponent(Label);
        let aniNode1 = node.getChildByName("wani");
        aniNode1.active = true;
        goldNode.active = true;
        ssNode.getComponent(UIOpacity).opacity = 0;
        ssNode.active = false;
        let anii = aniNode1.getComponent(sp.Skeleton);
        anii.skeletonData = this.winSpineData[0];
        if (this.winAniIdx > 0) {
            let gAni = goldNode.getComponent(sp.Skeleton);
            gAni.clearTracks();
            gAni.setAnimation(0, 'a' + (this.winAniIdx > 3 ? 3 : this.winAniIdx), true);
        } else {
            goldNode.active = false;
        }
        anii.clearTracks();
        if (this.winAniIdx == 0) {
            anii.setAnimation(0, "animation_bw", false);
        } else if (this.winAniIdx == 1) {
            anii.setAnimation(0, "animation_mw", false);
        } else if (this.winAniIdx >= 2) {
            anii.setAnimation(0, "animation_smw", false);
        }
        tween(ssNode.getComponent(UIOpacity))
            .delay(0.3)
            .to(0.3, { opacity: 255 })
            .start()
        // this.resultNode.stopAllActions(); 
        // tween(this.resultNode).stop()
        Tween.stopAllByTarget(this.resultNode)
        tween(this.resultNode)
            .delay(0.3)
            .call(() => {
                this.isPlayingScoreAddAni = true;
                ssNode.active = true;
                sLabel.string = '0';
                sLabel2.string = '.00';
                this.playScoreAddAni(sLabel, sLabel2);
            })
            .start()
        this.isInResultPanel = true;
    }

    playScoreAddAni(sLabel: any, sLabel2: any) {
        let start = 0;
        let endScore = Number(GameTool.formatString2Score(this.needPlayinfScore));
        // let add = parseFloat(this.needPlayinfScore/300/50);//this.MAX_LINE 
        let add = (this.needPlayinfScore / 300 / 50);//this.MAX_LINE 
        this.upScoreLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipScoreAdd(sLabel, sLabel2);
            } else {
                sLabel.string = Math.floor(start);
                // sLabel2.string = ((parseFloat(start - Math.floor(start)).toFixed(2)).toString()).slice(1); 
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
        //  sLabel2.string = ((parseFloat(score - Math.floor(score)).toFixed(2)).toString()).slice(1); 
        sLabel2.string = (((score - Math.floor(score)).toFixed(2)).toString()).slice(1);
        this.isPlayingScoreAddAni = false;
        this.onClickResultMask();
    }

    hideResultPanel() {
        this.resultNode.active = false;
        this.isClickResultMask = false;
        this.isInResultPanel = false;
        this.delayStartNextRoll(0.5);
    }

    onClickResultMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkip();
        } else {
            if (this.isClickResultMask) return;
            this.isClickResultMask = true;
            this.stopEffect("bgm_bigwin_main", true);
            this.playEffect("bgm_bigwin_end", false);
            let node = this.resultNode.getChildByName("mask");
            let ssNode = node.getChildByName("scoreNode");
            ssNode.active = true;
            log("onClickResultMask this.isClickResultMask = " + this.isClickResultMask);
            //  node.stopAllActions(); 
            Tween.stopAllByTarget(node)
            tween(node)
                .call(() => {
                    tween(ssNode)
                        .delay(this.winAniIdx)
                        .sequence(
                            tween().to(0.25, { scale: v3(1.2, 1.2, 1.2) }),
                            tween().to(0.25, { scale: v3(1.0, 1.0, 1.0) }),
                        )
                        .repeat(3)
                        .start();
                })
                .delay(1.5 + this.winAniIdx)
                .to(0.1, { scale: v3(1.2, 1.2, 1.2) })
                .to(0.2, { scale: v3(0, 0, 0) })
                .call(() => {
                    node.scale = v3(1, 1, 1);
                    this.hideResultPanel();
                    if (this.isBonus) {
                        this.rollPanel.showExitScatter();
                    }
                    this.showNormalWin(this.winAniIdx);
                })
                .start()
        }
    }

    showNormalWin(level: any) {
        if (level == 0) {
            if (this.winAniIdx < 0 && !this.isBonus) {
                if (this.gameEndData.m_line_count > 1) {
                    this.playEffect("yeah");
                    this.rollPanel.showTigerAniByState(GoldTigerGameProtocol.STATE_NORMAL_WIN2);
                } else {
                    this.playEffect("nice");
                    this.rollPanel.showTigerAniByState(GoldTigerGameProtocol.STATE_NORMAL_WIN1);
                }
            }
        }
        else if (level == 1) {
            this.playEffect("normalWinAppear");
        } else {
        }
        let winScoreAni = this.winScoreNode.getChildByName("winScoreBgAni");
        let winScoreLabelNode = this.winScoreNode.getChildByName("winScoreNode");
        winScoreAni.active = true;
        winScoreLabelNode.active = true;
        winScoreLabelNode.getChildByName("score").getComponent(Label).string = GameTool.formatString2Score(this.gameEndData.m_lottery_size);
        winScoreAni.getComponent(sp.Skeleton).setAnimation(0, GoldTigerGameProtocol.RESULT_SPINE_NAME[level ?? 0], false);
        winScoreAni.getComponent(sp.Skeleton).setCompleteListener((event) => {
            winScoreAni.getComponent(sp.Skeleton).setCompleteListener(null)
            let animName = event.animation.name;
            log("event.animation.name = " + event.animation.name);
            if (animName == GoldTigerGameProtocol.RESULT_SPINE_NAME[level ?? 0]) {
                winScoreAni.active = false;
                winScoreLabelNode.active = false;
            }
        });
        tween(winScoreLabelNode)
            .to(0.2, { scale: v3(1.2, 1.2, 1.2) })
            .to(0.2, { scale: v3(1.0, 1.0, 1.0) })
            .start();
    }

    hideNormalWin() {
        let winScoreAni = this.winScoreNode.getChildByName("winScoreBgAni");
        let winScoreLabelNode = this.winScoreNode.getChildByName("winScoreNode");
        winScoreAni.active = false;
        winScoreLabelNode.active = false;
    }

    public winAniIdx = 0
    showGameWinScore() {
        this.winAniIdx = -1;
        this.allWinScore += this.gameEndData.m_lottery_size;
        this.needPlayinfScore = this.gameEndData.m_lottery_size;
        let score = this.gameEndData.m_lottery_size;
        let timers = Math.floor(score * this.MAX_LINE / this.gameConfig.nJetton[this.curBetIndex]);
        this._currentScore = this._lastScore;
        this.upPlayerScore(this._currentScore);
        if (score <= 0) {
            return;
        }
        this.playSoundByTimes(timers);
        this.winScore.string = GlobalUserItem.getCurrentTagStr() + GameTool.formatString2Score(this.allWinScore);
        if (this.winAniIdx >= 0) {
            this.showResultPanel();
        } else {
            if (this.isBonus) {
                this.rollPanel.showExitScatter();
            }
            this.showNormalWin(0);
        }
    }

    changeGameWinScore(winScore: any) {
        if (!winScore) return;
        this.winScore.string = GlobalUserItem.getCurrentTagStr() + GameTool.formatString2Score(winScore);
    }

    delayStartNextRoll(delayTime: any) {
        if (!this._bSpecialGame) {
            this._nFreeTotal = 0;
        }
        this.rollNode.active = true;
        //this._super(delayTime); 
        super.delayStartNextRoll(delayTime);

    }

    onClickSkipFreeWin() {
    }

    onClickFreeWinStart() {
    }

    addOneRecord(info: any) {
        let item = instantiate(this.recordClone);
        item.getChildByName("time").getComponent(Label).string = GameTool.formatDate(new Date(info.nTime * 1000));
        item.getChildByName("bet").getComponent(Label).string = GameTool.formatString2Score(info.nBet);
        let win = info.nBet + info.nWinLost;
        let col = new Color(232, 232, 232);
        if (win > 0) {
            col = new Color(248, 201, 39);
        }
        item.getChildByName("win").getComponent(UIRenderer).color = col;
        item.getChildByName("win").getComponent(Label).string = GameTool.formatString2Score(win);
        item.active = true;
        item.parent = this.recordContent;
    }

    showRecordsPanel() {
        this.recordContent.removeAllChildren();
        for (let i = 0; i < this._gameRecords.length; ++i) {
            let info = this._gameRecords[i];
            let item = instantiate(this.recordClone);
            item.getChildByName("time").getComponent(Label).string = GameTool.formatDate(new Date(info.nTime * 1000));
            item.getChildByName("bet").getComponent(Label).string = GameTool.formatString2Score(info.nBet);
            let win = info.nBet + info.nWinLost;
            let col = new Color(232, 232, 232);
            if (win > 0) {
                col = new Color(248, 201, 39);
            }
            item.getChildByName("win").getComponent(UIRenderer).color = col;
            item.getChildByName("win").getComponent(Label).string = GameTool.formatString2Score(win);
            item.active = true;
            item.parent = this.recordContent;
        }
        this.recordPanel.active = true;
    }

    onClickSet() {
        this.playButtonEffect();
        this.setPanel.active = true;
        this.changeAudioBtnState();
    }

    showCenterNormal() {
        if (this._bSpecialGame) return;
        this.winScore.string = GlobalUserItem.getCurrentTagStr()+'0';
    }
    public _ruleNode: Node = null;
    onClickRule() {
        this.playButtonEffect();
        this._ruleNode = instantiate(this.ruleNode);
        this._ruleNode.parent = this.node;
        this._ruleNode.getComponent(GoldTigerRule).show();
    }

    onClickPayTable() {
        this._ruleNode = instantiate(this.ruleNode);
        this._ruleNode.parent = this.node;
        this._ruleNode.getComponent(GoldTigerRule).show(true);
    }

    onClickMenu() {
        this.showStartAni();
        // this.playButtonEffect(); 
        // UIHelper.loadRes('GamePrefabs/Public/GameMenu', cc.Prefab, (prefab)=>{ 
        // if (!this._menuNode) { 
        // this._menuNode = cc.instantiate(prefab); 
        // this._menuNode.parent = this.node; 
        // } 
        // this._menuNode.getComponent("GameMenu").show(); 
        // }) 
    }
    // getButtonIsEffect(node:Node){
    //     if(node && node.getComponent(Button)){
    //         return node.getComponent(Button).interactable;
    //     }
    //     return true;
    // }


    playSoundByTimes(_times: any) {
        if (_times <= 0 && this.gameEndData.m_lottery_size <= 0) return;
        let id = 0;
        if (_times > this.MAX_LINE * 20) {
            id = 5;
            this.winAniIdx = 2;
        } else if (_times > this.MAX_LINE * 10) {
            id = 4;
            this.winAniIdx = 1;
        } else if (_times > this.MAX_LINE * 5) {
            id = 3;
            this.winAniIdx = 0;
        } else if (_times > this.MAX_LINE) {
            id = 2;
            this.winAniIdx = -1;
        }
    }

    playEffectByID(id: any) {
        let audioC = this.audioArr[id];
        if (audioC) {
            // this.playingEffectID = vv.audioMgr.playEffectByAudioClip(audioC); 
            AudioPlay.getInstance().playEffect1(audioC);
            this.playingEffectID = 1;
        }
    }

    playButtonEffect() {
        this.playEffect("menu_icon_press");
    }

    upPlayerScore(score: any) {
        // cc.vv.globalUserInfo.setUserScore(score); 
        //  this.playerScore.string = GameTool.formatString2Score(score); 

        this.playerScore.string = GameTool.formatString2Score(Math.ceil(score * 100));
    }

    getSocreNodeWorldPos() {
        let scoreNode = this.node.getChildByName("Bg").getChildByName("bj_laba_b02").getChildByName("scoreBg1");
        var worldPos = v3(this.node.getChildByName("Bg").getChildByName("bj_laba_b02").getComponent(UITransform).convertToWorldSpaceAR(scoreNode.position));
        //var nodePos = this.rollNode.getComponent(UITransform).convertToNodeSpaceAR(worldPos); 
        var nodePos = v3(this.rollNode.getComponent(UITransform).convertToNodeSpaceAR(worldPos));
        return nodePos;
    }

    update(dt: any) {
        if (this.stopBackMusicTimes > 0) {
            this.stopBackMusicTimes -= dt;
            if (this.stopBackMusicTimes <= 0) {
                if (this.startBtn.active) {
                    this.btnStartLoopAni1.node.active = true;
                    this.btnStartLoopAni1.clearTracks();
                    this.btnStartLoopAni1.setAnimation(0, "anniu_yuan_shangglow", false);
                    this.btnStartLoopAni1.setCompleteListener((event) => {
                        this.btnStartLoopAni1.setCompleteListener(null)
                        if (event.animation.name == "anniu_yuan_shangglow") {
                            this.btnStartLoopAni1.node.active = false;
                        }
                    });
                }
                this.rollPanel.showTigerAniByState(Math.floor(Math.random() * 2) == 1 ? GoldTigerGameProtocol.STATE_TURN_CARD : GoldTigerGameProtocol.STATE_DA_HA_QIE);
                //this.rollPanel.showTigerAniByState(Math.floor(Math.random()*2) == 1 ? GoldTigerGameProtocol.STATE_TURN_CARD : GoldTigerGameProtocol.STATE_DA_HA_QIE); 
                this.stopBackMusicTimes = 10;
            }
        }
        if (this.showHintTextTime > 0) {
            this.showHintTextTime -= dt;
            if (this.showHintTextTime <= 0) {
                this.showHintTextIndex++;
                if (this.showHintTextIndex > 2) this.showHintTextIndex = 0;
                let normalNode = this.spriteLabelNode.getChildByName("normalNode");
                let labelNode = normalNode.getChildByName("spriteLabel");
                labelNode.getComponent(Sprite).spriteFrame = this.hintTextSpriteFrame.getSpriteFrame("info_main" + (this.showHintTextIndex + 1));
                labelNode.getPosition().x = this.showHintTextIndex == 1 ? -labelNode.getComponent(UITransform).width / 2 : -normalNode.getComponent(UITransform).width / 2;
                if (labelNode.getComponent(UITransform).width > normalNode.getComponent(UITransform).width) {
                    if (this.showHintTextIndex != 1) {
                        // labelNode.stopAllActions(); 
                        // tween(labelNode).stop()
                        Tween.stopAllByTarget(labelNode)
                        tween(labelNode)
                            .delay(1.8)
                            // .by(6.0, { x: -labelNode.width })
                            .by(6.0, { position: v3(labelNode.getComponent(UITransform).width * -1, labelNode.position.y) })
                            .start();
                    }
                }
                this.showHintTextTime = 8;
            }
        }

        if (GlobalUserItem.nSound != this.bgmVolume) {
            this.bgmVolume = GlobalUserItem.nSound;

            this.setBGMVolume(this.bgmVolume);
        }
        // if (cc.vv.audioMgr.bgmVolume != this.bgmVolume) 
        // { 
        //     this.bgmVolume = cc.vv.audioMgr.bgmVolume; 
        //     if (cc.vv.audioMgr.bgmVolume > 0) { 
        //         cc.vv.audioMgr.setBGMVolume(this.bgmVolume > 0 ? 0.5 : 0, false, false); 
        //     } else { 
        //         cc.vv.audioMgr.setBGMVolume(0, false, false); 
        //     } 
        //     this.setBGMVolume(this.bgmVolume); 
        // }  
        // if (cc.vv.audioMgr.sfxVolume != this.sfxVolume) { 
        //     this.sfxVolume = cc.vv.audioMgr.sfxVolume; 
        //     cc.vv.audioMgr.setSFXVolume(this.sfxVolume); 
        //     this.setEffectsVolume(this.bgmVolume); 
        // } 
    }

    setWheelRuning(isWheelRuning: any) {
        this.isWheelRuning = isWheelRuning;
    }

    playBGM(effName: any, isLoop: any, volume: any = 1) {
        // var path = "audio/" + effName; 
        // let self = this; 
        // UIHelper.loadRes(path, AudioClip, function(res){ 
        //     var audioId = audioEngine.playMusic(res, isLoop); 
        //     self.setBGMVolume(self.bgmVolume > 0 ? 0.5 : self.bgmVolume); 
        //     GameProtocol.BGMIDS = audioId; 
        // }); 
        AudioPlay.getInstance().playMusic(`audio/${effName}`, GOLD_TIGER_BD_NAME)

        this.setBGMVolume(this.bgmVolume > 0 ? 0.5 : this.bgmVolume);
    }

    stopBGM() {
        // if (!GameProtocol.BGMIDS) 
        //     return; 
        // if(GameProtocol.BGMIDS >= 0) { 
        //     //cc.audioEngine.stopMusic(); 
        //     AudioPlay.getInstance().stopMusic()
        //     GameProtocol.BGMIDS = undefined; 
        //     this._musicFile = ''; 
        // } 
        AudioPlay.getInstance().stopMusic();
    }

    setBGMVolume(v: any) {
        this.bgmVolume = v > 0 ? 0.5 : 0;
        // cc.audioEngine.setMusicVolume(this.bgmVolume); 
        AudioPlay.getInstance().setEffectsVolume(this.bgmVolume)
    }

    playEffect(effName: any, isLoop: any = false, volume: any = 1, needStop: boolean = false) {
        // if(needStop) {
        //    // cc.vv.audioMgr.stopAllEffects(); 
        //     AudioPlay.getInstance().stopEffect()
        // }
        // AudioPlay.getInstance().playEffect(`audio/${effName}`, false, GOLDTIGER_BUNDLE_NAME);

        // let self = this; 
        // var path = "audio/" + effName; 
        // UIHelper.loadRes(path, AudioClip, function(res){ 
        //     volume = volume ? volume : self.sfxVolume; 
        //     var audioId = audioEngine.playEffect(res, isLoop); 
        //     audioEngine.setVolume(audioId, self.sfxVolume > 0 ? volume : self.sfxVolume); 
        //     log("playEffect effName = " + effName + ", volume = " + volume + ", audioId = " + audioId); 
        //     GameProtocol.SOUNDIDS.set(effName, audioId); 
        // }); 
        AudioPlay.getInstance().playEffect(`audio/${effName}`, isLoop, GOLD_TIGER_BD_NAME)
        AudioPlay.getInstance().setEffectsVolume(volume)
    }

    stopEffect(effName: any, isstop: boolean = false) {
        log("[stopEffect] effName", effName)
        AudioPlay.getInstance().stopEffect()
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        //     return; 
        // if(GameProtocol.SOUNDIDS.get(effName) >= 0) { 
        //     cc.audioEngine.stopEffect(GameProtocol.SOUNDIDS.get(effName)); 
        //     GameProtocol.SOUNDIDS.set(effName, undefined); 
        // } 
    }

    pauseEffect(effName: any) {
        AudioPlay.getInstance().pauseMusic()
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        //     return; 
        // if(GameProtocol.SOUNDIDS.get(effName) >= 0){ 
        //     cc.audioEngine.pause(GameProtocol.SOUNDIDS.get(effName));           
        // } 
    }

    resumeEffect(effName: any) {
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        //     return; 
        // if(GameProtocol.SOUNDIDS.has(effName) >= 0){ 
        //     cc.audioEngine.resume(GameProtocol.SOUNDIDS.get(effName));           
        // } 
        AudioPlay.getInstance().resumeMusic()
    }

    isPlaying(effName: any) {
        log("[isPlaying]")
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        //     return; 
        // Global.print("GameProtocol.SOUNDIDS.get(effName) = " + GameProtocol.SOUNDIDS.get(effName) + ", cc.audioEngine.getState(GameProtocol.SOUNDIDS.get(effName)) = " + 
        // cc.audioEngine.getState(GameProtocol.SOUNDIDS.get(effName)) + ", cc.audioEngine.AudioState.PLAYING = " + cc.audioEngine.AudioState.PLAYING); 
        // return cc.audioEngine.getState(GameProtocol.SOUNDIDS.get(effName)) == cc.audioEngine.AudioState.PLAYING; 
    }

    setEffectsVolume(volume: any) {
        log("[setEffectsVolume] volume", volume)
        this.sfxVolume = volume;
        // cc.audioEngine.setEffectsVolume(volume); 
        AudioPlay.getInstance().setEffectsVolume(volume)
    }

    onBtnGetRank() {
        log("[onBtnGetRank] todo")
        // Global.showSubgameRank(this,1); 
    }
    judgeCannotRollGame() {
        if (!this.bets || !this.gameConfig || !this.gameConfig.nJetton || this.curBetIndex == null) {
            return false;
        }
        if (this._nFreeCount > 0) {
            return true;
        }
        let currentBet = GameTool.formatString2Score((this.bets[this.curBetIndex]))
        log("[judgeCannotRollGame] this._lastScore", this._lastScore)
        log("[judgeCannotRollGame] parseFloat(this.bets[this.curBetIndex]", currentBet)
        if (this._lastScore < parseFloat(currentBet)) {
            // this.showLowLackMoney();
            log("[judgeCannotRollGame] jump shop")

            GoldTigerEventManager.instance.postMsg("GOLDTIGER_SHOW_SHOP")
            this.onClickStopAuto({ target: this.stopAutoBtn })
            return false;
        }

        this._currentScore = parseFloat((this._lastScore - parseFloat(currentBet)).toFixed(2));
        this.upPlayerScore(this._currentScore);
        return true;
    }
}
