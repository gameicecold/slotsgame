
import { log } from "cc";
import { CMD_GAME, EventConst } from "../Config/SlotsCMD_GAME";
import { CMD_S_FailResult, CMD_S_GameConclude, CMD_S_JackPot_Reset, CMD_S_User_Rechange_Success } from "../Config/SlotsCMD_Server";
import { GameEventManager } from "./SlotsGameEventManager";
import { GameDataManager } from "./SlotsGameDataManager";

export class GameSocketManager {
    private static gameSocketManager: GameSocketManager = null;
    public static get instance(): GameSocketManager {
        return GameSocketManager.gameSocketManager ? GameSocketManager.gameSocketManager : GameSocketManager.gameSocketManager = new GameSocketManager();
    }
    public static releaseSelf(): void {
        GameSocketManager.gameSocketManager = null;
    }


    onMessage_new(msg: any) {
        log("[onMessage_new] mainId", msg.MainCmdID)
        log("[onMessage_new] subid", msg.SubCmdID)
        if (msg.MainCmdID != 200) {
            return
        }
        let subId = msg.SubCmdID;

        // 游戏 协议
        if (subId == CMD_GAME.MSG_SLOT_SUB_BET_RESULT_RSP){
            let resultdata: CMD_S_GameConclude = new CMD_S_GameConclude().read(msg.Data);
            log("游戏结束, resultdata =", resultdata);
            GameEventManager.instance.postMsg(EventConst.GAME_END, resultdata);

        }else if (subId == CMD_GAME.MSG_SLOT_JACKPOT_RESET) {
            let resetPotdata: CMD_S_JackPot_Reset = new CMD_S_JackPot_Reset().read(msg.Data);
            log("奖池重置, resetPotdata =", resetPotdata);
            GameEventManager.instance.postMsg(EventConst.RESET_POT, resetPotdata);

        }else if (subId == CMD_GAME.MSG_SLOT_SUB_BETERROR_RSP) {
            let betErrordata: CMD_S_FailResult = new CMD_S_FailResult().read(msg.Data);
            log("下注失败, resetPotdata =", betErrordata);
            GameEventManager.instance.postMsg(EventConst.BET_FAIL, betErrordata);

        }else if(subId == CMD_GAME.MSG_SLOT_JACKPOT_UPDATE){
            // 更新奖池
            log("[MSG_SLOT_JACKPOT_UPDATE]")
            let resetPotdata: CMD_S_JackPot_Reset = new CMD_S_JackPot_Reset().read(msg.Data);
            log("更新, update =", JSON.stringify(resetPotdata));
            GameEventManager.instance.postMsg(EventConst.UPDATE_POT1, resetPotdata);
        }else if(subId == CMD_GAME.SUB_S_USER_RECHARGE_SUCCESS){
            let retData: CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(msg.Data);
            log("[SUB_S_USER_RECHARGE_SUCCESS] 更新玩家分数成功", retData)
            GameDataManager.instance.nCurrMyGold = retData.lScore;
            GameEventManager.instance.postMsg(EventConst.UPDATE_GOLD);
        }
    }


    onMessage(msg: any) {
        log(msg)
    }

}
