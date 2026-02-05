import { _decorator, Component } from 'cc';
// import { BaseDefine } from '..\..\..\Lobby\scripts\Base\Define\BaseDefine';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
const { ccclass } = _decorator;
import { MyByteArray } from "../../../Script/MyByteArray";
@ccclass('FruitSLGameProtocol')
export class FruitSLGameProtocol extends Component {
    public static MAX_BET_LEVEL = 13;
    public static MAX_COL_NUM = 5;
    public static MAX_ROW_NUM = 3;
    public static WILD_ICON = 7;
    public static SPECIAL_ICON = 8;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;
    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新
    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_S_SUNGAME_INFO = 160;
    public static SUB_C_LOTTERY = 113;
    public static ITEM_SCROLL_NAMES = ["s_09_blurred", "s_08_blurred", "s_07_blurred", "s_06_blurred", "s_05_blurred", "s_04_blurred", "s_03_blurred", "s_02_blurred"];
    public static ITEM_NAMES  = ["s_09_normal", "s_08_normal", "s_07_normal", "s_06_normal", "s_05_normal", "s_04_normal", "s_03_normal", "s_02_normal"];

    public static SOUNDIDS   = undefined;
    public static BGMIDS     =undefined;
    public static ITEM_TIMES = [[5,10,20,30,40,50,100,0],[10,20,40,80,100,150,250,0],[40,50,80,150,200,250,500,0]];
}


export let FRUIT_SL_BD_NAME = "FRUITSL"

export enum FRUITSL_EVENT_CONFIG {
    FRUITSL_UPDATE_USER_SCORE = "FRUITSL_UPDATE_USER_SCORE",
    EVENT_GAME_SCENE_CONFIG = "FRUITSL_EVENT_GAME_SCENE_CONFIG",
    EVENT_GAME_RESULT = "FRUITSL_EVENT_GAME_RESULT",
    EVENT_GAME_JackPot = "FRUITSL_EVENT_GAME_JackPot",
    EVENT_GAME_SHOW_GET_MONEY = "FRUITSL_EVENT_GAME_SHOW_GET_MONEY",
}

// game config
export class CMD_GC_GameConfig {
    public nJetton: Array<number> = [];
    public lJackPot: number = 0
    public read(byte: MyByteArray): CMD_GC_GameConfig {
        var result: CMD_GC_GameConfig = new CMD_GC_GameConfig();
        for (let i: number = 0; i < FruitSLGameProtocol.MAX_BET_LEVEL; i++) {
            result.nJetton[i] = byte.Pop_Int32();
        }
        result.lJackPot = byte.Pop_Double();
        return result;
    }
}
// 更新玩家金币
export class CMD_S_User_Rechange_Success {
    public wChair:number;
    public lScore: number;     //  奖金池
    public read(byte: MyByteArray): CMD_S_User_Rechange_Success {
       // var result: CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success();
       var result: CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success();
    //    result.m_chair_id = byte.Pop_Byte()
    //    result.m_chip_size = byte.Pop_Int32();
    //    result.m_desk_data = []
        result.wChair = byte.Pop_UInt16();
        result.lScore = byte.Pop_Double();
        return result;
    }
}

//         analyze_GameResult(dataview) {
//             // Global.print(dataview);
//             var dataList = {};
//             dataview.pos = 0;
// 
//             dataList.m_chair_id = Global.GetInt8(dataview);
//             dataList.m_chip_size = Global.GetInt32(dataview);
// 
//             dataList.m_desk_data = [];
// 
//             for(let j = 0; j < GameProtocol.MAX_COL_NUM; ++j) {
//                 dataList.m_desk_data[j] = Global.GetInt8(dataview);
//             }
// 
//             dataList.m_line_icon = [];
//             for(let j = 0; j < 2; ++j) {
//                 dataList.m_line_icon[j] = Global.GetInt8(dataview);
//             }
// 
//             dataList.m_line_size = [];
//             for(let j = 0; j < 2; ++j) {
//                 dataList.m_line_size[j] = Global.GetInt8(dataview);
//             }
// 
//             dataList.m_line_times = Global.GetInt16(dataview);
// 
//             dataList.m_lottery_size = Global.unify(Global.GetUint64(dataview));
//             dataList.lCurScore = Global.unify(Global.GetUint64(dataview));
// 
//             dataList.m_wildTimes = Global.GetInt32(dataview);
//             
//             return dataList;
// result
export class CMD_GC_GameResult {
   // public pos :number = 0;
    public m_chair_id: number = 0;
    public m_chip_size: number = 0;

    //public m_desk_data: Array<Array<number>> = []
    public m_desk_data: Array<number> = []
    // public m_line_count = 0;
    // public m_line_index = [];
    public m_line_icon = [];
    public m_line_size = []
    public m_line_times = 0
    public m_lottery_size = 0;
    public lCurScore = 0;
    public m_wildTimes =0;
    // public m_isBonus = 0;
    // public m_bonusIconType = 0;
    // public m_all_round_desk_data = []
    // public m_round_num = 0;
    // public m_isAll = 0;

    public read(byte: MyByteArray): CMD_GC_GameResult {
        var result: CMD_GC_GameResult = new CMD_GC_GameResult();
        result.m_chair_id = byte.Pop_Byte()
        result.m_chip_size = byte.Pop_Int32();
        result.m_desk_data = []
        for (let i = 0; i < FruitSLGameProtocol.MAX_COL_NUM; ++i) {
            result.m_desk_data[i] = byte.Pop_Byte()
        }
        result.m_line_icon = [];
        for (let j = 0; j < 2; ++j) {
            result.m_line_icon[j] = byte.Pop_Byte();
        }

        result.m_line_size = [];
        for (let j = 0; j < 2; ++j) {
            result.m_line_size[j] = byte.Pop_Byte();
        }
        result.m_line_times = byte.Pop_Int16()
        
        result.m_lottery_size = byte.Pop_Double();  
        result.lCurScore = byte.Pop_Double();

        result.m_wildTimes =  byte.Pop_Int32()
        return result;
    }
}

export class CMD_GC_Lottery {
    public nJetton: number;    // 下注多少

    public toByteArray(): MyByteArray {
		var result: MyByteArray = new MyByteArray();
        result.createBuff(4);
        result.Append_UInt32(this.nJetton);
		return result;
	}
}
export class CMD_FSL_GameJackPot {

    public lJackPot: number = 0;
    public read(byte: MyByteArray): CMD_FSL_GameJackPot {
        var result: CMD_FSL_GameJackPot = new CMD_FSL_GameJackPot();
        result.lJackPot = byte.Pop_Double();
        return result;
    }
}