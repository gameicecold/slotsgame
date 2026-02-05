import { MyByteArray } from "../../../Script/MyByteArray";

export class FootballGameProtocol {

    public static LUCKMAN_LIST_LENGTH = 13;
    public static MAX_BET_LEVEL = 5;
    public static MAX_LINE_COUNT = 50;
    public static MAX_COL_NUM = 5;
    public static MAX_ROW_NUM = 3;
    public static FREE_ICON = 12;
    public static WILD_ICON = 11;
    public static SPECIAL_ICON = 10;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;
    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_C_LOTTERY = 113;
    public static SUB_S_USER_RECHARGE_SUCCESS = 2026
}

export let FOOTBALL_BUNDLE_NAME = "FOOTBALL"


// game config
export class CMD_FB_GameConfig {
    public nJetton: Array<number> = [];
    public m_mianfei_num;
    public m_mianfei_chip_size;
    public m_mianfei_prize;
    public m_desk_wild_data = [];
    public lJackPot: number = 0;
    public read(byte: MyByteArray): CMD_FB_GameConfig {
        var result: CMD_FB_GameConfig = new CMD_FB_GameConfig();
        for (let i: number = 0; i < FootballGameProtocol.LUCKMAN_LIST_LENGTH; i++) {
            result.nJetton[i] = byte.Pop_Int32();
        }
        result.m_mianfei_num = byte.Pop_Byte();
        result.m_mianfei_chip_size = byte.Pop_Int32()
        result.m_mianfei_prize = byte.Pop_Int32()

        for (let i = 0; i < FootballGameProtocol.MAX_ROW_NUM; i++) {
            result.m_desk_wild_data[i] = [];
            for (let j = 0; j < FootballGameProtocol.MAX_COL_NUM; ++j) {
                result.m_desk_wild_data[i][j] = byte.Pop_Byte();
            }
        }
        result.lJackPot = byte.Pop_Double();
        return result;
    }


    // public nJetton: Array<number> = [];
    // public lJackPot: number = 0;

    // public read(byte: MyByteArray): CMD_FB_GameConfig {
    //     var result: CMD_FB_GameConfig = new CMD_FB_GameConfig();
    //     for (let i: number = 0; i < FootballGameProtocol.LUCKMAN_LIST_LENGTH; i++) {
    //         result.nJetton[i] = byte.Pop_Int32();
    //     }
    //     result.lJackPot = byte.Pop_Double();
    //     return result;
    // }
}

export class CMD_FB_Result {
    public m_chair_id = 0;
    public m_chip_size = 0;
    public m_desk_data = []
    public m_desk_mask_data = []
    public m_mask_change_item_type = 0;
    public m_desk_wild_data = [];
    // public m_berserk_data1 = []
    // public m_berserk_data2 = []
    public m_line_count = 0;
    public m_line_id = [];
    public m_line_size = []
    public m_line_icon = []
    public m_line_times = []
   //
    //public m_ruyi = 0;
    public m_lottery_size = 0;
    public lCurScore = 0;
    public m_kongming = 0;
    public cbFreeTime = 0;
    public cbFreeAdd = 0;
    public m_deposit_lotttery = 0;
    public m_is_berserk = 0
    public read(byte: MyByteArray): CMD_FB_Result {
        var dataList: CMD_FB_Result = new CMD_FB_Result();

        dataList.m_chair_id = byte.Pop_Byte();
        dataList.m_chip_size = byte.Pop_Int32();

        dataList.m_desk_data = [];
        for (let i = 0; i < FootballGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_data[i] = [];
            for (let j = 0; j < FootballGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_data[i][j] = byte.Pop_Byte();
            }
        }
        dataList.m_desk_mask_data = [];
        for (let i = 0; i < FootballGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_mask_data[i] = [];
            for (let j = 0; j < FootballGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_mask_data[i][j] = byte.Pop_Byte();
            }
        }
        dataList.m_mask_change_item_type = byte.Pop_Byte()

        dataList.m_desk_wild_data = [];
        for (let i = 0; i < FootballGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_wild_data[i] = [];
            for (let j = 0; j < FootballGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_wild_data[i][j] = byte.Pop_Byte()
            }
        }

       // dataList.m_berserk_data1 = [];
        // for (let i = 0; i < FootballGameProtocol.MAX_ROW_NUM; i++) {
        //     dataList.m_berserk_data1[i] = [];
        //     for (let j = 0; j < FootballGameProtocol.MAX_COL_NUM; ++j) {
        //         dataList.m_berserk_data1[i][j] = byte.Pop_Byte1();
        //     }
        // }
       // dataList.m_berserk_data2 = [];
        // for (let i = 0; i < FootballGameProtocol.MAX_ROW_NUM; i++) {
        //     dataList.m_berserk_data2[i] = [];
        //     for (let j = 0; j < FootballGameProtocol.MAX_COL_NUM; ++j) {
        //         dataList.m_berserk_data2[i][j] = byte.Pop_Byte1();
        //     }
        // }

        dataList.m_line_count = byte.Pop_Byte();

        dataList.m_line_id = [];
        for (let i = 0; i < FootballGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_id[i] = byte.Pop_Byte();
        }
        dataList.m_line_size = [];
        for (let i = 0; i < FootballGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_size[i] = byte.Pop_Byte();
        }
        dataList.m_line_icon = [];
        for (let i = 0; i < FootballGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_icon[i] = byte.Pop_Byte();
        }
        dataList.m_line_times = [];
        for (let i = 0; i < FootballGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_times[i] = byte.Pop_Byte();
        }

      
       // dataList.m_ruyi = byte.Pop_Byte1();

        dataList.m_lottery_size = byte.Pop_Double();
        dataList.lCurScore = byte.Pop_Double();
        dataList.m_kongming = byte.Pop_Byte();
        dataList.cbFreeTime = byte.Pop_Byte();
        dataList.cbFreeAdd = byte.Pop_Byte();
        dataList.m_deposit_lotttery = byte.Pop_Double();
        dataList.m_is_berserk = byte.Pop_Byte();
        return dataList;
    }
}


export class CMD_FB_JackPotReset {

    public lJackPot = 0;

    public read(byte: MyByteArray): CMD_FB_JackPotReset {
        var result: CMD_FB_JackPotReset = new CMD_FB_JackPotReset();
        result.lJackPot = byte.Pop_Double();
        return result;
    }
}


export class CMD_FB_Lottery {

    public nJetton = 0;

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
        result.wChair = byte.Pop_UInt16();
        result.lScore = byte.Pop_Double();
        return result;
    }
}