import { log } from "cc";
import { MyByteArray } from "../../../Script/MyByteArray";

export class HalloweenGameProtocol {

    public static LUCKMAN_LIST_LENGTH = 5;
    public static MAX_BET_LEVEL = 4;
    public static MAX_LINE_COUNT = 30;
    public static MAX_COL_NUM = 5;
    public static MAX_ROW_NUM = 3;
    public static NORMAL_ITEM_COUNT = 14;
    public static SPECIAL_ITEM_COUNT = 4;
    public static FREE_ICON = 10;
    public static BONUS_ICON = 11;
    public static WILD_ICON = 12;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;
    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_C_LOTTERY = 113;
    public static SUB_S_GAME_START = 100;
    public static MAX_PLACE_JETTON = 15;
    public static WIN_LINE_COUNT = 30;

    public static SUB_S_GAME_DOUBLE = 105;

    public static SUB_SOCRE_LINE_ID = 1;

    public static SUB_GAME_CARD_ARR = 888;

    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新
}

export let HALLOWEEN_GAME_BUNDLE = "HALLOWEEN"

export enum HALLOWEEN_GAME_EVENT {
    HALLOWEEN_GAME_EVENT_START = "HALLOWEEN_GAME_EVENT_START",
    HALLOWEEN_GAME_EVENT_RESET = "HALLOWEEN_GAME_EVENT_RESET",
    HALLOWEEN_GAME_EVENT_DOUBLE = "HALLOWEEN_GAME_EVENT_DOUBLE",
    HALLOWEEN_GAME_EVENT_CONFIG = "HALLOWEEN_GAME_EVENT_CONFIG",
    EVENT_UPDATE_SCORE = "HALLOWEEN_EVENT_UPDATE_SCORE",
    EVENT_UPDATE_SCORE1 = "HALLOWEEN_EVENT_UPDATE_SCORE1",
    RECHARGE_SUCCESS = "RECHARGE_SUCCESS",

}

// game config
export class CMD_HW_GameConfig {

    public lUserMaxScore: number = 0;
    public cbTableCardArray: Array<Array<number>> = []
    public nScoreBase: number = 0;
    public anScoreBase = []
    public nBaseLine: number = 0;
    public anBaseLine: Array<number> = []

    public read(byte: MyByteArray): CMD_HW_GameConfig {
        var dataList: CMD_HW_GameConfig = new CMD_HW_GameConfig();
        // dataList.lUserMaxScore = Global.Read2ll(dataview);
        // may be todo
        // dataList.lUserMaxScore = byte.Pop_UInt64();
        dataList.lUserMaxScore = byte.Pop_Double();

        log("[dataList.lUserMaxScore]", dataList.lUserMaxScore)
        dataList.cbTableCardArray = [];
        for (let i = 0; i < HalloweenGameProtocol.MAX_ROW_NUM; i += 1) {
            dataList.cbTableCardArray[i] = [];
            for (let j = 0; j < HalloweenGameProtocol.MAX_COL_NUM; ++j) {
                dataList.cbTableCardArray[i][j] = byte.Pop_Byte();
            }
        }

        dataList.nScoreBase = byte.Pop_Byte();
        dataList.anScoreBase = [];
        //for (let i = 0; i < 10; i += 1) {
        for (let i = 0; i < 13; i += 1) {
            dataList.anScoreBase[i] = byte.Pop_Int32();
        }

        dataList.nBaseLine = byte.Pop_Byte();
        dataList.anBaseLine = [];
        for (let i = 0; i < 15; i += 1) {
            dataList.anBaseLine[i] = byte.Pop_Byte();
        }

        let temp = dataList.cbTableCardArray[2];
        dataList.cbTableCardArray[2] = dataList.cbTableCardArray[0];
        dataList.cbTableCardArray[0] = temp;


        return dataList;
    }
}

export class CMD_HW_Double {
    public cbGameType: number = 0
    public result: any = {}
    public TotalScore: number = 0;

    public read(byte: MyByteArray): CMD_HW_Double {
        let dataList: CMD_HW_Double = new CMD_HW_Double()

        dataList.cbGameType = byte.Pop_Byte();
        dataList.result = {
            cbGameType: byte.Pop_Byte(),
            nMult: byte.Pop_Int32(),
            // todo
            // score: Global.Read2ll(dataview),
            score: byte.Pop_Double(),
            cbEnd: byte.Pop_Byte(),
            cbTrigger: byte.Pop_Byte(),
        }
        // todo
        // dataList.TotalScore = Global.Read2ll(dataview);

        dataList.TotalScore = byte.Pop_Double();

        return dataList;
    }

    public toByteArray():MyByteArray{
        var result: MyByteArray = new MyByteArray();
        result.createBuff(2)
        result.Append_Byte(1)
        result.Append_Byte(0)
        return result
    }

}

export class CMD_HW_GameResult {

    public wChairID: number = 0;
    public cbResultIcons = []
    public original_cbResultIcons = []
    public cbLine = 0
    public cbResultLines = []
    public llWinScore = 0;
    public TotalScore = 0;
    public nDoubleResult = 0;
    public arrDoubleResult: Array<any> = [];
    public nDoubleScore = 0;
    public aIpDepositLottery = []

    public read(byte: MyByteArray): CMD_HW_GameResult {
        let dataList: CMD_HW_GameResult = new CMD_HW_GameResult()

        dataList.wChairID = byte.Pop_Int16();
        // dataList.cbResultIcons = [];
        for (let i = 0; i < HalloweenGameProtocol.MAX_ROW_NUM; i++) {
            dataList.cbResultIcons[i] = [];
            for (let j = 0; j < HalloweenGameProtocol.MAX_COL_NUM; ++j) {
                dataList.cbResultIcons[i][j] = byte.Pop_Byte();
            }
        }
        dataList.original_cbResultIcons = [...dataList.cbResultIcons];
        dataList.cbLine = byte.Pop_Byte();
        dataList.cbResultLines = [];
        for (let i = 0; i < HalloweenGameProtocol.WIN_LINE_COUNT; i++) {
            dataList.cbResultLines[i] = {
                cbRresultType: byte.Pop_Byte(),
                cbFruitid: byte.Pop_Byte(),
            }
        }
        dataList.llWinScore = byte.Pop_Double();
        dataList.TotalScore = byte.Pop_Double();
        dataList.nDoubleResult = byte.Pop_Int32();
        // dataList.arrDoubleResult = [];
        for (let i = 0; i < 25; i++) {
            dataList.arrDoubleResult[i] = {
                cbGameType: byte.Pop_Byte(),
                nMult: byte.Pop_Int32(),
                score: byte.Pop_Double(),
                cbEnd: byte.Pop_Byte(),
                cbTrigger: byte.Pop_Byte(),
            }
        }
        dataList.nDoubleScore = byte.Pop_Double();
        dataList.aIpDepositLottery = [];
        for (let i = 0; i < 4; i++) {
            dataList.aIpDepositLottery[i] = byte.Pop_Double();
        }

        var temp = dataList.cbResultIcons[2];
        dataList.cbResultIcons[2] = dataList.cbResultIcons[0];
        dataList.cbResultIcons[0] = temp;
        return dataList;
    }
}

export class CMD_HW_JackpotReset {
    public lJackPot = [];

    public read(byte: MyByteArray): CMD_HW_JackpotReset {
        let dataList: CMD_HW_JackpotReset = new CMD_HW_JackpotReset();
        for (let i = 0; i < 4; ++i)
            dataList.lJackPot[i] = byte.Pop_Double();

        return dataList;
    }
}

// send msg

export class CMD_HW_ScoreLine {
    public score:number = 0;
    public line:number = 0;

    public toByteArray():MyByteArray{
        var result: MyByteArray = new MyByteArray();
        result.createBuff(8);
        result.Append_Int32(this.score)
        result.Append_Int32(this.line)
        return result;
    }
}

// 更新玩家金币
export class CMD_S_User_Rechange_Success {
    public wChair:number;
    public lScore: number;     //  奖金池
    public read(byte: MyByteArray): CMD_S_User_Rechange_Success {
       var result: CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success();
        result.wChair = byte.Pop_UInt16();
        result.lScore = byte.Pop_Double();
        return result;
    }
}
