import { _decorator, Node, sp, Label, AudioClip, Prefab, SpriteAtlas, log, Tween, Animation, tween, UIOpacity, v3, Button, Sprite, TweenAction, TweenSystem, instantiate } from 'cc';
import { LBGameBase } from '../../Hall/script/Game/LB/LBGameBase';
import { AztecRollPanel } from './AztecRollPanel';
import { AZTEC_BUNDLE_NAME, CMD_S_User_Rechange_Success,AZTEC_EVENT_CONFIG, AztecGameProtocol } from './AztecGameProtocol';
import { AztecBonusPanel } from './AztecBonusPanel';
import GameTool from '../../../Script/Game/GameTool';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { AztecSocketManager } from './manager/AztecSocketManager';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { AztecEventManager } from './manager/AztecEventManager';
import { UIOPACITY } from '../../../../extensions/plugin-import-2x/creator/components/UIOpacity';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { AztecRule } from './AztecRule';
import { GameMenu } from '../../Hall/prefabs/game/GameMenu';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import SceneManager from '../../../Script/Model/SceneManager';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
const { ccclass, menu, property } = _decorator;
const ShowNextJackpotTime = 10;

const openTest = false;

@ccclass('AztecGameSence')
@menu('Game/Aztec/GameSence')
export class AztecGameSence extends LBGameBase {
    @property(Node)
    public freeLeftNode: Node = null;
    @property([sp.SkeletonData])
    public winSpineData: Array<sp.SkeletonData> = [];
    @property(Label)
    public winScore: Label = null;
    @property([AudioClip])
    public audioArr: Array<AudioClip> = [];
    @property(AudioClip)
    public freeWinAudio: AudioClip = null;
    @property(Prefab)
    public ruleNode: Prefab = null;
    @property(Label)
    public singleBetScore: Label = null;
    @property(Label)
    public allBetScore: Label = null;
    @property(Node)
    public buyFreeNode: Node = null;
    @property(Node)
    public buyFreeBtn: Node = null;
    @property(Node)
    public autoBtn: Node = null;
    @property(SpriteAtlas)
    public mainSpriteFrame: SpriteAtlas = null;
    @property(SpriteAtlas)
    public reusltTitleSpriteFrame1: SpriteAtlas = null;
    @property(SpriteAtlas)
    public reusltTitleSpriteFrame2: SpriteAtlas = null;

    @property(Prefab)
    public m_gameMenu: Prefab = null;

    public rollPanel: AztecRollPanel = null;

    public stopBackMusicTimes = 0;
    public nowPlayBgm = "bgmusic";
    public bBonus = false;
    public bonusNode: Node = null;
    public bonusPanel: AztecBonusPanel = null;
    public funcBtnNode: Node = null;
    public bgmVolume = 0;
    public sfxVolume = 0;
    public isInBuyFreeTime = false;

    onLoad() {
        super.onLoad();
        this.rollPanel = this.rollNode.getComponent(AztecRollPanel);
        this.LG_PATH_SC = "LB-Aztec/";
        this.homeBtn.active = true;
        this.stopBackMusicTimes = 0;
        this.nowPlayBgm = "bgmusic";
        this.bBonus = false;
        this.bonusNode = this.node.getChildByName("bonusNode");
        this.bonusPanel = this.bonusNode.getComponent(AztecBonusPanel);
        this.funcBtnNode = this.node.getChildByName("FuncBtnNode");
        AztecGameProtocol.SOUNDIDS = new Map();
        this.bgmVolume = parseFloat(GameTool.getLocalStorageVaule("bgmVolume", 0.5));
        this.sfxVolume = parseFloat(GameTool.getLocalStorageVaule("sfxVolume", 0.5));
        this.isInBuyFreeTime = false;

        AztecEventManager.instance.registerMsg(AZTEC_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, this.onGameSceneCb, this)
        AztecEventManager.instance.registerMsg(AZTEC_EVENT_CONFIG.EVENT_REBACK_LOTTERY, this.onGameResultCb, this)
        AztecEventManager.instance.registerMsg("RECHARGE_SUCCESS",this.RechangeSuccessCB,this)
    }

    public allWinScore = 0;
    public nowShowIdx = 0;
    public delayNextTime = 0;

    start() {
        // this._super(); 
        super.start();
        // let player = this.getSelfPlayer();
        // if (player)
        //     this._lastScore = player.getUserScore();

        this._lastScore = GlobalUserItem.lUserScore;
        this._currentScore = GlobalUserItem.lUserScore;

        this.upPlayerScore(this._lastScore);
        this.allWinScore = 0;
        this.nowShowIdx = 0;
        this.delayNextTime = ShowNextJackpotTime;
        // this.getJackpotRecord();
        AztecSocketManager.instance.sendJackpotRecord();

        this.playBGM("bgmusic", true, 0.5);
        this.onGameStart();
    }

    addNormalButtonListener() {
        // UIHelper.addButtonListener(this.skipBtn, this.node, "LBGameBase", "onClickSkip"); 
        // UIHelper.addButtonListener(this.quickBtn, this.node, "LBGameBase", "onClickQuick"); 
        // UIHelper.addButtonListener(this.addBtn, this.node, "LBGameBase", "onClickAdd"); 
        // UIHelper.addButtonListener(this.delBtn, this.node, "LBGameBase", "onClickDel"); 
        // UIHelper.addButtonListener(this.maxBtn, this.node, "LBGameBase", "onClickMax"); 
        // UIHelper.addButtonListener(this.stopAutoBtn, this.node, "LBGameBase", "onClickStopAuto"); 
        // UIHelper.addButtonListener(this.homeBtn, this.node, "LBGameBase", "onClickMenu"); 

        this.skipBtn.on(Node.EventType.TOUCH_END, this.onClickSkip, this)
        this.quickBtn.on(Node.EventType.TOUCH_END, this.onClickQuick, this)
        this.addBtn.on(Node.EventType.TOUCH_END, this.onClickAdd, this)
        this.delBtn.on(Node.EventType.TOUCH_END, this.onClickDel, this)
        this.maxBtn.on(Node.EventType.TOUCH_END, this.onClickMax, this)
        this.stopAutoBtn.on(Node.EventType.TOUCH_END, this.onClickStopAuto, this)
        this.homeBtn.on(Node.EventType.TOUCH_END, this.onClickMenu, this)

        for (let i = 1; i < 6; ++i) {
            let btn = this.autoSelectNode.getChildByName("auto" + i);
            if (btn) {
                btn["autoIndex"] = i - 1;
                btn.on(Node.EventType.TOUCH_END, this.onClickAuto, this)
            }
        }
    }

    public clickSuccess = false;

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
            if (!this._bAutoGame && !this._bSpecialGame && this._gameEnd && !this.rollPanel.isInRespellingState())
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

    addSetBtnListener() {
    }

    getRandomValue(i: any = 0) {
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

    onClickTest() {
        log("[onClickTest]")
        // this.testMode = true; 
        // this.testResult = [ 
        // {"m_chair_id":0,"m_chip_size":50,"m_desk_data":[[3,10,13,11,12],[12,9,1,12,0],[1,11,1,11,2]],"m_is_berserk":0,"m_berserk_data1":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_berserk_data2":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":3,"m_line_id":[2,6,38,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[4,4,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[10,10,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_kongming":1,"m_ruyi":0,"m_lottery_size":25,"m_deposit_lotttery":0,"lCurScore":15540618,"cbFreeTime":5,"cbFreeAdd":5}, 
        // {"m_chair_id":0,"m_chip_size":0,"m_desk_data":[[0,5,11,11,10],[5,8,3,5,0],[0,12,11,0,2]],"m_is_berserk":0,"m_berserk_data1":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_berserk_data2":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":4,"m_line_id":[8,15,33,43,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[4,4,4,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[5,5,5,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[30,30,30,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_kongming":0,"m_ruyi":0,"m_lottery_size":120,"m_deposit_lotttery":0,"lCurScore":15540726,"cbFreeTime":4,"cbFreeAdd":0}, 
        // {"m_chair_id":0,"m_chip_size":0,"m_desk_data":[[1,5,5,2,0],[1,8,11,6,8],[7,11,11,0,11]],"m_is_berserk":0,"m_berserk_data1":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_berserk_data2":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":9,"m_line_id":[2,6,12,16,17,26,27,38,44,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[7,7,1,1,1,1,1,7,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[15,15,5,5,5,5,5,15,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_kongming":0,"m_ruyi":0,"m_lottery_size":75,"m_deposit_lotttery":0,"lCurScore":15540794,"cbFreeTime":3,"cbFreeAdd":0}, 
        // {"m_chair_id":0,"m_chip_size":0,"m_desk_data":[[1,11,0,2,9],[6,11,10,0,4],[5,12,11,2,0]],"m_is_berserk":0,"m_berserk_data1":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_berserk_data2":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":13,"m_line_id":[3,8,10,19,22,24,30,32,33,36,42,46,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[3,3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[1,6,5,1,6,5,1,5,6,1,1,6,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[5,15,15,5,15,15,5,15,15,5,5,15,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_kongming":0,"m_ruyi":0,"m_lottery_size":135,"m_deposit_lotttery":0,"lCurScore":15540812,"cbFreeTime":2,"cbFreeAdd":0}, 
        // {"m_chair_id":0,"m_chip_size":0,"m_desk_data":[[2,11,1,2,13],[13,13,13,11,4],[8,3,8,4,0]],"m_is_berserk":0,"m_berserk_data1":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_berserk_data2":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":1,"m_line_id":[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[13,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_kongming":0,"m_ruyi":1,"m_lottery_size":0,"m_deposit_lotttery":250,"lCurScore":15540812,"cbFreeTime":1,"cbFreeAdd":0}, 
        // {"m_chair_id":0,"m_chip_size":0,"m_desk_data":[[3,11,11,1,4],[12,11,1,10,1],[10,12,11,1,6]],"m_is_berserk":0,"m_berserk_data1":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_berserk_data2":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":9,"m_line_id":[0,3,9,19,30,31,36,42,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[3,3,3,3,3,3,3,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[10,10,10,10,10,10,10,10,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_kongming":0,"m_ruyi":0,"m_lottery_size":90,"m_deposit_lotttery":0,"lCurScore":15540893,"cbFreeTime":0,"cbFreeAdd":0}, 
        // ] 
        // this._sunGameInfo = {"cbSunData":[[[10,10,10,10,10],[10,6,11,11,10],[2,1,1,11,0]],[[10,10,10,10,10],[10,11,11,1,10],[7,2,0,11,1]],[[10,10,10,10,10],[10,13,0,0,10],[10,11,11,2,6]],[[10,10,10,10,10],[10,7,3,1,10],[10,7,11,2,9]],[[10,10,10,10,10],[10,11,10,9,10],[10,11,11,7,3]],[[10,10,10,10,10],[10,7,10,11,10],[10,11,11,6,8]],[[10,10,10,10,10],[10,1,10,12,10],[10,7,13,2,3]],[[10,10,10,10,10],[10,9,10,1,10],[10,10,8,10,9]],[[10,10,10,10,10],[10,4,10,0,10],[10,10,11,10,2]],[[10,10,10,10,10],[10,12,10,12,10],[10,10,11,10,10]],[[10,10,10,10,10],[10,11,10,11,10],[10,10,7,10,10]],[[10,10,10,10,10],[10,11,10,2,10],[10,10,11,10,10]],[[10,10,10,10,10],[10,11,10,1,10],[10,10,11,10,10]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]],"wSunIconMulti":[[100,200,100,500,100],[50,0,100,0,200],[200,200,0,50,200]],"cbSunIconCount":12,"cbSunDataCount":13,"cbLeftCount":[3,3,2,3,2,3,2,1,3,2,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"nTotaltimes":2000}; 
        // this.testIdx = 0; 
        let ret1 = { "m_chair_id": 0, "m_chip_size": 50, "m_desk_data": [[3, 2, 5, 0, 1], [5, 0, 5, 0, 0], [3, 3, 4, 4, 0]], "m_desk_mask_data": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_mask_change_item_type": -1, "m_desk_wild_data": [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], "m_line_count": 0, "m_line_id": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_size": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_icon": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_line_times": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "m_lottery_size": 0, "lCurScore": 9154806, "m_kongming": 0, "cbFreeTime": 0, "cbFreeAdd": 0, "m_isBonus": 0, "m_bonusType": -1, "m_bonus_num": 0, "m_bonusAddNum": 0, "m_bonus_level": 0, "m_isSmallFree": 0, "m_smallFreeNum": 0 }

        let ret2 = {"m_chair_id":0,"m_chip_size":50,"m_desk_data":[[10,10,10,2,0],[0,2,2,9,1],[4,1,2,1,3]],"m_desk_mask_data":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_mask_change_item_type":-1,"m_desk_wild_data":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"m_line_count":0,"m_line_id":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_size":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_icon":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_line_times":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_lottery_size":0,"lCurScore":72361.24,"m_kongming":0,"cbFreeTime":0,"cbFreeAdd":0,"m_isBonus":1,"m_bonusType":-1,"m_bonus_num":3,"m_bonusAddNum":0,"m_bonus_level":0,"m_isSmallFree":0,"m_smallFreeNum":0}

        let rEvent = new MyEvent("")
        rEvent.detail = ret2;
        // this.onGameResultCb(rEvent);

        this.showBonusPanel(ret2)


    }

    refrushBet(unEnabled: any = false) {
        this.upBetAddOrDelState(unEnabled);
        let bet = this.bets[this.curBetIndex];
        log("[refrushBet] bet", bet)
        log("[refrushBet] bet / this.MAX_LINE", bet / this.MAX_LINE)

        this.singleBetScore.string = GameTool.formatString2Score(bet / this.MAX_LINE)
        this.allBetScore.string = GameTool.formatString2Score(bet);
    }

    public bonusCount = 0;
    public bSmallFree = false;

    onGameSceneCb(event: MyEvent) {
        this.gameConfig = event.detail;
        log("[onGameSceneCb] gameConfig", JSON.stringify(this.gameConfig));
        this.curBetIndex = 0;
        this.bets = this.gameConfig.nJetton;
        this.winScore.node.active = false;
        if (this.gameConfig.m_mianfei_num > 0) {
            this.rollPanel.setScatterInfo(this.gameConfig);
            this._nFreeCount = this.gameConfig.m_mianfei_num;
            this._bSpecialGame = true;
            this.winScore.node.active = true;
            this.allWinScore = this.gameConfig.m_mianfei_prize;
            this.winScore.string = GameTool.formatString2Score(this.allWinScore);
            for (let i = 0; i < this.gameConfig.nJetton.length; i++) {
                if (this.gameConfig.m_mianfei_chip_size == this.gameConfig.nJetton[i]) {
                    this.curBetIndex = i;
                    break;
                }
            }
            this.refrushBet(true);
            this.delayStartNextRoll(1);
        } else if (this.gameConfig.m_bonus_num > 0) {
            this.bonusCount = this.gameConfig.m_bonus_num;
            this.bBonus = true;
            this.allWinScore = this.gameConfig.m_bonus_prize;
            for (let i = 0; i < this.gameConfig.nJetton.length; i++) {
                if (this.gameConfig.m_bonus_chip_size == this.gameConfig.nJetton[i]) {
                    this.curBetIndex = i;
                    break;
                }
            }
            this.refrushBet(true);
            this.showBonusPanel(this.gameConfig);
        } else if (this.gameConfig.m_smallFree_num > 0) {
            this.bSmallFree = true;
            this.bInSmallFree = true;
            this.allWinScore = this.gameConfig.m_smallFree_prize;
            this.winScore.string = GameTool.formatString2Score(this.allWinScore);
            for (let i = 0; i < this.gameConfig.nJetton.length; i++) {
                if (this.gameConfig.m_smallFree_chip_size == this.gameConfig.nJetton[i]) {
                    this.curBetIndex = i;
                    break;
                }
            }
            for (let i = 0; i < AztecGameProtocol.MAX_ROW_NUM; ++i) {
                for (let j = 0; j < AztecGameProtocol.MAX_COL_NUM; ++j) {
                    if (this.gameConfig.m_desk_wild_data[i][j] > 0) {
                        this.rollPanel.resultItem[j][5 - i].setValue(AztecGameProtocol.WILD_ICON, this.rollPanel.itemSpines, false);
                    }
                }
            }
            this.refrushBet(true);
            this.rollPanel.setSmallFreeData(this.gameConfig);
            this.showSmallFreePanel();
        } else {
            this.refrushBet();
            this.resetAllBtn();
        }
        this.rollPanel.resetView();
    }

    onEventSceneMessage(gameStatus: any, lookonUser: any, data: any) {
        // Global.print("GameSence onEventSceneMessage 场景消息  "); 
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // this.gameConfig = AnalyzeXieYi.analyze_GameConfig(dataView); 
        // Global.print(this.gameConfig); 
        // this.curBetIndex = 0; 
        // this.bets = this.gameConfig.nJetton; 
        // this.winScore.node.active = false; 
        // if (this.gameConfig.m_mianfei_num > 0) { 
        // this.rollPanel.setScatterInfo(this.gameConfig); 
        // this._nFreeCount = this.gameConfig.m_mianfei_num; 
        // this._bSpecialGame = true; 
        // this.winScore.node.active = true; 
        // this.allWinScore = this.gameConfig.m_mianfei_prize; 
        // this.winScore.string = Global.formatString2Score(this.allWinScore); 
        // for (let i = 0; i < this.gameConfig.nJetton.length; i++) { 
        // if (this.gameConfig.m_mianfei_chip_size == this.gameConfig.nJetton[i]) { 
        // this.curBetIndex = i; 
        // break; 
        // } 
        // } 
        // this.refrushBet(true); 
        // this.delayStartNextRoll(1); 
        // } else if (this.gameConfig.m_bonus_num > 0) { 
        // this.bonusCount = this.gameConfig.m_bonus_num; 
        // this.bBonus = true; 
        // this.allWinScore = this.gameConfig.m_bonus_prize; 
        // for (let i = 0; i < this.gameConfig.nJetton.length; i++) { 
        // if (this.gameConfig.m_bonus_chip_size == this.gameConfig.nJetton[i]) { 
        // this.curBetIndex = i; 
        // break; 
        // } 
        // } 
        // this.refrushBet(true); 
        // this.showBonusPanel(this.gameConfig); 
        // } else if (this.gameConfig.m_smallFree_num > 0) { 
        // this.bSmallFree = true; 
        // this.bInSmallFree = true; 
        // this.allWinScore = this.gameConfig.m_smallFree_prize; 
        // this.winScore.string = Global.formatString2Score(this.allWinScore); 
        // for (let i = 0; i < this.gameConfig.nJetton.length; i++) { 
        // if (this.gameConfig.m_smallFree_chip_size == this.gameConfig.nJetton[i]) { 
        // this.curBetIndex = i; 
        // break; 
        // } 
        // } 
        // for (let i = 0; i < this.MAX_ROW_NUM; ++i) { 
        // for(let j = 0; j < this.MAX_COL_NUM; ++j) { 
        // if (this.gameConfig.m_desk_wild_data[i][j] > 0) { 
        // this.rollPanel.resultItem[j][5 - i].setValue(GameProtocol.WILD_ICON, this.rollPanel.itemSpines, false); 
        // } 
        // } 
        // } 
        // this.refrushBet(true); 
        // this.rollPanel.setSmallFreeData(this.gameConfig); 
        // this.showSmallFreePanel(); 
        // } else { 
        // this.refrushBet(); 
        // this.resetAllBtn(); 
        // } 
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

    showDebugRewardInfo() {
        log("[showDebugRewardInfo]")
        // let count = this.gameEndData.m_line_count; 
        // let lineid = this.gameEndData.m_line_id; 
        // let str = "中奖信息：" + count + "条线["; 
        // for(let i = 0; i < count; ++i) { 
        // str += (lineid[i]+1) + ','; 
        // } 
        // str += ']'; 
        // str += this.gameEndData.m_kongming == 1 ? "\n中免费次数" : ""; 
        // str += '\n 总输赢：'+Global.formatString2Score(this.gameEndData.m_lottery_size); 
        // const infoNode = find("ControlInfo/info", this.node); 
        // infoNode.getChildByName("reward").getComponent(RichText).string = str; 
    }

    onEventGameRecord(data: any) {
    }

    onEventJackpotRecord(data: any) {
    }

    onSocketHorseMessage(data: any) {
    }

    exitGameWhenPlaying() {
        // if(!this._gameEnd || this._nFreeCount > 0) { 
        // topTipMsg.showTopTipMsg("O jogo está em andamento e não pode ser encerrado."); 
        // return; 
        // } 
        // if(vv.config.ReviewApk) { 
        // game.end(); 
        // return; 
        // } 
        // this.goldGameLeave(); 
    }

    getSingleLineBet() {
        return this.gameConfig.nJetton[this.curBetIndex] / this.MAX_LINE;
    }

    getCurBet() {
        return this.gameConfig.nJetton[this.curBetIndex];
    }

    getGameConfig() {
        return this.gameConfig;
    }

    onStopRoll() {
        if (this._gameEnd || this.rollPanel.isInRespellingState()) {
            return;
        }
        this.playEffect("stopbtn");
        this.rollPanel.openPrizes(true, this._bQuickGame);
        this.onGameEnd();
    }

    public bInSmallFree = false;
    public _bFreeEnd = false;
    public _winTimes = 0;

    RechangeSuccessCB(event:MyEvent){
        let ret:CMD_S_User_Rechange_Success = event.detail as CMD_S_User_Rechange_Success;
       // this.onRollEndInfo(ret)
    //    GameDataManager.instance.nCurrMyGold = ret.lScore;
    //    GameEventManager.instance.postMsg(EventConst.UPDATE_GOLD);
        log("AZTK 收到充值成功 消息")
        this._currentScore = ret.lScore
        this.upPlayerScore(this._currentScore);
    }

    onGameResultCb(event: MyEvent) {
        let info = event.detail;
        this.onRollEndInfo(info);
    }

    onRollEndInfo(data: any) {
        log("[onRollEndInfo]", JSON.stringify(data));
        if (this.rollPanel.isStartScroll()) {//!this._bQuickGame 
            this.changeBtnState(true);
        }
        this.gameEndData = data;
        if (this._nFreeCount > 0) {
            this.upFreeCount();
        } else {
            if (!this.bInSmallFree && data.m_bonusType < 0 && !this.bBonus) {
                this._nFreeTotal = 0;
                this.allWinScore = 0;
            }
        }
        let endSp = data.cbFreeTime > 0;
        this._bFreeEnd = false;
        this.bBonus = data.m_isBonus == 1;
        if (this._bSpecialGame || endSp) {
            this._bSpecialGame = endSp;
            this._nFreeWin += data.m_lottery_size;  //彩金和赢得 
            this._bFreeEnd = data.cbFreeTime == 0;
        }
        this._nFreeCount = data.cbFreeTime;
        this._nFreeTotal += data.cbFreeAdd;
        this._bFreeState = data.m_kongming;
        this._winTimes = Math.floor(data.m_lottery_size * 5000 / data.m_chip_size);
        this.bSmallFree = data.m_isSmallFree;
        this.bInSmallFree = data.m_smallFreeNum > 0;
        if (data.m_bonusType >= 0) {
            this.bonusPanel.setRollDatas(data);
        } else {
            this.rollPanel.setRollDatas(data, this._bSpecialGame);
            this.rollPanel.openPrizes(false, this._bQuickGame);
        }
        this.showDebugRewardInfo();
    }

    makeXieYi(m: any, s: any, data: any) {
        // if(m == ProtocolGameServer.MDM_GF_FRAME) { 
        // return 
        // } 
        // var tData = undefined; 
        // if (s == GameProtocol.SUB_C_LOTTERY) { 
        // tData = MakeXieYi.makeRoll(data); 
        // } 
        // else if (s == GameProtocol.SUB_S_REBACK_SELECT_FREE_LINE) { 
        // tData = MakeXieYi.makeSelectLine(data); 
        // } 
        // return tData; 
    }

    onSendRoll(isBuyFree: any = false, selectLineIndex: any = 0) {
        // let t = {}; 
        // t.nJetton = this.gameConfig.nJetton[this.curBetIndex]; 
        // t.nBuyFree = isBuyFree ? 1 : 0, 
        // t.nSelectLineIndex = selectLineIndex && selectLineIndex >= 0 ? selectLineIndex : 255; 
        // this.SendGameSocketData(GameProtocol.SUB_C_LOTTERY, t); 
        if (openTest) {
            log("[openTest] notice it")
            this.scheduleOnce(() => {
                this.onClickTest()
            }, .8)
            return
        }
        let nJetton = this.gameConfig.nJetton[this.curBetIndex];
        let nBuyFree = isBuyFree ? 1 : 0;
        let nSelectLineIndex = selectLineIndex && selectLineIndex >= 0 ? selectLineIndex : 255;

        AztecSocketManager.instance.sendRollMsg(nJetton, nBuyFree, nSelectLineIndex);
    }

    upLeftCount(nSelectLineIndex: any = 0) {
        if (this._bSpecialGame) {
            this.rollNode.getChildByName("slot_title").getChildByName("freeSpinNode").getChildByName("freeTimes").getComponent(Label).string = this._nFreeCount + "";
        } else {
            super.upLeftCount();
        }
    }

    upFreeCount() {
        let funcNode = this.funcBtnNode.getChildByName("btnInfoNode");
        this.rollNode.getChildByName("slot_title").getChildByName("freeSpinNode").getChildByName("freeTimes").getComponent(Label).string = this._nFreeCount - 1 + "";
    }

    judgeCannotRollGame(isBuy: any = false) {
        if (!this.bets || !this.gameConfig || !this.gameConfig.nJetton || this.curBetIndex == null) {
            return false;
        }
        if (this._nFreeCount > 0 || this.bInSmallFree) {
            return true;
        }
        let currentBet = parseFloat(GameTool.formatString2Score((this.bets[this.curBetIndex])))
        if (this._lastScore < currentBet) {
            this.showLowLackMoney();
            return false;
        }
        if (isBuy && this._lastScore < (Number(currentBet * AztecGameProtocol.BUY_FREE_TIMES))) {
            this.showLowLackMoney();
            return false;
        }
        if (!isBuy) {
            this._currentScore = this._lastScore - currentBet;
        }
        this.upPlayerScore(this._currentScore);
        return true;
    }
    showLowLackMoney() {
        log("[showLowLackMoney]")
        AztecEventManager.instance.postMsg("AZTEC_SHOW_SHOP")

        this.onClickStopAuto({target:this.stopAutoBtn})
    }

    public playingEffectID = -1;
    onStartRoll(isNotRoll: any = false, isBuyFree: any = false, nSelectLineIndex: any = 0) {
        if (!this._gameEnd) return;
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)

        this.resetGameView();
        if (this.playingEffectID != -1) {
            // vv.audioMgr.stopSFX(this.playingEffectID);
        }
        if (!this.judgeCannotRollGame()) {
            return;
        }
        this.playEffect("spinbtn");
        this._gameEnd = false;
        this.changeGameState(1);
        this.upLeftCount(nSelectLineIndex);
        this.onSendRoll(isBuyFree, nSelectLineIndex);
        this.showCenterNormal();
        this.onGameStart();
        if (!isNotRoll) {
            this.rollPanel.startRollActions();
        }
        this.funcBtnNode.getChildByName("btnInfoNode").getChildByName("ani").getComponent(Animation).play("btnStartAni");
        this.stopBackMusicTimes = 0;
    }

    showGameEnd() {
        this._gameEnd = true;
        this.changeGameState(2);
        this.stopBackMusicTimes = 5;
        if (this._bFreeState == 1) {
            // vv.audioMgr.pauseBackMusic();
            this.pauseEffect()
            this.showGetFreeTimes(this.gameEndData.cbFreeAdd);
        } else if (this.bBonus) {
            this.showBonusPanel(this.gameEndData);
        } else if (this.bSmallFree) {
            if (this.gameEndData.m_lottery_size == 0) {
                this.showSmallFreePanel();
            }
        } else if (this._bFreeEnd) {
            this.showFreeWin(true);
        } else if (!this.bSmallFree && this.rollPanel.isInRespellingState()) {
            if (this.gameEndData.m_lottery_size == 0) {
                this.playSmallFreeAni();
            }
        } else if (this.gameEndData.m_lottery_size == 0) {//|| this._bSpecialGame 
            if (!(this.bInSmallFree || this.rollPanel.isInRespellingState())) {
                this.delayStartNextRoll(1);
            }
        }
    }

    showBonusPanel(data: any) {
        this.nowPlayBgm = "bsmusic";
        this.playBGM("bsmusic", true, 0.25);
        let funcNode = this.funcBtnNode;
        tween(funcNode.getComponent(UIOpacity))
            .to(1, { opacity: 0 })
            .start()
        tween(this.rollNode.getComponent(UIOpacity))
            .to(1, { opacity: 0 })
            .call(() => {
                this.playEffect("bonuswheel_entrance");
            })
            .start()
        this.bonusNode.active = true;
        var mask = this.bonusNode.getChildByName("mask");
        var spinBg = mask.getChildByName("spinBg");
        var spinLevel1 = spinBg.getChildByName("spinLevel1");
        var spinLevel2 = spinBg.getChildByName("spinLevel2");
        var spinLevel3 = spinBg.getChildByName("spinLevel3");
        var bonusExplosion_02 = spinBg.getChildByName("bonusExplosion_02");
        var spinRect = spinBg.getChildByName("spinRect");
        let btnStart = spinBg.getChildByName("btnStart");
        var spinBottom = mask.getChildByName("spinBottom");
        var arrowLevel1 = mask.getChildByName("arrowLevel1");
        var bonusExplosion_01 = mask.getChildByName("bonusExplosion_01");
        var spinLevelNode = mask.getChildByName("spinLevelNode");
        var spinNumNode = mask.getChildByName("spinNumNode");
        var spinScoreNode = mask.getChildByName("spinScoreNode");
        var hintSprite = mask.getChildByName("hintSprite");
        var bottomAndTop: Array<Node> = [spinBottom, arrowLevel1];
        // spinBottom.y = -320;
        spinBottom.position = v3(spinBottom.position.x, -320)

        // arrowLevel1.y = 235;
        arrowLevel1.position = v3(arrowLevel1.position.x, 235)

        for (let i = 0; i < bottomAndTop.length; i++) {
            var node = bottomAndTop[i];
            // node.y = node.y + 300;
            node.position = v3(node.position.x, node.position.y + 300);
            node.getComponent(UIOpacity).opacity = 0;
            // node.scale = i == 0 ? 0.8 : 0.4;
            let sclas = i == 0 ? 0.8 : 0.4;
            node.scale = v3(sclas, sclas, sclas)
            tween(node)
                .delay(1.6)
                // .to(0.1, { opacity: 255 })
                .by(0.5, { position: v3(0, -300) })
                .to(0.3, { scale: v3(i == 0 ? 1 : 0.5, i == 0 ? 1 : 0.5, i == 0 ? 1 : 0.5) })
                .start();

            tween(node.getComponent(UIOpacity))
                .delay(1.5)
                .to(.1, { opacity: 255 })
                .start()
        }
        spinRect.scale = v3(2, 2, 2);
        spinRect.getComponent(UIOpacity).opacity = 0;
        tween(spinRect)
            .delay(1)
            // .parallel(
            //     tween().to(0.5, { scale: v3(1, 1, 1) }),
            //     tween().to(0.5, { opacity: 255 })
            // )
            .to(.5, { scale: v3(1, 1, 1) })
            .start()
        tween(spinRect.getComponent(UIOpacity))
            .delay(1)
            .to(.5, { opacity: 255 })
            .start()

        btnStart.scale = v3(1, 1, 1);
        btnStart.getComponent(UIOpacity).opacity = 0;
        btnStart.getComponent(Button).interactable = false;
        tween(btnStart)
            .hide()
            .delay(1)
            .show()
            // .parallel(
            //     tween().to(0.5, { scale: v3(0.5, 0.5, 0.5) }),
            //     tween().to(0.5, { opacity: 255 })
            // )
            .to(.5, { scale: v3(0.5, 0.5, 0.5) })
            .start()

        tween(btnStart.getComponent(UIOpacity))
            .delay(1)
            .to(.5, { opacity: 255 })
            .start()

        let spinBgNodes = [spinLevel1, spinLevel2, spinLevel3];
        for (let i = 0; i < spinBgNodes.length; i++) {
            let node = spinBgNodes[i];
            node.scale = v3(1, 1, 1);
            node.getComponent(UIOpacity).opacity = 0;
            tween(node)
                .delay(1)
                .parallel(
                    tween().to(0.5, { scale: v3(0.5, 0.5, 0.5) }),
                    // tween().to(0.5, { opacity: 255 }),
                    tween().to(0.5 + (0.5 * i), { angle: 360 }),// * (i + 1) 
                    tween().call(() => {
                        bonusExplosion_01.getComponent(Animation).play("bonusExplosionAni_01");
                    })
                )
                .to(0.2, { scale: v3(0.48, 0.48, 0.48) })
                .to(0.2, { scale: v3(0.5, 0.5, 0.5) })
                .call(() => {
                    if (i == spinBgNodes.length - 1) {
                        bonusExplosion_02.getComponent(Animation).play("bonusExplosionAni_02");
                    }
                    node.angle = 0;
                })
                .delay(2)
                .call(() => {
                    if (i == spinBgNodes.length - 1) {
                        btnStart.getComponent(Button).interactable = true;
                    }
                })
                .start();

            tween(node.getComponent(UIOpacity))
                .delay(1)
                .to(.5, { opacity: 255 })
                .start()
        }
        let animationNode = [spinLevelNode, spinNumNode, spinScoreNode, hintSprite];
        for (let i = 0; i < animationNode.length; i++) {
            var node = animationNode[i];
            node.scale = v3(1.5, 1.5, 1.5);
            node.getComponent(UIOpacity).opacity = 0;
            tween(node)
                .delay(1 + 0.2 * i)
                // .parallel(
                //     tween().to(0.2, { opacity: 255 }),
                //     tween().to(0.2, { scale: v3(0.8, 0.8, 0.8) }),
                // )
                .to(.2, { scale: v3(0.8, 0.8, 0.8) })
                .to(0.2, { scale: v3(1, 1, 1) })
                .start();
            tween(node.getComponent(UIOpacity))
                .delay(1 + 0.2 * i)
                .to(.2, { opacity: 255 })
                .start()

            if (i <= 2) {
                let explosionNode = mask.getChildByName("explosion_0" + (i + 1));
                tween(explosionNode)
                    .delay(1 + 0.3 * (i + 1))
                    .call(() => {
                        explosionNode.getComponent(Animation).play("bonusExplosionAni_03");
                    })
                    .start();
            }
        }
        this.bonusPanel.setStartData(data);
    }

    hideBonusPanel(score: any) {
        log("[hideBonusPanel] score", score)
        let funcNode = this.funcBtnNode;
        tween(this.node)
            .call(() => {
                tween(this.bonusNode.getComponent(UIOpacity))
                    .to(0.3, { opacity: 0 })
                    .call(() => {
                        this.bonusNode.getComponent(UIOpacity).opacity = 255;
                        this.bonusNode.active = false;
                    })
                    .start();
                tween(funcNode.getComponent(UIOpacity))
                    .to(0.3, { opacity: 255 })
                    .start();
                tween(this.rollNode.getComponent(UIOpacity))
                    .to(0.3, { opacity: 255 })
                    .start();
            })
            .delay(0.3)
            .call(() => {
                this.showFreeWin(false);
            })
            .start();
    }

    showSmallFreePanel() {
        let smallFreeNode = this.node.getChildByName("smallFreeNode");
        let title = smallFreeNode.getChildByName("title");
        // title.y = 0;
        title.position = v3(title.position.x, 0)
        smallFreeNode.active = true;
        tween(title)
            .parallel(
                tween().to(0.5, { position: v3(0, 317) }),
                tween().to(0.5, { scale: v3(0.5, 0.5, 0.5) }),
            )
            .delay(0.5)
            .call(() => {
                smallFreeNode.active = false;
                this.rollPanel.changeSlotTitleByType(AztecGameProtocol.STATE_RESPIN, true);
                this.playSmallFreeAni();
            })
            .start();
    }

    playSmallFreeAni() {
        this.rollPanel.playSmallFreeAni();
    }

    public winAniIdx = 0;
    public isPlayingScoreAddAni = false;
    showResultPanel(showScore: any = null) {
        let score = showScore ?? this.gameEndData.m_lottery_size;
        let timers = Math.floor(score * this.MAX_LINE / this.gameConfig.nJetton[this.curBetIndex]);
        this.playSoundByTimes(timers);
        log("[showResultPanel] score + " + score + ", timers = " + timers);
        this.winScore.string = GameTool.formatString2Score(score);
        this.needPlayinfScore = score;
        this.changeGameState(3);
        this.resultNode.active = true;
        var scoreBg = this.resultNode.getChildByName("mask").getChildByName("scoreBg");
        var normalScoreBg = this.resultNode.getChildByName("mask").getChildByName("normalScoreBg");
        let node = this.resultNode.getChildByName("mask").getChildByName("scoreBg").getChildByName("scoreLabelBg");
        let normalNode = this.resultNode.getChildByName("mask").getChildByName("normalScoreBg").getChildByName("scoreLabelBg");
        if (this.winAniIdx >= 0) {
            this.playEffect("big_epicwinanimlooptransition");
            tween(this.funcBtnNode)
                .delay(1.5)
                .call(() => {
                    this.stopEffect("big_megawinanimloop");
                    this.playEffect("big_megawinanimloop", true);
                })
                .start();
            scoreBg.active = true;
            normalScoreBg.active = false;
            let light = scoreBg.getChildByName("light");
            let lightFg = scoreBg.getChildByName("lightFg");
            let grass = scoreBg.getChildByName("grass");
            let tuteng = scoreBg.getChildByName("tuteng");
            let down = scoreBg.getChildByName("down");
            let scoreLightBg = scoreBg.getChildByName("scoreLightBg");
            let title = scoreBg.getChildByName("title");
            var names = ["img_001", "img_003", "img_001", "img_002"];
            if (this.winAniIdx == 2) {
                title.getComponent(Sprite).spriteFrame = this.reusltTitleSpriteFrame2.getSpriteFrame(names[this.winAniIdx]);
            } else {
                title.getComponent(Sprite).spriteFrame = this.reusltTitleSpriteFrame1.getSpriteFrame(names[this.winAniIdx]);
            }
            let animationNodes = [light, lightFg, grass, tuteng, down];
            let animationNodeScale = [1, 1, 0.5, 0.5, 0.4];
            for (let i = 0; i < animationNodes.length; i++) {
                let animationNode = animationNodes[i];
                animationNode.scale = v3(0, 0, 0);
                animationNode.getComponent(UIOpacity).opacity = 0;
                // animationNode.stopAllActions();
                Tween.stopAllByTarget(animationNode)
                tween(animationNode.getComponent(UIOpacity))
                    .to(0.25, { opacity: 255 })
                    .start()

                tween(animationNode)
                    // .parallel(
                    //     tween().to(0.25, { opacity: 255 }),
                    //     tween().to(0.25, { scale: v3(animationNodeScale[i], animationNodeScale[i], animationNodeScale[i]) })
                    // )
                    .to(0.25, { scale: v3(animationNodeScale[i], animationNodeScale[i], animationNodeScale[i]) })
                    .call(() => {
                        tween(down)
                            .sequence(
                                tween().to(0.2, { scale: v3(0.45, 0.45, 0.45) }),
                                tween().to(0.2, { scale: v3(0.4, 0.4, 0.4) }),
                            )
                            .repeat(3)
                            .start();
                        tween(light)
                            .repeatForever(
                                tween().by(1, { angle: 360 })
                            )
                            .start();
                        tween(scoreLightBg)
                            .repeatForever(
                                tween().sequence(
                                    tween().to(1, { scale: v3(0.45, 0.45, 0.45) }),
                                    tween().to(1, { scale: v3(0.5, 0.5, 0.5) }),
                                )
                            )
                            .start();
                    })
                    .start();
            }
            // title.stopAllActions()
            Tween.stopAllByTarget(title)
            // title.y = 200;
            title.position = v3(title.position.x, 200)
            let tAni = tween(title)
                .sequence(
                    tween().by(0.5, { position: v3(0, -15) }),
                    tween().by(1, { position: v3(0, 30) }),
                    tween().by(0.5, { position: v3(0, -15) }),
                )
            // .repeatForever()
            // .start();
            tween(title).repeatForever(tAni).start()
        } else {
            scoreBg.active = false;
            normalScoreBg.active = true;
            let light = this.resultNode.getChildByName("mask").getChildByName("normalScoreBg").getChildByName("light");
            // light.stopAllActions()
            Tween.stopAllByTarget(light)
            light.scale = v3(1, 1, 1);
            let lAni = tween()
                .sequence(
                    tween().to(0.5, { scale: v3(1.2, 1.2, 1.2) }),
                    tween().to(0.5, { scale: v3(1, 1, 1) })
                )
            // .repeatForever()
            // .start();
            tween(light).repeatForever(lAni).start()
        }
        let ssNode = this.winAniIdx >= 0 ? node.getChildByName("scoreNode") : normalNode.getChildByName("scoreNode");
        let sNode = ssNode.getChildByName("score");
        let sNode2 = ssNode.getChildByName("score2");
        let sLabel = sNode.getComponent(Label);
        let sLabel2 = sNode2.getComponent(Label);
        ssNode.active = false;
        this.isPlayingScoreAddAni = true;
        Tween.stopAllByTarget(this.resultNode)
        // this.resultNode.stopAllActions();
        ssNode.active = true;
        sLabel.string = '0';
        sLabel2.string = '.00';
        this.playScoreAddAni(ssNode, sLabel, sLabel2);
    }

    hideResultPanel() {
        this.resultNode.active = false;
    }

    onClickResultMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkip();
        } else {
        }
    }

    onClickFreeWinMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkipFreeWin();
        } else {
            this.hideFreeWin();
        }
    }

    showGameWinScore() {
        this.winAniIdx = -1;
        this.winScore.node.active = true;
        this.allWinScore += this.gameEndData.m_lottery_size;
        this.needPlayinfScore = this.gameEndData.m_lottery_size;
        let score = this.gameEndData.m_lottery_size;
        if (score > 0 && !this.bonusNode.active && !this._bFreeEnd) {
            this.showResultPanel();
        }
        if (this._bSpecialGame || this._bFreeEnd || this.bonusNode.active || (this.bInSmallFree || this.rollPanel.isInRespellingState())) {
            this.winScore.string = GameTool.formatString2Score(this.allWinScore);
            return;
        }
        this.updatePlayerScore();
    }

    updatePlayerScore() {
        log("[updatePlayerScore] this._lastScore", this._lastScore)
        this._currentScore = this._lastScore;
        this.upPlayerScore(this._currentScore);
    }

    playScoreAddAni(ssNode: any = null, sLabel: any = null, sLabel2: any = null) {
        let start = 0;
        // let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = Number(GameTool.formatString2Score(this.needPlayinfScore));
        let aniTime = this.winAniIdx >= 0 ? (this.winAniIdx + 1) * 200 : 200;
        let add = (this.needPlayinfScore / aniTime / this.MAX_LINE);
        this.upScoreLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipScoreAdd(ssNode, sLabel, sLabel2);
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

    skipScoreAdd(ssNode: any, sLabel: any, sLabel2: any = null) {
        if (!this.isPlayingScoreAddAni) return;
        log("[skipScoreAdd] enter skip this.needPlayinfScore = " + this.needPlayinfScore);
        // this.funcBtnNode.stopAllActions();
        Tween.stopAllByTarget(this.funcBtnNode)
        this.stopEffect("big_megawinanimloop");
        this.stopEffect("big_epicwinanimloopend");
        if (this.winAniIdx >= 0) {
            this.playEffect("big_epicwinanimloopend");
        }
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        let score = Number(GameTool.formatString2Score(this.needPlayinfScore));
        sLabel.string = Math.floor(score);
        sLabel2.string = (((score - Math.floor(score)).toFixed(2)).toString()).slice(1) + "";
        this.changeSkipBtnState(false);
        this.isPlayingScoreAddAni = false;
        tween(ssNode)
            .sequence(
                tween().to(0.25, { scale: v3(1.2, 1.2, 1.2) }),
                tween().to(0.25, { scale: v3(1.0, 1.0, 1.0) })
            )
            .repeat(3)
            .call(() => {
                log("[skipScoreAdd] this.bSmallFree = " + this.bSmallFree + ", this.bInSmallFree = " + this.bInSmallFree + ", this.rollPanel.isInRespellingState() = " + this.rollPanel.isInRespellingState());
                if (this.bInSmallFree || this.rollPanel.isInRespellingState()) {
                    // this.node.stopAllActions();
                    Tween.stopAllByTarget(this.node)
                    tween(this.node)
                        .delay(1)
                        .call(() => {
                            log("[skipScoreAdd] this.bSmallFree = " + this.bSmallFree);
                            if (this.bSmallFree) {
                                this.showSmallFreePanel();
                            } else {
                                this.playSmallFreeAni();
                            }
                        })
                        .start();
                } else {
                    log("skipScoreAdd to delayStartNextRoll");
                    this.delayStartNextRoll(1);
                }
                this.resultNode.active = false;
            })
            .start();
    }

    delayStartNextRoll(delayTime: any) {
        if (!this._bSpecialGame) {
            this._nFreeTotal = 0;
            this.freeLeftNode.active = false;
        }
        this.changeGameState(0);
        this.resetAllBtn();
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        tween(this.node)
            .delay(delayTime)
            .call(() => {
                if ((this._bAutoGame && !this.bonusNode.active && !this.node.getChildByName("freeWin").active) || this._bSpecialGame || this.bInSmallFree) {    //自动游戏时 
                    this.onStartRoll();
                }
            })
            .start()
    }

    showGetFreeTimes(times: any) {
        this.rollPanel.showSelectLinePanel(false);
    }

    public closeFreeWin = false;
    showFreeWin(isFree: any) {
        if (this.allWinScore <= 0) {
            if (isFree) {
                this.rollPanel.changeSlotTitleByType(AztecGameProtocol.STATE_NORMAL, true);
                this.rollPanel.showWildIcon(false);
                this.delayStartNextRoll(1);
            }
            return;
        }
        this.nowPlayBgm = "fsu_bsu_fanfare";
        this.playBGM("fsu_bsu_fanfare", true);
        // this.playEffect("fsu_bsu_fanfare")
        this.needPlayinfScore = this.allWinScore;
        this.updatePlayerScore();
        this.winScore.string = GameTool.formatString2Score(this.allWinScore);
        let funcNode = this.funcBtnNode.getChildByName("btnInfoNode");
        funcNode.getChildByName("btn_left").active = false;
        // this.playingEffectID = vv.audioMgr.playEffectByAudioClip(this.freeWinAudio);
        AudioPlay.getInstance().playEffect1(this.freeWinAudio)

        let winNode = this.node.getChildByName("freeWin");
        winNode.active = true;
        let node = winNode.getChildByName("mask");
        let scoreNode = node.getChildByName("windowBg").getChildByName("scoreBg").getChildByName("score1");
        // scoreNode.stopAllActions();
        Tween.stopAllByTarget(scoreNode)

        scoreNode.active = true;
        let targetSprite = isFree ? node.getChildByName("windowBg").getChildByName("winFree") : node.getChildByName("windowBg").getChildByName("winBonus");
        targetSprite.active = true;
        let light = node.getChildByName("bgLight");
        // light.stopAllActions();
        Tween.stopAllByTarget(light)
        tween(light)
            .sequence(
                tween().to(0.5, { scale: v3(1.8, 1.8, 1.8) }),
                tween().to(0.5, { scale: v3(2.0, 2.0, 2.0) })
            )
            .repeatForever()
            .start()
        this.isPlayingScoreAddAni = true;
        this.playFreeWinAddAni(scoreNode.getComponent(Label));
        this.closeFreeWin = false;
    }

    hideFreeWin() {
        if (this.closeFreeWin) return;
        this.closeFreeWin = true;
        this.nowPlayBgm = "bgmusic";
        this.playBGM("bgmusic", true, 0.5);
        this.playButtonEffect();
        let winNode = this.node.getChildByName("freeWin");
        // winNode.stopAllActions();
        Tween.stopAllByTarget(winNode)
        let node = winNode.getChildByName("mask");
        let light = node.getChildByName("bgLight");
        light.scale = v3(2, 2, 2);
        tween(winNode.getComponent(UIOpacity))
            .call(() => {
                tween(light)
                    .to(0.5, { scale: v3(2.5, 2.5, 2.5) })
                    .start();
            })
            .to(0.5, { opacity: 0 })
            .call(() => {
                winNode.getComponent(UIOpacity).opacity = 255;
                winNode.active = false;
                this.showResultPanel(this.allWinScore);
            })
            .start();
        this.rollPanel.changeSlotTitleByType(AztecGameProtocol.STATE_NORMAL, true);
        this.rollPanel.showWildIcon(false);
    }

    onClickSkipFreeWin() {
        this.playButtonEffect();
        let winNode = this.node.getChildByName("freeWin").getChildByName("mask").getChildByName("windowBg").getChildByName("scoreBg");
        this.skipFreeWinAdd(winNode.getChildByName("score1").getComponent(Label));
    }

    onClickFreeWinStart() {
        this.hideFreeWin()
    }

    public upFreeWinLabel = null;
    playFreeWinAddAni(sLabel: any) {
        let start = 0;
        let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = Number(GameTool.formatString2Score(this.needPlayinfScore));
        let add = (this.needPlayinfScore / 100 / this.MAX_LINE);
        this.upFreeWinLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipFreeWinAdd(sLabel);
            } else {
                sLabel.string = (start).toFixed(2) + "";
            }
        }
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        this.schedule(this.upFreeWinLabel, 0.01);
    }

    skipFreeWinAdd(sLabel: any) {
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        let score = this.needPlayinfScore;
        sLabel.string = GameTool.formatString2Score(score);
        // sLabel.node.stopAllActions();
        Tween.stopAllByTarget(sLabel.node)
        tween(sLabel.node)
            .sequence(
                tween().to(0.25, { scale: v3(0.9, 0.9, 0.9) }),
                tween().to(0.25, { scale: v3(1, 1, 1) })
            )
            .repeatForever()
            .start()
        this.isPlayingScoreAddAni = false;
        let node = this.node.getChildByName("freeWin");
        // node.stopAllActions();
        Tween.stopAllByTarget(node)
        tween(node)
            .delay(0.5)
            .call(() => {
                if (this._bAutoGame)
                    this.hideFreeWin();
            })
            .start()
    }

    changeFreeWinBtn(bSkip: any = false) {
        let winNode = this.node.getChildByName("freeWin").getChildByName("mask");
        winNode.getChildByName("btn_start").active = !bSkip;
        winNode.getChildByName("btn_skip").active = bSkip;
    }

    changeFreeBtns(bShow: any = false) {
        this.upBtnInteractable(this.funcBtnNode.getChildByName("btnInfoNode").getChildByName("btn_left"), bShow);
    }

    showBuyFreeWindow(event) {
        if (!this.getBtnInteractable(event.target)) {
            log("[showBuyFreeWindow] limit")
            return
        }
        this.buyFreeNode.active = true;
        let btnStart = this.buyFreeNode.getChildByName("mask").getChildByName("btn_start");
        let starAni = tween()
            .sequence(
                tween().delay(3),
                tween().sequence(
                    tween().to(0.2, { scale: v3(0.6, 0.6, 0.6) }),
                    tween().to(0.2, { scale: v3(.5, .5, .5) })
                )
                    .repeat(3),
            )
        // .repeatForever()
        // .start();
        tween(btnStart).repeatForever(starAni).start()
        this.refrushBuyFreeBet();
    }

    setIsInBuyFreeTime(isIn: any) {
        this.isInBuyFreeTime = isIn;
    }

    hideBuyFreeWindow() {
        if (TweenSystem.instance.ActionManager.getNumberOfRunningActionsInTarget(this.buyFreeNode) > 0) {
            log("[hideBuyFreeWindow] error")
            return
        }
        // if (this.buyFreeNode.getNumberOfRunningActions() > 0) return; 
        this.buyFreeNode.active = false;
    }

    onClickBuyFreeClose() {
        this.hideBuyFreeWindow();
    }

    onClickBuyFreeSure() {
        log("[onClickBuyFreeSure] this._currentScore", this._currentScore)
        log("[onClickBuyFreeSure] this.bets[this.curBetIndex] * AztecGameProtocol.BUF_FREE_TIMES", this.bets[this.curBetIndex] * AztecGameProtocol.BUF_FREE_TIMES)

        let currentBet = parseFloat(GameTool.formatString2Score(this.bets[this.curBetIndex]))

        if (this._currentScore < currentBet * AztecGameProtocol.BUF_FREE_TIMES) {
            this.showLowLackMoney();
            return;
        }
        if (!this._gameEnd) {
            log("[onClickBuyFreeSure] game not end")
            return
        }
        this.isInBuyFreeTime = true;
        this.allWinScore = 0;
        this._currentScore = this._lastScore - (currentBet * AztecGameProtocol.BUY_FREE_TIMES);
        this.upPlayerScore(this._currentScore);
        this.hideBuyFreeWindow();
        this.rollPanel.showSelectLinePanel(true);
    }

    onClickBuyFreeAdd(event) {
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickBuyFreeAdd] limit")
            return
        }
        this.onClickAdd(event);
        this.refrushBuyFreeBet();
    }

    onClickBuyFreeDel(event) {
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickBuyFreeDel] limit")
            return
        }
        this.onClickDel(event);
        this.refrushBuyFreeBet();
    }

    refrushBuyFreeBet() {
        var delBtn = this.buyFreeNode.getChildByPath("mask/windowBg/betScoreBg/btnDel");
        var addBtn = this.buyFreeNode.getChildByPath("mask/windowBg/betScoreBg/btnAdd");
        this.upBtnInteractable(delBtn, this.curBetIndex > 0);
        this.upBtnInteractable(addBtn, this.curBetIndex < this.bets.length - 1);
        var betScoreLabel = this.buyFreeNode.getChildByPath("mask/windowBg/betScoreBg/betScoreLabel");
        var buyPriceScoreLabel = this.buyFreeNode.getChildByPath("mask/windowBg/buyPriceBg/buyPriceScore");
        betScoreLabel.getComponent(Label).string = GameTool.formatString2Score(this.gameConfig.nJetton[this.curBetIndex]);
        buyPriceScoreLabel.getComponent(Label).string = GameTool.formatString2Score(this.gameConfig.nJetton[this.curBetIndex] * AztecGameProtocol.BUY_FREE_TIMES);
    }

    upBetAddOrDelState(unEnabled: any = false) {
        var delBtn = this.funcBtnNode.getChildByPath("betInfoBg/btnDel");
        var addBtn = this.funcBtnNode.getChildByPath("betInfoBg/btnAdd");
        if (unEnabled) {
            this.upBtnInteractable(delBtn, false);
            this.upBtnInteractable(addBtn, false);
        } else {
            this.upBtnInteractable(delBtn, this.curBetIndex > 0);
            this.upBtnInteractable(addBtn, this.curBetIndex < this.bets.length - 1);
        }
    }

    showFuncBtnNode(isShow: any, isReset: any) {
        // this.funcBtnNode.stopAllActions();
        Tween.stopAllByTarget(this.funcBtnNode)
        this.onGameStart();
        tween(this.funcBtnNode.getComponent(UIOpacity))
            .to(0.3, { opacity: isShow ? 255 : 0 })
            .call(() => {
                if (isReset) {
                    this.resetAllBtn();
                }
            })
            .start();
    }

    onClickSet() {
        this.playButtonEffect();
        this.setPanel.active = true;
        this.changeAudioBtnState();
    }

    showCenterNormal() {
        if (this._bSpecialGame || this.bInSmallFree) return;
        this.winScore.string = '0';
    }

    backHome() {
        // if (CServerItem.get()) { 
        // CServerItem.get().PerformStandUpAction(1); 
        // } else { 
        // this.exitGame(); 
        // } 
        // this._backHome = true; 
        // ScenceManager.Instance().gameBackScence(); 
        // GameManagerBase.Instance().setInGameServerID(-1); 
    }

    onClickStart() {
        if (this.rollPanel.isInRespellingState() || this.isInBuyFreeTime) return;
        if (!this.getBtnInteractable(this.startBtn)) {
            log("[onClickStart] click limit")
            return
        }
        this.playButtonEffect();
        this.onStartRoll();
        // test
        // this.rollPanel.startRollActions();
    }

    onClickAuto(event: any) {
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickAuto] error")
            return
        }

        if (this.rollPanel.isInRespellingState()) return;
        this.playEffect("autoplay");
        let eventdata = Number(event.target["autoIndex"])
        log("[onClickAuto] eventdata", eventdata)
        super.onClickAuto(event, eventdata);
    }

    onClickAutoButton(event) {
        if (!this.getBtnInteractable(event.target)) {
            log("[onClickAutoButton] error")
            return
        }

        if (this.autoSelectNode.scale.y >= 1) {
            this.isShowAuto = false;
            this.onHideAuto();
            return;
        } else {
            this.isShowAuto = true;
            this.onShowAuto();
        }
    }

    onClickHome() {
        log("[onClickHome]")
        if (!this._gameEnd || this._nFreeCount > 0) {
            // this.showBackTips();
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameComStr"));
            return;
        }
        GameFrameEngine.getInstance().StandUp(1)
        // this.backHome(); 
        // this.exitGame(); 
    }

    onClickSkip() {
        let scoreNode = this.resultNode.getChildByName("mask").getChildByName("scoreBg").getChildByName("scoreLabelBg").getChildByName("scoreNode");
        if (this.winAniIdx < 0) {
            scoreNode = this.resultNode.getChildByName("mask").getChildByName("normalScoreBg").getChildByName("scoreLabelBg").getChildByName("scoreNode");
        }
        this.skipScoreAdd(scoreNode, scoreNode.getChildByName("score").getComponent(Label), scoreNode.getChildByName("score2").getComponent(Label))
    }

    private _ruleNode: Node = null
    onClickRule() {
        this.playButtonEffect();
        if(this._menuLayer){
            this._menuLayer.active = false;
        }
        if (!this._ruleNode) {
            this._ruleNode = instantiate(this.ruleNode);
            this.node.addChild(this._ruleNode)
        }
        // this._ruleNode.parent = this.node;
        this._ruleNode.getComponent(AztecRule).show();
    }

    private _menuLayer: Node = null;


    onClickMenu() {
        this.playButtonEffect();

        if (!this._menuLayer) {
            this._menuLayer = instantiate(this.m_gameMenu);
            this._menuLayer.getComponent(GameMenu).setCloseFunc(() => {
                // this.node.getChildByName("MenuNode").active = false;
                this._menuLayer.active = false;

            })
            this._menuLayer.getComponent(GameMenu).onBtnBangZhu = () => {
                this.onClickRule()
            }
            this._menuLayer.getComponent(GameMenu).onClickLeave = () => {
                if (!this._gameEnd || this._nFreeCount > 0) {
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameComStr"));
                    return;
                }
                GameFrameEngine.getInstance().StandUp(1);
                SceneManager.getInstance().showWaitLayer()
            }

            this._menuLayer.position = v3(0)
            this.node.addChild(this._menuLayer)
        }
        // this.node.getChildByName("MenuNode").active = true;
        this._menuLayer.active = true;

        // UIHelper.loadRes('GamePrefabs/Public/GameMenu', Prefab, (prefab) => {
        //     if (!this._menuNode) {
        //         this._menuNode = instantiate(prefab);
        //         this._menuNode.parent = this.node;
        //     }
        //     this._menuNode.getComponent("GameMenu").show();
        // })
    }

    onBtnGetRank() {
        log("[onBtnGetRank] not effect")
        // Global.showSubgameRank(this, 1); 
    }

    playSoundByTimes(_times: any) {
        if (_times <= 0) return;
        let id = 0;
        if (_times >= this.MAX_LINE * 20) {
            id = 8;
            this.winAniIdx = 3;
        } else if (_times >= this.MAX_LINE * 15) {
            id = 7;
            this.winAniIdx = 2;
        } else if (_times >= this.MAX_LINE * 10) {
            id = 6;
            this.winAniIdx = 1;
        } else if (_times >= this.MAX_LINE * 5) {
            id = 5;
            this.winAniIdx = 0;
        } else if (_times >= this.MAX_LINE * 4) {
            id = 4;
            this.winAniIdx = -1;
        } else if (_times >= this.MAX_LINE * 3) {
            id = 3;
            this.winAniIdx = -1;
        } else if (_times >= this.MAX_LINE * 2) {
            id = 2;
            this.winAniIdx = -1;
        } else if (_times >= this.MAX_LINE) {
            id = 1;
            this.winAniIdx = -1;
        }
        this.playEffectByID(id);
    }

    playEffectByID(id: any) {
        let audioC = this.audioArr[id];
        if (audioC) {
            // this.playingEffectID = vv.audioMgr.playEffectByAudioClip(audioC); 
            AudioPlay.getInstance().playEffect1(audioC)
        }
    }

    playButtonEffect() {
        this.playEffect("button");
    }

    upPlayerScore(score: any) {
        // vv.globalUserInfo.setUserScore(score); 
        log("[upPlayerScore] score", score)
        this.playerScore.string = Number(score).toFixed(2) + "";
    }

    resetAllBtn() {
        if (this._bAutoGame || this._bSpecialGame || this.bInSmallFree) return;//this.rollPanel.isInRespellingState() 
        this.upBtnInteractable(this.startBtn, true);
        this.upBtnInteractable(this.stopBtn, true);
        this.upBtnInteractable(this.maxBtn, true);
        this.upBetAddOrDelState();
        if (this.rollPanel.getSelectLineIndex() == -1 && !this._bSpecialGame && !this.bSmallFree) {
            this.onEnabledAutoAndBuyFree(true);
        }
    }

    onGameStart() {
        // this._super(); 
        super.onGameStart()
        this.onEnabledAutoAndBuyFree(false);
    }

    onEnabledAutoAndBuyFree(isEnabled: any) {
        this.upBtnInteractable(this.buyFreeBtn, isEnabled);
        this.upBtnInteractable(this.autoBtn, isEnabled);
    }

    onShakeRollAndBtn() {
        const duration = 0.05;
        const intensity = 10;
        var shakeNodes = [this.rollNode, this.funcBtnNode]
        for (let i = 0; i < shakeNodes.length; i++) {
            tween(shakeNodes[i])
                .sequence(
                    tween().by(duration, { position: v3(0, intensity) }),
                    tween().by(duration, { position: v3(0, -intensity * 2) }),
                    tween().by(duration, { position: v3(0, intensity) })
                )
                .repeat(6)
                .start();
        }
    }

    getMainItemSprite() {
        return this.mainSpriteFrame;
    }

    update(dt: any) {
        if (this.stopBackMusicTimes > 0) {
            this.stopBackMusicTimes -= dt;
            if (this.stopBackMusicTimes <= 0) {
                // vv.audioMgr.pauseBackMusic();
                this.pauseEffect()
                this.funcBtnNode.getChildByName("btnInfoNode").getChildByName("ani").getComponent(Animation).play("btnStartClickAni");
            }
        }
        // if (GlobalUserItem.nEffect != this.bgmVolume) {
        //     if (GlobalUserItem.nEffect > 0) {
        //         // audioEngine.setMusicVolume(0.5, false, false);
        //         AudioPlay.getInstance().setEffectsVolume(.5)
        //     } else {
        //         AudioPlay.getInstance().setEffectsVolume(0)
        //     }
        //     this.bgmVolume = GlobalUserItem.nEffect;
        // }
        // if (GlobalUserItem.nSound != this.sfxVolume) {
        //     this.sfxVolume = GlobalUserItem.nSound;
        // }
    }

    playBGM(effName: any, isLoop: any, bgmVolume: any = 1) {
        // var path = "audio/" + effName; 
        // let self = this; 
        // this.stopBGM(); 
        // UIHelper.loadRes(path, AudioClip, function(res){ 
        // var audioId = audioEngine.playMusic(res, isLoop); 
        // audioEngine.setMusicVolume(self.bgmVolume > 0 ? 0.5 : 0); 
        // GameProtocol.BGMIDS = audioId; 
        // }); 
        log("[tangligen] [playBGM] effName", effName)
        AudioPlay.getInstance().playMusic(`audio/${effName}`, AZTEC_BUNDLE_NAME)
        // this.setBGMVolume(this.bgmVolume > 0 ? 0.5 : this.bgmVolume);
    }

    stopBGM() {
        // if (!GameProtocol.BGMIDS) 
        // return; 
        // if(GameProtocol.BGMIDS >= 0) { 
        // audioEngine.stopMusic(); 
        // GameProtocol.BGMIDS = undefined; 
        // this._musicFile = ''; 
        // }
        log("[tangligen] stopBGM")
        AudioPlay.getInstance().stopMusic();
    }

    setBGMVolume(v: any) {
        // if (!GameProtocol.BGMIDS) 
        // return; 
        // audioEngine.setVolume(GameProtocol.BGMIDS,v); 
        // this.bgmVolume = v > 0 ? 0.5 : 0;
        // AudioPlay.getInstance().setEffectsVolume(this.bgmVolume);
    }

    playEffect(effName: any, isLoop: any = false, volume: any = 100, needStop = false) {
        // if(needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // let self = this; 
        // this.sfxVolume = volume >= 0 ? volume : vv.audioMgr.sfxVolume 
        // var path = "audio/" + effName; 
        // UIHelper.loadRes(path, AudioClip, function(res){ 
        // volume = volume ? volume : -1; 
        // var audioId = audioEngine.play(res, isLoop, self.sfxVolume); 
        // GameProtocol.SOUNDIDS.set(effName, audioId); 
        // }); 
        AudioPlay.getInstance().playEffect(`audio/${effName}`, isLoop, AZTEC_BUNDLE_NAME)
        // AudioPlay.getInstance().setEffectsVolume(volume)
    }

    stopEffect(effName: any) {
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        // return; 
        // if(GameProtocol.SOUNDIDS.get(effName) >= 0) { 
        // audioEngine.stopEffect(GameProtocol.SOUNDIDS.get(effName)); 
        // GameProtocol.SOUNDIDS.set(effName, undefined); 
        // } 
        log("[stopEffect] effName", effName)
        // AudioPlay.getInstance().stopEffect()
    }

    pauseEffect(effName: any = "") {
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        // return; 
        // if(GameProtocol.SOUNDIDS.get(effName) >= 0){ 
        // audioEngine.pause(GameProtocol.SOUNDIDS.get(effName));           
        // } 
        // AudioPlay.getInstance().pauseMusic()
        log("[tangligen] pauseEffect")
    }

    resumeEffect(effName: any) {
        // if (!GameProtocol.SOUNDIDS.has(effName)) 
        // return; 
        // if(GameProtocol.SOUNDIDS.has(effName) >= 0){ 
        // audioEngine.resume(GameProtocol.SOUNDIDS.get(effName));           
        // } 
        AudioPlay.getInstance().resumeMusic()
    }

    isPlaying(effName: any) {
        log("[isPlaying] todo", effName)
        // log("[isPlaying]")

        return false;
        // if (!AztecGameProtocol.SOUNDIDS.has(effName))
        //     return false;
        // return true;
        // return audioEngine.getState(GameProtocol.SOUNDIDS.get(effName)) == audioEngine.AudioState.PLAYING; 
    }

}