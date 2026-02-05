import { log } from "cc";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { TreasureEventManager } from "./TreasureEventManager";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CMD_GC_GameResult, CMD_S_User_Rechange_Success,CMD_GC_Lottery, TreasureGameProtocol ,TREASURE_EVENT_CONFIG,CMD_GC_GameJackPot} from "../TreasureGameProtocol";
export class TreasureSocketManager  {
    private static gameSocketManager: TreasureSocketManager = null;
    public static get instance(): TreasureSocketManager {
        return TreasureSocketManager.gameSocketManager ? TreasureSocketManager.gameSocketManager : TreasureSocketManager.gameSocketManager = new TreasureSocketManager();
    }
    public static releaseSelf(): void {
        TreasureSocketManager.gameSocketManager = null;
    }

    onMessage_new(msg: any) {
        log("[onMessage_new] mainId", msg.MainCmdID)
        log("[onMessage_new] subid", msg.SubCmdID)
        if (msg.MainCmdID != 200) {
            return
        }
        let subId = msg.SubCmdID;
        let data:MyByteArray = msg.Data;
        switch (subId) {
            case TreasureGameProtocol.SUB_S_REBACK_LOTTERY:
                let retMsg:CMD_GC_GameResult = new CMD_GC_GameResult().read(data);
                TreasureEventManager.instance.postMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_RESULT , retMsg)
                break;
            case TreasureGameProtocol.SUB_S_JACKPOT_RESET: 
                let retMsgJcak:CMD_GC_GameJackPot = new CMD_GC_GameJackPot().read(data);
                TreasureEventManager.instance.postMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_JackPot , retMsgJcak)
                break
            case TreasureGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                {
                    let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                    TreasureEventManager.instance.postMsg(TREASURE_EVENT_CONFIG.RECHARGE_SUCCESS, retMsg1)
                    break
                }
            default:
                break;
        }
    }

    /////////////////////////send

    sendJackpotRecord(){
        log("[sendJackpotRecord] todo")
        // ProtocolGameServer.SUB_GF_QUERY_JACKPOT_RECORD
    }

    sendGetRoll(nJetton){
        log("[sendGetRoll] nJetton", nJetton)

        let sJ:CMD_GC_Lottery = new CMD_GC_Lottery()
        sJ.nJetton = nJetton;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, TreasureGameProtocol.SUB_C_LOTTERY, sJ.toByteArray())
    }
    // send msg
    sendGetGameRecord(){
        log("[sendGetGameRecord] todo")
    }
}


