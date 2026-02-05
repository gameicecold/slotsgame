import { log } from "cc";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { CMD_GC_GameResult, CMD_S_User_Rechange_Success,CMD_GC_Lottery, GoldCowGameProtocol } from "../GoldCowGameProtocol";
import { GoldCowEventManager } from "./GoldCowEventManager";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";

export class GoldCowSocketManager {
    private static gameSocketManager: GoldCowSocketManager = null;
    public static get instance(): GoldCowSocketManager {
        return GoldCowSocketManager.gameSocketManager ? GoldCowSocketManager.gameSocketManager : GoldCowSocketManager.gameSocketManager = new GoldCowSocketManager();
    }
    public static releaseSelf(): void {
        GoldCowSocketManager.gameSocketManager = null;
    }
    
    onMessage_new(msg: any = null) {
        log("[onMessage_new] mainId", msg.MainCmdID)
        log("[onMessage_new] subid", msg.SubCmdID)
        if (msg.MainCmdID != 200) {
            return
        }
        let subId = msg.SubCmdID;
        let data:MyByteArray = msg.Data;
        // todo
        switch (subId) {
            case GoldCowGameProtocol.SUB_S_REBACK_LOTTERY:
                let retMsg:CMD_GC_GameResult = new CMD_GC_GameResult().read(data);
                GoldCowEventManager.instance.postMsg("GOLD_COW_GAME_RESULT", retMsg)
                break;
            case GoldCowGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                GoldCowEventManager.instance.postMsg("RECHARGE_SUCCESS", retMsg1)
                break
            default:
                break;
        }
    }

    // send msg
    sendGetGameRecord(){
        log("[sendGetGameRecord] todo")
    }

    sendGetRoll(nJetton){
        log("[sendGetRoll] nJetton", nJetton)

        let sJ:CMD_GC_Lottery = new CMD_GC_Lottery()
        sJ.nJetton = nJetton;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, GoldCowGameProtocol.SUB_C_LOTTERY, sJ.toByteArray())
    }
}


