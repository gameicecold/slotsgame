import { MyByteArray } from "../../../Script/MyByteArray";

export class GoldCowGameProtocol {

    public static MAX_BET_LEVEL = 13;
    public static MAX_COL_NUM = 3;
    public static MAX_ROW_NUM = 4;
    public static MAX_LINE = 10;
    public static WILD_ICON = 6;
    public static SPECIAL_ICON = 7;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;
    
    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新

    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_S_SUNGAME_INFO = 160;
    public static SUB_C_LOTTERY = 113;
    public static ITEM_SCROLL_NAMES = ["h_crackers_bg_blur", "h_oranges_bg_blur", "h_packets_bg_blur", "h_bag_bg_blur", "h_chest_bg_blur", "h_ingots_bg_blur", "s_wild_bg_blur"];
    public static ITEM_NAMES = ["h_crackers_bg", "h_oranges_bg", "h_packets_bg", "h_bag_bg", "h_chest_bg", "h_ingots_bg", "s_wild_bg"];
    public static ROLL_NORMAL_SPEED = 2880;
    public static BTN_START_NORMAL_SPEED = -50;
    public static BTN_START_FAST_SPEED = -400;
    public static SOUNDIDS = undefined;
    public static BGMIDS = undefined;
    public static ITEM_TIMES = [3, 5, 10, 20, 50, 100, 200];
    public static RESULT_SPINE_NAME = ["animation_hong", "animation_lv", "animation_zi"];
    public static RESULT_COW_SPINE_NAME = ["rsg_spawn", "rsg_win_idle2", "rs_idle2"];
    public static TIGER_IDLE = "idle";
    public static TIGER_IDLE_TURN_RED_PACKAGE = "idle2";
    public static TIGER_IDLE_DA_HA_QIE = "idle4";
    public static TIGER_IDLE_TURN_HEAD = "idle5";
    public static TIGER_LIGHT_1 = "fx_idle";
    public static TIGER_LIGHT_2 = "fx_idle2";
    public static TIGER_LIGHT_3 = "fx_idle3";
    public static TIGER_COLLECT_WILD_LIGHT_1 = "fx_wild_collect1";
    public static TIGER_COLLECT_WILD_LIGHT_2 = "fx_wild_collect2";
    public static TIGER_COLLECT_WILD_LIGHT_3 = "fx_idle3";
    public static TIGER_ENTER_SCATTER_START = "rs_start";
    public static TIGER_ENTER_SCATTER_IDLE = "rs_idle";
    public static TIGER_ENTER_SCATTER_EXIT = "rs_exit";
    public static TIGER_SCATTER_START = "dup";
    public static TIGER_SCATTER_IDLE = "rs_idle";
    public static TIGER_SCATTER_WIN = "rsg_win_idle";
    public static TIGER_SCATTER_WIN_EXIT = "rsg_win_exit2";
    public static TIGER_SCATTER_WIN_IDLE = "rsg_win_idle";
    public static TIGER_COLLECT_WILD = "wild_collect";
    public static TIGER_NORMAL_WIN = "win";
    public static TIGER_TURN_HAND = "win2";
    public static TIGER_SCATTER_WIN_EXIT_NORMAL = "rsg_win_exit";
    public static STATE_IDLE = 0;
    public static STATE_TURN_CARD = 1;
    public static STATE_COLLECT_WILD = 2;
    public static STATE_NORMAL_WIN1 = 3;
    public static STATE_NORMAL_WIN2 = 4;
    public static STATE_ENTER_SCATTER = 5;
    public static STATE_ENTER_SCATTER_FAIL = 6;
    public static STATE_ENTER_SCATTER_SUCCESS = 7;
    public static STATE_ENTER_SCATTER_WIN = 8;
    public static STATE_ENTER_SCATTER_WIN_EXIT = 9;
    public static STATE_COLLECT_WILD_SUCCESS = 10;
    public static STATE_DA_HA_QIE = 11;
}

export let GOLD_COW_BD_NAME = "GOLDCOW"

// game config
export class CMD_GC_GameConfig {
    public nJetton: Array<number> = [];

    public read(byte: MyByteArray): CMD_GC_GameConfig {
        var result: CMD_GC_GameConfig = new CMD_GC_GameConfig();
        for (let i: number = 0; i < GoldCowGameProtocol.MAX_BET_LEVEL; i++) {
            result.nJetton[i] = byte.Pop_Int32();
        }

        return result;
    }
}

// result
export class CMD_GC_GameResult {
    public m_chair_id: number = 0;
    public m_chip_size: number = 0;

    public m_desk_data: Array<Array<number>> = []
    public m_line_count = 0;
    public m_line_index = [];
    public m_line_icon = [];
    public m_line_size = []
    public m_line_times = []
    public m_lottery_size = 0;
    public lCurScore = 0;
    public m_isBonus = 0;
    public m_bonusIconType = 0;
    public m_all_round_desk_data = []
    public m_round_num = 0;
    public m_isAll = 0;

    public read(byte: MyByteArray): CMD_GC_GameResult {
        var result: CMD_GC_GameResult = new CMD_GC_GameResult();
        result.m_chair_id = byte.Pop_Byte()
        result.m_chip_size = byte.Pop_Int32();
        result.m_desk_data = []
        for (let i = 0; i < GoldCowGameProtocol.MAX_ROW_NUM; ++i) {
            result.m_desk_data[i] = [];
            for (let j = 0; j < GoldCowGameProtocol.MAX_COL_NUM; ++j) {
                result.m_desk_data[i][j] = byte.Pop_Byte()
            }
        }

        result.m_line_count = byte.Pop_Byte();

        result.m_line_index = [];
        for (let j = 0; j < GoldCowGameProtocol.MAX_LINE; ++j) {
            result.m_line_index[j] = byte.Pop_Byte();
        }

        result.m_line_icon = [];
        for (let j = 0; j < GoldCowGameProtocol.MAX_LINE; ++j) {
            result.m_line_icon[j] = byte.Pop_Byte();
        }

        result.m_line_size = [];
        for (let j = 0; j < GoldCowGameProtocol.MAX_LINE; ++j) {
            result.m_line_size[j] = byte.Pop_Byte();
        }

        result.m_line_times = [];
        for (let j = 0; j < GoldCowGameProtocol.MAX_LINE; ++j) {
            result.m_line_times[j] = byte.Pop_Int32()
        }

        result.m_lottery_size = byte.Pop_Double();
        result.lCurScore = byte.Pop_Double();

        result.m_isBonus = byte.Pop_Byte();
        result.m_bonusIconType = byte.Pop_Byte();

        result.m_all_round_desk_data = [];
        for (let r = 0; r < 9; ++r) {
            result.m_all_round_desk_data[r] = [];
            for (let i = 0; i < GoldCowGameProtocol.MAX_ROW_NUM; ++i) {
                result.m_all_round_desk_data[r][i] = [];
                for (let j = 0; j < GoldCowGameProtocol.MAX_COL_NUM; ++j) {
                    result.m_all_round_desk_data[r][i][j] = byte.Pop_Byte();
                }
            }
        }

        result.m_round_num = byte.Pop_Byte();
        result.m_isAll = byte.Pop_Byte();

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