import { log } from "cc";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CMD_F9X_Lottery, CMD_F9_GameJackPot, CMD_F9_GameResult, FRUIT9X_EVENT_CONFIG, Fruit9XGameProtocol } from "../Fruit9XGameProtocol";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { Fruit9xEventManager } from "./Fruit9xEventManager";

export class Fruit9XSocketManager  {
    private static gameSocketManager: Fruit9XSocketManager = null;
    public static get instance(): Fruit9XSocketManager {
        return Fruit9XSocketManager.gameSocketManager ? Fruit9XSocketManager.gameSocketManager : Fruit9XSocketManager.gameSocketManager = new Fruit9XSocketManager();
    }
    public static releaseSelf(): void {
        Fruit9XSocketManager.gameSocketManager = null;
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
            case Fruit9XGameProtocol.SUB_S_REBACK_LOTTERY:
                {
                    let ret:CMD_F9_GameResult = new CMD_F9_GameResult().read(data)
                    Fruit9xEventManager.instance.postMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_RESULT, ret)
                    break;
                }
            case Fruit9XGameProtocol.SUB_S_JACKPOT_RESET:
                {
                    let ret:CMD_F9_GameJackPot = new CMD_F9_GameJackPot().read(data)
                    Fruit9xEventManager.instance.postMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_JackPot, ret)
                    break
                }
            default:
                break;
        }
    }

    sendGetJackPotRecord(){
        log("[sendGetJackPotRecord] todo")
    }

    sendGetRollResult(num){
        log("[sendGetRollResult]", num)

        let sd:CMD_F9X_Lottery = new CMD_F9X_Lottery();
        sd.nJetton = num;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, Fruit9XGameProtocol.SUB_C_LOTTERY, sd.toByteArray())
    }
}


