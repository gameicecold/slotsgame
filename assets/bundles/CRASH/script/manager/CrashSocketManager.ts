import { log } from "cc";
import { MyByteArray } from "../../../../Script/MyByteArray";
import { CMD_CS_CANCEL_Lottery, CMD_CS_Chip, CMD_CS_GameEnd, CMD_CS_GameStart, CMD_CS_StartFly, CMD_S_JumpRocket, CMD_S_PlaceJetton, CMD_S_SYS_Rate, CRASH_EVENT_CONFIG, CRASHConfig } from "../CRASHProto";
import { BaseFrame } from "../../../../Script/BaseFrame";
import { CMD_Define } from "../../../../Script/Head/CMD_Define";
import { CrashEventManager } from "./CrashEventManager";

export class CrashSocketManager {
    private static gameSocketManager: CrashSocketManager = null;
    public static get instance(): CrashSocketManager {
        return CrashSocketManager.gameSocketManager ? CrashSocketManager.gameSocketManager : CrashSocketManager.gameSocketManager = new CrashSocketManager();
    }
    public static releaseSelf(): void {
        CrashSocketManager.gameSocketManager = null;
    }

    onMessage_new(msg: any) {
        log("[onMessage_new] mainId", msg.MainCmdID)
        log("[onMessage_new] subid", msg.SubCmdID)
        if (msg.MainCmdID != 200) {
            return
        }
        let subId = msg.SubCmdID;
        let data: MyByteArray = msg.Data;

        // todo
        // return
        switch (subId) {
            case CRASHConfig.SUB_S_REBACK_LOTTERY:
                {
                    // todo 下注 返回
                    let ret: CMD_S_PlaceJetton = new CMD_S_PlaceJetton().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_CHIPS_SERVER_RESP, ret)
                    break;
                }
            case CRASHConfig.SUB_S_CANCEL_LOTTERY:
                {
                    let ret: CMD_S_PlaceJetton = new CMD_S_PlaceJetton().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_CHIPS_SERVER_RESP1, ret)
                    break
                }
            case CRASHConfig.SUB_S_GAME_START:
                {
                    // CMD_CS_GameStart
                    let ret: CMD_CS_GameStart = new CMD_CS_GameStart().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_GAME_START, ret)
                    break;
                }
            case CRASHConfig.SUB_S_FLY_START:
                {
                    let ret:CMD_CS_StartFly = new CMD_CS_StartFly().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_FLY_START, ret)
                    break
                }
            case CRASHConfig.SUB_S_GAME_END:
                {
                    let ret:CMD_CS_GameEnd = new CMD_CS_GameEnd().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_GAEM_END, ret)
                    break
                }
            case CRASHConfig.SUB_S_ROCK_DOWN:
                {
                    let ret:CMD_S_JumpRocket = new CMD_S_JumpRocket().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_GAME_JUMP_ROCKET, ret)
                    break
                }
            case CRASHConfig.SUB_S_SYNC_RATE:
                {
                    let ret:CMD_S_SYS_Rate = new CMD_S_SYS_Rate().read(data)
                    CrashEventManager.instance.postMsg(CRASH_EVENT_CONFIG.EVENT_GAME_SYNC_RATE, ret)
                    break
                }
            default:
                break;
        }
    }

    // todo 两种下注类型
    sendChipToJoinGame(chip = 0, btnType = 1, autox = 0) {
        log("[sendChipToJoinGame] chip", chip)
        log("[sendChipToJoinGame] btnType", btnType)
        log("[sendChipToJoinGame] autox", autox)
        let nChip = new CMD_CS_Chip()
        nChip.nChip = chip
        nChip.lAutoDownTime = autox;
        if(btnType == 1){
            BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CRASHConfig.SUB_C_PLACE_JETTON, nChip.toByteArray())
        }else{
            BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CRASHConfig.SUB_C_PLACE_JETTON2, nChip.toByteArray())
        }
        
    }

    // sendChipToJoinGame1(chip = 0) {
    //     log("[sendChipToJoinGame] chip", chip)
    //     let nChip = new CMD_CS_Chip()
    //     nChip.nChip = chip
    //     BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CRASHConfig.SUB_C_PLACE_JETTON2, nChip.toByteArray())
    // }

    // 取消下注1
    sendCancelChip(nBtType = 1) {
        log("[sendCancelChip] nBtType", nBtType)
        let cc1 = new CMD_CS_CANCEL_Lottery()
        cc1.nButton = nBtType;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CRASHConfig.SUB_C_CANCEL_PLACE_JETTON1, cc1.toByteArray())
    }

    // 发送下车
    sendJumpRocket(nBtType = 1){
        log("[sendJumpRocket] nBtType", nBtType)
        let cc1 = new CMD_S_JumpRocket()
        cc1.cbButtonID = nBtType;
        BaseFrame.getInstance().SendDataEncrypt(CMD_Define.MDM_GF_GAME, CRASHConfig.SUB_C_ROCK_DOWN, cc1.toByteArray())
    }
}

