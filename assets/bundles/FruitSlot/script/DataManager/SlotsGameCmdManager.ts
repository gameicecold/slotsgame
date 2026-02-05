


import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { CMD_GAME } from "../Config/SlotsCMD_GAME";
import { CMD_C_JackPot_Pot, CMD_C_OneStart } from "../Config/SlotsCMD_Server";
export class GameCmdManager {
    private static gameCmdManager: GameCmdManager = null;

    public static get intsance(): GameCmdManager {
        return GameCmdManager.gameCmdManager ? GameCmdManager.gameCmdManager : GameCmdManager.gameCmdManager = new GameCmdManager();
    }
    public static releaseSelf(): void {
        GameCmdManager.gameCmdManager = null;
    }
    /********************************game frame******************************** */


    /********************************game self******************************** */
    // 发送开始
    public sendStart(betIndex: number): void {
        var data: CMD_C_OneStart = new CMD_C_OneStart();
        data.wCompareUser = betIndex;
        var byteData: MyByteArray = data.toByteArray();
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CMD_GAME.MSG_C_SLOT_BET_REQ, byteData, byteData.getLength());
    }

    //req jackpot
    public sendReqJackPot(){
        var data:CMD_C_JackPot_Pot = new CMD_C_JackPot_Pot();
        data.pot = 1;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CMD_GAME.MSG_SLOT_REQ_JACKPOT, data.toByteArray(), data.toByteArray().getLength());
    }

}
