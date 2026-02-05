
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
/**
 * 服务端命令
 */
export class CMD_GAME {
    public static MSG_SLOT_SUB_BET_RESULT_RSP = 2002    // 下注结算
    public static MSG_SLOT_SUB_BETERROR_RSP = 2003      // 下注失败
    public static MSG_SLOT_GAME_SCENE_DATA = 2001       // 场景数据
    public static MSG_SLOT_JACKPOT_UPDATE = 2004        // 奖池更新
    public static MSG_SLOT_JACKPOT_RESET = 2005         // 奖池重置

    public static SUB_S_USER_RECHARGE_SUCCESS = 2026          //水果机游戏内商场充值成功了
    //req 奖池 刷新jackpot
    public static MSG_SLOT_REQ_JACKPOT = 102;
    //请求
    public static MSG_C_SLOT_BET_REQ = 101;
}

// 分发事件定义
export class EventConst {
    /****************************game frame**************************** */
    public static RESIZE: string = "RESIZE";//屏幕适配
    public static USER_ENTER: string = "USER_ENTER";//玩家进入
    public static USER_SCORE: string = "USER_SCORE";//玩家分数刷新
    public static USER_STATUS: string = "USER_STATUS";//玩家状态改变
    public static USER_CHAT: string = "USER_CHAT";//文字聊天
    public static USER_EXPR: string = "USER_EXPR";//表情聊天
    public static Game_TRUSTEE:string = "Game_TRUSTEE";//托管
    public static DROP_CARD:string = "DROP_CARD";//qipai
    //这3个事件由大厅处理
    // public static START_TIMER:string = "START_TIMER";//开启倒计时
    // public static STOP_TIMER:string = "STOP_TIMER";//关闭倒计时
    // public static HANDLE_CLOCK:string = "HANDLE_CLOCK";//定时器处理
    public static USER_READY: string = "USER_READY";//玩家准备
    public static GAME_SCENE: string = "GAME_SCENE";//场景消息
    public static CLEAN_SCENE: string = "CLEAN_SCENE";//清空场景
    public static CLEAN_USRE: string = "CLEAN_USRE";//清空玩家
    public static GAME_ADD_CARD_EVENTSTART: string = "GAME_START";//游戏开始
    public static GAME_CONCLUDE: string = "GAME_CONCLUDE";//游戏结算
    public static CANCEL_FOLLOWANY: string = "CANCEL_FOLLOWANY";//取消跟到底

    /****************************game self**************************** */
    public static OPEN_RULE: string = "OPEN_RULE";//打开帮助界面
    public static PLAY_MUSIC: string = "PLAY_MUSIC";//播放音效
    public static STOP_WAIT_RESPOND: string = "STOP_WAIT_RESPOND";//停止等待回复的动作
    public static UPDATE_BET: string = "UPDATE_BET";//更新下注显示
    public static UPDATE_GOLD: string = "UPDATE_GOLD";//更新金币
    public static UPDATE_POT: string = "UPDATE_POT";//更新奖池
    public static UPDATE_POT1: string = "UPDATE_POT1";//更新奖池
    public static START_UPDATE_POT: string = "START_UPDATE_POT"; //开启定时更新奖池
    public static RESET_POT: string = "RESET_POT"; //重置奖池
    public static GAME_END: string = "GAME_END"; //游戏结束
    public static BET_FAIL: string = "BET_FAIL"; //下注失败
    public static CALC_RESULT: string = "CALC_RESULT"; //调起结果
    public static SET_PRIZE: string = "SET_PRIZE"; // 设置奖励
    public static SET_WIN: string = "SET_WIN"; // 设置胜利
    public static SET_WIN_LABEL: string = "SET_WIN_LABEL"; // 设置胜利界面数字
    public static HIDE_WIN_PARTICLE: string = "HIDE_WIN_PARTICLE"; // 隐藏胜利界面粒子特效
    public static SET_WIN_ACTION: string = "SET_WIN_ACTION"; // 设置胜利界面播放动画
    public static SET_FREE: string = "SET_FREE"; // 设置免费次数
    public static SET_FREE_END: string = "SET_FREE_END"; // 显示免费次数结束
    public static HIDE_RULE: string = "HIDE_RULE"; // 关闭规则界面
    public static UPDATE_WIN: string = "UPDATE_WIN"; // 刷新赢取的金币
    public static CHECK_TO_STARTGAME: string = "CHECK_TO_STARTGAME"; // 检查是否可以直接游戏

    
}

//游戏状态
export enum GAME_STATUS
{
    GAME_STATUS_FREE = 0,       // 等待开始

}


// 动作tag
export enum ACTION_TAG
{
    WAIT_BET_RESPOND = 100,     //等待下注回复的动作
    
}

/**
 * 窗口名对应所用预制体路径
 */
export class WindowConst {

    public static SOUND_SLOT_BACKGROUND = "slot_bg"     // 音效
    public static SOUND_SLOT_BUTTON = "btn_click"           // 背景
    public static SOUND_SLOT_SCROLL = "slot_scroll.wav"     //--按钮
    public static SOUND_SLOT_SCROLL_STOP = "reels_stopspin" // --水果机滚动
    public static SOUND_SLOT_JACKPORT = "jackport"          //--转动停止音效
    public static SOUND_SLOT_WIN = "win_gold"               //--中奖池
    public static SOUND_SLOT_BIGWIN = "big_win"             //--win
    public static SOUND_SLOT_MEGEWIN = "mega_win"           // --bigwin
    public static SOUND_SlOT_SUPERWIN = "super_win"         //--megewin
    public static SOUND_SLOT_LINE = ""                      //--superwin
    public static SOUND_SLOT_ELE = ""                       // --连线音效
    public static SOUND_SLOT_DIGITAL = ""                   //--元素动画音效
    public static SOUND_SLOT_GOLDBOX = "showScore"          //--数字变换音效
    // --开箱子音效
    public static SOUND_PRIZE_BOX = "show_lucky_box"    // 中宝箱音效
    public static SOUND_PRIZE_FREE = "prize_free"           // 中免费次数音效
    public static SOUND_SLOT_ALERT = "alert"                // toast
    public static SOUND_SLOT_GXHD = "gold_result_sound"     // 结果声音
    public static SOUND_SLOT_FREE_BG = "game_level2"    // 恭喜获得

    // 窗口名对应所用预制体路径
    public static EXIT_WINDOW: string = "SlotsSystemWindow";//退出
}

export class Game_Goods {
    public static ELE_FLAG_ORANGE = 0x03      // --桔子
    public static ELE_FLAG_BELL = 0x07        // --铃铛
    public static ELE_FLAG_MANGO = 0x02       // --芒果
    public static ELE_FLAG_APPLE = 0x01       // --苹果
    public static ELE_FLAG_GRAPE = 0x04       // --葡萄
    public static ELE_FLAG_CHERRY = 0x06      // --樱桃
    public static ELE_FLAG_BAR = 0x09         // --bar
    public static ELE_FLAG_777 = 0x08         // --777
    public static ELE_FLAG_MELON = 0x05       // --西瓜
    public static ELE_FLAG_WILD = 0x0A        // --钻石
    public static ELE_FLAG_SCATTER = 0x0C     // --幸运草
    public static ELE_FLAG_BONUS = 0x0B       // --奖金
    public static ELE_FLAG_JACKPOT = 0x0D     // --皇冠
}

// 测试使用
export const GOOS_NAME = {
    [Game_Goods.ELE_FLAG_ORANGE]: "桔子",
    [Game_Goods.ELE_FLAG_BELL]: "铃铛",
    [Game_Goods.ELE_FLAG_MANGO]: "芒果",
    [Game_Goods.ELE_FLAG_APPLE]: "苹果",
    [Game_Goods.ELE_FLAG_GRAPE]: "葡萄",
    [Game_Goods.ELE_FLAG_CHERRY]: "樱桃",
    [Game_Goods.ELE_FLAG_BAR]: "bar",
    [Game_Goods.ELE_FLAG_777]: "777",
    [Game_Goods.ELE_FLAG_MELON]: "西瓜",
    [Game_Goods.ELE_FLAG_WILD]: "钻石",
    [Game_Goods.ELE_FLAG_SCATTER]: "幸运草",
    [Game_Goods.ELE_FLAG_BONUS]: "奖金",
    [Game_Goods.ELE_FLAG_JACKPOT]: "皇冠",
}


export const CHANCE = [10, 5, 11, 13, 9, 7, 6, 4, 8, 3, 2, 1];


export const ELE_COUNT = 12
export const SLOT_COL_COUNT = 3
export const SLOT_ROW_COUNT = 5
export const SLOT_LINE_COUNT = 9
export const SLOT_BET_LINE = "slot_bet_line"

/**
 * 倍率表
 */
export const ODDS = {
    [Game_Goods.ELE_FLAG_ORANGE]: [0, 0, 10, 30, 80],
    [Game_Goods.ELE_FLAG_BELL]: [0, 3, 30, 150, 300],
    [Game_Goods.ELE_FLAG_MANGO]: [0, 0, 5, 20, 60],
    [Game_Goods.ELE_FLAG_APPLE]: [0, 0, 4, 15, 50],
    [Game_Goods.ELE_FLAG_GRAPE]: [0, 0, 15, 50, 100],
    [Game_Goods.ELE_FLAG_CHERRY]: [0, 3, 25, 100, 200],
    [Game_Goods.ELE_FLAG_BAR]: [0, 5, 50, 250, 500],
    [Game_Goods.ELE_FLAG_777]: [0, 4, 40, 200, 500],
    [Game_Goods.ELE_FLAG_MELON]: [0, 0, 20, 75, 150],
    [Game_Goods.ELE_FLAG_WILD]: [0, 10, 100, 200, 500],
    [Game_Goods.ELE_FLAG_SCATTER]: [0, 0, 5, 10, 20],
    [Game_Goods.ELE_FLAG_BONUS]: [0, 0, 200, 200, 200],
    [Game_Goods.ELE_FLAG_JACKPOT]: [0, 0, 200, 200, 200],
};

//中奖标识
export enum PRIZE_FLAG {
    ENUM_SLOT_PRIZE_LINE = 1,           // 中线
    ENUM_SLOT_PRIZE_BOX = 2,           // 中箱子
    ENUM_SLOT_PRIZE_LUCKY = 4,          // 中幸运草
    ENUM_SLOT_PRIZE_JACKPORT = 8,       // 中奖池
}
