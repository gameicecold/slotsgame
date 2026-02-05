/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { ExternalFun } from "../../../Script/External/ExternalFun";
import { GameFrameEngine } from "../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../Script/Model/GlobalUserItem";
import SceneManager from "../../../Script/Model/SceneManager";
import { GameSocketManager } from "./DataManager/SlotsGameSocketManager";
import { CMD_C_OneStart, CMD_S_FailResult, CMD_S_GameConclude, CMD_S_JackPot_Reset, CMD_S_StatusFree } from "./Config/SlotsCMD_Server";
import { GameDataManager } from "./DataManager/SlotsGameDataManager";
import { GameEventManager } from "./DataManager/SlotsGameEventManager";
import { SceneConst } from "../../../Script/Model/SceneConst";
import { EventConst, GAME_STATUS } from "./Config/SlotsCMD_GAME";
import { Component, _decorator,Node, log, screen } from "cc";
import SlotsContent from "./Layer/SlotsContent";
import { tagMobileUserInfoHead } from "../../../Script/Head/CMD_GameServer";
import { LBGameBase1 } from "../../Hall/script/Game/LB/LBGameBase1";

const { ccclass, property } = _decorator;

@ccclass("SlotsGameScene")
export default class SlotsGameScene extends LBGameBase1 {

    @property(Node)
    content: Node = null;

   

    public mainContentScript: SlotsContent;//游戏主要显示内容，
    public gameSocketMgr: GameSocketManager;
    public gameDataManager: GameDataManager;
    

    onLoad() {
        this.init();
        this.addEvent();
        GlobalUserItem.nowScene = ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID)
        // ExternalFun.designFit();
        ExternalFun.reqFullScreen()

        ExternalFun.getEventCenter().on("addCashLayer", this.showShopLayer, this);  // 商城
    }

    protected onEnable(): void {
        screen.on("window-resize", this.pResize, this)
		screen.on("orientation-change", this.pResize, this)
		screen.on("fullscreen-change", this.pResize, this)
    }

    onDisable(): void {
        screen.off("window-resize", this.pResize, this)
		screen.off("orientation-change", this.pResize, this)
		screen.off("fullscreen-change", this.pResize, this)

        GameEventManager.releaseSelf();
        GameSocketManager.releaseSelf();
        GameDataManager.releaseSelf();
    }

    pResize(){
        ExternalFun.getInstance().ScreenResize()
    } 
    addEvent()
    {
        
    }

    init() {
        // this.zhiDat = 0
        // this.num.string = GameDataManager.yazhu[this.zhiDat]

        this.gameSocketMgr = GameSocketManager.instance;
        this.gameDataManager = GameDataManager.instance;
        //设置当前活跃场景
        GameFrameEngine.getInstance().setViewFrame(this);
        SceneManager.getInstance().currGameSceneScript = this;
        //获取游戏主内容绑定的脚本
        this.mainContentScript = this.content.getComponent(SlotsContent);
        GameFrameEngine.getInstance().SendGameOption();
    }

    
    /////////////////////////////////////////////////////////////////////////////////////////////
    onEventUserScore(item:tagMobileUserInfoHead){
        log("[onEventUserScore] slots item", item)
        // if(GlobalUserItem.dwUserID == item.dwUserID){
        //     GameDataManager.instance.nCurrMyGold = item.lScore;
        //     GameEventManager.instance.postMsg(EventConst.UPDATE_GOLD);
        // }
    }
    /////////////////////////////////////////////////////////////////////////////////////////////
    private IntoGameState = false;
    successIntoGame() {
        if (this.IntoGameState == false) {
            this.IntoGameState = true;
        }
    }

    // 场景消息
    onEventGameScene(gameStatus: number, cmdData: any): void {
        log("水果机场景消息", gameStatus);
        // self:onClearQueue()
        // self._sceneCallback(1)
       
        if (gameStatus == GAME_STATUS.GAME_STATUS_FREE)
        {
            let dataFree: CMD_S_StatusFree = new CMD_S_StatusFree().read(cmdData);
            log("场景消息, 空闲状态", dataFree);
            this.onGameFreeScene(dataFree)
        }
    }
    
    // 空闲场景状态
    onGameFreeScene(dataFree:CMD_S_StatusFree)
    {
        // --设置需要即刻执行的消息
        // self:setNoDelayQueue(
        //     {
        //         SlotDef.GAME_STATUS_FREE,
        //         MSG_SLOT_JACKPOT_RESET,
        //         MSG_SLOT_SUB_BETERROR_RSP,
        //         MSG_SLOT_SUB_BET_RESULT_RSP
        //     }
        // )
        
        // 停止等待回复的动作
        GameEventManager.instance.postMsg(EventConst.STOP_WAIT_RESPOND);

        // 设置下注列表
        let betcount = dataFree.betCount
        for (let i = 0; i < betcount; i++)
        {
            GameDataManager.instance.BetNumList[i] = dataFree.bets[i];
        }
        GameDataManager.instance.nFreeCount = 0;
        // 设置下注值
        // GameDataManager.instance.nBetIndex = dataFree.betCount-1;
        GameDataManager.instance.nBetIndex = 0
        // log("[onGameFreeScene]GameDataManager.instance.nBetIndex", GameDataManager.instance.nBetIndex)
        // log("[onGameFreeScene]GameDataManager.instance.BetNumList", GameDataManager.instance.BetNumList)
        GameEventManager.instance.postMsg(EventConst.UPDATE_BET);
        // 设置自己金币
        GameDataManager.instance.nCurrMyGold = dataFree.gold;
        GameEventManager.instance.postMsg(EventConst.UPDATE_GOLD);
        // 设置奖池
        log("[tangligen][onGameFreeScene] dataFree.pot",dataFree.pot)
        GameDataManager.instance.nJackpotGold = dataFree.pot;
        GameEventManager.instance.postMsg(EventConst.UPDATE_POT);

        // 显示界面
        this.mainContentScript.mainLayer.active = true;
        
        if (GameDataManager.instance.tempData != null && ( GameDataManager.instance.tempData.isAutoPlay == true || GameDataManager.instance.tempData.nFreeCount > 0))
        {
            // 设置自动玩
            GameDataManager.instance.isAutoPlay = true;
            if (GameDataManager.instance.tempData.isAutoPlay == true){
                this.mainContentScript.mainLayerSp.updateAutoState(true)
            }
            this.mainContentScript.mainLayerSp.endReset()
        }

        // 检查是否直接开始游戏
        GameEventManager.instance.postMsg(EventConst.CHECK_TO_STARTGAME);

        // 启动更新奖池
        GameEventManager.instance.postMsg(EventConst.START_UPDATE_POT);
    
    }
}
