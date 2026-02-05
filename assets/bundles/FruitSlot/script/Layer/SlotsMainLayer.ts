

/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { BaseFrame } from "../../../../Script/BaseFrame";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import WindowManager from "../../../../Script/Model/WindowManager";
import { ACTION_TAG, EventConst, GOOS_NAME, PRIZE_FLAG, SLOT_LINE_COUNT, SLOT_ROW_COUNT, WindowConst } from "../Config/SlotsCMD_GAME";
import { CMD_S_FailResult, CMD_S_GameConclude, CMD_S_JackPot_Reset } from "../Config/SlotsCMD_Server";
import { GameCmdManager } from "../DataManager/SlotsGameCmdManager";
import { GameDataManager } from "../DataManager/SlotsGameDataManager";
import { GameEventManager } from "../DataManager/SlotsGameEventManager";
import { Logic } from "../DataManager/SlotsLogic";
import SlotsComScroll from "./SlotsCombScroll";
import SlotsLine from "./SlotsLine";
import LuckyBoxLayer from "./SlotsLucyBoxLayer";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { Button, Component, Label, Prefab, _decorator, log, sp, Node, tween, Tween, v3, sys, assetManager, instantiate, Sprite, builtinResMgr } from "cc";
import { MyEvent } from "../../../../Script/Model/EventTargetManager";
const { ccclass, property } = _decorator;

@ccclass("SlotsMainLayer")
export default class SlotsMainLayer extends Component {

    @property(Button)
    btn_back: Button = null;
    @property(Button)
    btn_help: Button = null;
    @property(Button)
    btn_sound_on: Button = null;
    @property(Button)
    btn_sound_off: Button = null;
    @property(Button)
    btn_bet_sub: Button = null;
    @property(Button)
    btn_bet_add: Button = null;
    @property(Button)
    max_bet: Button = null;
    @property(Button)
    btn_atuo_down: Button = null;
    @property(Button)
    btn_start: Button = null;
    @property(Button)
    btn_stop: Button = null;

    @property(Node)
    autoLightPoint: Node = null; // 自动按钮上的亮点
    @property(Node)
    FruitNode: Node = null;      // 水果展示节点
    @property(Node)
    freeNode: Node = null;       // 免费次数节点
    @property(Node)
    LineNode: Node = null;       // 结算线展示节点

    @property(Label)
    betNum: Label = null;
    @property(Label)
    winNum: Label = null;
    @property(Label)
    goldNum: Label = null;
    @property(Label)
    jackPotNum: Label = null;    // 奖池
    @property(Label)
    freeText: Label = null;

    @property(sp.Skeleton)
    prizeLightAni: sp.Skeleton = null;

    @property(Prefab)
    luckyBoxLayerPrefab: Prefab = null; // 幸运盒
    @property(Prefab)
    upNodePrefab: Prefab = null; // 上层遮盖

    @property(Node)
    jackPotNumNew: Node = null;

    @property(Node)
    awardPanel:Node = null;

    @property(Label)
    awardLb:Label = null;



    private lineNodeSp: SlotsLine = null;
    private slotsCombScrollSp: SlotsComScroll = null;

    public mLuckyBoxLayer: Node = null;

    onLoad() {
        this.addEvent();
        this.initView();
        
    }

    start() {
        this.lineNodeSp = this.LineNode.getComponent(SlotsLine);
        this.slotsCombScrollSp = this.FruitNode.getComponent(SlotsComScroll);
    }

    showAwardNum(cb = null){

        this.awardPanel.active = true;
        let num1 = 0;
        if (GameDataManager.instance.bIsPrizeLucky == true) {
            num1 = GameDataManager.instance.nFreeCount;
        } else {
            num1 = (GameDataManager.instance.nFreeCount - GameDataManager.instance.nFreepinWin);
        }

        GameDataManager.playEffect(WindowConst.SOUND_PRIZE_FREE);

        this.awardLb.string = num1 + ""
        this.awardPanel.scale = v3(0,0,0)
        tween(this.awardPanel)
        .to(.2,{scale:v3(1,1,1)})
        .delay(1)
        .to(.2, {scale:v3(0,0,0)})
        .call(()=>{
            this.awardPanel.active = false
            if(cb) cb();
        })
        .start()
    }

    protected onDisable(): void {
        // this.node.stopAllActions();
        tween(this.node).stop()
        Tween.stopAllByTarget(this.node)

        if (this.m_jackPotTimer) {
            clearInterval(this.m_jackPotTimer)
            this.m_jackPotTimer = null
        }
    }

    addEvent() {
        this.btn_back.node.on("click", this.gameExitFunc, this)
        this.btn_help.node.on("click", this.helpBtnFunc, this)
        this.btn_sound_off.node.on("click", this.soundOffBtnFunc, this)
        this.btn_sound_on.node.on("click", this.soundOnBtnFunc, this)
        this.btn_bet_sub.node.on("click", this.subBetBtnFunc, this)
        this.btn_bet_add.node.on("click", this.addBetBtnFunc, this)
        this.max_bet.node.on("click", this.maxBetBtnFunc, this)
        this.btn_atuo_down.node.on("click", this.autoPlayFunc, this)
        this.btn_start.node.on("click", this.startBtnFunc, this)
        this.btn_stop.node.on("click", this.stopBtnFunc, this)

        GameEventManager.instance.registerMsg(EventConst.CHECK_TO_STARTGAME, this.onCheckToStartGame, this);
        GameEventManager.instance.registerMsg(EventConst.STOP_WAIT_RESPOND, this.stopWaitBetRespond, this);
        GameEventManager.instance.registerMsg(EventConst.UPDATE_BET, this.setBetNum, this);
        GameEventManager.instance.registerMsg(EventConst.UPDATE_GOLD, this.updateGoldNum, this);
        GameEventManager.instance.registerMsg(EventConst.UPDATE_POT, this.setJackPotNum, this);
        GameEventManager.instance.registerMsg(EventConst.START_UPDATE_POT, this.startUpdatePot, this);
        GameEventManager.instance.registerMsg(EventConst.RESET_POT, this.onResetPot, this);
        GameEventManager.instance.registerMsg(EventConst.GAME_END, this.onGameEnd, this);
        GameEventManager.instance.registerMsg(EventConst.BET_FAIL, this.onBetFail, this);
        GameEventManager.instance.registerMsg(EventConst.CALC_RESULT, this.onCalcResult, this)
        GameEventManager.instance.registerMsg(EventConst.UPDATE_WIN, this.updateWinNum, this)
        GameEventManager.instance.registerMsg(EventConst.SET_FREE_END, this.onSetFreeEnd, this)

        GameEventManager.instance.registerMsg(EventConst.UPDATE_POT1, this.onUpdatePot, this);
    }

    // 初始化界面
    initView() {
        this.setGoldNum();
        this.setBetNum();
        this.setWinNum(0);
        // this.setJackPotNum();
        this.updateAutoState(false);
        this.btn_start.node.active = true;
        this.btn_stop.node.active = false;
        this.prizeLightAni.node.active = false;
        // 设置声音按钮
        this.setSounds(false);
    }

    // 设置金币
    setGoldNum(num: number = null) {
        if (num == null) {
            num = GameDataManager.instance.nCurrMyGold;
        }
        log("[setGoldNum] num", num)
        this.goldNum.string = GameTool.getGoldText(num);
    }

    updateGoldNum() {
        let num = GameDataManager.instance.nCurrMyGold;
        this.setGoldNum(num);
    }

    // 设置下注金额
    setBetNum() {
        let pNum = 0;
        if (GameDataManager.instance.BetNumList.length > 0) {
            pNum = GameDataManager.instance.BetNumList[GameDataManager.instance.nBetIndex] || GameDataManager.instance.BetNumList[0];
        }
        this.betNum.string = "" + pNum;
    }

    // 设置胜利金额
    setWinNum(num: number) {
        this.winNum.string = GameTool.getGoldText(num);
    }

    updateWinNum(data) {
        let num = data.detail;
        this.setWinNum(num);
    }

    public getWinNum(): number {
        let numStr = this.winNum.string;
        if (numStr == "") {
            return 0;
        }

        return Number(numStr);
    }

    // 设置奖池
    setJackPotNum() {
        log("更新奖池")
        // let currNum = 0;
        // let currStr = this.jackPotNum.string;
        // if (currStr != "")
        // {
        //     currNum = Number(currStr);
        // }
        // let newNum = GameDataManager.instance.nJackpotGold;
        // let addNum = newNum - currNum;
        // if (addNum == 0)
        // {
        //     this.jackPotNum.string = GameTool.getGoldText(GameDataManager.instance.nJackpotGold);
        // }
        // else
        // {
        //     let cellNum = Math.floor(addNum / 10);
        //     if (cellNum == 0)
        //     {
        //         if (addNum > 0)
        //         {
        //             cellNum = 1;
        //         }else
        //         {
        //             cellNum = -1;
        //         } 
        //     }
        //     ExternalFun.showScrollScore(this.jackPotNum.node, this.jackPotNum, currNum, addNum, cellNum, 1, 0.1, false);
        // }
        // start
        this.showSrollAni(GameDataManager.instance.nJackpotGold.toFixed(0))
    }

    setJackPotNum1() {
        // again
        this.stopJackPotNumAni1(GameDataManager.instance.nJackpotGold.toFixed(0))

        // this.showSrollAni(GameDataManager.instance.nJackpotGold.toFixed(2))
    }

    private m_jakPotAniArr = [
        -361, -323, -285, -247, -209, -171, -133, -95, -57, -19
    ]
    // start init it
    private m_srollAniIsFinish = false;
    private m_srollAniIsFinish1 = false;

    showSrollAni(num) {
        if (this.jackPotNumNew["num"] == num) {
            log("[showSrollAni] num same", num);
            return
        }
        if (this.m_srollAniIsFinish) {
            log("[showSrollAni] this.m_srollAniIsFinish not finish")
            return
        }

        log("[showSrollAni] num", num)
        this.m_srollAniIsFinish = true;
        let MAX_NUM = 9
        for (let index = 0; index < MAX_NUM; index++) {
            // 排除 小数点
            // if (index != 6) {
                // log("[showSrollAni] index", index)
                let aniNode = this.jackPotNumNew.getChildByName(`lb${index}`)
                aniNode["finishNum"] = 0;
                let posX = aniNode.position.x;
                aniNode.setPosition(v3(posX, -19))
                let randTime = (Math.random() * 100 + 200) / 1000;

                // tween(aniNode).stop()
                Tween.stopAllByTarget(aniNode)

                let tAni = tween()
                    .to(randTime, { position: v3(posX, -400, 0) })
                    .call(() => {
                        // log("[showSrollAni] aniNodeName", aniNode.name)
                        aniNode.setPosition(v3(posX, -19))
                    })
                tween(aniNode).repeatForever(tAni).start();
            // }
        }

        this.stopJackPotNumAni(num)
        this.jackPotNumNew["num"] = num;
    }

    // stop ani
    stopJackPotNumAni(num) {
        if (this.jackPotNumNew["num"] == num) {
            log("[stopJackPotNumAni] num same", num);
            return
        }
        if (this.m_srollAniIsFinish1) {
            log("[stopJackPotNumAni] m_srollAniIsFinish1")
            return
        }
        this.m_srollAniIsFinish1 = true
        let MAX_NUM = 9;
        this.jackPotNumNew["num"] = num;
        num = num.padStart(MAX_NUM, "0")
        var iDx = MAX_NUM - 1;
        var aniF = tween()
            .call(() => {
                if (iDx >= 0) {
                    // set number
                    // dot not content
                    // if (iDx != 6) {
                        this.jackPotNumNew.getChildByName(`lb${iDx}`)["finishNum"] = num[iDx];
                        let ctg = this.jackPotNumNew.getChildByName(`lb${iDx}`)
                        let posX = ctg.position.x
                        Tween.stopAllByTarget(ctg)
                        let aniNum = Number(num[iDx])
                        // log("[stopJackPotNumAni] IDx", iDx)
                        // log("[stopJackPotNumAni] 1ctg posX", posX)

                        // ctg.setPosition(v3(posX, this.m_jakPotAniArr[aniNum]))

                        tween(ctg)
                            .to(.01, { position: v3(posX, this.m_jakPotAniArr[aniNum]) })
                            .call(() => {
                                // log("[stopJackPotNumAni] ctg", ctg.name)
                                // log("[stopJackPotNumAni] ctg posX", posX)
                                // posX = ctg.position.x;
                                ctg.setPosition(v3(posX, this.m_jakPotAniArr[aniNum] - 70))
                            })
                            // .by(.2, {easing:"elasticInOut", position:v3(0, 70, 0)})
                            // .by(.2, { position: v3(0, 70) })
                            .by(.2, { position: v3(0, 70) }, { easing: "elasticInOut" })
                            .start()
                    // }

                } else {
                    this.m_srollAniIsFinish = false;
                    this.m_srollAniIsFinish1 = false;
                    Tween.stopAllByTarget(this.jackPotNumNew)
                }
                iDx--;
            })
            .delay(.6)

        this.scheduleOnce(() => {
            tween(this.jackPotNumNew).repeatForever(aniF).start()
        }, 1);
    }

    stopJackPotNumAni1(num) {
        if (this.jackPotNumNew["num"] == num) {
            log("[stopJackPotNumAni1] num same", num);
            return
        }
        if (this.m_srollAniIsFinish1) {
            log("[stopJackPotNumAni1] m_srollAniIsFinish1")
            return
        }
        this.m_srollAniIsFinish1 = true
        let MAX_NUM = 9;
        this.jackPotNumNew["num"] = num;
        num = num.padStart(MAX_NUM, "0")
        var iDx = MAX_NUM - 1;
        var aniF = tween()
            .call(() => {
                if (iDx >= 0) {
                    // set number
                    // dot not content
                    let orgNum = this.jackPotNumNew.getChildByName(`lb${iDx}`)["finishNum"]
                    // if (iDx != 6 && orgNum != num[iDx]) {
                        this.jackPotNumNew.getChildByName(`lb${iDx}`)["finishNum"] = num[iDx];
                        // log("[stopJackPotNumAni1] IDx", iDx)
                        let ctg = this.jackPotNumNew.getChildByName(`lb${iDx}`)
                        let posX = ctg.position.x
                        Tween.stopAllByTarget(ctg)
                        let aniNum = Number(num[iDx])
                        tween(ctg)
                            .to(.01, { position: v3(posX, this.m_jakPotAniArr[aniNum]) })
                            .call(() => {
                                ctg.setPosition(v3(posX, this.m_jakPotAniArr[aniNum] - 70))
                            })
                            .by(.2, { position: v3(0, 70) }, { easing: "elasticInOut" })
                            // .by(.2, { position: v3(posX, 70) })
                            .start()
                    // }

                } else {
                    this.m_srollAniIsFinish1 = false;
                    Tween.stopAllByTarget(this.jackPotNumNew)
                }
                iDx--;
            })
            .delay(.3)

        tween(this.jackPotNumNew).repeatForever(aniF).start()
    }

    // 开启定时更新奖池
    public m_jackPotTimer = null
    startUpdatePot() {
        if (this.m_jackPotTimer) {
            clearInterval(this.m_jackPotTimer)
            this.m_jackPotTimer = null
        }

        this.m_jackPotTimer = setInterval(() => {

            if (BaseFrame.getInstance().isSocketConnected()) {
                log("[addPotFunc] sendReqJackPot");
                GameCmdManager.intsance.sendReqJackPot()
            } else {
                // socket closed
                if (this.m_jackPotTimer) {
                    clearInterval(this.m_jackPotTimer)
                    this.m_jackPotTimer = null
                }
            }
            // 10s req
        }, 10 * 1000)
    }

    // 刷新免费次数
    updateFreeTimes() {
        if (GameDataManager.instance.nFreeCount == 0) {
            this.freeNode.active = false;
        } else {
            this.freeNode.active = true;
            if (GameDataManager.instance.bIsPrizeLucky == true) {
                this.freeText.string = GlobalLanText.getStr("slotsMainLayer_string1") + GameDataManager.instance.nFreeCount;
            } else {
                this.freeText.string = GlobalLanText.getStr("slotsMainLayer_string1") + (GameDataManager.instance.nFreeCount - GameDataManager.instance.nFreepinWin);
            }
        }
    }


    // 设置自动玩状态
    updateAutoState(isShow: boolean) {
        this.autoLightPoint.active = isShow;
    }

    // 设置声音
    setSounds(bFlag: boolean) {
        let enable = GlobalUserItem.bSoundAble || GlobalUserItem.bEffectAble;

        if (bFlag) enable = !enable;

        if (bFlag) {
            GlobalUserItem.bSoundAble = enable;
            GlobalUserItem.bEffectAble = enable;
            if (enable) {
                GlobalUserItem.nSound = 1;
                GlobalUserItem.nEffect = 1;
            } else {
                GlobalUserItem.nSound = 0;
                GlobalUserItem.nEffect = 0;
            }
            AudioPlay.getInstance().setVoiceVolume(GlobalUserItem.nSound);
            AudioPlay.getInstance().setEffectsVolume(GlobalUserItem.nEffect);
            sys.localStorage.setItem('bSoundAble', GlobalUserItem.nSound);
            sys.localStorage.setItem('bEffectAble', GlobalUserItem.nEffect);
        }

        if (enable) {
            this.btn_sound_on.node.active = true;
            this.btn_sound_off.node.active = false;
            GameEventManager.instance.postMsg(EventConst.PLAY_MUSIC, WindowConst.SOUND_SLOT_BACKGROUND);
        } else {
            this.btn_sound_on.node.active = false;
            this.btn_sound_off.node.active = true;
        }
    }

    // 开始玩
    startSlot() {
        let self = this;
        let betFailure = function () {
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("slotsMainLayer_str1"));
            self.btn_start.interactable = true;
            self.btn_start.node.active = true;
            self.btn_stop.node.active = false;
            self.btn_back.interactable = true;
            GameDataManager.instance.isAutoPlay = false;
            self.btn_atuo_down.interactable = true;
            self.updateAutoState(false)
            self.updateGameBtns(true)
        }

        // 发送消息
        let index = GameDataManager.instance.nBetIndex;
        GameCmdManager.intsance.sendStart(index);

        // 5秒内没有回复，判定失败
        // let pAction:Action = sequence(delayTime(5), callFunc(function(){
        //     GameDataManager.instance.tempData = {};
        //     GameDataManager.instance.tempData.nFreeCount = GameDataManager.instance.nFreeCount;
        //     GameDataManager.instance.tempData.isAutoPlay = GameDataManager.instance.isAutoPlay;
        //     betFailure();
        // }))
        // pAction.setTag(ACTION_TAG.WAIT_BET_RESPOND);
        // this.node.runAction(pAction)

        tween(this.node)
            .tag(ACTION_TAG.WAIT_BET_RESPOND)
            .delay(5)
            .call(() => {
                GameDataManager.instance.tempData = {};
                GameDataManager.instance.tempData.nFreeCount = GameDataManager.instance.nFreeCount;
                GameDataManager.instance.tempData.isAutoPlay = GameDataManager.instance.isAutoPlay;
                betFailure();
            })
            .start()
    }

    // 检查是否直接开始游戏
    onCheckToStartGame() {
        if (GameDataManager.instance.isAutoPlay == true || GameDataManager.instance.nFreeCount > 0) {
            if (this.mLuckyBoxLayer == null && this.node.getChildByName("upNode") == null) {
                this.startGame();
            }
        }else{
            if(GlobalUserItem.needStartGameOnce){
                GlobalUserItem.needStartGameOnce = false
                // start once
                this.startBtnFunc()
            }
        }
    }

    // 停止等待下注回复的动作
    stopWaitBetRespond() {
        // this.node.stopActionByTag(ACTION_TAG.WAIT_BET_RESPOND);
        Tween.stopAllByTag(ACTION_TAG.WAIT_BET_RESPOND, this.node)
    }

    // 需要充值才能进入房间
    onLogonRoomNeedRecharge(msg: string) {
        // ExternalFun.getTipLayer().showTip(msg, () => {
            //
        log("显示商城")
        ExternalFun.getEventCenter().emit("addCashLayer");

        // }, 2);
    }

    // 开始重置(开启转动前准备)
    startReset() {
        log("[startReset]")
        this.removeLines();
        this.updateGameUI();
        // 显示停止按钮
        this.btn_start.interactable = false;
        this.btn_start.node.active = false;
        this.btn_stop.node.active = true;
        // 禁用自动玩按钮
        if (GameDataManager.instance.isAutoPlay == false) {
            this.btn_atuo_down.interactable = false;
        }

        this.slotsCombScrollSp.SlotCleanAni();
        GameEventManager.instance.postMsg(EventConst.SET_PRIZE, [false]);
        this.slotsCombScrollSp.stopActions();
        this.winNum.string = "0";
        this.btn_back.interactable = false;
        this.updateGameBtns(false);
    }

    updateGameUI() {
        GameEventManager.instance.postMsg(EventConst.SET_WIN, [false]);
        GameEventManager.instance.postMsg(EventConst.SET_FREE, [false]);
        GameDataManager.instance.tTotalResult = {};
        GameDataManager.instance.tResult = null;
    }

    removeLines() {
        this.lineNodeSp.hideAllLine();

        this.prizeLightAni.node.active = false;
    }

    // 结束重置
    endReset() {
        // 设置按钮
        if (GameDataManager.instance.isAutoPlay == false) {
            this.btn_start.interactable = true;
            this.btn_start.node.active = true;
            this.btn_stop.node.active = false;
        }

        // 有免费次数
        if (GameDataManager.instance.nFreeCount > 0) {
            this.btn_start.interactable = false;
            this.btn_start.node.active = false;
            this.btn_stop.node.active = true;
        }
        this.btn_atuo_down.interactable = true;

        GameDataManager.instance.bCanStart = true
        if (GameDataManager.instance.nFreeCount > 0 || GameDataManager.instance.isAutoPlay == true) {
            // 不能退出
            this.btn_back.interactable = false;
        } else {
            this.btn_back.interactable = true;
        }
        // 更新下注按钮
        this.updateGameBtns((GameDataManager.instance.isAutoPlay == false) && (GameDataManager.instance.nFreeCount == 0))
    }

    // 开始游戏
    startGame() {
        // // 测试
        // this.onGameEnd(null);
        // return;

        let data = GlobalUserItem.curGameInfo;
        let enterlimit = data["roomls"]["conventional"][0].minEnterScore / 100;

        if (enterlimit > Number(GlobalUserItem.lUserScore)) {
            // 提示需要充值
            let str = GlobalLanText.getStr("slotsMainLayer_tip1") + GlobalUserItem.getCurrentTagStr() + enterlimit + GlobalLanText.getStr("slotsMainLayer_tip2");
            this.onLogonRoomNeedRecharge(str);
            // 停止自动玩
            GameDataManager.instance.isAutoPlay = false
            this.updateAutoState(false)
            this.endReset()
            return
        }

        let currBetNum = GameDataManager.instance.BetNumList[GameDataManager.instance.nBetIndex];
        if (GameDataManager.instance.nCurrMyGold < currBetNum) {
            // 提示需要充值
            let str = GlobalLanText.getStr("slotsMainLayer_tip3") + GlobalUserItem.getCurrentTagStr() + currBetNum + GlobalLanText.getStr("slotsMainLayer_tip4")
            this.onLogonRoomNeedRecharge(str)
            // 停止自动玩
            GameDataManager.instance.isAutoPlay = false
            this.updateAutoState(false)
            this.endReset()
            return
        }

        this.btn_start.interactable = false;
        this.startSlot()
    }

    // 更新下注按钮
    updateGameBtns(enable: boolean) {
        this.btn_bet_add.interactable = enable;
        this.btn_bet_sub.interactable = enable;
        this.max_bet.interactable = enable;
    }

    /////////////////////////按钮实现////////////////////////////
    // 退出游戏
    gameExitFunc() {
        let bundle = assetManager.getBundle('FruitSlot');
        WindowManager.instance.openBundleWindow(bundle, WindowConst.EXIT_WINDOW, [], true, this.node);
    }

    // 打开帮助界面
    helpBtnFunc() {
        // GameDataManager.instance.nJackpotGold = 21327.5438
        // this.showSrollAni(GameTool.getGoldText(GameDataManager.instance.nJackpotGold))
        // this.showSrollAni("15499.52")
        // test
        // GameDataManager.instance.nJackpotGold += 23.5698
        // this.stopJackPotNumAni(GameTool.getGoldText(GameDataManager.instance.nJackpotGold))
        // return
        GameEventManager.instance.postMsg(EventConst.OPEN_RULE);
    }

    soundOffBtnFunc() {
        log("打开声音")
        this.setSounds(true);
    }

    soundOnBtnFunc() {
        log("关闭声音")
        this.setSounds(true);
    }

    // 减少下注按钮
    addBetBtnFunc() {
        if (GameDataManager.instance.nBetIndex >= GameDataManager.instance.BetNumList.length - 1) {
            GameDataManager.instance.nBetIndex = 0;
        } else {
            GameDataManager.instance.nBetIndex++;
        }
        this.setBetNum();
    }

    // 增加下注按钮
    subBetBtnFunc() {
        if (GameDataManager.instance.nBetIndex <= 0) {
            GameDataManager.instance.nBetIndex = GameDataManager.instance.BetNumList.length - 1;
        } else {
            GameDataManager.instance.nBetIndex--;
        }
        this.setBetNum();
    }

    // 最大下注按钮
    maxBetBtnFunc() {
        GameDataManager.instance.nBetIndex = GameDataManager.instance.BetNumList.length - 1;
        this.setBetNum();
    }

    // 自动玩按钮
    autoPlayFunc() {
        log("自动")
        if (GameDataManager.instance.nFreeCount == 0) {
            this.updateGameBtns(GameDataManager.instance.isAutoPlay);
            GameDataManager.instance.isAutoPlay = !GameDataManager.instance.isAutoPlay;
            this.updateAutoState(GameDataManager.instance.isAutoPlay);
            if (GameDataManager.instance.isAutoPlay == true && GameDataManager.instance.bCanStart == true) {
                this.startGame();
            }
        }
    }

    // 开始按钮
    startBtnFunc() {
        log("开始")
        // test
        // this.showAwardNum()
        // return
        this.startGame();
    }

    // 停止按钮
    stopBtnFunc() {
        log("停止");
        if (GameDataManager.instance.isAutoPlay == true) {
            GameDataManager.instance.isAutoPlay = false;
            this.updateAutoState(false);
        }
    }

    //////////////////////////////////////////////////
    // 游戏结束
    onGameEnd(data: MyEvent) {
        let resultData: CMD_S_GameConclude = data.detail as CMD_S_GameConclude;
        log("[onGameEnd] resultData", JSON.stringify(resultData))

        // // // 测试数据
        // let resultData: CMD_S_GameConclude = new CMD_S_GameConclude();
        // resultData.bet = 0.9;
        // resultData.bonus = [0, 0, 0, 0, 0, 0, 0, 0, 0]
        // resultData.cbItemInfo = [];
        // resultData.cbItemInfo[0] = [6, 3, 4, 3, 4];
        // resultData.cbItemInfo[1] = [8, 10, 13, 12, 4];
        // resultData.cbItemInfo[2] = [4, 5, 8, 3, 1];
        // resultData.change_gold = 2.7
        // resultData.freepin = 0
        // resultData.freepin_win = 0;
        // resultData.gold = 1081.35
        // resultData.line_mask = 1
        // resultData.pot = 0
        // resultData.settle_mask = 0
        // resultData.winpot = 0

        // 停止等待下注回复
        this.stopWaitBetRespond();
        GameDataManager.instance.tempData = null;

        this.startReset();
        GameDataManager.instance.nWinPoolOutGold = 0;
        GameDataManager.instance.nWinBoxGold = 0;
        GameDataManager.instance.nWinLineGold = 0;
        GameDataManager.instance.nMyGold = 0;

        // 是否中线
        GameDataManager.instance.bIsPrizeLine = false;
        if ((resultData.settle_mask & Math.pow(2, 0)) == PRIZE_FLAG.ENUM_SLOT_PRIZE_LINE) {
            GameDataManager.instance.bIsPrizeLine = true;
        }

        // 是否中箱子
        GameDataManager.instance.bIsPrizeBox = false;
        if ((resultData.settle_mask & Math.pow(2, 1)) == PRIZE_FLAG.ENUM_SLOT_PRIZE_BOX) {
            GameDataManager.instance.bIsPrizeBox = true;
        }

        // 是否中幸运草
        GameDataManager.instance.bIsPrizeLucky = false;
        if ((resultData.settle_mask & Math.pow(2, 2)) == PRIZE_FLAG.ENUM_SLOT_PRIZE_LUCKY) {
            GameDataManager.instance.bIsPrizeLucky = true;
        }

        // 是否中奖池
        GameDataManager.instance.bIsPrizeJackport = false;
        if ((resultData.settle_mask & Math.pow(2, 3)) == PRIZE_FLAG.ENUM_SLOT_PRIZE_JACKPORT) {
            GameDataManager.instance.bIsPrizeJackport = true
        }

        // 中奖线
        let prizeLines = [];
        // 遍历9条线
        for (let i = 0; i < SLOT_LINE_COUNT; i++) {
            let prize = resultData.line_mask & Math.pow(2, (i + 1));
            if (prize == Math.pow(2, (i + 1))) {
                prizeLines.push(i);
            }
        }

        // 设置金币数
        GameDataManager.instance.nCurrMyGold = resultData.gold - resultData.change_gold;
        GameDataManager.instance.nMyGold = resultData.gold;
        this.goldNum.string = GameTool.getGoldText(GameDataManager.instance.nCurrMyGold);

        // 免费次数
        GameDataManager.instance.tTotalResult.freecount = resultData.freepin;
        GameDataManager.instance.nFreeCount = resultData.freepin;
        GameDataManager.instance.nFreepinWin = resultData.freepin_win;
        if (GameDataManager.instance.nFreeCount > 0 || GameDataManager.instance.isAutoPlay == true) {
            this.btn_back.interactable = false;
        }
        // bonus次数
        // 宝箱得到的金币
        let boxgold = 0;
        // 宝箱金币列表
        let boxGoldNum = []
        let boxCount = 0
        let len = resultData.bonus.length;
        for (let i = 0; i < len; i++) {
            if (resultData.bonus[i] > 0) {
                boxCount = boxCount + 1;
                boxGoldNum.push(resultData.bonus[i]);
                boxgold = boxgold + resultData.bonus[i];
            }
        }
        GameDataManager.instance.tTotalResult.gamecount = boxCount;
        GameDataManager.instance.nWinBoxGold = boxgold;

        // 中奖箱子
        GameDataManager.instance.tTotalResult.prizeBoxs = boxGoldNum; // 宝箱金币列表

        // 赢的金币数
        GameDataManager.instance.tTotalResult.wingold = resultData.change_gold
        // 当前奖池金币
        if (GameDataManager.instance.bIsPrizeJackport == true) {
            GameDataManager.instance.bWaitUpdateJackPort = true;
            GameDataManager.instance.nJackpotGold = resultData.pot;
        }
        //这次投注额
        GameDataManager.instance.tTotalResult.betGold = GameDataManager.instance.BetNumList[GameDataManager.instance.nBetIndex];
        //奖池金币
        GameDataManager.instance.tTotalResult.pooloutgold = resultData.winpot;
        GameDataManager.instance.nWinPoolOutGold = resultData.winpot;
        GameDataManager.instance.nWinLineGold = resultData.change_gold - resultData.winpot - boxgold;

        let elements = resultData.cbItemInfo;
        let friutIds = [];
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 5; j++) {
                friutIds.push(elements[i][j]);
            }

            log("显示水果：", GOOS_NAME[elements[i][0]], GOOS_NAME[elements[i][1]], GOOS_NAME[elements[i][2]], GOOS_NAME[elements[i][3]], GOOS_NAME[elements[i][4]]);
        }

        // 存储抽奖结果显示的水果
        GameDataManager.instance.FruitIds = friutIds; //resultData.elements
        GameDataManager.instance.tResult = Logic.CalcResult(GameDataManager.instance.FruitIds);
        this.slotsCombScrollSp.Scroll(GameDataManager.instance.FruitIds);
        GameDataManager.instance.bCanStart = false;

    }

    //刷新奖池
    onUpdatePot(data: MyEvent) {
        let resetPotData: CMD_S_JackPot_Reset = data.detail as CMD_S_JackPot_Reset;
        GameDataManager.instance.nJackpotGold = resetPotData.pot;

        this.setJackPotNum1()
    }

    // 重置奖池
    onResetPot(data: MyEvent) {

        let resetPotData: CMD_S_JackPot_Reset = data.detail as CMD_S_JackPot_Reset;
        GameDataManager.instance.bWaitUpdateJackPort = true;
        log("[tangligen][onResetPot] resetPotData.pot", resetPotData.pot)
        GameDataManager.instance.nJackpotGold = resetPotData.pot;
        this.setJackPotNum()

        // this.node.runAction(sequence(delayTime(10), callFunc(function(){
        //     GameDataManager.instance.bWaitUpdateJackPort = false;
        // })));

        tween(this.node)
            .delay(10)
            .call(() => {
                GameDataManager.instance.bWaitUpdateJackPort = false;
            })
            .start()

    }

    // 下注失败
    onBetFail(data: MyEvent) {
        let faildata: CMD_S_FailResult = data.detail as CMD_S_FailResult;
        if (faildata.szInfo.length > 0) {
            ExternalFun.getToastLayer().showToast(2, faildata.szInfo)
        } else {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("AccountLogonLayer_str2"))
        }
        this.btn_start.interactable = true;
    }

    // 转动结束展示结果
    private mFinishedCount: number = 0;
    onCalcResult(data: MyEvent) {
        this.mFinishedCount += 1;
        if (this.mFinishedCount != SLOT_ROW_COUNT) {
            return;
        }

        let eleTPos = [];
        if (GameDataManager.instance.tResult == null) {
            GameDataManager.instance.tResult = this.slotsCombScrollSp.CalcResult();
        }
        if (GameDataManager.instance.bIsPrizeBox == true) {
            this.slotsCombScrollSp.playBonusAni();
        }
        if (GameDataManager.instance.bIsPrizeLucky == true) {
            this.slotsCombScrollSp.playScatterAni(eleTPos)
        }
        if (GameDataManager.instance.bIsPrizeJackport == true) {
            let dt = 2;
            if (GameDataManager.instance.bIsPrizeLine == true) {
                dt = 2.5;
            }

            tween(this.node)
                .delay(dt)
                .call(() => {
                    GameDataManager.playEffect(WindowConst.SOUND_SLOT_JACKPORT);
                })
                .start()

            this.slotsCombScrollSp.playJackportAni()
        }
        let count = GameDataManager.instance.tResult.length;
        if (count == 0) {
            if (GameDataManager.instance.bIsPrizeLucky == false) {
                this.updateFreeTimes();
            }
            if (GameDataManager.instance.nFreeCount == 0) {
                GameDataManager.playBgMusic(WindowConst.SOUND_SLOT_BACKGROUND);
            }
            if (GameDataManager.instance.tTotalResult.pooloutgold > 0) {
                this.displayGameResult();
            } else if (GameDataManager.instance.tTotalResult.gamecount > 0) {
                tween(this.node)
                    .delay(1.5)
                    .call(() => {
                        if (this.mLuckyBoxLayer == null) {
                            GameDataManager.playEffect(WindowConst.SOUND_PRIZE_BOX);
                            this.mLuckyBoxLayer = instantiate(this.luckyBoxLayerPrefab);
                            this.node.insertChild(this.mLuckyBoxLayer, 100)
                            let luckyBoxSp = this.mLuckyBoxLayer.getComponent(LuckyBoxLayer);
                            let pData = {
                                prizebox: GameDataManager.instance.tTotalResult.prizeBoxs,
                                gamecount: GameDataManager.instance.tTotalResult.gamecount,
                                main: this,
                            }
                            luckyBoxSp.setData(pData);
                        } else {
                            let luckyBoxSp = this.mLuckyBoxLayer.getComponent(LuckyBoxLayer);
                            luckyBoxSp.refreshUI()
                            luckyBoxSp.display(true)
                        }
                    })
                    .start()


            } else if (GameDataManager.instance.nFreeCount > 0) {
                if (GameDataManager.instance.bIsPrizeLucky == true) {
                    // this.node.runAction( sequence( delayTime(1.5), callFunc( function() {
                    //     this.popFreeTimeEffect()
                    // }, this, null)))

                    tween(this.node)
                        .delay(1.5)
                        .call(() => {
                            this.popFreeTimeEffect()
                        })
                        .start()

                } else if (GameDataManager.instance.nFreepinWin > 0) {
                    this.slotsCombScrollSp.playScatterAni(eleTPos);
                    this.playAddFreeTimes(eleTPos);
                    // this.node.runAction(sequence( delayTime(1.0), callFunc(function() {
                    //     this.endReset();
                    //     this.startGame();
                    // }, this, null)))

                    tween(this.node)
                        .delay(1)
                        .call(() => {
                            this.endReset();
                            this.startGame();
                        })
                        .start()

                } else {
                    this.showAwardNum(()=>{
                        this.endReset();
                        this.startGame();
                    })
                }
            } else if (GameDataManager.instance.isAutoPlay == true) {
                this.endReset();
                this.startGame();
            } else {
                this.endReset();
            }
        }

        if (count > 0) {
            // 设置奖励界面（先不显示）
            GameEventManager.instance.postMsg(EventConst.SET_PRIZE, [false, GameDataManager.instance.tResult]);
            log("中奖线数,count = ", count)
            log("中奖情况", GameDataManager.instance.tResult)
        }

        for (let i = 0; i < count; i++) {
            let lineid = GameDataManager.instance.tResult[i].lineid;
            let fruitcount = GameDataManager.instance.tResult[i].count;
            // this.node.runAction( sequence( delayTime(0.01 * i), callFunc( function() {
            //     this.displyWinEffect(lineid, fruitcount, i)
            //     if (count-1 == i)
            //     {
            //         this.node.runAction(sequence( delayTime(1), callFunc( function() {
            //             // 最后一个线动作播放完之后开始弹出结算界面
            //             this.displayGameResult();
            //         }, this, null)))
            //     }
            // }, this, null)))

            tween(this.node)
                .delay(0.01 * i)
                .call(() => {
                    this.displyWinEffect(lineid, fruitcount, i)
                    if (count - 1 == i) {
                        // this.node.runAction(sequence( delayTime(1), callFunc( function() {
                        //     // 最后一个线动作播放完之后开始弹出结算界面
                        //     this.displayGameResult();
                        // }, this, null)))
                        tween(this.node)
                            .delay(1)
                            .call(() => {
                                this.displayGameResult();
                            })
                            .start()
                    }
                })
                .start()

        }
        this.mFinishedCount = 0;
    }

    // 显示结算界面
    displayGameResult() {
        log("显示结算界面")
        let wintype = this.slotsCombScrollSp.getWinType(GameDataManager.instance.tTotalResult, GameDataManager.instance.tResult);
        if (wintype == "") return;
        // 赢的压住线效果完后执行 结算动画
        let removeTime = 1.5;
        let delaytime = 0;

        // 获取播放动画名
        let aniFileName = "";
        if (wintype == "N") {
            aniFileName = "win";
            GameDataManager.playEffect(WindowConst.SOUND_SLOT_WIN);
        } else if (wintype == "J") {
            aniFileName = "jackpot";
            removeTime = 3.5;
            delaytime = 2;
            // 更新奖池
            this.setJackPotNum();
            // this.node.runAction(sequence(delayTime(10), callFunc(function(){
            //     GameDataManager.instance.bWaitUpdateJackPort = false
            // }, this, null)));

            tween(this.node)
                .delay(10)
                .call(() => {
                    GameDataManager.instance.bWaitUpdateJackPort = false
                })
                .start()

        } else {
            aniFileName = "jiang1";
        }

        // 播放音效
        if (wintype == "B") {
            GameDataManager.playEffect(WindowConst.SOUND_SLOT_BIGWIN);
        } else if (wintype == "M") {
            GameDataManager.playEffect(WindowConst.SOUND_SLOT_MEGEWIN);
        } else if (wintype == "S") {
            GameDataManager.playEffect(WindowConst.SOUND_SlOT_SUPERWIN);
        }

        tween(this.node)
            .delay(delaytime)
            .call(() => {
                // log("[displayGameResult] result1")
                let winShowData: any = {
                    aniFileName: aniFileName,
                    wintype: wintype,
                }
                GameEventManager.instance.postMsg(EventConst.SET_WIN, [true, winShowData]);

                let self = this;
                let endPop = function () {
                    // log("[displayGameResult] endpop")
                    // 隐藏胜利界面
                    GameEventManager.instance.postMsg(EventConst.SET_WIN, [false]);

                    if (GameDataManager.instance.bIsPrizeLucky == false) {
                        self.updateFreeTimes();
                    }

                    if (GameDataManager.instance.tTotalResult.gamecount > 0) {
                        self.endReset();
                        tween(self.node)
                            .delay(1.5)
                            .call(() => {
                                if (self.mLuckyBoxLayer == null) {
                                    GameDataManager.playEffect(WindowConst.SOUND_PRIZE_BOX);
                                    self.mLuckyBoxLayer = instantiate(self.luckyBoxLayerPrefab);
                                    self.node.insertChild(self.mLuckyBoxLayer, 100)
                                    let luckyBoxSp = self.mLuckyBoxLayer.getComponent(LuckyBoxLayer);
                                    let pData = {
                                        prizebox: GameDataManager.instance.tTotalResult.prizeBoxs,
                                        gamecount: GameDataManager.instance.tTotalResult.gamecount,
                                        main: self,
                                    }
                                    luckyBoxSp.setData(pData);
                                } else {
                                    let luckyBoxSp = self.mLuckyBoxLayer.getComponent(LuckyBoxLayer);
                                    luckyBoxSp.refreshUI()
                                    luckyBoxSp.display(true)
                                }
                            })
                            .start()

                    } else if (GameDataManager.instance.bIsPrizeLucky == true) {

                        tween(self.node)
                            .delay(1.5)
                            .call(() => {
                                self.popFreeTimeEffect();
                            })
                            .start()

                    } else if (GameDataManager.instance.nFreepinWin > 0) {
                        let eleTPos: Array<any> = []
                        self.slotsCombScrollSp.playScatterAni(eleTPos);
                        self.playAddFreeTimes(eleTPos);

                        tween(self.node)
                            .delay(1)
                            .call(() => {
                                self.endReset();
                                self.startGame();
                            })
                            .start()

                    } else {
                        self.updateGameUI();
                        if (GameDataManager.instance.isAutoPlay == true || GameDataManager.instance.nFreeCount > 0) {
                            self.startGame();
                        } else {
                            self.endReset();
                        }
                    }
                }

                let number = 0;
                if (wintype == "J") {
                    number = Number(ExternalFun.getStrForNumberFloor(GameDataManager.instance.tTotalResult.pooloutgold / 15, 4));
                } else {
                    number = Number(ExternalFun.getStrForNumberFloor(GameDataManager.instance.tTotalResult.wingold / 15, 4));
                }
                let updateWinGold = function (startGold: number, endGold: number, dt: number) {
                    // log("[displayGameResult] result2")
                    startGold = startGold + number;
                    if (startGold > endGold) {
                        startGold = endGold;
                    }
                    tween(self.node)
                        .delay(dt)
                        .call(() => {
                            // log("[displayGameResult] result3")
                            // 胜利界面上显示数字
                            let labelInfo = {
                                numStr: GameTool.getGoldText(startGold),
                                nType: 2,
                            }
                            if (wintype == "N") {
                                labelInfo.numStr = "/" + GameTool.getGoldText(startGold);
                                labelInfo.nType = 1;
                            }
                            GameEventManager.instance.postMsg(EventConst.SET_WIN_LABEL, labelInfo);

                            // 设置胜利数字
                            self.setWinNum(GameDataManager.instance.tTotalResult.wingold);
                            if (startGold < endGold) {
                                updateWinGold(startGold, endGold, dt);
                            } else {
                                // 移除粒子特效
                                GameEventManager.instance.postMsg(EventConst.HIDE_WIN_PARTICLE);

                                //修改增加用户金币
                                GameDataManager.instance.nCurrMyGold += GameDataManager.instance.nWinLineGold;
                                self.setGoldNum(GameDataManager.instance.nCurrMyGold);
                                // wintype = "J"
                                if (wintype != "J") {
                                    // log("[displayGameResult] result4")
                                    // self.node.runAction(sequence(delayTime(removeTime), callFunc(function () {
                                    //     endPop();
                                    // }, self, null)));
                                    self.scheduleOnce(() => {
                                        endPop()
                                    }, removeTime)

                                } else {
                                    // log("[displayGameResult] result5")
                                    // 变更动画
                                    GameEventManager.instance.postMsg(EventConst.SET_WIN_ACTION, "JK");

                                    let pUpNode = instantiate(self.upNodePrefab);
                                    pUpNode.name = "upNode";
                                    self.node.parent.insertChild(pUpNode, 101);

                                    tween(pUpNode)
                                        .delay(3)
                                        .call(() => {
                                            // log("[displayGameResult] show")

                                            pUpNode.on(Node.EventType.TOUCH_END, function () {
                                                // log("[displayGameResult] click okkkkkk")
                                                if (GameDataManager.instance.bIsPrizeBox == true) {
                                                    GameDataManager.instance.nCurrMyGold += GameDataManager.instance.nWinPoolOutGold;
                                                    self.setGoldNum(GameDataManager.instance.nCurrMyGold);
                                                } else {
                                                    self.setGoldNum(GameDataManager.instance.nMyGold);
                                                }
                                                endPop()
                                                pUpNode.removeFromParent();
                                            }, self);
                                        })
                                        .start()
                                }
                            }
                        })
                        .start()
                }

                if (wintype == "J") {
                    // this.node.runAction(sequence(delayTime(0.5), callFunc(function () {
                    //     updateWinGold(0, GameDataManager.instance.tTotalResult.pooloutgold, 0.035);
                    // }, this, null)))

                    tween(this.node)
                        .delay(.5)
                        .call(() => {
                            updateWinGold(0, GameDataManager.instance.tTotalResult.pooloutgold, 0.035);
                        })
                        .start()

                } else {
                    updateWinGold(0, GameDataManager.instance.tTotalResult.wingold, 0.007);
                }
            })
            .start()
    }

    // 弹出获得免费次数的特效
    popFreeTimeEffect() {
        // 显示获得免费次数界面
        GameEventManager.instance.postMsg(EventConst.SET_FREE, [true, GameDataManager.instance.nFreepinWin]);
    }

    // 获得免费次数效果播放 结束
    onSetFreeEnd() {
        this.updateFreeTimes();
        this.startGame();
        this.updateGameBtns(false);
        GameDataManager.playBgMusic(WindowConst.SOUND_SLOT_FREE_BG);
    }

    // idx为索引0~8
    displyWinEffect(idx: number, fruitcount: number, n) {
        log("中奖线:", idx + 1);
        this.lineNodeSp.showLine(idx, true)

        // 背景中奖特效显示
        this.prizeLightAni.node.active = true;
        // 不显示中奖水果层
        GameEventManager.instance.postMsg(EventConst.SET_PRIZE, [false]);
        // 中奖水果显示动画
        for (let i = 0; i < fruitcount; i++) {
            this.slotsCombScrollSp.playAni(idx, i);
        }
    }

    playAddFreeTimes(eleTPos) {
        // do nothing
    }

}
