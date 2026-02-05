// 仅作为参考
// class CRASHProto {
//     constructor() {
//         this.initProto();
//         this.initTypeCode();
//     }

import { MyByteArray } from "../../../Script/MyByteArray";

export class CRASHConfig {
    public static SUB_S_GAME_FREE = 101                        //空闲状态
    public static SUB_S_GAME_START = 102                       //游戏开始
    public static SUB_S_PLACE_JETTON = 103                     //用户下注
    public static SUB_S_ROCK_DOWN = 104                        //用户下车
    public static SUB_S_GAME_END = 105                         //游戏结束
    public static SUB_S_SYNC_RATE = 106                      //同步游戏倍数
    public static SUB_S_PLACE_JETTON_FAIL = 107                //下注失败
    public static SUB_S_TIME_NOTIFY = 108                      //飞行时间通知
    public static SUB_S_FLY_START = 109                       //开始飞行
    public static SUB_S_USER_INFO_SYNC = 160                  //用户信息同步

    public static MAX_CHIP_COUNT = 6
    public static GAME_PLAYER = 100

    // public static SUB_C_PLACE_JETTON = 100
    public static SUB_C_ROCK_DOWN = 102

    public static SUB_C_PLACE_JETTON = 100   // 用户下注1

    public static SUB_C_PLACE_JETTON2 = 101   // 用户下注2
    public static SUB_C_CANCEL_PLACE_JETTON1 = 103   // 用户取消下注1

    public static SUB_C_CANCEL_PLACE_JETTON2 = 104   // 用户取消下注2

    public static SUB_S_REBACK_LOTTERY = 149
    // 用户取消下注
    public static SUB_S_CANCEL_LOTTERY = 150;

    public static MY_CHIAR_POS = 0;

    // 是否开启测试模式
    public static IS_OPEN_TEST = true
}

export enum CRASH_EVENT_CONFIG {
    // 等待结束了
    EVENT_WAIT_END = "CRASH_EVENT_WAIT_END",
    EVENT_BET_END_TIME = "CRASH_EVENT_BET_END_TIME",

    EVENT_UPDATE_SCORE = "CRASH_EVENT_UPDATE_SCORE",

    EVENT_GAME_START = "CRASH_EVENT_GAME_START",
    EVENT_FLY_START = "CRASH_EVENT_FLY_START",
    // msg chips
    EVENT_CHIPS_SERVER_RESP = "CRASH_EVENT_CHIPS_SERVER_RESP",
    EVENT_CHIPS_SERVER_RESP1 = "CRASH_EVENT_CHIPS_SERVER_RESP1",

    EVENT_GAME_SCENE_CONFIG = "CRASH_EVENT_GAME_SCENE_CONFIG",

    EVENT_GAEM_END = "CRASH_EVENT_GAEM_END",
    EVENT_GAME_JUMP_ROCKET = "EVENT_GAME_JUMP_ROCKET",

    EVENT_GAME_SYNC_RATE = "EVENT_GAME_SYNC_RATE",
}

// //游戏状态
// struct CMD_S_StatusPlay
// {
//  BYTE                m_nMinBetScore;
//   BYTE              cbTimeLeave;          //剩余时间(秒)
//   BYTE              cbStatus;             //0:空闲 100:下注 101:飞行中 102结束
//   int            nStartTime;                        //游戏开始时间 毫秒  
//   int            nEndTime;                        //游戏结束时间 毫秒  
//   SCORE          lMultiHistory[30];         //历史倍数
//   BYTE              cbCanBet;                     //是否可以下注 0不可以 1可以
// };

export class CMD_CS_StatusPlay {
    public cbTimeLeave = 0;
    // public nChip: Array<number> = []
    public cbStatus = 0;
    // public lBetScore: Array<number> = []
    // public wDowmPoint: Array<number> = []
    public nStartTime = 0;
    // public nMultiHistory = 0;
    public m_nMinBetScore = 0;
    public m_cbCanBet = 0;

    // public cbNeedRecharge = false;
    // public cbIsVip = false;
    public nEndTime = 0;
    public lMultiHistory: Array<number> = []

    public read(byte: MyByteArray): CMD_CS_StatusPlay {
        let ret: CMD_CS_StatusPlay = new CMD_CS_StatusPlay();
        ret.m_nMinBetScore = byte.Pop_Byte();
        ret.cbTimeLeave = byte.Pop_Byte();
        ret.cbStatus = byte.Pop_Byte();
        ret.nStartTime = byte.Pop_UInt32();
        ret.nEndTime = byte.Pop_UInt32();


        for (let index = 0; index < 30; index++) {
            ret.lMultiHistory[index] = byte.Pop_Double();
        }
        ret.m_cbCanBet = byte.Pop_Byte();

        return ret;
    }
}

export class CMD_CS_StartFly {
    public nScore = 0;
    public nChairId = 0;
    // server test
    public cbFlyMillSecond = 0
    public lTimes = 0

    public read(byte: MyByteArray): CMD_CS_StartFly {
        let dataList: CMD_CS_StartFly = new CMD_CS_StartFly();
        dataList.nChairId = byte.Pop_UInt32();
        dataList.nScore = byte.Pop_Double()
        dataList.cbFlyMillSecond = byte.Pop_UInt32();
        dataList.lTimes = byte.Pop_Double();
        return dataList;
    }
}

// //游戏开始
// struct CMD_S_GameStart
// {
//   BYTE              cbTimeLeave;            //剩余时间,几秒后正式开始，即倒计时的时间

// };

export class CMD_CS_GameStart {
    public cbTimeLeave = 0;

    public read(byte: MyByteArray): CMD_CS_GameStart {
        let dataList: CMD_CS_GameStart = new CMD_CS_GameStart();
        dataList.cbTimeLeave = byte.Pop_Byte();

        return dataList;
    }
}

// struct CMD_S_GameEnd
// {
//   BYTE    cbTimeLeave;            //剩余时间,几秒后正式开始，即倒计时的时间
//   SCORE  lGameEndTimes;          //游戏结束的倍数
// };

export class CMD_CS_GameEnd {
    public lGameEndTimes = 0;
    public cbTimeLeave = 0;

    public read(byte: MyByteArray): CMD_CS_GameEnd {
        let dataList: CMD_CS_GameEnd = new CMD_CS_GameEnd();
        dataList.cbTimeLeave = byte.Pop_Byte();
        dataList.lGameEndTimes = byte.Pop_Double();

        return dataList;
    }
}

// //用户下注
// struct CMD_C_Lottery
// {
//   SCORE     lAutoDownTime;//自动下车倍数值,0表示未勾选,范围1.01-100
//   int        nJetton;                      //当前下注
// };

export class CMD_CS_Chip {
    public nChip: number;    // 下注多少
    public lAutoDownTime:number = 0;

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(16);
        result.AddJet_Score(this.lAutoDownTime)
        // result.Append_UInt32(this.nChip);
        result.AddJet_Score(this.nChip);
        return result;
    }
}

export class CMD_CS_CANCEL_Lottery {
    public nButton: number;    // 哪个按钮

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(1);
        result.Append_Byte(this.nButton);
        return result;
    }
}

export class CMD_S_PlaceJetton {
    public cbButtonID = 0;   //下注位置 1第一个按钮，2第二个按钮
    public cbOk = 0;      //0,成功，1失败

    public read(byte: MyByteArray): CMD_S_PlaceJetton {
        let ret = new CMD_S_PlaceJetton;
        ret.cbButtonID = byte.Pop_Byte();
        ret.cbOk = byte.Pop_Byte();

        return ret;

    }
}

// 同步倍数
export class CMD_S_SYS_Rate {
    public lRate = 0;   //倍数

    public read(byte: MyByteArray): CMD_S_SYS_Rate {
        let ret = new CMD_S_SYS_Rate;
        ret.lRate = byte.Pop_Double();

        return ret;

    }
}

// //玩家提前下车
// struct CMD_S_FLY_DOWN_RESULT
// {
//   DWORD dwChairID;//玩家椅子
//   SCORE   lTimes;//获得最终倍数，显示在按钮上
// };

export class CMD_S_JumpRocket {
    public dwChairID = 0;
    public lTimes = 0;

    public cbButtonID = 0;   //下注位置 1第一个按钮，2第二个按钮
    // 获得的分数
    public lBonus = 0;

    public read(byte: MyByteArray): CMD_S_JumpRocket {
        let ret = new CMD_S_JumpRocket;
        // ret.cbButtonID = byte.Pop_Byte();
        ret.dwChairID = byte.Pop_UInt32()
        ret.cbButtonID = byte.Pop_Byte();
        ret.lTimes = byte.Pop_Double();
        ret.lBonus = byte.Pop_Double()
        return ret;
    }

    public toByteArray(): MyByteArray {
        var result: MyByteArray = new MyByteArray();
        result.createBuff(1);
        result.Append_Byte(this.cbButtonID);
        return result;
    }
}