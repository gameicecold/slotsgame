
import { _decorator, assetManager, color, Game, game, JsonAsset, Label, log, Node, sp, v3, tween, Tween } from 'cc';
const { ccclass, property } = _decorator;


import { GameBase } from '../../Hall/script/Game/GameBase';
import { CRASHScrollView } from './CRASHScrollView';
import { CRASHButtonManager } from './CRASHButtonManager';
import { CRASHMap } from './CRASHMap';
import { CRASHAudioManager } from './CRASHAudioManager';
import { CRASHAnimManager } from './CRASHAnimManager';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import GameTool from '../../../Script/Game/GameTool';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { CrashEventManager } from './manager/CrashEventManager';
import { CMD_CS_GameEnd, CMD_CS_GameStart, CMD_CS_StartFly, CMD_CS_StatusPlay, CMD_S_JumpRocket, CMD_S_PlaceJetton, CMD_S_SYS_Rate, CRASH_EVENT_CONFIG, CRASHConfig } from './CRASHProto';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { CrashChipButton } from './CrashChipButton';

@ccclass('CRASHBase')
export class CRASHBase extends GameBase {

    @property(JsonAsset)
    public m_json: JsonAsset = null;
    @property(Label)
    public tableid: Label = null;
    @property(Label)
    public map_mult: Label = null;

    @property([Node])
    public btnArr: Array<Node> = []

    public hideFunc = null;
    public showFunc = null;

    onLoad() {
        // game.setFrameRate(60); 
        // game.frameRate = 60;

        this.initData();
        this.initFunc();
        this.gameEventBind()
        this.randomRocket = [1, 2, 4, 6][Math.floor(Math.random() * 4)];

        for (let index = 0; index < this.btnArr.length; index++) {
            if (this.btnArr[index]) {
                this.btnArr[index].getComponent(CrashChipButton).setBtnType(index + 1);
            }

        }
        // this.hideFunc = () => {
        //     if ((this.node && this.node.active == false) || (this.node && this.node.parent == null)) { return; }
        //     GameManagerBase.Instance().disconnectServer();
        //     this.unscheduleAllCallbacks();
        //     Tween.stopAll();
        //     audioEngine.stopAllEffects();
        //     this.tip1.active = false;
        // }
        // this.showFunc = () => {
        //     if ((this.node && this.node.active == false) || (this.node && this.node.parent == null)) { return; }
        //     GameManagerBase.Instance().connectServer();
        //     this.unscheduleAllCallbacks();
        //     Tween.stopAll();
        //     audioEngine.stopAllEffects();
        //     this.tip1.active = false;
        // }
        // game.on(Game.EVENT_HIDE, this.hideFunc);
        // game.on(Game.EVENT_SHOW, this.showFunc);

        // this.initPlayer()
    }

    protected start(): void {
        this.initPlayer();

    }
    public json = null;
    public isJunp = false;
    public isBet = false;

    public CRASHScrollView: CRASHScrollView = null;
    public layer_player: Node = null;
    public sprite_head: Node = null
    public label_name: Node = null
    public label_ID: Node = null
    public label_score: Node = null;
    public CRASHAnimManager: CRASHAnimManager = null
    // public CRASHScrollView = this.node.getComponent("CRASHScrollView");
    public CRASHButtonManager: CRASHButtonManager = null
    public CRASHMap: CRASHMap = null;
    public CRASHAudioManager: CRASHAudioManager = null
    // public button_chipState: Node = null
    // public button_wait: Node = null
    // public button_noChip: Node = null
    // public button_cashOut: Node = null
    public tip1: Node = null
    public label_tipTime: Node = null
    // public label_mult: Node = null
    // public sprite_1: Node = null
    // public sprite_2: Node = null
    // public sprite_3: Node = null
    public label_getScore: Node = null
    public spine_boom: Node = null
    public spine_rocket: Node = null
    public label_chipScore: Node = null
    public historyRecord = [];
    public chipLowLimit = 0;
    public chipHighLimit = 0;
    public randomRocket = 0;
    public m_MyScore = 0;
    public m_MyScoreTmp = 0;
    public m_fly = false;
    public m_joinCurGame: Array<boolean> = [];
    public m_gameCount = false;

    initData() {

        this.m_joinCurGame = [false, false];
        this.layer_player = this.node.getChildByPath("layer_player");
        this.sprite_head = this.node.getChildByPath("layer_player/sprite_head");
        this.label_name = this.node.getChildByPath("layer_player/label_name");
        this.label_ID = this.node.getChildByPath("layer_player/label_ID");
        this.label_score = this.node.getChildByPath("layer_player/label_score");
        this.CRASHAnimManager = this.node.getComponent(CRASHAnimManager);
        this.CRASHScrollView = this.node.getComponent(CRASHScrollView);
        this.CRASHButtonManager = this.node.getComponent(CRASHButtonManager);
        this.CRASHMap = this.node.getChildByPath("layer_map/map").getComponent(CRASHMap);
        this.CRASHAudioManager = this.node.getComponent(CRASHAudioManager);
        // this.button_chipState = this.node.getChildByPath("layer_button/button_chipState");
        // this.button_wait = this.node.getChildByPath("layer_button/button_wait");
        // this.button_noChip = this.node.getChildByPath("layer_button/button_noChip");
        // this.button_cashOut = this.node.getChildByPath("layer_button/button_cashOut");
        this.tip1 = this.node.getChildByPath("layer_gameTip/tip1");
        this.label_tipTime = this.node.getChildByPath("layer_gameTip/tip1/label_tipTime");
        // this.label_mult = this.node.getChildByPath("layer_data/label_mult");
        // this.sprite_1 = this.node.getChildByPath("layer_data/sprite_1");
        // this.sprite_2 = this.node.getChildByPath("layer_data/sprite_2");
        // this.sprite_3 = this.node.getChildByPath("layer_data/sprite_3");
        this.label_getScore = this.node.getChildByPath("layer_data/label_getScore");
        this.spine_boom = this.node.getChildByPath("layer_map/map/rocket/spine_boom");
        this.spine_rocket = this.node.getChildByPath("layer_map/map/rocket");
        this.label_chipScore = this.node.getChildByPath("layer_input/label_chipScore");
        this.json = this.m_json.json;
        // this.CRASHScrollView.json = this.CRASHMap.json = this.json;
        this.isBet = false;
        this.historyRecord = [];
        this.chipLowLimit = 0;
        this.chipHighLimit = 0;
        this.isJunp = false;
        this.m_MyScore = GameTool.getScoreFmt(GlobalUserItem.lUserScore)
        this.m_MyScoreTmp = this.m_MyScore;
    }

    initFunc() {
    }

    public isVip = false;
    public needRecharge = false;
    public serverCanBet = false;
    public miniBet = 0
    public m_lastEndTime = 0;

    initScene(msg: CMD_CS_StatusPlay) {
        log("[initScene] msg", msg);
        // this.isVip = msg.cbIsVip == 0 ? false : true;
        this.isVip = false;
        // this.needRecharge = msg.cbNeedRecharge == 0 ? false : true;
        this.needRecharge = false;
        // 已下注 无法下注 其他任何时候都可以下注
        this.serverCanBet = msg.m_cbCanBet == 0 ? false : true;
        this.miniBet = msg.m_nMinBetScore;
        msg.nStartTime = msg.nStartTime + 2000;
        this.chipLowLimit = msg.m_nMinBetScore;
        // this.chipHighLimit = parseInt((msg.nChip[5]));

        // if (this.chipHighLimit < this.chipLowLimit) {
        //     this.chipHighLimit = 10000;
        // }

        // this.initHistory(msg.lMultiHistory)
        // this.CRASHScrollView.initHistory(msg.lMultiHistory)
        this.CRASHScrollView.m_resultX = msg.lMultiHistory;
        this.CRASHScrollView.initHistoryNew()
        this.resetCompData();
        // test
        // return
        // this.initPlayerChips(msg);
        // this.initPlayerJump(msg);


        this.randomRocket = 1

        // 当前局 自己是否下注了 
        // if (window.CRASH_ISBET) {
        //     window.CRASH_ISBET = false;
        //     msg.lBetScore[this.myselfPlayer.getChairID()] == 0 && topTipMsg.showTopTipMsg("Sua rede foi reconectada,aposta falhou");
        // } else if (msg.cbStatus == 101 && this.isJunp == false) {
        //     this.layer_player.setChildString("label_score", "R$: " + Global.formatString2Score(this.myselfPlayer.getUserScore() - msg.lBetScore[this.myselfPlayer.getChairID()]));
        // } if (msg.lBetScore[this.myselfPlayer.getChairID()]) {
        //     this.label_chipScore.getComponent(Label).string = Global.formatString2Score(msg.lBetScore[this.myselfPlayer.getChairID()]);
        // }

        switch (msg.cbStatus) {
            case 0:
                //
                break; //空闲中
            case 100:
                // 开始下注
                this.onBet(msg);
                break; //下注中
            case 101:
                this.spine_rocket.active = true;
                this.m_fly = true;
                this.onRocketFly(msg);
                break; //飞行中
            case 102:
                this.waitToStart()
                this.onGameEnd(msg);
                break; //结束
            default:
                break;
        }

        CrashEventManager.instance.postMsg("CRASH_init_scene")

    }

    gameEventBind() {
        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_WAIT_END, this.waitEndEvent, this)
        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_BET_END_TIME, this.betEndEvent, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_CHIPS_SERVER_RESP, this.chipsCallBack, this)
        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_CHIPS_SERVER_RESP1, this.CancelchipsCallBack, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_UPDATE_SCORE, this.updateUserScore, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, this.gameSceneEvent, this)
        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_GAME_START, this.gameStart, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_FLY_START, this.gameFly, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_GAEM_END, this.autoGameEnd, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_GAME_JUMP_ROCKET, this.jumpRocket, this)

        CrashEventManager.instance.registerMsg(CRASH_EVENT_CONFIG.EVENT_GAME_SYNC_RATE, this.syncGameRate, this)


    }
    /*------------------------------------------------- 消息接收 ------------------------------------------------*/
    // onSocketUpdateUniqueCode(data) {
    //     Global.print(`收到唯一对局码: (${data.strUniqueCode})`);
    // }

    onEventSceneMessage(gameStatus, lookonUser, data) {
        // Global.print("GameBase onEventSceneMessage 场景消息  gameStatus = " + gameStatus);
        // let dataView = new DataView(data.slice(8));
        // let typeCode = CRASHProto.typeCode;
        // this.sceneMessage(gameStatus, typeCode, dataView);
        // this.tableid.string = this.m_SelfPlayer.getTableID()+1
    }

    onEventGameMessage(data) {
        // Global.print("GameBase onEventGameMessage 游戏消息  ");
        // let typeCode = CRASHProto.typeCode;
        // let arr = new DataView(data.slice(0, 8));
        // let dataView = new DataView(data.slice(8));
        // let msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null };
        // this.GameMessage(msgHead, typeCode, dataView);
    }

    sceneMessage(gameStatus, typeCode, dataView) {
        // let msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_StatusPlay, CRASHProto);
        // this.initScene(msg);
        // Global.print(msg)
        // console.error(gameStatus, dataView, msg);
    }

    public m_isAutoStartGame = false;
    autoStartGame() {
        // 自动开始游戏
        // 1 开始前
        log("[autoStartGame]")
        this.m_isAutoStartGame = true;
        // todo rand time local
        this.onEndTime({ cbTimeLeave: 5 })
        // next onBet wait bet
    }
    waitEndEvent() {
        if (!this.m_isAutoStartGame) {
            return
        }
        log("[waitEndEvent]")
        // todo rand time?
        this.resetCompData()

        let ret = new CMD_CS_GameStart()
        ret.cbTimeLeave = 5
        this.onBet(ret)
    }
    betEndEvent() {
        // use to test
        if (!this.m_isAutoStartGame) {
            return
        }
        log("[betEndEvent]")
        // 随机一个
        this.randAddPlayer();

        // 上车?
        let jumpId = 100
        this.updatePlayerJump(jumpId, true, "Guest_1")

        this.onRocketFly({ nStartTime: 0 })

        this.scheduleOnce(function () {
            this.autoGameEnd();
        }, 30)
    }

    chipsCallBack(event: MyEvent) {
        let ret: CMD_S_PlaceJetton = event.detail as CMD_S_PlaceJetton;

        log("[chipsCallBack] ret cbButtonID", ret.cbButtonID)
        log("[chipsCallBack] ret cbOk", ret.cbOk)
        let cBtnNode = this.btnArr[ret.cbButtonID - 1]
        if (cBtnNode) {
            cBtnNode.getComponent(CrashChipButton).activeChipBtn()
            let jGame = this.m_joinCurGame[ret.cbButtonID - 1];
            if (ret.cbOk == 0) {
                // 游戏未开始 未开始飞
                if (!jGame) {
                    if (this.m_gameCount) {
                        // 如果已经开始倒计时了 无法取消
                        cBtnNode.getComponent(CrashChipButton).updateBtnStatus(1)
                    } else {
                        cBtnNode.getComponent(CrashChipButton).updateBtnStatus(3)
                    }
                } else {
                    cBtnNode.getComponent(CrashChipButton).updateBtnStatus(1)
                }

                cBtnNode.getComponent(CrashChipButton).m_chipOk = true;
                // this.m_MyScoreTmp -= cBtnNode.getComponent(CrashChipButton).m_currentChip;
                // this.addScoreAni(this.m_MyScoreTmp)

            } else {
                // 下注未成功
                cBtnNode.getComponent(CrashChipButton).updateBtnStatus(0)
                cBtnNode.getComponent(CrashChipButton).m_chipOk = false;

                this.m_MyScoreTmp += cBtnNode.getComponent(CrashChipButton).m_currentChip;
                // this.addScoreAni(this.m_MyScoreTmp)
                CrashEventManager.instance.postMsg("CRASH_SHOW_SHOP")
            }
        }
    }

    CancelchipsCallBack(event: MyEvent) {
        let ret: CMD_S_PlaceJetton = event.detail as CMD_S_PlaceJetton;

        log("[CancelchipsCallBack] ret cbButtonID", ret.cbButtonID)
        log("[CancelchipsCallBack] ret cbOk", ret.cbOk)
        let cBtnNode = this.btnArr[ret.cbButtonID - 1]
        if (cBtnNode) {
            cBtnNode.getComponent(CrashChipButton).activeChipBtn()
            if (ret.cbOk == 0) {
                cBtnNode.getComponent(CrashChipButton).updateBtnStatus(0)
                cBtnNode.getComponent(CrashChipButton).m_chipOk = false;
                // this.m_MyScoreTmp += cBtnNode.getComponent(CrashChipButton).m_currentChip;
                // this.addScoreAni(this.m_MyScoreTmp)

            } else {
                // 取消下注未成功
                cBtnNode.getComponent(CrashChipButton).updateBtnStatus(3)
                cBtnNode.getComponent(CrashChipButton).m_chipOk = true;                
            }
        }
    }

    randAddPlayer() {
        let rscore = 20
        // let testGname = "Guest_1"
        // this.updatePlayerChips(rscore, true, testGname);
        // add person todo
        for (let index = 0; index < 10; index++) {
            let testGname = `Guest_${index}`
            this.updatePlayerChips(Number(Math.floor(100 * Math.random())), true, testGname);
        }
    }

    waitToStart() {
        this.tip1.active = true;
        this.label_tipTime.getComponent(Label).string = 'Esperando';
        this.schedule(this.onGameEndShowLabel, 0.5)
    }

    autoGameEnd(event: MyEvent = null) {
        let ret: CMD_CS_GameEnd = new CMD_CS_GameEnd()
        if(event){
            ret = event.detail as CMD_CS_GameEnd;
        }
        // log("[autoGameEnd] ret", ret);
        log("[autoGameEnd] ret.lGameEndTimes", ret.lGameEndTimes)
        log("[autoGameEnd] ret.cbTimeLeave", ret.cbTimeLeave)
        // 结束飞行
        this.m_fly = false
        this.m_joinCurGame = [false, false];
        this.m_gameCount = false;

        // this.map_mult.string = ""
        log("[autoGameEnd] currentX", this.CRASHMap.m_curX);
        this.CRASHMap.stopXAni(ret.lGameEndTimes)

        // log("[autoGameEnd] this.CRASHMap.rateLabel", this.CRASHMap.rateLabel)
        log("[autoGameEnd] 1CRASHMap.m_gameEndX", this.CRASHMap.m_gameEndX)
        this.CRASHScrollView.m_resultX.unshift(ret.lGameEndTimes);
        this.CRASHScrollView.initHistoryNew();
        this.onGameEnd();
        // log("[autoGameEnd] 2CRASHMap.m_gameEndX", this.CRASHMap.m_gameEndX)
        // let num = 0;
        // let func = () => {
        //     this.label_tipTime.getComponent(Label).string = "novo jogo começará em " + num + " segundos";
        //     if (num <= 0) {
        //         this.unschedule(func);
        //         this.tip1.active = false;
        //         this.showBetData("hide");
        //     }
        //     num = (num + 1) % 3
        // }


        // 如果之前是 飞行状态
        for (let index = 0; index < this.btnArr.length; index++) {
            if (this.btnArr[index] && (this.btnArr[index].getComponent(CrashChipButton).m_btnStatus == 2
                || this.btnArr[index].getComponent(CrashChipButton).m_btnStatus == 1)) {
                this.btnArr[index].getComponent(CrashChipButton).updateBtnStatus(0)
                this.btnArr[index].getComponent(CrashChipButton).m_chipOk = false;
            }
        }
    }

    jumpRocket(event: MyEvent) {
        let ret: CMD_S_JumpRocket = event.detail as CMD_S_JumpRocket;
        log("[jumpRocket] ret", ret);
        if (ret.dwChairID == 0) {
            // 直接下车了 当前游戏结束
            // this.m_joinCurGame = [false,false];
            this.m_gameCount = false;
            let countX = ret.lTimes.toFixed(2);
            let mScore = ret.lBonus.toFixed(2);
            let btn = this.btnArr[ret.cbButtonID - 1]
            if (btn && btn.getComponent(CrashChipButton).m_currentChip > 0) {
                this.m_joinCurGame[ret.cbButtonID - 1] = false;
                // test
                // mScore = btn.getComponent(CrashChipButton).m_currentChip*ret.lTimes

                // let countX = ((Number(mScore) * btn.getComponent(CrashChipButton).m_currentChip)).toFixed(2);
                this.CRASHAnimManager.showAwardAni(countX, mScore, ret.cbButtonID - 1);
                // this.CRASHMap.addjumpNode1(countX, mScore)
                // 可下注
                btn.getComponent(CrashChipButton).updateBtnStatus(0)
                btn.getComponent(CrashChipButton).m_chipOk = false;
                btn.getComponent(CrashChipButton).activeChipBtn()
                btn.getComponent(CrashChipButton).setBtnText1(mScore)
                // add score
            } else {
                log("[jumpRocket] not found this btn")
            }

        }
        // addjumpNode

    }

    syncGameRate(event:MyEvent){
        let ret:CMD_S_SYS_Rate = event.detail as CMD_S_SYS_Rate;
        log("[syncGameRate] ret", ret.lRate);
        if(!this.m_fly){
            log("[syncGameRate] game not to start")
            return
        }

        log("[syncGameRate] curX", this.CRASHMap.m_curX)
        this.CRASHMap.startXAni(false, ret.lRate);
    }

    gameSceneEvent(event: MyEvent) {
        let ret: CMD_CS_StatusPlay = event.detail as CMD_CS_StatusPlay;
        log("[gameSceneEvent] ret", ret)
        this.initScene(ret)
    }
    gameStart(event: MyEvent) {
        let ret: CMD_CS_GameStart = event.detail as CMD_CS_GameStart;
        log("[gameStart] ret", ret)
        this.m_gameCount = true;
        // 如果玩家已经下注了 那只能等待下车
        for (let index = 0; index < this.btnArr.length; index++) {
            let btn = this.btnArr[index]
            // 开了自动下注 没下注
            if (btn && btn.getComponent(CrashChipButton).m_autoChips && !btn.getComponent(CrashChipButton).m_chipOk) {
                btn.getComponent(CrashChipButton).btnAutoChip()
            }

            if (btn && btn.getComponent(CrashChipButton).m_chipOk) {
                btn.getComponent(CrashChipButton).updateBtnStatus(1)
            }

        }

        this.resetCompData();
        this.onBet(ret);
    }

    gameFly(event: MyEvent) {
        let ret: CMD_CS_StartFly = event.detail as CMD_CS_StartFly;
        log("[gameFly] ret", ret)
        log("[gameFly] cbFlyMillSecond", ret.cbFlyMillSecond)
        log("[gameFly] lTimes", ret.lTimes)
        this.m_gameCount = false;
        this.CRASHMap.rocket.active = true;
        if (ret.nChairId == CRASHConfig.MY_CHIAR_POS) {
            // this.refreshMyScore(ret.nScore)
            // this.addScoreAni(ret.nScore)
            for (let index = 0; index < this.btnArr.length; index++) {
                let bt1 = this.btnArr[index]
                // 并且下注了
                if (bt1 && bt1.getComponent(CrashChipButton).m_chipOk) {
                    // 刷新按钮
                    this.m_joinCurGame[index] = true;
                    bt1.getComponent(CrashChipButton).updateBtnStatus(2)

                }
            }
        }
        // this.unschedule(this.onGameEndShowLabel);
        this.tip1.active = false;
        this.m_fly = true;
        this.onRocketFly({ nStartTime: 2000 });
    }
    setFlyTextBtn(xinfo: number) {
        // if (this.m_joinCurGame) {
        for (let index = 0; index < this.btnArr.length; index++) {
            if (this.btnArr[index] && this.m_joinCurGame[index]) {
                this.btnArr[index].getComponent(CrashChipButton).setBtnText(xinfo)
            }

        }
        // }
    }

    updateUserScore(event: MyEvent) {
        let item: tagMobileUserInfoHead = event.detail as tagMobileUserInfoHead;
        // this.refreshMyScore(item.lScore)
        this.m_MyScoreTmp = item.lScore;
        this.addScoreAni(item.lScore)
    }

    public m_aniFinish = false;

    addScoreAni(resultSocre = 0) {
        log("[addScoreAni] resultSocre", resultSocre)
        if (this.m_aniFinish) {
            this.m_aniFinish = false;
            Tween.stopAllByTarget(this.layer_player)
            this.addScoreAni(resultSocre);
            return
        }
        let retGap = (resultSocre - this.m_MyScore) / 20;
        let localMscore = this.m_MyScore;
        // this.schedule(() => {
        //     localMscore = localMscore + retGap;
        //     this.layer_player.getChildByName("label_score").getComponent(Label).string = "R$: " + Number(localMscore).toFixed(2);
        //     // test
        //     // log("[addScoreAni] ret", this.m_MyScore);
        // }, 0.025, 19)

        // setInterval(() => {

        // }, interval);
        let ani = tween(this.node)
            .call(() => {
                localMscore = localMscore + retGap;
                if(localMscore <= 0){
                    localMscore = 0;
                }
                // this.m_MyScore = this.m_MyScore + retGap;
                // log("[addScoreAni] change", localMscore)
                this.layer_player.getChildByName("label_score").getComponent(Label).string = "R$: " + Number(localMscore).toFixed(2);
            })
            .delay(0.025)
        // .start()
        tween(this.layer_player).repeat(20, ani).start()
        tween(this.layer_player).delay(0.025 * 21).call(() => {
            this.m_aniFinish = false;
            this.m_MyScore = localMscore;
            log("[addScoreAni] result score", this.m_MyScore);
        }).start()
        this.m_aniFinish = true;
    }

    GameMessage(msgHead, typeCode, dataView) {
        // let msg = null;
        // switch (msgHead.s) {
        //     case typeCode.SUB_S_GAME_FREE:             //空闲状态
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_FreeState, CRASHProto);
        //         this.onEndTime(msg);
        //         this.isBet = false;
        //         this.isJunp = false;
        //         break;
        //     case typeCode.SUB_S_GAME_START:            //游戏开始
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_GameStart, CRASHProto);
        //         this.resetCompData();
        //         this.onBet();
        //         break;
        //     case typeCode.SUB_S_PLACE_JETTON:          //用户下注
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_PlaceJetton, CRASHProto);
        //         this.updatePlayerChips(Global.formatString2Score(msg.lBetScore), this.getPlayerByChairID(msg.wChairID), true);
        //         this.refreshMyScore((msg.lLeftScore), msg.wChairID);
        //         break;
        //     case typeCode.SUB_S_ROCK_DOWN:             //用户下车
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_RockDown, CRASHProto);
        //         this.updatePlayerJump(msg.nDownPoint, this.getPlayerByChairID(msg.wChairID), true);
        //         this.refreshMyScore((msg.lLeftScore), msg.wChairID);
        //         break;
        //     case typeCode.SUB_S_GAME_END:              //游戏结束
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_GameEnd, CRASHProto);
        //         this.onGameEnd(msg);
        //         // let num = 0;
        //         // let func = () => {
        //         //     this.label_tipTime.getComponent(Label).string = "novo jogo começará em " + num + " segundos";
        //         //     if (num <= 0) {
        //         //         this.unschedule(func);
        //         //         this.tip1.active = false;
        //         //         this.showBetData("hide");
        //         //     }
        //         //     num = (num + 1) % 3
        //         // }
        //         this.tip1.active = true;
        //         this.label_tipTime.getComponent(Label).string = 'Esperando';
        //         this.schedule(this.onGameEndShowLabel, 0.5);----
        //         break;
        //     case typeCode.SUB_S_SEND_RECORD:         //游戏记录
        //         let record = [];
        //         dataView.pos = 0;
        //         for (let i = 0; i < dataView.buffer.byteLength / 2; i += 1) {
        //             record.push((Global.GetInt16(dataView) / 100).toFixed(2));
        //         }
        //         record.reverse();
        //         this.historyRecord = record;
        //         if (this.historyRecord.length > 13) {
        //             this.historyRecord.length = 13;
        //         }
        //         this.initHistory(this.historyRecord);
        //         break;
        //     case typeCode.SUB_S_PLACE_JETTON_FAIL:     //下注失败
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_PlaceBetFail, CRASHProto);
        //         break;
        //     case typeCode.SUB_S_TIME_NOTIFY:           //飞行时间通知
        //         msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_TimeNotify, CRASHProto);
        //         break;
        //     case typeCode.SUB_S_FLY_START:             //开始飞行
        //         this.onRocketFly();
        //         break;
        //     case typeCode.SUB_S_USER_INFO_SYNC:
        //         // msg = ProtoAnalysis.analysisData(dataView, CRASHProto.CMD_S_UserInfoSync, CRASHProto);

        //         let users = [];
        //         dataView.pos = 0;
        //         let len = Math.floor(dataView.buffer.byteLength / (34));
        //         for (let i = 0; i < len; ++i) {
        //             let dUser = {};
        //             dUser.cbChairID = Global.GetInt8(dataView);
        //             dUser.cbFlag = Global.GetInt8(dataView);
        //             dUser.szName = Global.gbk2Utf8(Global.Read2Char(dataView, 32));
        //             users.push(dUser);
        //         }
        //         Global.print(users);
        //         this.onUserInfos(users);
        //         break;
        //     default:
        //         break;
        // }
    }

    onUserInfos(userdata) {
        // for (let i = 0; i < userdata.length; ++i) {
        //     let info = userdata[i];
        //     if (info) {
        //         let player = this.getPlayerByChairID(info.cbChairID);
        //         if (info.cbFlag == 1) {
        //             if (player) {

        //             } else {
        //                 let citem = new CClientUserItem();
        //                 citem.m_UserInfo = {
        //                     wChairID: info.cbChairID,
        //                     wFaceID: info.cbChairID % 10 + 1,
        //                     szHeadHttp: info.cbChairID % 10 + 1,
        //                     dwUserID: info.cbChairID,
        //                     szNickName: info.szName
        //                 }
        //                 var tempPlayer = this.createPlayer(citem);
        //                 this.m_Players.push(tempPlayer);
        //             }
        //         } else {
        //             if (player) {
        //                 this.removeGamePlayerToList(player);
        //             }
        //         }
        //     }
        // }
    }
    /*----------------------------------------------------------------------------------------------------------*/
    resetCompData() {
        this.isBet = false;
        this.isJunp = false;

        this.spine_boom.active = false;
        this.CRASHScrollView.reset();
        this.CRASHMap.reset();
        this.CRASHButtonManager.reSetChipScore();
    }


    onBet(msg: CMD_CS_GameStart) {
        this.randomRocket = [1, 2, 4, 6][Math.floor(Math.random() * 4)];
        // this.button_chipState.active = true;

        // this.button_wait.active = false;
        // this.button_noChip.active = false;
        // this.button_cashOut.active = false;
        this.tip1.active = false;
        if (msg && msg.cbTimeLeave != null) {
            this.CRASHAnimManager.startBetAnim(msg.cbTimeLeave);
        } else {
            this.CRASHAnimManager.startBetAnim(0);
        }
        this.CRASHAudioManager.playTimeDown();
        this.showBetData("hide");
    }

    onRocketFly(msg = null) {
        // let nickName = this.myselfPlayer.getNickName();
        let nickName = GlobalUserItem.szNickName
        let uGameid = GlobalUserItem.dwGameID;
        this.spine_boom.active = false;
        // this.button_chipState.active = false;

        // this.button_wait.active = false;
        // this.button_cashOut.active = this.CRASHScrollView.dataMap[uGameid];
        // this.button_noChip.active = !this.button_cashOut.active;

        this.CRASHMap.rocket.getComponent(sp.Skeleton).enabled = true;
        this.CRASHMap.rocket.position = v3(0, 0, 0);

        this.CRASHMap.openSchedule(msg ? msg.nStartTime : 0);
        if (!msg) {
            this.CRASHAnimManager.rocketStart();
            this.CRASHAudioManager.playStart();
        }
        this.showBetData("fly");
        this.spine_rocket.getComponent(sp.Skeleton).setAnimation(0, "a" + this.randomRocket, true);

        !this.CRASHAudioManager.isPlayBGM && this.CRASHAudioManager.playBGM();
    }

    onGameEnd(msg: any = null) {
        // this.button_chipState.active = false;

        // this.button_wait.active = true;
        // this.button_noChip.active = false;
        // this.button_cashOut.active = false;

        // this.serverCanBet = true;

        this.CRASHMap.rocket.getComponent(sp.Skeleton).enabled = false;
        this.CRASHMap.closeSchedule();
        this.CRASHAnimManager.rocketBoom(this.CRASHMap.rocket);
        this.CRASHAudioManager.playBoom();

        if (msg) {
            this.CRASHMap.openSchedule(msg ? msg.nStartTime : 0);
            this.CRASHMap.closeSchedule();
            if (msg.nExplodePoint) {
                let mult = this.json[msg.nExplodePoint + 1].multiplier;
                this.CRASHMap.updateLabel(mult);
                if (this.historyRecord) {
                    this.historyRecord.unshift(mult / 100);
                    if (this.historyRecord.length > 13) {
                        this.historyRecord.length = 13;
                    }
                    this.initHistory(this.historyRecord);
                }

                // 手机震动
                // if (vv.audioMgr.shakeOpen) {
                //     vv.reflection.shake(200);
                //     this.node.runAction(
                //         repeat(
                //             sequence(
                //                 moveTo(0.02, v2(5, 7)),
                //                 moveTo(0.02, v2(-4, 3)),
                //                 moveTo(0.02, v2(8, 5)),
                //                 moveTo(0.02, v2(-8, -10)),
                //                 moveTo(0.02, v2(0, 0))
                //             ), 5
                //         )
                //     );
                // }

            }
        }

        this.showBetData("end");
        !this.CRASHAudioManager.isPlayBGM && this.CRASHAudioManager.playBGM();
    }

    onGameEndShowLabel() {
        this.label_tipTime.getComponent(Label).string += '.';
        if (this.label_tipTime.getComponent(Label).string === 'Esperando...') {
            this.label_tipTime.getComponent(Label).string = 'Esperando';
        }
    }

    onEndTime(msg) {
        this.unschedule(this.onGameEndShowLabel);
        let num = msg.cbTimeLeave ? msg.cbTimeLeave : 5;
        let func = () => {
            this.label_tipTime.getComponent(Label).string = "novo jogo começará em " + num + " segundos";
            if (num <= 0) {
                this.unschedule(func);
                this.tip1.active = false;
                this.showBetData("hide");
                CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_WAIT_END);
            }
            num -= 1;
        }
        this.tip1.active = true;
        func();
        this.schedule(func, 1);
        !this.CRASHAudioManager.isPlayBGM && this.CRASHAudioManager.playBGM();
    }



    initPlayer() {
        // this.myselfPlayer = this.getSelfPlayer();
        let name = GlobalUserItem.szNickName
        if (name.length > 6) {
            name = name.slice(0, 6);
            name += "...";
        }
        // this.layer_player.setChildString("label_name", name);
        this.layer_player.getChildByName("label_name").getComponent(Label).string = name
        // this.layer_player.setChildString("label_ID", "ID: " + this.myselfPlayer.getGameID());
        this.layer_player.getChildByName("label_ID").getComponent(Label).string = "ID: " + GlobalUserItem.dwGameID;

        // this.layer_player.setChildString("label_score", "R$: " + Global.formatString2Score(this.myselfPlayer.getUserScore()));
        this.layer_player.getChildByName("label_score").getComponent(Label).string = "R$: " + Number(GlobalUserItem.lUserScore).toFixed(2)

        // todo
        log("[initPlayer] head sprite")
        HeadSprite.showHeadImg(this.sprite_head, GlobalUserItem, true);
        // if (!this.faceId) {
        //     this.faceId = vv.globalUserInfo.getHeadSpriteFrameByFaceID(this.myselfPlayer.getHeadHttp());
        //     this.layer_player.setChildSpriteFrame("sprite_head", this.faceId);
        // }
    }

    initPlayerChips(msg) {
        log("[initPlayerChips] msg", msg)
        // let playerBetScore = msg.lBetScore;
        // for (let i = 0; i < playerBetScore.length; i += 1) {
        //     let chairID = i;
        //     let score = playerBetScore[i];
        //     score && this.updatePlayerChips(score, this.getPlayerByChairID(chairID));
        // }
    }

    initPlayerJump(msg) {
        let playerJumpPoint = msg.wDowmPoint;
        for (let i = 0; i < playerJumpPoint.length; i += 1) {
            let chairID = i;
            let jumpID = playerJumpPoint[i];
            jumpID && this.updatePlayerJump(jumpID, false);
        }
    }

    initHistory(msg) {
        this.CRASHScrollView.initHistory(msg);
    }

    updateHistory() {

    }

    updatePlayerChips(score, useAnim = false, nickName = "", pGameid = 0) {
        // 只有自己下注
        let playerData = {
            mult: null,
            score: score,
            name: nickName,
            dwGameId: pGameid,
        };

        this.CRASHScrollView.createNode(playerData, useAnim);
        this.refreshOnChip(playerData);
    }

    updatePlayerJump(jumpID, bool, nickName = "", faceId = 0, pGameid = 0) {
        // todo may not nickname
        let playerData = {
            jumpID: jumpID,
            name: nickName,
            headID: faceId,
            score: 0,
            rate: 0,
            dwGameId: pGameid
        };
        log("[updatePlayerJump] this.CRASHScrollView.dataMap", this.CRASHScrollView.dataMap)
        if (this.CRASHScrollView.dataMap[playerData.dwGameId]) {
            playerData.score = this.CRASHScrollView.refreshJump(playerData, bool);
            this.CRASHMap.addjumpNode(playerData, bool);
            this.refreshOnJump(playerData);
        }
    }

    refreshOnChip(playerData) {
        if (playerData.dwGameId == GlobalUserItem.dwGameID) {
            // window.CRASH_ISBET = this.isBet = true;
            // this.button_chipState.active = false;
            // this.button_wait.active = true;
            this.initPlayer();
        }
    }

    refreshOnJump(playerData) {
        if (playerData.name == GlobalUserItem.dwGameID) {
            this.isJunp = true;
            // this.button_cashOut.active = false;
            // this.button_wait.active = true;
            this.showBetData("fly");
            // this.CRASHMap.getScoreLabel.string = "+R$" + playerData.score;
        }
    }


    refreshMyScore(score, ChairID = 0) {
        // if (ChairID == this.myselfPlayer.getChairID()) {
        //     this.layer_player.setChildString("label_score", "R$: " + Global.formatString2Score(score));
        //     vv.globalUserInfo.setUserScore(score);
        // }

        this.layer_player.getChildByName("label_score").getComponent(Label).string = "R$: " + Number(score).toFixed(2);
        this.m_MyScore = parseFloat(Number(score).toFixed(2));
    }

    revTalk(data) {
        // todo
        log("[revTalk] data")
        // let databuf = ProtocolGameServer.CMD_GR_C_TableTalk.data();
        // let dataView = new DataView(data);
        // dataView.pos = 8;
        // databuf.Type = Global.GetUint8(dataView);
        // databuf.ChairID = Global.GetUint8(dataView);
        // databuf.String = Global.Read2CharUtf(dataView, 128);
        // databuf.TalkSize = Global.GetInt32(dataView);
        // databuf.TalkData = Global.Read2Char(dataView, data.byteLength - databuf.pos);

        // let player = this.getPlayerByChairID(databuf.ChairID);
        // if (player != null) {
        //     this.CRASHScrollView.creatChatNode(player.getHeadHttp(), databuf.String, player == this.myselfPlayer);
        // }
    }

    showBetData(state) {
        return
        // let bool = false;
        // if (this.isBet) {
        //     let data = this.CRASHScrollView.dataMap[GlobalUserItem.dwGameID];
        //     this.label_getScore.active = true;
        //     if (data && data.mult) {
        //         bool = true;
        //         this.label_getScore.getComponent(Label).color = color("#e5e127")
        //     } else {
        //         bool = false;
        //         this.label_getScore.getComponent(Label).color = color("#6B9C46");
        //     }
        // }
        // if (this.isBet && state == "fly") {
        //     this.sprite_1.active = !bool;
        //     this.sprite_2.active = bool;
        //     this.sprite_3.active = false;
        // } else if (this.isBet && state == "end") {
        //     this.sprite_1.active = false;
        //     this.sprite_2.active = bool;
        //     this.sprite_3.active = !bool;
        //     this.label_getScore.active = bool;
        // } else if (state == "hide") {
        //     this.spine_boom.active = false;
        //     this.sprite_1.active = false;
        //     this.sprite_2.active = false;
        //     this.sprite_3.active = false;
        //     this.label_getScore.active = false;
        //     // this.label_mult.getComponent(Label).string = "";
        // }
    }

    LackOfGoldWillExitGame(type) {
        // popScence.initPopScence("Desculpe, você não tem dinheiro suficiente para continuar o jogo.", this, () => {
        //     this.backHome();
        //     this.exitGame();
        // });
        ExternalFun.getTipLayer().showTip("Desculpe, você não tem dinheiro suficiente para continuar o jogo.", () => {
            GameFrameEngine.getInstance().StandUp(1)
        }, 1)
    }

    backHome() {
        // this.CRASHAudioManager.playButton();
        // if (this.isBet) {
        //     topTipMsg.showTopTipMsg("você colocou uma aposta,não pode sair do jogo");
        //     return;
        // }

        // game.setFrameRate(40);
        // game.off(game.EVENT_HIDE, this.hideFunc);
        // game.off(game.EVENT_SHOW, this.showFunc);

        // ScenceManager.Instance().gameBackScence();
        // GameManagerBase.Instance().setInGameServerID(-1);
        // this.exitGame();
    }

    exitGame() {
        // this._super();
        // this.node.destroy();
    }

}