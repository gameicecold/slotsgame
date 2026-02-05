import { _decorator, Component, log, Node } from 'cc';
import { MyByteArray } from '../../../../Script/MyByteArray';
import { AZTEC_EVENT_CONFIG, CMD_S_User_Rechange_Success,AztecGameProtocol, CMD_AZ_Result, CMD_AZ_ROLL } from '../AztecGameProtocol';
import { BaseFrame } from '../../../../Script/BaseFrame';
import { CMD_Define } from '../../../../Script/Head/CMD_Define';
import { AztecEventManager } from './AztecEventManager';

export class AztecSocketManager {
    private static gameSocketManager: AztecSocketManager = null;
    public static get instance(): AztecSocketManager {
        return AztecSocketManager.gameSocketManager ? AztecSocketManager.gameSocketManager : AztecSocketManager.gameSocketManager = new AztecSocketManager();
    }
    public static releaseSelf(): void {
        AztecSocketManager.gameSocketManager = null;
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
            case AztecGameProtocol.SUB_S_REBACK_LOTTERY:
                {
                    let ret:CMD_AZ_Result = new CMD_AZ_Result().read(data)
                    AztecEventManager.instance.postMsg(AZTEC_EVENT_CONFIG.EVENT_REBACK_LOTTERY, ret)
                    break
                }
            case AztecGameProtocol.SUB_S_USER_RECHARGE_SUCCESS:        
                {
                    let retMsg1:CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success().read(data);
                    AztecEventManager.instance.postMsg("RECHARGE_SUCCESS", retMsg1)
                    break
                }
            default:
                break;
        }
    }


    public sendJackpotRecord() {
        log("[sendJackpotRecord]")
    }

    public sendRollMsg(nJetton, nBuyFree, nSelectLineIndex) {
        log("[sendRollMsg] nJetton", nJetton)
        log("[sendRollMsg] nBuyFree", nBuyFree)
        log("[sendRollMsg] nSelectLineIndex", nSelectLineIndex)

        let sRet:CMD_AZ_ROLL = new CMD_AZ_ROLL()
        sRet.nJetton = nJetton;
        sRet.nBuyFree = nBuyFree;
        sRet.nSelectLineIndex = nSelectLineIndex;

        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, AztecGameProtocol.SUB_C_LOTTERY, sRet.toByteArray())
    }
}


