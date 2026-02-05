import { log } from "cc";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { CMD_HW_Double,CMD_S_User_Rechange_Success, CMD_HW_GameResult, CMD_HW_JackpotReset, CMD_HW_ScoreLine, HALLOWEEN_GAME_EVENT, HalloweenGameProtocol } from "../HalloweenGameProtocol";
import { HalloweenEventManager } from "./HalloweenEventManager";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";

export class HalloweenSocketManager  {
    private static gameSocketManager: HalloweenSocketManager = null;
    public static get instance(): HalloweenSocketManager {
        return HalloweenSocketManager.gameSocketManager ? HalloweenSocketManager.gameSocketManager : HalloweenSocketManager.gameSocketManager = new HalloweenSocketManager();
    }
    public static releaseSelf(): void {
        HalloweenSocketManager.gameSocketManager = null;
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
            case HalloweenGameProtocol.SUB_S_GAME_START:
                {
                    let ret:CMD_HW_GameResult = new CMD_HW_GameResult().read(data)
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_START, ret)
                    break;
                }
            case HalloweenGameProtocol.SUB_S_JACKPOT_RESET:
                {
                    let ret:CMD_HW_JackpotReset = new CMD_HW_JackpotReset().read(data)
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_RESET, ret)
                    break
                }
            case HalloweenGameProtocol.SUB_S_GAME_DOUBLE:
                {
                    let ret:CMD_HW_Double = new CMD_HW_Double().read(data)
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.HALLOWEEN_GAME_EVENT_DOUBLE, ret)
                    break
                }
            case HalloweenGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                {
                    let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                    HalloweenEventManager.instance.postMsg(HALLOWEEN_GAME_EVENT.RECHARGE_SUCCESS, retMsg1)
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

    sendScoreLine(score, line){
        log("[sendScoreLine] score", score)
        log("[sendScoreLine] line", line)
        let ret:CMD_HW_ScoreLine = new CMD_HW_ScoreLine();
        ret.score = score
        ret.line = line
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, HalloweenGameProtocol.SUB_SOCRE_LINE_ID, ret.toByteArray())
    }

    sendDouble(){
        log("[sendDouble] todo")
        // this.SendGameSocketData(105); 
        // SUB_S_GAME_DOUBLE
        let drt:CMD_HW_Double = new CMD_HW_Double();
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, HalloweenGameProtocol.SUB_S_GAME_DOUBLE, drt.toByteArray())
    }

    sendCardArry(arr){
        // test xy
        log("[sendCardArry] arr", arr);
        // this.SendGameSocketData(888, {
        //     cbTableCardArray: arr
        // });


    }
}

