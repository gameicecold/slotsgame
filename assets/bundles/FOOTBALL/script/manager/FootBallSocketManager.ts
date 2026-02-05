import { log } from "cc";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { CMD_FB_JackPotReset, CMD_FB_Lottery, CMD_FB_Result, CMD_S_User_Rechange_Success,FootballGameProtocol } from "../FootballGameProtocol";
import { FootBallEventManager } from "./FootBallEventManager";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { BaseFrame } from "../../../../Script/BaseFrame";

export class FootBallSocketManager {
    private static gameSocketManager: FootBallSocketManager = null;
    public static get instance(): FootBallSocketManager {
        return FootBallSocketManager.gameSocketManager ? FootBallSocketManager.gameSocketManager : FootBallSocketManager.gameSocketManager = new FootBallSocketManager();
    }
    public static releaseSelf(): void {
        FootBallSocketManager.gameSocketManager = null;
    }

    onMessage_new(msg: any) {
        log("[onMessage_new] mainId", msg.MainCmdID)
        log("[onMessage_new] subid", msg.SubCmdID)
        if (msg.MainCmdID != 200) {
            return
        }
        let subId = msg.SubCmdID;
        let data: MyByteArray = msg.Data;

        switch (subId) {
            case FootballGameProtocol.SUB_S_REBACK_LOTTERY:
                {
                    let ret: CMD_FB_Result = new CMD_FB_Result().read(data)
                    FootBallEventManager.instance.postMsg("FB_SUB_S_REBACK_LOTTERY", ret)
                    break
                }
            case FootballGameProtocol.SUB_S_JACKPOT_RESET:
                {
                    let ret: CMD_FB_JackPotReset = new CMD_FB_JackPotReset().read(data)
                    FootBallEventManager.instance.postMsg("FB_SUB_S_JACKPOT_RESET", ret)
                    break
                }
            case FootballGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                {
                    let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                    FootBallEventManager.instance.postMsg("RECHARGE_SUCCESS", retMsg1)
                    break
                }
            default:
                break;
        }
    }

    SendRoll(bet) {
        log("[FootBall] sendRoll", bet)

        let sd:CMD_FB_Lottery = new CMD_FB_Lottery();
        sd.nJetton = bet;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, FootballGameProtocol.SUB_C_LOTTERY, sd.toByteArray())
    }

}


