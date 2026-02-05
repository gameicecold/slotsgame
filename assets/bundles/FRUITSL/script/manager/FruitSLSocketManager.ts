import { log } from "cc";
//import { CMD_O_ControlInfo, CMD_O_GameResult, CMD_O_JackpotReset, GameProtocol, GOLDTIGER_EVENT_CONFIG } from "../GoldTigerGameConfig";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { FruitSLEventManager } from "./FruitSLEventManager";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CMD_GC_GameResult,CMD_S_User_Rechange_Success, CMD_GC_Lottery, FruitSLGameProtocol,FRUITSL_EVENT_CONFIG } from "../FruitSLGameProtocol";
export class FruitSLSocketManager  {
    private static gameSocketManager: FruitSLSocketManager = null;
    public static get instance(): FruitSLSocketManager {
        return FruitSLSocketManager.gameSocketManager ? FruitSLSocketManager.gameSocketManager : FruitSLSocketManager.gameSocketManager = new FruitSLSocketManager();
    }
    public static releaseSelf(): void {
        FruitSLSocketManager.gameSocketManager = null;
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
            case FruitSLGameProtocol.SUB_S_REBACK_LOTTERY:
                let retMsg:CMD_GC_GameResult = new CMD_GC_GameResult().read(data);
                FruitSLEventManager.instance.postMsg(FRUITSL_EVENT_CONFIG.EVENT_GAME_RESULT , retMsg)
                break;
            case FruitSLGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                FruitSLEventManager.instance.postMsg("RECHARGE_SUCCESS", retMsg1)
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
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, FruitSLGameProtocol.SUB_C_LOTTERY, sJ.toByteArray())
    }
    
    // send msg
    sendGetGameRecord(){
        log("[sendGetGameRecord] todo")
    }
}


