import { _decorator, Component } from 'cc';
import { MyByteArray } from '../../../Script/MyByteArray';

export class Fruit9XGameProtocol {

    public static LUCKMAN_LIST_LENGTH = 5;
    public static MAX_BET_LEVEL = 5;
    public static MAX_LINE_COUNT = 18;
    public static MAX_COL_NUM = 5;
    public static MAX_ROW_NUM = 3;
    public static FREE_ICON = 10;
    public static WILD_ICON = 9;
    public static SUB_S_GAME_FREE = 2002;
    public static SUB_S_REBACK_LOTTERY = 149;
    public static SUB_S_JACKPOT_RESET = 152;
    public static SUB_S_SEND_CONTROL_INFO = 153;
    public static SUB_C_LOTTERY = 113;
}

export let FRUIT9X_BUNDLE_NAME = "FRUIT9X"

export enum FRUIT9X_EVENT_CONFIG {
    FRUIT9X_UPDATE_USER_SCORE = "FRUIT9X_UPDATE_USER_SCORE",
    EVENT_GAME_SCENE_CONFIG = "FRUIT9X_EVENT_GAME_SCENE_CONFIG",
    EVENT_GAME_RESULT = "FRUIT9X_EVENT_GAME_RESULT",
    EVENT_GAME_JackPot = "FRUIT9X_EVENT_GAME_JackPot",
    EVENT_GAME_SHOW_GET_MONEY = "FRUIT9X_EVENT_GAME_SHOW_GET_MONEY",

}


export class CMD_F9X_Lottery {
    public nJetton: number;    // 下注多少

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(4);
        result.Append_UInt32(this.nJetton);
        return result;
    }
}


// game config
export class CMD_F9_GameConfig {
    public nJetton: Array<number> = [];
    public lJackPot: number = 0;

    public read(byte: MyByteArray): CMD_F9_GameConfig {
        var result: CMD_F9_GameConfig = new CMD_F9_GameConfig();
        for (let i: number = 0; i < Fruit9XGameProtocol.LUCKMAN_LIST_LENGTH; i++) {
            result.nJetton[i] = byte.Pop_Int32();
        }
        result.lJackPot = byte.Pop_Double();
        return result;
    }
}

export class CMD_F9_GameResult {
    public m_chair_id = 0;
    public m_chip_size = 0;
    public m_desk_data:Array<Array<number>> = []
    public m_line_count = 0;
    public m_line_id = [];
    public m_line_size = []
    public m_line_icon = []
    public m_line_times = []
    public m_kongming = 0;
    public m_ruyi = 0;
    public m_lottery_size = 0;
    public m_deposit_lotttery = 0;
    public lCurScore = 0;
    public cbFreeTime = 0;
    public cbFreeAdd = 0;

    public read(byte: MyByteArray): CMD_F9_GameResult {
        let dataList = new CMD_F9_GameResult()
        dataList.m_chair_id = byte.Pop_Byte();
        dataList.m_chip_size = byte.Pop_Int32();

        dataList.m_desk_data = [];
        for (let i = 0; i < Fruit9XGameProtocol.MAX_ROW_NUM; i++) {
            dataList.m_desk_data[i] = [];
            for (let j = 0; j < Fruit9XGameProtocol.MAX_COL_NUM; ++j) {
                dataList.m_desk_data[i][j] = byte.Pop_Byte();
            }
        }

        dataList.m_line_count = byte.Pop_Byte()

        dataList.m_line_id = [];
        for (let i = 0; i < Fruit9XGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_id[i] = byte.Pop_Byte();
        }
        dataList.m_line_size = [];
        for (let i = 0; i < Fruit9XGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_size[i] = byte.Pop_Byte();
        }
        dataList.m_line_icon = [];
        for (let i = 0; i < Fruit9XGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_icon[i] = byte.Pop_Byte();
        }
        dataList.m_line_times = [];
        for (let i = 0; i < Fruit9XGameProtocol.MAX_LINE_COUNT; i++) {
            dataList.m_line_times[i] = byte.Pop_Byte();
        }

        dataList.m_kongming = byte.Pop_Byte();
        dataList.m_ruyi = byte.Pop_Byte();

        dataList.m_lottery_size = byte.Pop_Double();
        dataList.m_deposit_lotttery = byte.Pop_Double();
        dataList.lCurScore = byte.Pop_Double();

        dataList.cbFreeTime = byte.Pop_Byte();
        dataList.cbFreeAdd = byte.Pop_Byte();

        return dataList;
    }
}

export class CMD_F9_GameJackPot {

    public lJackPot: number = 0;
    public read(byte: MyByteArray): CMD_F9_GameJackPot {
        var result: CMD_F9_GameJackPot = new CMD_F9_GameJackPot();
        result.lJackPot = byte.Pop_Double();
        return result;
    }
}