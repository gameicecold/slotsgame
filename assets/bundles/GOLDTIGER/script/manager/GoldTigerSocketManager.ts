import { log } from "cc";
//import { CMD_O_ControlInfo, CMD_O_GameResult, CMD_O_JackpotReset, GameProtocol, GOLDTIGER_EVENT_CONFIG } from "../GoldTigerGameConfig";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { GoldTigerEventManager } from "./GoldTigerEventManager";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CMD_GC_GameResult, CMD_S_User_Rechange_Success,CMD_GC_Lottery, GoldTigerGameProtocol } from "../GoldTigerGameProtocol";
export class GoldTigerSocketManager  {
    private static gameSocketManager: GoldTigerSocketManager = null;
    public static get instance(): GoldTigerSocketManager {
        return GoldTigerSocketManager.gameSocketManager ? GoldTigerSocketManager.gameSocketManager : GoldTigerSocketManager.gameSocketManager = new GoldTigerSocketManager();
    }
    public static releaseSelf(): void {
        GoldTigerSocketManager.gameSocketManager = null;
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
            case GoldTigerGameProtocol.SUB_S_REBACK_LOTTERY:
                let retMsg:CMD_GC_GameResult = new CMD_GC_GameResult().read(data);
                GoldTigerEventManager.instance.postMsg("GOLD_TIGER_GAME_RESULT", retMsg)
                break;
            case GoldTigerGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                GoldTigerEventManager.instance.postMsg("RECHARGE_SUCCESS", retMsg1)
                break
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
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, GoldTigerGameProtocol.SUB_C_LOTTERY, sJ.toByteArray())
    }
}


