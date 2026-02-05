import { _decorator, Prefab, Node, sp, SpriteFrame, Label, Component, tween, v3, screen, log, assetManager, UIOpacity, UITransform, instantiate, Sprite, Button, EditBox, Tween, builtinResMgr } from 'cc';
import { HalloweenAudioManager } from './HalloweenAudioManager';
import GameTool from '../../../Script/Game/GameTool';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { CMD_HW_Double, CMD_HW_GameConfig,CMD_S_User_Rechange_Success, CMD_HW_GameResult, CMD_HW_JackpotReset, HALLOWEEN_GAME_BUNDLE, HALLOWEEN_GAME_EVENT } from './HalloweenGameProtocol';
import { HalloweenSZ } from './Halloween_SZ';
import { HalloweenRollGame } from './Halloween_RollGame';
import { HalloweenFCM } from './Halloween_FCM';
import { HalloweenDG } from './Halloween_DG';
import { HalloweenDOUBLE } from './Halloween_DOUBLE';
import { HalloweenItem } from './HalloweenItem';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { HalloweenSocketManager } from './manager/HalloweenSocketManager';
import { HalloweenWinSpine } from './HalloweenWinSpine';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { BaseFrame } from '../../../Script/BaseFrame';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { HalloweenEventManager } from './manager/HalloweenEventManager';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import SceneManager from '../../../Script/Model/SceneManager';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
const { ccclass, property } = _decorator;
const ShowNextJackpotTime = 10;

const PrefabpreStr = "prefab/"

const openTest = false;

@ccclass('Halloween')
export class Halloween extends Component {
    @property(Prefab)
    public item: Prefab = null;
    @property(Node)
    public testLayer: Node = null;
    @property(Node)
    public spine_miniGame: Node = null;
    @property([sp.SkeletonData])
    public winSpineData: Array<sp.SkeletonData> = [];
    @property([SpriteFrame])
    public buttonSprite: Array<SpriteFrame> = [];
    @property(Node)
    public layer_rule: Node = null;
    @property(Node)
    public lightSpine: Node = null;
    @property(Label)
    public label_pago: Label = null;
    @property(Node)
    public label_pressJoga: Node = null;
    @property(Node)
    public label_linhaDobra: Node = null;
    @property(Node)
    public rightJackpotNode: Node = null;
    @property(Node)
    public rightJackpotPlayer1: Node = null;
    @property(Node)
    public rightJackpotPlayer2: Node = null;
    @property(Node)
    public rightJackpotPanel: Node = null;
    @property(Node)
    public rightJackPotClone: Node = null;
    @property(Node)
    public rightJackPotShowNode: Node = null;
    @property(Node)
    public rightJackPotContent: Node = null;

    showNextMar() {
        // this._super(); 
        // this.delayMarqueueTime = 18; 
    }

    onLoad() {
        this.initData();
        this.initFunc();
        this.initEvent()
    }

    public autoGame: boolean = false;
    public rolling: boolean = false;
    public rollNode = [];
    public rollData: any = null;
    public stopTime = [0.5, 0.6, 0.7, 0.8, 0.9];
    public stopDt = 0;
    public jackpotDT = 0;
    public nowShowIdx = 0;
    public jackpotRecord = [];
    public scoreIndex = 0;
    public lineIndex = 0;
    public lineParent: Node = null
    public tagetParent: Node = null
    public layer_rollNode: Node = null
    public label_rateScore: Node = null
    public label_betScore: Node = null
    public label_playerScore: Node = null
    public label_roundScore: Node = null
    public label_gameLine: Node = null
    // public label_gameLine._line = 1; 
    public layer_jackpot: Node = null
    public button_autoGame: Node = null
    public button_doubleGame: Node = null
    public button_rollGame: Node = null
    public spine_winer: Node = null
    public layer_menu: Node = null
    public spine_winer2:Node = null;
    // public layer_menu.originalX = this.layer_menu.x = winSize.width / -2; 
    public audioManager: HalloweenAudioManager = null
    public lineArr = {};

    initData() {
        this.autoGame = false;
        this.rolling = false;
        this.rollNode = [];
        this.rollData = {};
        this.stopTime = [0.5, 0.6, 0.7, 0.8, 0.9];
        this.stopDt = 0;
        this.jackpotDT = 0;
        this.nowShowIdx = 0;
        this.jackpotRecord = [];
        this.scoreIndex = GameTool.getLocalStorageVaule("halloween_scoreIndex", 0);
        this.lineIndex = GameTool.getLocalStorageVaule("halloween_lineIndex", 4);
        this.lineParent = this.node.getChildByPath("layer_line/line");
        this.tagetParent = this.node.getChildByPath("layer_line/target2");
        this.layer_rollNode = this.node.getChildByPath("layer_rollNode");
        this.label_rateScore = this.node.getChildByPath("layer_roomInfo/sprite_rate/label_rateScore");
        this.label_betScore = this.node.getChildByPath("layer_roomInfo/sprite_betBox/label_betScore");
        this.label_playerScore = this.node.getChildByPath("layer_roomInfo/sprite_scoreBox/label_playerScore");
        this.label_roundScore = this.node.getChildByPath("layer_roomInfo/sprite_roundBox/label_roundScore");
        this.label_gameLine = this.node.getChildByPath("layer_button/button_changeLine/label_gameLine");
        this.label_gameLine["_line"] = 1;
        this.layer_jackpot = this.node.getChildByPath("layer_jackpot");
        this.button_autoGame = this.node.getChildByPath("layer_button/button_autoGame");
        this.button_doubleGame = this.node.getChildByPath("layer_button/button_doubleGame");
        this.button_rollGame = this.node.getChildByPath("layer_button/button_rollGame");
        this.spine_winer = this.node.getChildByPath("layer_spineAnim/spine_winer");
        this.spine_winer2 = this.node.getChildByPath("layer_spineAnim/spine_winer2");
        this.layer_menu = this.node.getChildByPath("layer_menu");
        this.layer_menu.position = v3(screen.windowSize.width / -2, this.layer_menu.position.y)
        this.layer_menu["originalX"] = screen.windowSize.width * -1;
        // this.layer_menu["originalX"] = 0
        this.audioManager = this.node.getComponent(HalloweenAudioManager);
        this.lineArr = {
            1: [6, 7, 8, 9, 10],
            2: [1, 2, 3, 4, 5],
            3: [11, 12, 13, 14, 15],
            4: [1, 7, 13, 9, 5],
            5: [11, 7, 3, 9, 15],
            6: [1, 2, 8, 14, 15],
            7: [11, 12, 8, 4, 5],
            8: [6, 12, 13, 14, 10],
            9: [6, 2, 3, 4, 10],
            10: [6, 2, 8, 14, 10],
            11: [6, 12, 8, 4, 10],
            12: [11, 7, 3, 4, 5],
            13: [1, 7, 13, 14, 15],
            14: [1, 2, 3, 9, 15],
            15: [11, 12, 13, 9, 5],
            16: [1, 2, 3, 4, 10],
            17: [11, 12, 13, 14, 10],
            18: [6, 2, 3, 4, 5],
            19: [6, 12, 13, 14, 15],
            20: [11, 7, 8, 9, 5],
            21: [1, 6, 11],
            22: [2, 7, 12],
            23: [3, 8, 13],
            24: [4, 9, 14],
            25: [5, 10, 15],
            26: [1, 7, 8, 14, 10],
            27: [6, 7, 13, 9, 10],
            28: [6, 7, 3, 9, 10],
            29: [6, 2, 8, 9, 10],
            30: [1, 7, 8, 9, 15]
        }
        this.spine_miniGame.getComponent(sp.Skeleton).setCompleteListener(() => {
            this.scheduleOnce(() => {
                this.goMiniGame();
                this.spine_miniGame.active = false;
            }, 1);
        })
        tween(this.label_linhaDobra.getComponent(UIOpacity))
            .repeat(99999999,
                tween().to(0.05, { opacity: 255 })
                    .delay(0.5)
                    .to(0.05, { opacity: 0 })
                    .delay(0.5)
            )
            .start().repeatForever();
    }

    initFunc() {
        this.initContentSpaceX();
        this.initItemContent();
        this.goDoubleGame("preload");
        this.audioManager.playBGM("game_bg");
    }

    initEvent() {
        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_START, this.gameStartCb, this)

        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_RESET, this.jackpotResetCb, this)
        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_DOUBLE, this.gameDoubleCb, this)

        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_CONFIG, this.gameConfigCb, this)

        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.RECHARGE_SUCCESS, this.RechangeSuccessCB, this)

        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE, this.scoreUpdate, this)
        HalloweenEventManager.instance.registerMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1, this.scoreUpdate1, this)
    }
    RechangeSuccessCB(event:MyEvent){
        let ret:CMD_S_User_Rechange_Success = event.detail as CMD_S_User_Rechange_Success;
        log("老虎 收到充值成功 消息")
        this.m_realScore  = ret.lScore
        this.refreshPlayerScore(ret.lScore);
    }
    gameStartCb(event: MyEvent) {
        let ret: CMD_HW_GameResult = event.detail as CMD_HW_GameResult;
        log("[gameStartCb] ret", ret)
        this.onRollData(ret)

    }

    jackpotResetCb(event: MyEvent) {
        let ret: CMD_HW_JackpotReset = event.detail as CMD_HW_JackpotReset;
        log("[jackpotResetCb] ret", ret)
        this.jackpotPool = ret.lJackPot;
    }

    gameDoubleCb(event: MyEvent) {
        let ret: CMD_HW_Double = event.detail as CMD_HW_Double;
        log("[gameDoubleCb] ret", ret)

        this.rollData.TotalScore = ret.TotalScore;
        let pstr = PrefabpreStr + "game_double"
        if (this.miniGameArr[pstr]) {
            log("[gameDoubleCb] okkkkkkk")
            this.miniGameArr[pstr].getComponent(HalloweenDOUBLE).refreshContent(ret)
        }
    }

    public m_realScore = 0;
    scoreUpdate(event:MyEvent){
        let ret:tagMobileUserInfoHead = event.detail as tagMobileUserInfoHead;
        log("[scoreUpdate] ret.lScore", ret.lScore)
        // this.refreshPlayerScore(ret.lScore)
        this.m_realScore = ret.lScore;
    }

    scoreUpdate1(){
        log("[scoreUpdate1] this.m_realScore", this.m_realScore)
        // this.refreshPlayerScore(this.m_realScore);
    }

    public gameConfig: CMD_HW_GameConfig = null;

    gameConfigCb(event: MyEvent) {
        let ret: CMD_HW_GameConfig = event.detail as CMD_HW_GameConfig;
        log("[gameConfigCb] ret", JSON.stringify(ret))

        this.gameConfig = ret;
        // this.bets = this.gameConfig.nJetton; 
        this.lineConfig = this.gameConfig.anBaseLine.splice(0, this.gameConfig.nScoreBase);
        this.scoreConfig = this.gameConfig.anScoreBase.splice(0, this.gameConfig.nScoreBase);
        // todo
        // this.getJackpotRecord();

        this.refreshLine();
        this.refreshPlayerBet();
        this.refreshPlayerScore(this.gameConfig.lUserMaxScore);
        this.setItemSpineByData(this.gameConfig.cbTableCardArray);

    }

    public contentStart = 0;
    public contentSpaceX = 0;

    initContentSpaceX() {
        let height = this.layer_rollNode.children[0].getComponent(UITransform).height;
        this.contentStart = height / 3 - (height / 3 / 2);
        this.contentSpaceX = height / 3;
    }

    initItemContent() {
        for (let i = 0; i < 5; i += 1) {
            for (let j = 0; j < 21; j += 1) {
                let item = instantiate(this.item);
                item.parent = this.layer_rollNode.children[i];
                item.position = v3(0, this.contentStart + this.contentSpaceX * j);
                // log("[tangligen] initItemContent y", item.position.y)
                item.active = item.position.y <= 543;
            }
        }
    }

    setItemSpineByData(data: any) {
        for (let i = 0; i < 5; i += 1) {
            let node = this.layer_rollNode.children[i];
            for (let j = 0; j < node.children.length; j += 1) {
                if (j < 3) {
                    node.children[j].getComponent(HalloweenItem).setValue(data[j][i]);
                } else {
                    node.children[j].getComponent(HalloweenItem).setValue(Math.floor(1 + Math.random() * 10));
                }
            }
        }
    }

    makeXieYi(m: any, s: any, data: any) {
        // todo
        // if (s == 1) { 
        // return MakeXieYi.makeRoll(data); 
        // } else if (s == 888) { 
        // return MakeXieYi.testRoll(data); 
        // } else if (s == 105) { 
        // return MakeXieYi.makeDouble(); 
        // } 
    }

    onEventSceneMessage(gameStatus: any, lookonUser: any, data: any) {
        // Global.print("GameSence onEventSceneMessage 场景消息  "); 
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // this.gameConfig = AnalyzeXieYi.analyze_GameConfig(dataView); 
        // this.bets = this.gameConfig.nJetton; 
        // this.lineConfig = this.gameConfig.anBaseLine.splice(0, this.gameConfig.nScoreBase); 
        // this.scoreConfig = this.gameConfig.anScoreBase.splice(0, this.gameConfig.nScoreBase); 
        // this.getJackpotRecord(); 
        // this.refreshLine(); 
        // this.refreshPlayerBet(); 
        // this.refreshPlayerScore(this.gameConfig.lUserMaxScore); 
        // this.setItemSpineByData(this.gameConfig.cbTableCardArray); 
    }

    onEventGameMessage(data: any) {
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // var msg = AnalyzeXieYi.analyzeData(msgHead.m, msgHead.s, dataView); 
        // switch (msgHead.s) { 
        // case GameProtocol.SUB_S_GAME_START: {     // 操作记录 
        // error("SGLB::结果", msg); 
        // this.onRollData(msg); 
        // } 
        // break; 
        // case GameProtocol.SUB_S_JACKPOT_RESET: {     // 操作记录 
        // this.jackpotPool = msg.lJackPot; 
        // } 
        // break; 
        // case 105: {     // 操作记录 
        // this.rollData.TotalScore = msg.TotalScore; 
        // this._game_double.getComponent("Halloween_DOUBLE").refreshContent(msg); 
        // error("double::结果", msg); 
        // } 
        // break; 
        // case GameProtocol.SUB_S_SEND_CONTROL_INFO: { 
        // this.onSubSendControlInfo(msg); 
        // } 
        // break; 
        // default: { 
        // Global.print("SGLBGameSence onEventGameMessage error "); 
        // } 
        // break; 
        // } 
    }

    refreshPlayerScore(score: any) {
        log("[refreshPlayerScore] score", score)
        // vv.globalUserInfo.setUserScore(score); 

        GlobalUserItem.lUserScore = Number(Number(score).toFixed(2));
        this.label_playerScore.getComponent(Label).string = Number(score).toFixed(2) + ''
        // this.label_playerScore.getComponent(Label).string = GameTool.formatString2Score(score); 
    }

    public scoreConfig: any = null;
    public lineConfig: any = null;

    refreshPlayerBet() {
        let score = this.scoreConfig[this.scoreIndex];
        let line = this.lineConfig[this.lineIndex];
        log("[refreshPlayerBet] score", score)
        log("[refreshPlayerBet] line", line)

        this.label_gameLine.getComponent(Label).string = line;
        this.label_gameLine["_line"] = line;
        this.label_rateScore.getComponent(Label).string = GameTool.formatString2Score(score);
        this.label_rateScore["_score"] = score;
        this.label_betScore.getComponent(Label).string = GameTool.formatString2Score(score * line);
        this.label_betScore["_score"] = score * line;
    }

    refreshLine() {
        let line = this.lineConfig[this.lineIndex];
        this.label_gameLine.getComponent(Label).string = line;
        this.label_gameLine["_line"] = line;
        for (let i = 0; i < this.lineParent.children.length; i += 1) {
            this.lineParent.children[i].active = i < line;
        }
        for (let i = 0; i < this.tagetParent.children.length; i += 1) {
            this.tagetParent.children[i].active = i >= line;
        }
        GameTool.setLocalStorageVaule("halloween_lineIndex", this.lineIndex);
        this.delayHideLine();
        this.refreshPlayerBet();
    }

    changeLine() {
        this.audioManager.playButton();
        if (this.rolling || !this.lineConfig) { return; }
        this.lineIndex += 1;
        if (!this.lineConfig[this.lineIndex]) {
            this.lineIndex = 0;
        }
        this.refreshLine();
    }

    changeMaxBet() {
        this.audioManager.playButton();
        if (this.rolling || !this.scoreConfig) { return; }
        this.scoreIndex = this.scoreConfig.length - 1;
        GameTool.getLocalStorageVaule("halloween_scoreIndex", this.scoreIndex);
        this.refreshPlayerBet();
    }

    changeBet() {
        this.audioManager.playButton();
        if (this.rolling || !this.scoreConfig) { return; }
        this.scoreIndex += 1;
        if (!this.scoreConfig[this.scoreIndex]) {
            this.scoreIndex = 0;
        }
        GameTool.getLocalStorageVaule("halloween_scoreIndex", this.scoreIndex);
        this.refreshPlayerBet();
    }

    addBet() {
        this.audioManager.playButton();
        if (this.rolling || !this.scoreConfig) { return; }
        this.scoreIndex += 1;
        if (!this.scoreConfig[this.scoreIndex]) {
            this.scoreIndex -= 1;
        }
        GameTool.getLocalStorageVaule("halloween_scoreIndex", this.scoreIndex);
        this.refreshPlayerBet();
    }

    reduceBet() {
        this.audioManager.playButton();
        if (this.rolling || !this.scoreConfig) { return; }
        this.scoreIndex -= 1;
        if (!this.scoreConfig[this.scoreIndex]) {
            this.scoreIndex = 0;
        }
        GameTool.getLocalStorageVaule("halloween_scoreIndex", this.scoreIndex);
        this.refreshPlayerBet();
    }

    public hiedLineFunc = null;
    delayHideLine() {
        this.hiedLineFunc && this.unschedule(this.hiedLineFunc);
        this.hiedLineFunc = () => {
            for (let i = 0; i < this.lineParent.children.length; i += 1) {
                this.lineParent.children[i].active = false;
            }
            this.hiedLineFunc = null;
        }
        this.scheduleOnce(this.hiedLineFunc, 1);
    }

    onRollData(msg: any) {
        log("[onRollData] msg", JSON.stringify(msg))
        this.rollData = msg;
    }

    endRoll() {
        let winScore = this.rollData.llWinScore
        let winScore2 = this.rollData.arrDoubleResult[0].score || this.rollData.arrDoubleResult[1].score;
        let doubleResult = this.rollData.nDoubleResult;
        this.label_roundScore.getComponent(Label).string = GameTool.formatString2Score(winScore);
        this.layer_rollNode.children.forEach((element) => {
            element.children.forEach((node) => {
                node.children[1].getComponent(sp.Skeleton).setAnimation(0, "a1", false);
            });
        });
        if (winScore > 0 || doubleResult > 0 || winScore2 > 0) {
            this.showSpineAnim();
            this.label_linhaDobra.active = true;
            this.label_pressJoga.active = false;
            this.button_doubleGame.active = true;
        }

        HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.EVENT_UPDATE_SCORE1)
    }

    public animFunc = null;
    public lightSpineArr: Array<Node> = [];
    showSpineAnim() {
        let animArr1 = {
            lineNode: [],
            spineNode: [],
        };
        let animArr2 = [];
        let boolArr = [];
        let originalArr = [...this.rollData.original_cbResultIcons[0], ...this.rollData.original_cbResultIcons[1], ...this.rollData.original_cbResultIcons[2]];
        for (let i = 0; i < this.rollData.cbResultLines.length; i += 1) {
            let obj = {
                lineNode: [],
                spineNode: [],
            };
            let lineData = this.rollData.cbResultLines[i];
            let typeID = lineData.cbFruitid;
            let showLine = typeID > 0;
            if (showLine) {
                let arr = this.lineArr[i + 1];
                let line = this.lineParent.children[i];
                animArr1.lineNode.push(line);
                obj.lineNode.push(line);
                for (let j = 0; j < arr.length; j += 1) {
                    let num = arr[j];
                    let node = this.lightSpineArr[num];
                    let nodeTypeID = originalArr[num - 1];
                    if (nodeTypeID == typeID) {
                        animArr1.spineNode.push(node);
                        obj.spineNode.push(node);
                    }
                }
                animArr2.push(obj);
            }
            if (typeID == 10 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_dg");
            } else if (typeID == 9 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_mfs");
            } else if (typeID == 8 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_em");
            } else if (typeID == 6 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_gs");
            } else if (typeID == 5 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_fxnw");
            } else if (typeID == 4 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_yl");
            } else if (typeID == 3 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_xxg");
            } else if (typeID == 2 && !boolArr[typeID]) {
                boolArr[typeID] = true;
                this.audioManager.playEffec("line_with_nw");
            }
        }
        animArr2.unshift(animArr1);
        let index = 0;
        this.animFunc = () => {
            if (!animArr2[index]) { index = 0; }
            let animData = animArr2[index];
            let lineNode = animData.lineNode;
            let spineNode = animData.spineNode;
            this.lineParent.children.forEach(element => {
                element.active = false;
            });
            lineNode.forEach(element => {
                element.active = true;
            });
            spineNode.forEach(element => {
                element.getComponent(HalloweenItem).showLightAni();
            });
            index += 1;
        }
        this.animFunc();
        this.schedule(this.animFunc, 1.5);
    }

    stopSpineAnim() {
        if (this.animFunc) {
            this.unschedule(this.animFunc);
            this.animFunc = null;
        }
        this.lineParent.children.forEach(element => {
            element.active = false;
        });
        this.layer_rollNode.children.forEach((child) => {
            child.children.forEach((element) => {
                element.getComponent(HalloweenItem).resetShow();
            });
        });
    }

    public miniGameIndex = 0;
    public miniGameArr: Map<string, Node> = new Map<string, Node>();
    goMiniGame(type: any = "") {
        let gameType = this.rollData.arrDoubleResult[this.miniGameIndex].cbGameType;
        log("[goMiniGame] gameType", gameType)
        let gameName = [null, "", "game_sz", "game_roll", "game_fcm", "game_dg"];
        let scripName = [null, "", HalloweenSZ, HalloweenRollGame, HalloweenFCM, HalloweenDG][gameType];
        let prefabUrl = PrefabpreStr + gameName[gameType];
        let bundle = assetManager.getBundle(HALLOWEEN_GAME_BUNDLE);
        if (!this.miniGameArr[prefabUrl]) {
            let gNode = ExternalFun.getBundlePrefabNode(bundle, prefabUrl)
            gNode.active = false;
            this.node.insertChild(gNode, 100)
            this.miniGameArr[prefabUrl] = gNode
        }

        if (type != "preload") {
            this.miniGameArr[prefabUrl].getComponent(scripName).activeMiniGame(this);
        }

        // window.nowBundle.load("resourcesPrefab/" + prefabUrl, Prefab, (err, prefab) => { 
        // if (err) { return; } 
        // let node = this["_" + prefabUrl]; 
        // if (!node) { 
        // this["_" + prefabUrl] = node = instantiate(prefab); 
        // node.parent = this.node; 
        // node.zIndex = 100; 
        // node.active = false; 
        // } 
        // if (type != "preload") { 
        // node.getComponent(scripName).activeMiniGame(this); 
        // } 
        // }) 
    }

    goDoubleGame(type: any) {
        this.audioManager.playButton();
        if (this.rolling) { return; }
        let prefabUrl = PrefabpreStr + "game_double";
        let bundle = assetManager.getBundle(HALLOWEEN_GAME_BUNDLE);
        if (!this.miniGameArr[prefabUrl]) {
            let gNode = ExternalFun.getBundlePrefabNode(bundle, prefabUrl)
            gNode.active = false;
            this.node.insertChild(gNode, 100)
            this.miniGameArr[prefabUrl] = gNode
        }

        if (type != "preload") {
            this.miniGameArr[prefabUrl].getComponent(HalloweenDOUBLE).activeMiniGame(this);
        }

        // window.nowBundle.load("resourcesPrefab/" + prefabUrl, Prefab, (err, prefab) => {
        //     if (err) { return; }
        //     let node = this["_" + prefabUrl];
        //     if (!node) {
        //         this["_" + prefabUrl] = node = instantiate(prefab);
        //         node.parent = this.node;
        //         node.zIndex = 100;
        //         node.active = false;
        //     }
        //     if (type != "preload") {
        //         node.getComponent("Halloween_DOUBLE").activeMiniGame(this);
        //     }
        // })
    }

    autoClick() {
        this.audioManager.playButton();
        if (this.autoGame) {
            this.autoGame = false;
            this.button_autoGame.getComponent(Sprite).spriteFrame = this.buttonSprite[0];
        }
        if (this.rolling) { return; }
        this.autoGame = true;
        this.button_autoGame.getComponent(Sprite).spriteFrame = this.buttonSprite[1];
        this.sendAutoRoll();
    }

    sendAutoRoll() {
        if (!this.autoGame) { return; }
        let bool1 = this.sendRoll();
        if (!bool1) {
            this.sendRoll();
        }
    }

    updateBtnMaterial(node:Node, state = true){
        let mtStr = state?`ui-sprite-material`:`ui-sprite-gray-material`
        node.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr);
    }

    public reConnectDt = 0;
    public overDex = 0;
    public spineSortArr = []

    sendRoll(event: any = null) {
        log("[sendRoll]")
        // test
        // this.goMiniGame()
        // return
        // let tg = event.target

        if (!this.button_rollGame.getComponent(Button).interactable) {
            log("[sendRoll] can not click")
            return
        }
        event && this.audioManager.playButton();
        if (this.rolling || !this.label_rateScore["_score"] || !this.label_gameLine["_line"]) { return false; }
        this.label_pago.string = "PAID:0";
        this.button_doubleGame.active = false;
        if (this.label_roundScore.getComponent(Label).string != "0") {
            log("[sendRoll] [this.rollData.TotalScore]", this.rollData.TotalScore)
            if (GlobalUserItem.lUserScore < this.rollData.TotalScore) {
                this.label_pago.string = "PAID:" + GameTool.formatString2Score(this.rollData.TotalScore - GlobalUserItem.lUserScore);
            }
            this.label_roundScore.getComponent(Label).string = "0";
            this.lightSpine.getComponent(sp.Skeleton).setAnimation(0, "a1", false);
            this.button_rollGame.getComponent(Sprite).spriteFrame = this.buttonSprite[2];
            this.refreshPlayerScore(this.rollData.TotalScore);
            this.label_pressJoga.active = true;
            this.label_linhaDobra.active = false;
            return false;
        }
        log("[sendRoll] _score", this.label_rateScore["_score"])
        log("[sendRoll] _line", this.label_gameLine["_line"])
        let lsStr = Number(GameTool.formatString2Score(this.label_rateScore["_score"] * this.label_gameLine["_line"]))
        if (GlobalUserItem.lUserScore < lsStr) {
            this.showLowLackMoney();
            if (this.autoGame) {
                this.autoGame = false;
                this.button_autoGame.getComponent(Sprite).spriteFrame = this.buttonSprite[0];
            }
            return true;
        }
        this.stopSpineAnim();
        let sl = Number(GameTool.formatString2Score(this.label_betScore["_score"]))
        this.refreshPlayerScore(GlobalUserItem.lUserScore - sl);
        this.button_rollGame.getComponent(Button).interactable = false;
        this.updateBtnMaterial(this.button_rollGame, false)
        this.layer_rollNode.children.forEach((element) => {
            // element.y = -226
            element.position = v3(element.position.x, -226)
            element.children.forEach((node) => {
                node.children[1].getComponent(sp.Skeleton).setAnimation(0, "a0", false);
            });
        });
        this.stopDt = 0;
        this.reConnectDt = 0;
        this.rolling = true;
        this.rollNode = [];
        this.overDex = 0;
        this.lightSpineArr = [];
        this.spineSortArr = [11, 6, 1, 12, 7, 2, 13, 8, 3, 14, 9, 4, 15, 10, 5];
        this.rollData = {};
        // todo
        // this.SendGameSocketData(1, {
        //     cbBaseScore: this.label_rateScore._score,
        //     cbLine: this.label_gameLine._line
        // });
        if(openTest){
            this.testDrawInfo()
            return true
        }
        HalloweenSocketManager.instance.sendScoreLine(this.label_rateScore["_score"], this.label_gameLine["_line"])

        return true;
    }

    testDrawInfo(){
        let infodgFcm = {
            "wChairID": 0,
            "cbResultIcons": [
                [
                    3,
                    8,
                    2,
                    3,
                    4
                ],
                [
                    1,
                    7,
                    6,
                    4,
                    5
                ],
                [
                    2,
                    8,
                    5,
                    5,
                    9
                ]
            ],
            "original_cbResultIcons": [
                [
                    2,
                    8,
                    5,
                    5,
                    9
                ],
                [
                    1,
                    7,
                    6,
                    4,
                    5
                ],
                [
                    3,
                    8,
                    2,
                    3,
                    4
                ]
            ],
            "cbLine": 0,
            "cbResultLines": [
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 6,
                    "cbFruitid": 5
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 6,
                    "cbFruitid": 5
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                },
                {
                    "cbRresultType": 0,
                    "cbFruitid": 0
                }
            ],
            "llWinScore": 0,
            "TotalScore": 91227.43,
            "nDoubleResult": 2,
            "arrDoubleResult": [
                {
                    "cbGameType": 4,
                    "nMult": 6,
                    "score": 24,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 4,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 1,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                },
                {
                    "cbGameType": 0,
                    "nMult": 0,
                    "score": 0,
                    "cbEnd": 0,
                    "cbTrigger": 0
                }
            ],
            "nDoubleScore": 4,
            "aIpDepositLottery": [
                0,
                0,
                0,
                0
            ]
        }

        let infoSuper = {"wChairID":0,"cbResultIcons":[[3,3,1,4,2],[2,3,3,4,6],[1,3,3,8,6]],"original_cbResultIcons":[[1,3,3,8,6],[2,3,3,4,6],[3,3,1,4,2]],"cbLine":0,"cbResultLines":[{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":5,"cbFruitid":3},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":5,"cbFruitid":3},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":5,"cbFruitid":3},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":5,"cbFruitid":3},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":9,"cbFruitid":3},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0},{"cbRresultType":0,"cbFruitid":0}],"llWinScore":140,"TotalScore":5.2,"nDoubleResult":1,"arrDoubleResult":[{"cbGameType":2,"nMult":2,"score":280,"cbEnd":1,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0},{"cbGameType":0,"nMult":0,"score":0,"cbEnd":0,"cbTrigger":0}],"nDoubleScore":140,"aIpDepositLottery":[0,0,0,0]}
        this.scheduleOnce(()=>{
            this.rollData = infoSuper
        }, .3)
    }

    showLowLackMoney() {
        log("[showLowLackMoney] todo")
        HalloweenEventManager.instance.postMsg("HALLOWEEN_SHOW_SHOP")
    }

    sendDouble() {
        // this.SendGameSocketData(105); 
        HalloweenSocketManager.instance.sendDouble();
    }

    AtestRoll() {
        let arr = [];
        this.testLayer.children.forEach((element) => {
            let label = element.getComponent(EditBox).string;
            arr.push(label ? parseInt(label) : Math.floor(1 + Math.random() * 10));
        })
        // this.SendGameSocketData(888, {
        //     cbTableCardArray: arr
        // });
        HalloweenSocketManager.instance.sendCardArry(arr);


        this.sendRoll();
    }

    public delayNextTime = 0;
    update(dt: any) {
        this.updateJackpot(dt);
        this.updateRoll(dt);
        if (this.delayNextTime <= 0) {
            this.jumpNextJackpot();
        } else {
            this.delayNextTime -= dt;
        }
    }

    public jackpotPool = [];
    updateJackpot(dt: any) {
        this.jackpotDT += dt;
        if (this.jackpotDT < 0.05 || !this.jackpotPool) {
            return;
        }
        this.jackpotDT = 0;
        for (let i = 0; i < 4; i += 1) {
            let label = this.layer_jackpot.children[i].getChildByName("label_number").getComponent(Label);
            if (!label["_realNumber"] || label["_realNumber"] > this.jackpotPool[i]) {
                label["_realNumber"] = this.jackpotPool[i] * 0.9;
            }
            label["_realNumber"] = label["_realNumber"] + (Math.random() * 500 / 100) + 0.8;
            label.string = GlobalUserItem.getCurrentTagStr() + (label["_realNumber"] / 100).toFixed(0);
        }
    }

    public restart = false;
    updateRoll(dt: any) {
        if (!this.rolling) {
            return;
        }
        if (this.rollData.cbResultIcons) {
            this.stopDt += dt;
        } else {
            this.reConnectDt += dt;
            
        }

        if (this.reConnectDt >= 5) {
            log("[updateRoll] this.reConnectDt maybe error too long")
        }
        // if (this.reConnectDt >= 5 && !this.restart) {
        //     this.restart = true;
        //     GameManagerBase.Instance().disconnectServer();
        //     this.scheduleOnce(() => { GameManagerBase.Instance().connectServer(); }, 0.5);
        // }
        this.layer_rollNode.children.forEach((element, index) => {
            if (this.stopDt <= this.stopTime[index]) {
                element.children.forEach(element1 => {
                    for (let i = 0; i < 150; i += 1) {
                        let posY = element1.position.y - 0.5;
                        element1.position = v3(element1.position.x, posY)
                        if (element1.position.y <= -75.5) {
                            // element.y = 3095.5;
                            element1.position = v3(element1.position.x, 3095.5)
                        }
                    }
                    // log("[updateRoll] stop postion", element.position);
                    element1.active = element1.position.y <= 543;
                });
            } else if (!this.rollNode[index]) {
                let arr = element.children.sort((a: Node, b: Node) => { return a.position.y - b.position.y });
                for (let i = 0, j = 0; i < arr.length; i += 1) {
                    let node = arr[i];
                    if (node.position.y > 515 && j < 3) {
                        if (!this.rollNode[index]) {
                            this.rollNode[index] = node;
                        }
                        node.getComponent(HalloweenItem).setValue(this.rollData.cbResultIcons[j][index]);
                        j += 1;
                        this.lightSpineArr[this.spineSortArr[this.overDex]] = node;
                        this.overDex += 1;
                    }
                }
            } if (this.rollNode[index] && typeof this.rollNode[index] == "object") {
                for (let i = 0; i < 150; i += 1) {
                    element.children.forEach(element1 => {
                        let posY = element1.position.y - 0.5;
                        element1.position = v3(element1.position.x, posY)
                        if (element1.position.y <= -75.5) {
                            // element.y = 3095.5;
                            element1.position = v3(element1.position.x, 3095.5)
                        }
                        if (element1 == this.rollNode[index] && element1.position.y == this.contentStart) {
                            i = 150;
                            this.rollNode[index] = true;
                            this.audioManager.playEffec("lineStop");
                        }
                        
                        // log("[updateRoll] stop1 postion", element1.position)
                    });
                }
                element.children.forEach(elementss => {
                    elementss.active = elementss.position.y <= 543;
                });
                if (this.rollNode[index] === true) {
                    let rollData = this.rollData;
                    tween(element)
                        .to(0.1, { position: v3(element.position.x, -250) }, { easing: 'sineOutIn' })
                        .to(0.1, { position: v3(element.position.x, -226) }, { easing: 'sineOutIn' })
                        .call(() => {
                            if (element.name === "content5") {
                                log("[tangligen] endRoll")
                                this.endRoll();
                            }
                        })
                        .start()
                    if (element.name === "content5") {
                        if (rollData.llWinScore == 0 && rollData.nDoubleResult == 0) {
                            this.scheduleOnce(() => {
                                this.rolling = false;
                                this.button_rollGame.getComponent(Button).interactable = true;
                                this.updateBtnMaterial(this.button_rollGame, true);
                                this.sendAutoRoll();
                            }, 0.5);
                        } else if (rollData.llWinScore > 0 || rollData.nDoubleResult > 0) {
                            let idx = null;
                            let idx2 = null;
                            let spineUrl = null;
                            let jackpot = this.rollData.aIpDepositLottery.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
                            let mult = this.rollData.llWinScore / this.label_betScore["_score"];
                            if (jackpot > 0) {
                                idx = 0;
                                idx2 = 3;
                                spineUrl = "Spines/JACKPOT"
                            } else if (mult >= 20) {
                                idx = 1;
                                idx2 = 3;
                                spineUrl = "Spines/APOCALYPTICWIN"
                            } else if (mult >= 10) {
                                idx = 2;
                                idx2 = 3;
                                spineUrl = "Spines/MASSIVEWIN"
                            } else if (mult >= 5) {
                                idx = 3;
                                idx2 = 2;
                                spineUrl = "Spines/HUGEWIN"
                            } else if (mult >= 3) {
                                idx = 4;
                                idx2 = 2;
                                spineUrl = "Spines/BIGWIN"
                            } else if (mult >= 2) {
                                idx = 5;
                                idx2 = 1;
                                spineUrl = "Spines/YOUWIN"
                            }
                            // todo
                            // window.nowBundle.loadDir(spineUrl, (err, assets) => { })
                            let fDir = "texture/"
                            assetManager.getBundle(HALLOWEEN_GAME_BUNDLE).loadDir(fDir + spineUrl)
                            this.scheduleOnce(() => {
                                let cb = () => {
                                    this.button_rollGame.getComponent(Sprite).spriteFrame = this.buttonSprite[3];
                                    if (rollData.nDoubleResult > 0) {
                                        let animName = [null, null, "a2", "a1", "a3", "a4"][rollData.arrDoubleResult[0].cbGameType];
                                        this.spine_miniGame.active = true;
                                        this.spine_miniGame.getComponent(sp.Skeleton).setAnimation(0, animName, false);
                                        this.miniGameIndex = 0;
                                        this.goMiniGame("preload");
                                        this.audioManager.playBGM("Intro_bg");
                                    } else if (rollData.llWinScore > 0) {
                                        this.rolling = false;
                                        this.button_rollGame.getComponent(Button).interactable = true;
                                        this.updateBtnMaterial(this.button_rollGame, true)
                                        this.sendAutoRoll();
                                    }
                                }
                                if (idx != null) {
                                    let comp = this.spine_winer.getComponent(HalloweenWinSpine);
                                    let sklData = this.winSpineData[idx];
                                    this.spine_winer2.active = true;
                                    comp.showSpine(idx, idx2, sklData, cb, this.autoGame, this.rollData.llWinScore);
                                } else {
                                    cb();
                                }
                            }, 1.5);
                        }
                    }
                }
            }
        });
    }

    onSubSendControlInfo(data: any) {
    }

    closeDebugInfo() {
        // let info1 = find("ControlInfo/info", this.node); 
        // let info2 = find("layer_test", this.node); 
        // let info3 = find("sendBtn", this.node); 
        // info1.active = !info1.active; 
        // info2.active = !info2.active; 
        // info3.active = !info3.active; 
    }

    showControlInfo() {
        // const infoNode = find("ControlInfo/info", this.node); 
        // if (!infoNode.active) return; 
        // let data = this._controlInfo; 
        // let txt = `<b>` 
        // + `<color=#ffffff>房间杀率：${parseFloat(data.RoomSha / 100.0).toFixed(2)}%</c> ` 
        // + `<color=#ffffff>触发系统赢：${parseFloat(data.RoomWin / 100.0).toFixed(2)}%</c> ` 
        // + `<color=#ffffff>触发系统输：${parseFloat(data.RoomLost / 100.0).toFixed(2)}%</c>\n` 
        // + ( 
        // (!!data.IsDanKong) ? ( 
        // `<color=#ffffff>单控有</c>  ` 
        // + `<color=#ffffff>单控玩家${(data.DanType == 1) ? "输" : ((data.DanType == 2) ? "赢" : "无")}</c> ` 
        // + `<color=#ffffff>随到${data.RoomSuiRate}%</c> ` 
        // + `<color=#ffffff>玩家: ${data.szNickName}</c> ` 
        // + `<color=#ffffff>门槛: ${data.DanMinBet}</c>` 
        // ) : ( 
        // (!!data.QunState) ? ( 
        // `<color=#ffffff>群控${(data.RoomResult == 1) ? "系统赢" : ((data.RoomResult == 2) ? "系统输" : "无控制")}</c>` 
        // + `<color=#ffffff>随到概率${parseFloat(data.RoomSuiRate / 100.0).toFixed(2)}%</c>\t` 
        // ) : ( 
        // `<color=#ffffff>单控无, 群控无</c>` 
        // ) 
        // ) 
        // ) 
        // + `<color=#ffffff>  控制值${data.cbControlValue}</c>` 
        // infoNode.getChildByName("label").getComponent(RichText).string = txt; 
    }

    onEventJackpotRecord(data: any) {
        log("[onEventJackpotRecord] data", data)
        // let dd = AnalyzeXieYi.analyze_JackpotRecord(data); 
        // this.jackpotRecord.push(dd); 
        // if (this.jackpotRecord.length == 1) { 
        // this.showWithNowIdx(); 
        // } 
    }

    onSocketHorseMessage(data: any) {
        // if (vv.config.ReviewApk) { return; } 
        // if (this.node.getChildByName("notice1") == null) { return; } 
        // Global.print(data) 
        // var str = data.szMessage; 
        // var list = str.split('##'); 
        // if (this.getGameKind() == list[0]) { 
        // var rewardTxt = ['', 'jackpot']; 
        // var gameinfo = GameConstant.getGameUiInfoByKindId(list[0]); 
        // var sstr = `Jogador <color=#65c7ff>${list[2]}</color> no jogo <color=#00ff00>${gameinfo.en_name}</color>, ganhou o prêmio ${rewardTxt[list[1]]}, ganha <color=#fff21a>R$${(list[3] / 100).toFixed(2)}</color>`; 
        // this.marqueueArr.push(sstr); 
        // if (!this.updateMaring) { 
        // this.updateMaring = true; 
        // this.schedule(this.updateMarqueue); 
        // } 
        // if (this.delayMarqueueTime <= 0) { 
        // this.delayMarqueueTime += 5; 
        // } 
        // } 
        // this.rightJackpotPanel.active = false; 
        // this.jackpotRecord.splice(0); 
        // this.nowShowIdx = 0; 
        // this.getJackpotRecord(); 
    }

    showWithNowIdx() {
        if (this.jackpotRecord.length <= 0) { return; }
        if (this.nowShowIdx >= this.jackpotRecord.length) { this.nowShowIdx = 0; }
        this.rightJackpotNode.active = true;
        let info = this.jackpotRecord[this.nowShowIdx];
        this.setItemInfos(this.rightJackpotPlayer1, info);
        // this.rightJackpotPlayer1.y = 0;
        this.rightJackpotPlayer1.position = v3(this.rightJackpotPlayer1.position.x, 0)
        // this.rightJackpotPlayer2.y = -60;
        this.rightJackpotPlayer2.position = v3(this.rightJackpotPlayer2.position.x, -60)
        this.delayNextTime = ShowNextJackpotTime;
    }

    jumpNextJackpot() {
        if (this.jackpotRecord.length < 2) {
            return;
        }
        this.nowShowIdx++;
        if (this.nowShowIdx >= this.jackpotRecord.length) {
            this.nowShowIdx = 0;
        }
        let info = this.jackpotRecord[this.nowShowIdx];
        let node1: Node = null;
        let node2: Node = null;
        if (this.rightJackpotPlayer1.position.y > this.rightJackpotPlayer2.position.y) {
            node1 = this.rightJackpotPlayer1;
            node2 = this.rightJackpotPlayer2;
        } else {
            node1 = this.rightJackpotPlayer2;
            node2 = this.rightJackpotPlayer1;
        }
        this.setItemInfos(node2, info);
        // node1.stopAllActions();
        // node2.stopAllActions();
        Tween.stopAllByTarget(node1)
        Tween.stopAllByTarget(node2)
        tween(node1)
            .to(1, { position: v3(node1.position.x, 60) })
            .call(() => {
                // node1.y = -60;
                node1.position = v3(node1.position.x, -60)
            })
            .start()
        tween(node2)
            .to(1, { position: v3(node2.position.x, 0) })
            .start()
        this.delayNextTime = ShowNextJackpotTime;
    }

    setItemInfos(node: any, info: any) {
        if (!node || !info) {
            return;
        }
        node.active = true;
        let uItem = {
            dwUserID: 0, dwCustomID: 0, wFaceID: info.cbFaceID
        }
        HeadSprite.showHeadImg(node.getChildByName("head").getChildByName("spr"), uItem)

        // node.getChildByName("head").getChildByName("spr").getComponent(Sprite).spriteFrame = vv.globalUserInfo.getHeadSpriteFrameByFaceID(info.cbFaceID);

        node.getChildByName("name").getComponent(Label).string = info.szNickName;
        node.getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + GameTool.formatString2Score(info.lLotteryMoney);
    }

    onClickShowJackpotUser() {
        log("[onClickShowJackpotUser]")
        this.audioManager.playButton();
        this.rightJackpotPanel.active = true;
        this.rightJackpotPanel.getChildByName("mark").active = true;
        for (let i = 0; i < 10; ++i) {
            let item = null;
            if (i >= this.rightJackPotContent.children.length) {
                item = instantiate(this.rightJackPotClone);
                item.parent = this.rightJackPotContent;
            } else {
                item = this.rightJackPotContent.children[i];
            }
            if (item) {
                let info = this.jackpotRecord[i];
                if (info) {
                    this.setItemInfos(item, info);
                } else {
                    item.active = false;
                }
            }
        }
        // this.rightJackPotShowNode.stopAllActions();
        Tween.stopAllByTarget(this.rightJackPotShowNode)
        this.rightJackPotShowNode.scale = v3(1, 0, 1);
        tween(this.rightJackPotShowNode)
            // .to(0.07, { scaleY: 1 })
            .to(0.07, { scale: v3(1, 1, 1) })
            .start()
    }

    onClickHideJackpotUser() {
        log("[onClickHideJackpotUser]")
        this.audioManager.playButton();
        this.rightJackpotPanel.getChildByName("mark").active = false;
        // this.rightJackPotShowNode.stopAllActions();
        Tween.stopAllByTarget(this.rightJackPotShowNode)
        this.rightJackPotShowNode.scale = v3(1, 1, 1);
        tween(this.rightJackPotShowNode)
            // .to(0.07, { scaleY: 0 })
            .to(0.07, { scale: v3(1, 0, 1) })
            .call(() => {
                this.rightJackpotPanel.active = false;
            })
            .start()
    }

    openMenu() {
        log("[openMenu]")
        // if (this.lockMenu) { return; }
        // this.lockMenu = true;
        this.audioManager.playButton();
        this.layer_menu.active = true;
        // this.layer_menu.stopAllActions();
        // Tween.stopAllByTarget(this.layer_menu)

        // // this.layer_menu.runAction(moveTo(0.3, v2(this.layer_menu.originalX + this.layer_menu.width, 0)).easing(easeSineOut())); 
        // log("[openMenu] x", this.layer_menu["originalX"])
        // tween(this.layer_menu)
        //     .to(.3, { position: v3(this.layer_menu["originalX"] + this.layer_menu.getComponent(UITransform).width, 0) }, { easing: "sineOut" })
        //     .call(()=>{
        //         this.lockMenu = false;
        //     })
        //     .start()

    }

    public lockMenu = false;
    closeMenu() {
        log("[closeMenu]")
        this.layer_menu.active = false;
        this.audioManager.playButton();
        // if (this.lockMenu) { return; }
        // this.lockMenu = true;
        // // this.layer_menu.stopAllActions();
        // Tween.stopAllByTarget(this.layer_menu)
        // tween(this.layer_menu)
        //     .to(.3, { position: v3(this.layer_menu["originalX"], 0) }, { easing: "sineIn" })
        //     .call(() => {
        //         this.lockMenu = false;
        //         this.layer_menu.active = false;
        //     })
        //     .start()

        // this.layer_menu.runAction(sequence(
        //     moveTo(0.3, v2(this.layer_menu.originalX, 0)).easing(easeSineIn()),
        //     callFunc(() => {
        //         this.lockMenu = false;
        //         this.layer_menu.active = false;
        //     })
        // ));
    }

    clickRule() {
        log("[clickRule]")
        this.layer_rule.active = !this.layer_rule.active;
    }

    LackOfGoldWillExitGame(type: any) {
        // this._LackFunction = () => { 
        // if (type == "low") { 
        // popScence.initPopScence("Desculpe, você não tem dinheiro suficiente para continuar o jogo.", this, () => { 
        // this.backHome(); 
        // this.exitGame(); 
        // }); 
        // } else { 
        // popScence.initPopScence("O seu dinheiro excedeu os requisitos do quarto. Por favor, vá para um quarto mais avançado. ", this, () => { 
        // this.backHome(); 
        // this.exitGame(); 
        // }); 
        // } 
        // } 
    }

    backHome() {
        this.audioManager.playButton();
        if (this.rolling) {
            // topTipMsg.showTopTipMsg("você colocou uma aposta,não pode sair do jogo");
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameComStr"))
            return;
        }
        this.rollData.TotalScore && (GlobalUserItem.lUserScore = this.rollData.TotalScore);
        GameFrameEngine.getInstance().StandUp(1);
        SceneManager.getInstance().showWaitLayer()
        // ScenceManager.Instance().gameBackScence();
        // GameManagerBase.Instance().setInGameServerID(-1);
        // this.exitGame();
        // this.node.destroy();
    }

}