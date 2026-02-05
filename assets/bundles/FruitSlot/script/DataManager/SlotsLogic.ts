
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Game_Goods, ODDS, SLOT_COL_COUNT } from "../Config/SlotsCMD_GAME";

// 1~15
// const tlineIdxs: number[][] = [
//     [6, 7, 8, 9, 10],
//     [1, 2, 3, 4, 5],
//     [11, 12, 13, 14, 15],
//     [1, 7, 13, 9, 5],
//     [11, 7, 3, 9, 15],
//     [6, 2, 3, 4, 10],
//     [6, 12, 13, 14, 10],
//     [1, 2, 8, 14, 15],
//     [11, 12, 8, 4, 5]
// ]

// 0~14
const tlineIdxs: number[][] = [
    [5, 6, 7, 8, 9],
    [0, 1, 2, 3, 4],
    [10, 11, 12, 13, 14],
    [0, 6, 12, 8, 4],
    [10, 6, 2, 8, 14],
    [5, 1, 2, 3, 9],
    [5, 11, 12, 13, 9],
    [0, 1, 7, 13, 14],
    [10, 11, 7, 3, 4]
]

export class Logic {
    public static CalcResult(data: number[]) {
        let tLineResult = [];
      
        for (let i = 0; i < 9; i++) {
            let lineData:Array<number> = [];
            for (let j = 0; j < 5; j++) {
                lineData[j] = data[tlineIdxs[i][j]];      
            }
            let pResult = this.lineOdds(lineData); 
         
            if (pResult.winline == true)
            {
                tLineResult.push({
                    lineid: i,
                    goldtimes: pResult.odds,
                    fruitid: pResult.fruitid,
                    gamecount: pResult.bonus,
                    idx : pResult.idx,
                    freecount: pResult.freeTimes,
                    count: pResult.sameCount
                })
            }
        }

        return tLineResult;
    }

    // 判断一条线上的数据能否胜利
    public static lineOdds(data:Array<number>) 
    {
        let nCount = data.length;
        let temp = data[0];
        // cc.log("lineOdds(): temp = ",temp)
        let result:any = {
            sameCount: 1,
            odds: 0,
            bonus: 0,
            fruitid: 0,
            idx: 1,
            winline: false,
            freeTimes: 0,
        }

        // 计算钻石个数
        let diamondcount = 0;
        if (temp == Game_Goods.ELE_FLAG_WILD) {
            diamondcount = 1;
        }

        // 遍历数据,计算相同个数
        let pos = 0;
        for (let i=1; i < nCount; i++)
        {
            pos = i;
            if (data[0] != Game_Goods.ELE_FLAG_WILD) {
                // 第一个数据非钻石
                if (data[i] == temp)
                {
                    result.sameCount += 1;
                }else 
                {
                    if (data[i] == Game_Goods.ELE_FLAG_WILD)
                    {
                        result.sameCount += 1;
                    }else {
                        // cc.log("lineOdds() temp = ", temp, "result.sameCount = ", result.sameCount)
                        // cc.log("ODDS[temp] = ", ODDS[temp])
                        // cc.log("ODDS[temp][result.sameCount-1] = ", ODDS[temp][result.sameCount-1])
                        if (ODDS[temp][result.sameCount-1] > 0)
                        {
                            // 中奖
                            if (temp == Game_Goods.ELE_FLAG_SCATTER)
                            {
                                // 奖励免费次数
                                result.freeTimes = ODDS[temp][result.sameCount-1];
                            }else
                            {
                                if (temp == Game_Goods.ELE_FLAG_BONUS)
                                {
                                    result.bonus = 1;
                                } else {
                                    result.odds = ODDS[temp][result.sameCount-1];
                                }
                            }
                            result.idx = i;
                            result.fruitid = temp;
                        }
                        break
                    }
                }
            } else {
                if (data[i] == temp)
                {
                    result.sameCount += 1;
                    if (temp == Game_Goods.ELE_FLAG_WILD)
                    {
                        diamondcount += 1;
                    }
                }else
                {
                    if (temp == Game_Goods.ELE_FLAG_WILD)
                    {
                        result.sameCount += 1;
                        temp = data[i];
                    } else
                    {
                        if (data[i] == Game_Goods.ELE_FLAG_WILD)
                            result.sameCount += 1;
                        else
                        {
                            if (ODDS[Game_Goods.ELE_FLAG_WILD][diamondcount-1] > ODDS[temp][result.sameCount-1])
                            {
                                result.odds = ODDS[Game_Goods.ELE_FLAG_WILD][diamondcount-1];
                                result.fruitid = Game_Goods.ELE_FLAG_WILD;
                                result.idx = diamondcount;
                                result.sameCount = diamondcount;
                            }else
                            {
                                if (ODDS[temp][result.sameCount-1] > 0)
                                {
                                    if (temp == Game_Goods.ELE_FLAG_SCATTER)
                                        result.freeTimes = ODDS[temp][result.sameCount-1];
                                    else
                                    {
                                        if (temp == Game_Goods.ELE_FLAG_BONUS)
                                        {
                                            result.bonus = 1
                                        } else
                                        {
                                            result.odds = ODDS[temp][result.sameCount-1];
                                        }
                                    }
                                    result.idx = i
                                    result.fruitid = temp
                                }
                            }
                            break
                        }
                    }
                }
            }
        }

        if (pos == nCount-1)
        {
            if (diamondcount >= 2 && ODDS[Game_Goods.ELE_FLAG_WILD][diamondcount-1] > ODDS[temp][result.sameCount-1] )
            {
                result.odds = ODDS[Game_Goods.ELE_FLAG_WILD][diamondcount-1];
                result.fruitid = Game_Goods.ELE_FLAG_WILD;
                result.idx = diamondcount;
                result.sameCount = diamondcount;
            } else {
                if (ODDS[temp][result.sameCount-1] > 0)
                {
                    if (temp == Game_Goods.ELE_FLAG_SCATTER)
                        result.freeTimes = ODDS[temp][result.sameCount-1];
                    else
                    {
                        if (temp == Game_Goods.ELE_FLAG_BONUS)
                            result.bonus = 1
                        else
                        {
                            result.odds = ODDS[temp][result.sameCount-1];
                        }
                    }
                    result.idx = pos
                    result.fruitid = temp
                }
            }
        }

        if ((result.odds > 0 || result.bonus == 1) && result.fruitid != Game_Goods.ELE_FLAG_SCATTER 
        && result.fruitid != Game_Goods.ELE_FLAG_BONUS && result.fruitid != Game_Goods.ELE_FLAG_JACKPOT )
        {
            result.winline = true;
        }

        return result;
    }

    //
    public static getColAndRow(lineid:number, idx:number)
    {
        let pResult:any = 
        {
            col: 0, // 1~3
            row: 0
        }
        let nIndex = tlineIdxs[lineid][idx];
        let value = Math.floor(nIndex / 5);
        pResult.col = SLOT_COL_COUNT - value -1;
        pResult.row = idx;
        return pResult;
    }

    // 判断胜利类型
    public static judeWinType(winResult:any, lineResult:Array<any>)
    {
        if (winResult.pooloutgold > 0)
        {
            return "J"  // jackpool
        }
        let lineCount = lineResult.length;
        let eleSameLine = 0;
        for (let i=0; i<lineCount; i++)
        {
            if (lineResult[i].count >= 5)
            {
                eleSameLine += 1;
            }
        }
        if (winResult.wingold >= winResult.betGold*10)
        {
            return "S";  //superwin
        }
        if (winResult.wingold >= winResult.betGold*5)
        {
            return "M";  //megawin
        }
        if (winResult.wingold >= winResult.betGold*3)
        {
            return "B";  //bigwin
        }

        if (lineCount > 0)
        {
            return "N";
        }

        return "";
    }
    
}
