import { log, sys } from "cc";
import { CMD_C_Lottery, CMD_O_ControlInfo,CMD_S_User_Rechange_Success, CMD_O_GameResult, CMD_O_JackpotReset, GameProtocol, OLYMPUS_EVENT_CONFIG } from "../OlympusGameConfig";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { OlympusEventManager } from "./OlympusEventManager";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";

export class OlympusSocketManager  {
    private static gameSocketManager: OlympusSocketManager = null;
    public static get instance(): OlympusSocketManager {
        return OlympusSocketManager.gameSocketManager ? OlympusSocketManager.gameSocketManager : OlympusSocketManager.gameSocketManager = new OlympusSocketManager();
    }
    public static releaseSelf(): void {
        OlympusSocketManager.gameSocketManager = null;
    }


    onMessage_new(msg: any) {
        log("[onMessage_new] mainId", msg.MainCmdID)
        log("[onMessage_new] subid", msg.SubCmdID)
        if (msg.MainCmdID != 200) {
            return
        }
        let subId = msg.SubCmdID;
        let data:MyByteArray = msg.Data;
        // todo
        switch (subId) {
            case GameProtocol.SUB_S_REBACK_LOTTERY:
                {
                    let ret:CMD_O_GameResult = new CMD_O_GameResult().read(data)
                    OlympusEventManager.instance.postMsg(OLYMPUS_EVENT_CONFIG.EVENT_REBACK_LOTTERY, ret)
                    break;
                }
            case GameProtocol.SUB_S_JACKPOT_RESET:
                {
                    let ret:CMD_O_JackpotReset = new CMD_O_JackpotReset().read(data)
                    OlympusEventManager.instance.postMsg(OLYMPUS_EVENT_CONFIG.EVENT_JACKPOT_RESET, ret)
                    break
                }
            case GameProtocol.SUB_S_SEND_CONTROL_INFO:
                {
                    let ret:CMD_O_ControlInfo = new CMD_O_ControlInfo().read(data)
                    OlympusEventManager.instance.postMsg(OLYMPUS_EVENT_CONFIG.EVENT_SEND_CONTROL_INFO, ret)
                    break
                }
            case GameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                {
                    let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                    OlympusEventManager.instance.postMsg(OLYMPUS_EVENT_CONFIG.RECHARGE_SUCCESS, retMsg1)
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

    // todo
    sendRoll(lyt:number){
        log("[tangligen] sendRoll lyt", lyt)
        // GameProtocol.SUB_C_LOTTERY
        let sd:CMD_C_Lottery = new CMD_C_Lottery();
        sd.nJetton = lyt;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, GameProtocol.SUB_C_LOTTERY, sd.toByteArray())
    }
}


