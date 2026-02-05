import { MyByteArray } from "../../../Script/MyByteArray";

export class GameProtocol {

    public static LUCKMAN_LIST_LENGTH = 13;
    public static MAX_BET_LEVEL = 5;
    public static MAX_LINE_COUNT = 18;
    public static MAX_COL_NUM = 6;
    public static MAX_ROW_NUM = 5;
    public static MAX_COMBO = 10;
    public static CELL_COUNT = 30;
    public static FREE_ICON = 9;
    public static WILD_ICON = 9;
    public static SPECIAL_ICON = 10;
    public static JACKPOT_ICON = 11;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;
    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_C_LOTTERY = 113;
    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新
}

export let OLYMPUS_BUNDLE_NAME = "OLYMPUS"

export enum OLYMPUS_EVENT_CONFIG {
    EVENT_REBACK_LOTTERY = "EVENT_REBACK_LOTTERY",
    EVENT_JACKPOT_RESET = "EVENT_JACKPOT_RESET",
    EVENT_SEND_CONTROL_INFO = "EVENT_SEND_CONTROL_INFO",

    EVENT_UPDATE_SCORE = "EVENT_UPDATE_SCORE",

    EVENT_GAME_SCENE_CONFIG = "EVENT_GAME_SCENE_CONFIG",

    RECHARGE_SUCCESS = "RECHARGE_SUCCESS",
}

// cmd

// game config
export class CMD_O_GameConfig {
    public nJetton: Array<number> = [];
    public lJackPot: number = 0;

    public read(byte: MyByteArray): CMD_O_GameConfig {
        var result: CMD_O_GameConfig = new CMD_O_GameConfig();
        for (let i: number = 0; i < GameProtocol.LUCKMAN_LIST_LENGTH; i++) {
            result.nJetton[i] = byte.Pop_Int32();
        }
        result.lJackPot = byte.Pop_Double();
        return result;
    }
}

// result
export class CMD_O_GameResult {
    public m_chair_id: number = 0;
    public m_chip_size: number = 0;
    public m_result_data = [];
    public m_lottery_size: number = 0;
    public m_deposit_lotttery: number = 0;
    public m_free_count: number = 0;
    public m_add_multi = [];
    public lCurScore = 0;


    public read(byte: MyByteArray): CMD_O_GameResult {
        var result: CMD_O_GameResult = new CMD_O_GameResult();
        result.m_chair_id = byte.Pop_Byte()
        result.m_chip_size = byte.Pop_Int32();
        for (let index = 0; index < GameProtocol.MAX_COMBO; index++) {
            let res_data = {};
            let desk_data = [];
            // for(let k = 0; k < GameProtocol.MAX_COL_NUM; ++k){
            //     desk_data[k] = [];
            //     for(let j = 0; j < GameProtocol.MAX_ROW_NUM; ++j) {
            //         desk_data[k][j] = Global.GetInt8(dataview);
            //     }
            // }
            for (let j = 0; j < GameProtocol.CELL_COUNT; ++j) {
                desk_data.push(byte.Pop_Byte());
            }
            res_data["m_desk_data"] = desk_data;
            // res_data.m_new_add = [];
            // for(let j = 0; j < GameProtocol.CELL_COUNT; ++j) {
            //     res_data.m_new_add.push(Global.GetInt8(dataview));
            // }
            res_data["m_item_id"] = [];
            for (let j = 0; j < 5; ++j) {
                res_data["m_item_id"].push(byte.Pop_Byte());
            }
            res_data["m_item_count"] = [];
            for (let j = 0; j < 5; ++j) {
                res_data["m_item_count"].push(byte.Pop_Byte());
            }
            res_data["m_item_times"] = [];
            for (let j = 0; j < 5; ++j) {
                res_data["m_item_times"].push(byte.Pop_Int32());
            }
            res_data["m_deposit_lotttery"] = byte.Pop_Double();
            res_data["m_win_score"] = byte.Pop_Double();
            result.m_result_data.push(res_data);

        }

        result.m_lottery_size = byte.Pop_Double();
        result.m_deposit_lotttery = byte.Pop_Double()
        result.m_free_count = byte.Pop_Int32()
        result.m_add_multi = [];
        for(let i = 0; i < GameProtocol.CELL_COUNT; ++i) {
            result.m_add_multi.push(byte.Pop_Byte());
        }
        // dataList.m_add_multi = Global.GetInt8(dataview);
        result.lCurScore = byte.Pop_Double();

        return result;
    }
}

export class CMD_O_JackpotReset {
    public lJackPot:number = 0;

    public read(byte: MyByteArray):CMD_O_JackpotReset{
        let result: CMD_O_JackpotReset = new CMD_O_JackpotReset();
        result.lJackPot = byte.Pop_Double();
        return result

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
// data.RoomSha = Global.GetInt16(dataview);                           // WORD 房间杀率
// data.RoomWin = Global.GetInt16(dataview);                           // WORD 系统赢
// data.RoomLost = Global.GetInt16(dataview);                          // WORD 系统输
// data.RoomSuiRate = Global.GetInt16(dataview);                       // WORD 当前随到
// data.RoomResult = Global.GetInt8(dataview);                         // BYTE 控制结果 0无控制  1系统赢  2系统输
// data.QunState = Global.GetInt8(dataview);                           // BYTE 是否需要判断控制 0不需要1需要
// data.QunStock = Global.unify(Global.Read2ll(dataview));             // SCORE 群控库存

// data.IsDanKong = Global.GetInt8(dataview);                          // BYTE 单控是否生效 1是
// data.DanRate = Global.GetInt16(dataview);                           // WORD 单控概率
// data.DanStocks = Global.unify(Global.GetInt32(dataview));           // int 单控库存
// data.DanSuiRate = Global.GetInt16(dataview);                        // WORD 单控随机值
// data.DanType = Global.GetInt8(dataview);                            // BYTE 控制结果0无控制 1控制系统赢 2控制系统输
// data.DanMinBet = Global.unify(Global.GetInt32(dataview));           // int 单控门槛
// data.cbControlValue = Global.GetInt8(dataview);

export class CMD_O_ControlInfo {
    public RoomSha:number = 0;
    public RoomWin:number = 0;
    public RoomLost:number = 0;
    public RoomSuiRate:number = 0;
    public RoomResult:number = 0;
    public QunState:number = 0;
    public QunStock:number = 0;

    public IsDanKong:number = 0;
    public DanRate:number = 0;
    public DanStocks:number = 0;
    public DanSuiRate:number = 0;
    public DanType:number = 0;
    public DanMinBet:number = 0;
    public cbControlValue:number = 0;

    public read(byte: MyByteArray):CMD_O_ControlInfo{
        let result: CMD_O_ControlInfo = new CMD_O_ControlInfo();
        result.RoomSha = byte.Pop_Int16()
        result.RoomWin = byte.Pop_Int16()
        result.RoomLost = byte.Pop_Int16()
        result.RoomSuiRate = byte.Pop_Int16()
        result.RoomResult = byte.Pop_Byte()
        result.QunState = byte.Pop_Byte()
        result.QunStock = byte.Pop_Double()

        result.IsDanKong = byte.Pop_Byte()
        result.DanRate = byte.Pop_Int16()
        result.DanStocks = byte.Pop_Int32()
        result.DanSuiRate = byte.Pop_Int16()
        result.DanType = byte.Pop_Byte()
        result.DanMinBet = byte.Pop_Int32()
        result.cbControlValue = byte.Pop_Byte()

        return result

    }
}


export class CMD_C_Lottery {
    public nJetton: number;    // 下注多少
    /* 
    SlotDef.CMD_C_OneStart = {
        {k = "wCompareUser", t = "int"}
    }
    */

    public toByteArray(): MyByteArray {
		var result: MyByteArray = new MyByteArray();
        result.createBuff(4);
        result.Append_UInt32(this.nJetton);
		return result;
	}
}