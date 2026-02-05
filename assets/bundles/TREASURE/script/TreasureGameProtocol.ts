import { _decorator, Component } from 'cc';
// import { BaseDefine } from '..\..\..\Lobby\scripts\Base\Define\BaseDefine';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
const { ccclass } = _decorator;
import { MyByteArray } from "../../../Script/MyByteArray";
@ccclass('TreasureGameProtocol')
export class TreasureGameProtocol extends Component {

    public static LUCKMAN_LIST_LENGTH = 5;
    public static MAX_BET_LEVEL = 5;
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
    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新
}

export let TREASURE_BD_NAME = "TREASURE"


export enum TREASURE_EVENT_CONFIG {
    TREASURE_UPDATE_USER_SCORE = "TREASURE_UPDATE_USER_SCORE",
    EVENT_GAME_SCENE_CONFIG = "TREASURE_EVENT_GAME_SCENE_CONFIG",
    EVENT_GAME_RESULT = "TREASURE_EVENT_GAME_RESULT",
    EVENT_GAME_JackPot = "TREASURE_EVENT_GAME_JackPot",
    EVENT_GAME_SHOW_GET_MONEY = "TREASURE_EVENT_GAME_SHOW_GET_MONEY",
    RECHARGE_SUCCESS = "RECHARGE_SUCCESS",
}

// game config
export class CMD_GC_GameConfig {
    public nJetton: Array<number> = [];
    public lJackPot: Array<number> = [];

    public read(byte: MyByteArray): CMD_GC_GameConfig {
        var result: CMD_GC_GameConfig = new CMD_GC_GameConfig();
        result.nJetton = []
        for (let i: number = 0; i < TreasureGameProtocol.LUCKMAN_LIST_LENGTH; i++) {
            result.nJetton[i] = byte.Pop_Int32();
        }
        result.lJackPot = [];
        for(let i = 0;i < 5; ++i){
            result.lJackPot[i] = byte.Pop_Double()
        }
        return result;
    }
}

// result
export class CMD_GC_GameResult {
    public m_chair_id: number = 0;
    public m_chip_size: number = 0;
    public m_desk_data: Array<Array<number>> = []
    public m_is_berserk: number = 0
    public m_berserk_times: number = 0
    public m_berserk_data : Array<number> = []
    public m_line_count :number = 0;
    public m_line_id :Array<number>= [];
    public m_line_size :Array<number>= []
    public m_line_icon :Array<number>= [];
    public m_line_times :Array<number>= []
    public m_kongming :number= 0
    public m_ruyi:number= 0
    public m_lottery_size :number= 0;
    public m_deposit_lotttery :number= 0
    public m_small_lottery :number= 0
    public lCurScore :number= 0;
    public cbFreeTime :number= 0
    public cbFreeAdd :number= 0

    public read(byte: MyByteArray): CMD_GC_GameResult {
        var result: CMD_GC_GameResult = new CMD_GC_GameResult();
        result.m_chair_id = byte.Pop_Byte()
        result.m_chip_size = byte.Pop_Int32();
        result.m_desk_data = []
        for (let i = 0; i < TreasureGameProtocol.MAX_ROW_NUM; ++i) {
            result.m_desk_data[i] = [];
            for (let j = 0; j < TreasureGameProtocol.MAX_COL_NUM; ++j) {
                result.m_desk_data[i][j] = byte.Pop_Byte()
            }
        }
        result.m_is_berserk = byte.Pop_Byte();
        result.m_berserk_times = byte.Pop_Int32();

        result.m_berserk_data = []
         for (let j = 0; j < TreasureGameProtocol.MAX_ROW_NUM; ++j) {
            result.m_berserk_data[j] = byte.Pop_Byte();
        }
        result.m_line_count = byte.Pop_Byte();

        result.m_line_id = [];
        for (let j = 0; j < TreasureGameProtocol.MAX_LINE_COUNT; ++j) {
                result.m_line_id[j] = byte.Pop_Byte();
        }
        result.m_line_size = [];
        for (let j = 0; j < TreasureGameProtocol.MAX_LINE_COUNT; ++j) {
            result.m_line_size[j] = byte.Pop_Byte();
        }
        result.m_line_icon = [];
        for (let j = 0; j < TreasureGameProtocol.MAX_LINE_COUNT; ++j) {
            result.m_line_icon[j] = byte.Pop_Byte();
        }
        result.m_line_times = [];
        for (let j = 0; j < TreasureGameProtocol.MAX_LINE_COUNT; ++j) {
            result.m_line_times[j] = byte.Pop_Byte()
        }
        result.m_kongming = byte.Pop_Byte();
        result.m_ruyi = byte.Pop_Byte();

        result.m_lottery_size = byte.Pop_Double();
        result.m_deposit_lotttery = byte.Pop_Double();
        result.m_small_lottery = byte.Pop_Double();
        result.lCurScore = byte.Pop_Double();

        result.cbFreeTime = byte.Pop_Byte();
        result.cbFreeAdd = byte.Pop_Byte();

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
export class CMD_GC_GameJackPot {
    public lJackPot: Array<number> = []
    public read(byte: MyByteArray): CMD_GC_GameJackPot {
        var result: CMD_GC_GameJackPot = new CMD_GC_GameJackPot();
        result.lJackPot = [];
        for(let i = 0;i < 5; ++i){
            result.lJackPot[i] = byte.Pop_Double();
        }
        return result;    }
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

