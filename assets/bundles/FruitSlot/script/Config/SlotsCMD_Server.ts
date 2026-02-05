
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { MyByteArray } from "../../../../Script/MyByteArray";

/**
 * double = Pop_Double
 * word = Pop_UInt16
 * byte = Pop_Byte
 * dword = Pop_UInt32
 */

/**
 * 空闲状态
 */
export class CMD_S_StatusFree {
    public betCount: number;
    public bets: Array<number> = [];
    public gold: number;
    public pot: number;
    /* 
    SlotDef.CMD_S_StatusFree = {
        --下注值
        {k = "betCount", t = "byte"}, -- 下注数量
        {k = "bets", t = "double", l = {10}}, -- 下注大小
        {k = "gold", t = "double"}, -- 玩家钱数
        {k = "pot", t = "double"} -- 奖金池
    }
    */
    public read(byte: MyByteArray): CMD_S_StatusFree {
        var result: CMD_S_StatusFree = new CMD_S_StatusFree();
        result.betCount = byte.Pop_Byte();
        for (let i: number = 0; i < result.betCount; i++) {
            result.bets[i] = byte.Pop_Double();
        }
        result.gold = byte.Pop_Double();
        result.pot = byte.Pop_Double();
        return result;
    }
}

/**
 * 游戏结束
 */
export class CMD_S_GameConclude {
    public bet: number;
    public bonus: Array<number> = [];
    public change_gold: number;
    public cbItemInfo: Array<Array<number>> = [];
    public freepin: number;
    public freepin_win: number;
    public gold: number;
    public line_mask: number;
    public pot: number;
    public settle_mask: number;
    public winpot: number;
    /* 
    SlotDef.CMD_S_GameConclude = {
        --积分变量
        {k = "bet", t = "double"}, -- 下注分数
        {k = "bonus", t = "double", l = {9}}, -- 中奖箱子金币数
        {k = "change_gold", t = "double"}, -- 游戏积分
        {k = "cbItemInfo", t = "byte", l = {5, 5, 5}}, -- 开奖信息
        {k = "freepin", t = "int"}, -- 总的免费次数
        {k = "freepin_win", t = "int"}, -- 已经使用的免费次数
        {k = "gold", t = "double"}, -- 玩家金币
        {k = "line_mask", t = "int"}, -- 中奖线
        {k = "pot", t = "double"}, -- 当前奖池
        {k = "settle_mask", t = "byte"}, -- 0为没中奖
        {k = "winpot", t = "double"} -- 奖池盈利
    }
    */
    public read(byte: MyByteArray): CMD_S_GameConclude {
        var result: CMD_S_GameConclude = new CMD_S_GameConclude();
        result.bet = byte.Pop_Double();
        for (let i: number = 0; i < 9; i++) {
            result.bonus[i] = byte.Pop_Double();
        }
        result.change_gold = byte.Pop_Double();

        for (let i = 0; i < 3; i++) {
            result.cbItemInfo[i] = [];
            for (let j = 0; j < 5; j++)
                result.cbItemInfo[i][j] = byte.Pop_Byte();
        }

        result.freepin = byte.Pop_Int32();
        result.freepin_win = byte.Pop_Int32();
        result.gold = byte.Pop_Double();
        result.line_mask = byte.Pop_Int32();
        result.pot = byte.Pop_Double();
        result.settle_mask = byte.Pop_Byte();
        result.winpot = byte.Pop_Double();
        return result;
    }
}

/**
 * 奖池重置
 */
export class CMD_S_JackPot_Reset {
    public pot: number;     //  奖金池
    /* 
    SlotDef.CMD_S_JackPot_Reset = {
        {k = "pot", t = "double"}
    }
    */
    public read(byte: MyByteArray): CMD_S_JackPot_Reset {
        var result: CMD_S_JackPot_Reset = new CMD_S_JackPot_Reset();
        result.pot = byte.Pop_Double();
        return result;
    }
}

// 更新玩家金币
export class CMD_S_User_Rechange_Success {
    public wChair:number;
    public lScore: number;     //  奖金池
    /* 
    SlotDef.CMD_S_JackPot_Reset = {
        {k = "pot", t = "double"}
    }
    */
    public read(byte: MyByteArray): CMD_S_User_Rechange_Success {
        var result: CMD_S_User_Rechange_Success = new CMD_S_User_Rechange_Success();

        result.wChair = byte.Pop_UInt16();
        result.lScore = byte.Pop_Double();
        return result;
    }
}

/**
 * 描述信息
 */
export class CMD_S_FailResult {
    public szInfo: string = "";      // 描述信息
    /* 
    SlotDef.CMD_S_FailResult = {
        {k = "szInfo", t = "string", s = 64}
    }
    */
    public read(byte: MyByteArray): CMD_S_FailResult {
        var result: CMD_S_FailResult = new CMD_S_FailResult();
        result.szInfo = byte.Pop_String(64);
        return result;
    }
}

/**
 * 客户端发送
 */
export class CMD_C_OneStart {
    public wCompareUser: number;    // 比牌用户
    /* 
    SlotDef.CMD_C_OneStart = {
        {k = "wCompareUser", t = "int"}
    }
    */

    public toByteArray(): MyByteArray {
		var result: MyByteArray = new MyByteArray();
        result.createBuff(4);
        result.Append_UInt32(this.wCompareUser);
		return result;
	}
}


export class CMD_C_JackPot_Pot {

    public pot:number = 1;

    public toByteArray(): MyByteArray {
		var result: MyByteArray = new MyByteArray();
        result.createBuff(1);
        result.Append_Byte(this.pot);
		return result;
	}
}
