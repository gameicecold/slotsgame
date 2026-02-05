import { MyByteArray } from "../../../Script/MyByteArray";

export class AztecGameProtocol {

    public static MAX_BET_LEVEL = 13;
    public static MAX_LINE_COUNT = 50;
    public static MAX_COL_NUM = 5;
    public static MAX_ROW_NUM = 3;
    public static FREE_ICON = 9;
    public static BONUS_ICON = 10;
    public static WOMAN_ICON = 11;
    public static MASK_ICON = 12;
    public static SMALL_FREE_ICON = 13;
    public static WILD_ICON = 14;
    public static BUY_FREE_TIMES = 30;
    public static ROLL_NORMAL_SPEED = 4860;
    public static ROLL_FAST_SPEED = 2620;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;

    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新

    public static SUB_S_REBACK_SELECT_FREE_LINE = 150;
    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_S_SUNGAME_INFO = 160;
    public static SUB_C_LOTTERY = 113;
    public static SUB_C_LOTTERY_TEST = 273;
    public static STATE_NORMAL = 0;
    public static STATE_FREE = 1;
    public static STATE_RESPIN = 2;
    public static SYMBOL_SPRITE_NAME = ["img_001", "img_002", "img_003", "img_004", "img_005", "img_006", "img_007", "img_008", "img_009", "img_010", "img_011", "img_012", "img_013", "img_016", "img_014"];
    public static SYMBOL_VAGUE_SPRITE_NAME = ["img_001", "img_002", "img_003", "img_004", "img_005", "img_006", "img_007", "img_008", "img_009", "img_010", "img_011", "img_012", "img_013", "img_016", "img_014"];
    public static ANIMATION_FREE_NORMAL = 0;
    public static ANIMATION_FREE_ACTIVE = 1;
    public static ANIMATION_BONUS_NORMAL = 2;
    public static ANIMATION_BONUS_ACTIVE = 3;
    public static ANIMATION_WILD_ACTIVE = 4;
    public static ANIMATION_MASK_ACTIVE = 5;
    public static ANIMATION_COUNTDOWN_ACTIVE = 6;
    public static ANIMATION_WOMAN_NORMAL = 7;
    public static ANIMATION_WOMAN_ACTIVE = 8;
    public static FREE_COUNT_BY_LINE_INDEX = [10, 12, 14, 18, 20];
    public static COUNT_DOWN_SPRITE_NUM = ["img_100_0_0", "img_100_1_0", "img_100_2_0"];
    public static SOUNDIDS = undefined;
    public static BGMIDS = undefined;
    public static BUF_FREE_TIMES = 30;
}


export let AZTEC_BUNDLE_NAME = "AZTEC"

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

export class CMD_AZ_ROLL {
    public nJetton: number = 0;    // 下注多少
    public nBuyFree: number = 0;
    public nSelectLineIndex: number = 0;

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(6);
        result.Append_UInt32(this.nJetton);
        result.Append_Byte(this.nBuyFree);
        result.Append_Byte(this.nSelectLineIndex);
        return result;
    }
}

// game config
export class CMD_AZ_GameConfig {
    public nJetton: Array<number> = [];
    public nBonusLevel1: Array<number> = [];
    public nBonusLevel2: Array<number> = [];
    public nBonusLevel3: Array<number> = [];
    public m_mianfei_num;
    public m_mianfei_chip_size;
    public m_mianfei_prize;
    public m_freeSelectLineIndex;
    public m_bonus_num = 0
    public m_bonus_chip_size = 0
    public m_bonus_prize = 0
    public m_bonus_level = 0

    public m_smallFree_num = 0
    public m_smallFree_chip_size = 0
    public m_smallFree_prize = 0
    public m_desk_wild_data = [];


    public read(byte: MyByteArray): CMD_AZ_GameConfig {
        var dataList: CMD_AZ_GameConfig = new CMD_AZ_GameConfig();

        dataList.nJetton = [];
        for (let i = 0; i < AztecGameProtocol.MAX_BET_LEVEL; i++) {
            dataList.nJetton[i] = byte.Pop_Int32()//筹码配置
        }

        dataList.nBonusLevel1 = [];
        for (let i = 0; i < 14; i++) {
            dataList.nBonusLevel1[i] = byte.Pop_Int32();//筹码配置
        }

        dataList.nBonusLevel2 = [];
        for (let i = 0; i < 10; i++) {
            dataList.nBonusLevel2[i] = byte.Pop_Int32();//筹码配置
        }

        dataList.nBonusLevel3 = [];
        for (let i = 0; i < 6; i++) {
            dataList.nBonusLevel3[i] = byte.Pop_Int32();//筹码配置
        }

        dataList.m_mianfei_num = byte.Pop_Byte();
        dataList.m_mianfei_chip_size = byte.Pop_Int32()
        dataList.m_mianfei_prize = byte.Pop_Int32()
        dataList.m_freeSelectLineIndex = byte.Pop_Byte();

        dataList.m_bonus_num = byte.Pop_Byte();
        dataList.m_bonus_chip_size = byte.Pop_Int32();
        dataList.m_bonus_prize = byte.Pop_Int32();
        dataList.m_bonus_level = byte.Pop_Byte();

        dataList.m_smallFree_num = byte.Pop_Byte();
        dataList.m_smallFree_chip_size = byte.Pop_Int32();
        dataList.m_smallFree_prize = byte.Pop_Int32();
        dataList.m_desk_wild_data = [];
        for (let i = 0; i < AztecGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_wild_data[i] = [];
            for (let j = 0; j < AztecGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_wild_data[i][j] = byte.Pop_Byte();
            }
        }

        return dataList;
    }
}


export class CMD_AZ_Result {

    public m_chair_id = 0;
    public m_chip_size = 0;
    public m_desk_data = [];
    public m_desk_mask_data = [];
    public m_mask_change_item_type = 0;
    public m_desk_wild_data = [];
    public m_line_count = 0;
    public m_line_id = [];
    public m_line_size = [];
    public m_line_icon = [];
    public m_line_times = [];
    public m_lottery_size = 0
    public lCurScore = 0
    public m_kongming = 0
    public cbFreeTime = 0
    public cbFreeAdd = 0
    public m_isBonus = 0
    public m_bonusType = 0
    public m_bonus_num = 0
    public m_bonusAddNum = 0
    public m_bonus_level = 0
    public m_isSmallFree = 0;
    public m_smallFreeNum = 0


    public read(byte: MyByteArray): CMD_AZ_Result {
        let dataList: CMD_AZ_Result = new CMD_AZ_Result()

        dataList.m_chair_id = byte.Pop_Byte();
        dataList.m_chip_size = byte.Pop_Int32();

        dataList.m_desk_data = [];
        for (let i = 0; i < AztecGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_data[i] = [];
            for (let j = 0; j < AztecGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_data[i][j] = byte.Pop_Byte1();
            }
        }

        dataList.m_desk_mask_data = [];
        for (let i = 0; i < AztecGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_mask_data[i] = [];
            for (let j = 0; j < AztecGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_mask_data[i][j] = byte.Pop_Byte1();
            }
        }

        dataList.m_mask_change_item_type = byte.Pop_Byte1()

        dataList.m_desk_wild_data = [];
        for (let i = 0; i < AztecGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_wild_data[i] = [];
            for (let j = 0; j < AztecGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_wild_data[i][j] = byte.Pop_Byte1()
            }
        }

        dataList.m_line_count = byte.Pop_Byte1()

        dataList.m_line_id = [];
        for (let i = 0; i < AztecGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_id[i] = byte.Pop_Byte1()
        }
        dataList.m_line_size = [];
        for (let i = 0; i < AztecGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_size[i] = byte.Pop_Byte1()
        }
        dataList.m_line_icon = [];
        for (let i = 0; i < AztecGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_icon[i] = byte.Pop_Byte1()
        }
        dataList.m_line_times = [];
        for (let i = 0; i < AztecGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_times[i] = byte.Pop_Byte1()
        }

        dataList.m_lottery_size = byte.Pop_Double();
        dataList.lCurScore = byte.Pop_Double();

        dataList.m_kongming = byte.Pop_Byte()
        dataList.cbFreeTime = byte.Pop_Byte()
        dataList.cbFreeAdd = byte.Pop_Byte()

        dataList.m_isBonus = byte.Pop_Byte1()
        dataList.m_bonusType = byte.Pop_Byte1()
        dataList.m_bonus_num = byte.Pop_Byte1()
        dataList.m_bonusAddNum = byte.Pop_Byte1()
        dataList.m_bonus_level = byte.Pop_Byte1()

        dataList.m_isSmallFree = byte.Pop_Byte1()
        dataList.m_smallFreeNum = byte.Pop_Byte1()

        return dataList;
    }
}



export enum AZTEC_EVENT_CONFIG {
    EVENT_REBACK_LOTTERY = "AZTEC_EVENT_REBACK_LOTTERY",
    EVENT_UPDATE_SCORE = "AZTEC_EVENT_UPDATE_SCORE",
    EVENT_GAME_SCENE_CONFIG = "AZTEC_EVENT_GAME_SCENE_CONFIG",
}