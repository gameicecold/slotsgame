import { _decorator, Component, log } from 'cc';
// import { BaseDefine } from '..\..\..\Lobby\scripts\Base\Define\BaseDefine';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
const { ccclass } = _decorator;
import { MyByteArray } from "../../../Script/MyByteArray";
@ccclass('GoldTigerGameProtocol')
export class GoldTigerGameProtocol extends Component {

    public static  MAX_BET_LEVEL  = 13
    public static    MAX_COL_NUM  = 3
    public static   MAX_ROW_NUM  =3
    public static   MAX_LINE = 5

    public static    WILD_ICON    = 6
    public static    SPECIAL_ICON   = 7

    public static    SUB_S_GAME_FREE             = 2002 //空闲状态
    public static    SUB_S_REBACK_LOTTERY		= 149	//结果
    public static    SUB_S_JACKPOT_RESET         = 152

    public static SUB_S_USER_RECHARGE_SUCCESS = 2026  //游戏充值刷新
    public start(): void {
        
    }

    public static    SUB_S_SEND_CONTROL_INFO     = 153  //群控信息

    public static    SUB_S_SUNGAME_INFO          = 160

    public static    SUB_C_LOTTERY               = 113

    public static    ITEM_SCROLL_NAMES   = ["h_orange_blur", "h_firecracker_blur", "h_angbao_blur", "h_pouch_blur", "h_ruyi_blur", "h_ingot_blur", "s_wild_blur"]
    public static    ITEM_NAMES  = ["h_orange", "h_firecracker", "h_angbao", "h_pouch", "h_ruyi", "h_ingot", "s_wild"]

    public static   ROLL_NORMAL_SPEED   = 1830
        // ROLL_FAST_SPEED             : 2620,

    public static    SOUNDIDS   = undefined
    public static    BGMIDS     = undefined
    public static  ITEM_TIMES   = [3,5,8,10,25,100,250]

    public static  RESULT_SPINE_NAME =["animation_hong", "animation_lv", "animation_zi"]

    public static TIGER_IDLE              = "idle3"                 // 正常待机
    public static TIGER_IDLE_TURN_RED_PACKAGE = "idle2"                  // 看着手上的红包转
    public static  TIGER_IDLE_DA_HA_QIE        = "idle4"                 // 打哈欠
    public static  TIGER_IDLE_TURN_HEAD        = "idle5"                 // 闭嘴左右摇头
    public static TIGER_LIGHT_1               = "fx_idle1"
    public static TIGER_LIGHT_2               = "fx_idle2"
    public static TIGER_LIGHT_3               = "fx_idle3"               // 手上的红包发光，逐渐增大
    public static TIGER_COLLECT_WILD_LIGHT_1  = "fx_wild_collect1"
    public static TIGER_COLLECT_WILD_LIGHT_2  = "fx_wild_collect2"
    public static TIGER_COLLECT_WILD_LIGHT_3  = "fx_wild_collect3"       // 收集wild的光效逐渐增大
    public static TIGER_ENTER_SCATTER_START  = "zo_start"              // 进小环节开始状态
    public static TIGER_ENTER_SCATTER_IDLE   = "zo_idle"              // 进小环节持续状态
    public static TIGER_ENTER_SCATTER_EXIT   = "zo_exit"              // 进小环节结束状态
    public static TIGER_SCATTER_START      = "rs_start"               // 戴墨镜左右跳舞
    public static TIGER_SCATTER_IDLE       = "rs_idle"              // 红包模式开始
    public static  TIGER_SCATTER_WIN         = "rs_win"              // 抬手庆祝
    public static TIGER_SCATTER_WIN_EXIT     = "rs_win_exit"           // 抬手庆祝到待机动画
    public static  TIGER_SCATTER_WIN_IDLE      = "rs_win_idle"            // 抬手庆祝后循环
    public static TIGER_COLLECT_WILD        = "wild_collect"           // 收集wild眨眼
    public static TIGER_NORMAL_WIN         = "win"                    // 普通胜利
    public static TIGER_TURN_HAND          = "win2"                   // 举手庆祝

    public static STATE_IDLE           = 0
    public static  STATE_TURN_CARD            = 1
    public static  STATE_COLLECT_WILD            = 2
    public static STATE_NORMAL_WIN1               = 3
    public static STATE_NORMAL_WIN2               = 4
    public static STATE_ENTER_SCATTER            = 5
    public static STATE_ENTER_SCATTER_FAIL          = 6
    public static  STATE_ENTER_SCATTER_SUCCESS           = 7
    public static  STATE_ENTER_SCATTER_WIN               = 8
    public static STATE_ENTER_SCATTER_WIN_EXIT          = 9
    public static STATE_COLLECT_WILD_SUCCESS            = 10
    public static  STATE_DA_HA_QIE                     = 11
}

export let GOLD_TIGER_BD_NAME = "GOLDTIGER"


//0.05 0.1 0.2  0.3 0.5 1   2   4   8   10  20  50  100
// game config
export class CMD_GC_GameConfig {
    public nJetton: Array<number> = [];

    public read(byte: MyByteArray): CMD_GC_GameConfig {
        var result: CMD_GC_GameConfig = new CMD_GC_GameConfig();
        for (let i: number = 0; i < GoldTigerGameProtocol.MAX_BET_LEVEL; i++) {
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
        for (let i = 0; i < GoldTigerGameProtocol.MAX_ROW_NUM; ++i) {
            result.m_desk_data[i] = [];
            for (let j = 0; j < GoldTigerGameProtocol.MAX_COL_NUM; ++j) {
                result.m_desk_data[i][j] = byte.Pop_Byte()
            }
        }
        result.m_line_count = byte.Pop_Byte();
        result.m_line_index = [];
        for (let j = 0; j < GoldTigerGameProtocol.MAX_LINE; ++j) {
            result.m_line_index[j] = byte.Pop_Byte();
        }
        result.m_line_icon = [];
        for (let j = 0; j < GoldTigerGameProtocol.MAX_LINE; ++j) {
            result.m_line_icon[j] = byte.Pop_Byte();
        }
        result.m_line_size = [];
        for (let j = 0; j < GoldTigerGameProtocol.MAX_LINE; ++j) {
            result.m_line_size[j] = byte.Pop_Byte();
        }
        result.m_line_times = [];
        for (let j = 0; j < GoldTigerGameProtocol.MAX_LINE; ++j) {
            result.m_line_times[j] = byte.Pop_Int32()
        }
        result.m_lottery_size = byte.Pop_Double();
        result.lCurScore = byte.Pop_Double();

        result.m_isBonus = byte.Pop_Byte();
        result.m_bonusIconType = byte.Pop_Byte();
        result.m_all_round_desk_data = [];
        for (let r = 0; r < 9; ++r) {
            result.m_all_round_desk_data[r] = [];
            for (let i = 0; i < GoldTigerGameProtocol.MAX_ROW_NUM; ++i) {
                result.m_all_round_desk_data[r][i] = [];
                for (let j = 0; j < GoldTigerGameProtocol.MAX_COL_NUM; ++j) {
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
       var result: CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success();
        result.wChair = byte.Pop_UInt16();
        result.lScore = byte.Pop_Double();
        return result;
    }
}