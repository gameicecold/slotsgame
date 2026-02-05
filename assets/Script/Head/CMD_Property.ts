// //购买道具
// //购买结果
// //使用道具
// //使用道具
// // 查询（0为查询全部，非0为查询指定）
// // 查询结果
// //道具信息包
// //道具列表
// //道具属性
// //用户喇叭
// //用户喇叭
// //用户喇叭

import { _decorator } from 'cc';
import { ExternalFun } from "../External/ExternalFun";
import { MyByteArray } from "../MyByteArray";

export class CMD_GP_PropertyBuy
{
    public dwPropID:number;                         //道具ID 4
    public cbUseKind:number;                        //支付类型（0钻石1金币）
    public dwPropertyCount:number;                  //道具数目 4
    public lDataLenth = 9;                          //4 +  +1+4 
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int32(this.dwPropID);
        result.Append_Byte(this.cbUseKind);
        result.Append_Int32(this.dwPropertyCount);
        return result;
    }
}

export class CMD_GP_PropertyBuyResult
{
    public dwPropID:number;                         //道具ID 4
    public dwPropertyCount:number;                  //道具数目 4
    public lDiamond:number;                         //钻石 8
    public lInsureScore:number;                     //银行金币 8
    public szNotifyConteng:string;                  //提示内容 128
    public read(byte: MyByteArray): CMD_GP_PropertyBuyResult 
    {
        var result: CMD_GP_PropertyBuyResult = new CMD_GP_PropertyBuyResult();
        result.dwPropID = byte.Pop_UInt32();
        result.dwPropertyCount = byte.Pop_UInt32();
        result.lDiamond = byte.Pop_Int64();
        result.lInsureScore =byte.Pop_Score();
        var num:number = (byte.getLength() - 24)/2;
        result.szNotifyConteng = byte.Pop_String(num);
        return result;
    }
}

export class CMD_GP_PropertyUse
{
    public dwRecUserID:number;                      //接收用户 I D 4
    public dwPropID:number;                         //道具ID 4
    public dwPropertyCount:number;                  //道具数目 4
    public constructor() {
        // };

        // public read(byte: MyByteArray): CMD_GP_PropertyUse
        // {
        // var result: CMD_GP_PropertyUse = new CMD_GP_PropertyUse();
        // result.dwRecUserID = byte.Pop_UInt32();
        // result.dwPropID = byte.Pop_UInt32();
        // result.dwPropertyCount = byte.Pop_UInt32();

        // return result;
    }
}

export class CMD_GP_PropertyUseResult
{
    public dwPropID:number;                         //道具ID 4
    public dwPropertyCount:number;                  //道具数目 4
    public dwRemainderPropCount:number;             //剩余数目 4
    public lScore:number;                           //游戏金币 8
    public lUserResultScore:number;                 //获得金币 8
    public dwPropertyKind:number;                   //道具类型 4
    public szNotifyConteng:string;                  //提示内容 128
    public read(byte: MyByteArray): CMD_GP_PropertyUseResult 
    {
        var result: CMD_GP_PropertyUseResult = new CMD_GP_PropertyUseResult();
        result.dwPropID = byte.Pop_UInt32();
        result.dwPropertyCount = byte.Pop_UInt32();
        result.dwRemainderPropCount = byte.Pop_UInt32();
        result.lScore =byte.Pop_Score() ;
        result.lUserResultScore = byte.Pop_Score();
        result.dwPropertyKind = byte.Pop_UInt32();
        var num:number = (byte.getLength() - 32)/2;
        result.szNotifyConteng = byte.Pop_String(num);
        return result;
    }
}

export class CMD_GP_PropertyQuery
{
    public dwPropID:number;                         //道具ID 4
    public lDataLenth = 4;                                //4
    public constructor()
    {
    };
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int32(this.dwPropID);
        return result;
    }
}

export class CMD_GP_PropertyQueryResult
{
    public cbFlish:number;                     //是否结束
    public dwItemCount:number;                  //道具数量 4
    public lDataLenth = 5;                                //4
    public constructor()
    {
    };
    public read(byte: MyByteArray): CMD_GP_PropertyQueryResult 
    {
        var result: CMD_GP_PropertyQueryResult = new CMD_GP_PropertyQueryResult();
        result.cbFlish = byte.Pop_Byte();
        result.dwItemCount = byte.Pop_UInt32();
        return result;
    }
}

export class tagPropertyPaket
{
    public dwPropID:number;                         //道具ID 4
    public dwPropertyCount:number;                  //道具数目 4
    public read(byte: MyByteArray): tagPropertyPaket 
    {
        var result: tagPropertyPaket = new tagPropertyPaket();
        result.dwPropID = byte.Pop_UInt32();
        result.dwPropertyCount = byte.Pop_UInt32();
        return result;
    }
}

export class CMD_GP_PropertList
{
    public cbFhish:number;                     //是否结束
    public dwItemCount:number;                  //道具数量 4
    public constructor()
    {
    };
    public read(byte: MyByteArray): CMD_GP_PropertList 
    {
        var result: CMD_GP_PropertList = new CMD_GP_PropertList();
        result.cbFhish = byte.Pop_Byte();
        result.dwItemCount = byte.Pop_UInt32();
        return result;
    }
}

export class tagPropertyItem
{
    public dwPropertyID:number;                         //道具ID 4
    public dwPropertyKind:number;                       //功能类型 4
    public cbUseArea:number;                            //使用范围 1
    public cbServiceArea:number;                        //对象范围 1
    public cbRecommend:number;                          //推荐标识 1
    public cbExchangeType:number;                       //兑换类型 1(1金币，2钻石，3都可以)
    public lDiamondRatio:number;                        //钻石比率 8
    public lScoreRatio:number;                          //金币比率 8
    public lUseResultsGold:number;                      //获得金币 8
    public dwSortID:number;                             //排序标识 4
    public szName:string;                               //道具名字 32
    public szRegulationsInfo:string;                    //描述信息 128
    public read(byte: MyByteArray): tagPropertyItem 
    {
        var result: tagPropertyItem = new tagPropertyItem();
        result.dwPropertyID = byte.Pop_UInt32();
        result.dwPropertyKind = byte.Pop_UInt32();
        result.cbUseArea = byte.Pop_Byte();
        result.cbServiceArea = byte.Pop_Byte();
        result.cbRecommend = byte.Pop_Byte();
        result.cbExchangeType = byte.Pop_Byte();
        result.lDiamondRatio = byte.Pop_UInt64();
        result.lScoreRatio = byte.Pop_Double();
        result.lUseResultsGold = byte.Pop_Double();
        result.dwSortID = byte.Pop_UInt32();
        result.szName = byte.Pop_String(32);
        result.szRegulationsInfo = byte.Pop_String(128);
        return result;
    }
}

export class CMD_PropertyTrumpet
{
    public TrumpetColor:number;                         //字体颜色   4
    public szTrumpetContent:string;                     //喇叭类容   128
    public lDataLenth = 260;                                //4 +256
    public constructor()
    {
    };
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int32(this.TrumpetColor);
        result.Append_UTF16le(this.szTrumpetContent, 33);//string   //32
        return result;
    }
}

export class CMD_PropertyTrumpetResult
{
    public lErrorCode:number;                          //执行结果   4
    public dwPropCount:number;                         //喇叭数目   4
    public szDescribeString:string;                    //描述信息 128
    public read(byte: MyByteArray): CMD_PropertyTrumpetResult 
    {
        var result: CMD_PropertyTrumpetResult = new CMD_PropertyTrumpetResult();
        result.lErrorCode = byte.Pop_UInt32();
        result.dwPropCount = byte.Pop_UInt32();
      
        var num:number = (byte.getLength() - 4)/2;
        result.szDescribeString = byte.Pop_String(num);
        return result;
    }
}

export class CMD_CS_S_Trumpet
{
    public dwUserID:number;                             //发送人用户ID   4
    public dwTrumpetColor:number;                       //字体颜色   4
    public szNickName:string;                           //玩家昵称   32
    public szTrumpetContent:string;                     //喇叭内容 128
    public bTrumpType:number;                           //喇叭类型 （0为玩家， 1为系统消息）
    public nShowCount:number;                           //播放次数
    public read(byte: MyByteArray): CMD_CS_S_Trumpet 
    {
        var result: CMD_CS_S_Trumpet = new CMD_CS_S_Trumpet();
        result.dwUserID = byte.Pop_UInt32();
        result.dwTrumpetColor = byte.Pop_UInt32();
      
        result.szNickName = byte.Pop_String(32);
        result.szTrumpetContent = byte.Pop_String(128);
        return result;
    }
}

export class tagGameSenceTime{
    public wServerID:number;    //房间ID
    public cbGameSence:number;  //当前场景  0--GAME_STATUS_FREE等待开始     100--GAME_STATUS_PLAY下注状态   101--结束状态
    public cbTime:number;       //场景时间
    public read(byte: MyByteArray): tagGameSenceTime 
    {
        let result: tagGameSenceTime = new tagGameSenceTime();
        result.wServerID    = byte.Pop_Int16();
        result.cbGameSence  = byte.Pop_Byte();
        result.cbTime       = byte.Pop_Byte();
        return result;
    }
}

export class tagTotalGameRecord{
    public wServerID:number;    //房间ID
    public cbGameStatus:number; //当前场景
    public cbTimeLeave:number;  //剩余时间
    public wCount:number;       //记录数量
    public read(byte: MyByteArray): tagTotalGameRecord 
    {
        let result: tagTotalGameRecord = new tagTotalGameRecord();
        result.wServerID    = byte.Pop_Int16();
        result.cbGameStatus = byte.Pop_Byte();
        result.cbTimeLeave  = byte.Pop_Byte();
        result.wCount       = byte.Pop_Int16();
        return result;
    }
}

export class hallGameRecord{
    public wServerID:number = 0;    //房间ID
    public cbGameStatus:number = 0; //当前场景
    public cbTimeLeave:number = 0;  //剩余时间
    public wCount:number = 0;       //记录数量
    public serverRecord:tagServerGameRecord[] = [];
    public constructor(){
        // this.wServerID    = 0;
        // this.cbGameStatus = 0;
        // this.cbTimeLeave  = 0;
        // this.wCount       = 0;
        // this.serverRecord = [];
    }
}

export class tagServerGameRecord{
    public wServerID:number;    //房间ID
    public cbKingWinner:number;     //天王赢家
    public bPlayerTwoPair:boolean;  //对子标识
    public bBankerTwoPair:boolean;  //对子标识
    public cbPlayerCount:number;    //闲家点数
    public cbBankerCount:number;    //庄家点数
    public read(byte: MyByteArray, mNotScene:boolean=true): tagServerGameRecord 
    {
        let result: tagServerGameRecord = new tagServerGameRecord();
        if(mNotScene){
        // result.wServerID      = byte.Pop_Int16();
        }
        result.cbKingWinner   = byte.Pop_Byte();
        result.bPlayerTwoPair = byte.Pop_Boolean();
        result.bBankerTwoPair = byte.Pop_Boolean();
        result.cbPlayerCount  = byte.Pop_Byte();
        result.cbBankerCount  = byte.Pop_Byte();
        return result;
    }
}

export class DBO_SysMessageResult{
    public szSysContent:string;
    public read(byte: MyByteArray): DBO_SysMessageResult 
    {
        let result: DBO_SysMessageResult = new DBO_SysMessageResult();
        result.szSysContent    = byte.Pop_String(512);
        return result;
    }
}

export class CMD_PMDResult{
    public wType:number;
    public wLength:number;
    public szString:string;
    public read(byte: MyByteArray): CMD_PMDResult 
    {
        let result: CMD_PMDResult = new CMD_PMDResult();
        result.wType    = byte.Pop_UInt16();
        result.wLength    = byte.Pop_UInt16();
        result.szString    = byte.Pop_String(1024);
        return result;
    }
}


/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFun } from "../External/ExternalFun";
// import { MyByteArray } from "../MyByteArray";
// 
// //购买道具
// export class CMD_GP_PropertyBuy
// {
//     public dwPropID:number;                         //道具ID 4
//     public cbUseKind:number;                        //支付类型（0钻石1金币）
//     public dwPropertyCount:number;                  //道具数目 4
// 
//     public lDataLenth = 9;                          //4 +  +1+4 
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Int32(this.dwPropID);
//         result.Append_Byte(this.cbUseKind);
//         result.Append_Int32(this.dwPropertyCount);
// 
//         return result;
//     }
// }
// 
// //购买结果
// export class CMD_GP_PropertyBuyResult
// {
//     public dwPropID:number;                         //道具ID 4
//     public dwPropertyCount:number;                  //道具数目 4
//     public lDiamond:number;                         //钻石 8
//     public lInsureScore:number;                     //银行金币 8
//     public szNotifyConteng:string;                  //提示内容 128
// 
//     public read(byte: MyByteArray): CMD_GP_PropertyBuyResult 
//     {
//         var result: CMD_GP_PropertyBuyResult = new CMD_GP_PropertyBuyResult();
//         result.dwPropID = byte.Pop_UInt32();
//         result.dwPropertyCount = byte.Pop_UInt32();
//         result.lDiamond = byte.Pop_Int64();
//         result.lInsureScore =byte.Pop_Score();
//         var num:number = (byte.getLength() - 24)/2;
//         result.szNotifyConteng = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// //使用道具
// export class CMD_GP_PropertyUse
// {
//     public dwRecUserID:number;                      //接收用户 I D 4
//     public dwPropID:number;                         //道具ID 4
//     public dwPropertyCount:number;                  //道具数目 4
// 
//     public constructor() {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_PropertyUse 
//     {
//         var result: CMD_GP_PropertyUse = new CMD_GP_PropertyUse();
//         result.dwRecUserID = byte.Pop_UInt32();
//         result.dwPropID = byte.Pop_UInt32();
//         result.dwPropertyCount = byte.Pop_UInt32();
//  
//         return result;
//     }
// }
// 
// //使用道具
// export class CMD_GP_PropertyUseResult
// {
//     public dwPropID:number;                         //道具ID 4
//     public dwPropertyCount:number;                  //道具数目 4
//     public dwRemainderPropCount:number;             //剩余数目 4
//     public lScore:number;                           //游戏金币 8
//     public lUserResultScore:number;                 //获得金币 8
//     public dwPropertyKind:number;                   //道具类型 4
//     public szNotifyConteng:string;                  //提示内容 128
// 
//     public read(byte: MyByteArray): CMD_GP_PropertyUseResult 
//     {
//         var result: CMD_GP_PropertyUseResult = new CMD_GP_PropertyUseResult();
//         result.dwPropID = byte.Pop_UInt32();
//         result.dwPropertyCount = byte.Pop_UInt32();
//         result.dwRemainderPropCount = byte.Pop_UInt32();
//         result.lScore =byte.Pop_Score() ;
//         result.lUserResultScore = byte.Pop_Score();
//         result.dwPropertyKind = byte.Pop_UInt32();
// 
//         var num:number = (byte.getLength() - 32)/2;
//         result.szNotifyConteng = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// // 查询（0为查询全部，非0为查询指定）
// export class CMD_GP_PropertyQuery
// {
// 
//     public dwPropID:number;                         //道具ID 4
// 
// 
// 
//     public lDataLenth = 4;                                //4
// 
//     public constructor()
//     {
// 
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Int32(this.dwPropID);
//         return result;
//     }
// }
// 
// // 查询结果
// export class CMD_GP_PropertyQueryResult
// {
// 
//     public cbFlish:number;                     //是否结束
//     public dwItemCount:number;                  //道具数量 4
// 
//     public lDataLenth = 5;                                //4
// 
//     public constructor()
//     {
// 
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_PropertyQueryResult 
//     {
//         var result: CMD_GP_PropertyQueryResult = new CMD_GP_PropertyQueryResult();
//         result.cbFlish = byte.Pop_Byte();
//         result.dwItemCount = byte.Pop_UInt32();
// 
//         return result;
//     }
// }
// 
// //道具信息包
// export class tagPropertyPaket
// {
//     public dwPropID:number;                         //道具ID 4
//     public dwPropertyCount:number;                  //道具数目 4
// 
//     public read(byte: MyByteArray): tagPropertyPaket 
//     {
//         var result: tagPropertyPaket = new tagPropertyPaket();
//         result.dwPropID = byte.Pop_UInt32();
//         result.dwPropertyCount = byte.Pop_UInt32();
// 
//         return result;
//     }
// }
// 
// //道具列表
// export class CMD_GP_PropertList
// {
//     public cbFhish:number;                     //是否结束
//     public dwItemCount:number;                  //道具数量 4
// 
//     public constructor()
//     {
// 
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_PropertList 
//     {
//         var result: CMD_GP_PropertList = new CMD_GP_PropertList();
//         result.cbFhish = byte.Pop_Byte();
//         result.dwItemCount = byte.Pop_UInt32();
// 
//         return result;
//     }
// }
// 
// //道具属性
// export class tagPropertyItem
// {
//     public dwPropertyID:number;                         //道具ID 4
//     public dwPropertyKind:number;                       //功能类型 4
//     public cbUseArea:number;                            //使用范围 1
//     public cbServiceArea:number;                        //对象范围 1
//     public cbRecommend:number;                          //推荐标识 1
//     public cbExchangeType:number;                       //兑换类型 1(1金币，2钻石，3都可以)
//     public lDiamondRatio:number;                        //钻石比率 8
//     public lScoreRatio:number;                          //金币比率 8
//     public lUseResultsGold:number;                      //获得金币 8
//     public dwSortID:number;                             //排序标识 4
//     public szName:string;                               //道具名字 32
//     public szRegulationsInfo:string;                    //描述信息 128
// 
//     public read(byte: MyByteArray): tagPropertyItem 
//     {
//         var result: tagPropertyItem = new tagPropertyItem();
//         result.dwPropertyID = byte.Pop_UInt32();
//         result.dwPropertyKind = byte.Pop_UInt32();
// 
//         result.cbUseArea = byte.Pop_Byte();
//         result.cbServiceArea = byte.Pop_Byte();
//         result.cbRecommend = byte.Pop_Byte();
//         result.cbExchangeType = byte.Pop_Byte();
// 
//         result.lDiamondRatio = byte.Pop_UInt64();
//         result.lScoreRatio = byte.Pop_Double();
//         result.lUseResultsGold = byte.Pop_Double();
// 
//         result.dwSortID = byte.Pop_UInt32();
// 
//         result.szName = byte.Pop_String(32);
//         result.szRegulationsInfo = byte.Pop_String(128);
// 
//         return result;
//     }
// }
// 
// 
// //用户喇叭
// export class CMD_PropertyTrumpet
// {
// 
//     public TrumpetColor:number;                         //字体颜色   4
//     public szTrumpetContent:string;                     //喇叭类容   128
// 
//     public lDataLenth = 260;                                //4 +256
// 
//     public constructor()
//     {
// 
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
// 
//         result.Append_Int32(this.TrumpetColor);
//         result.Append_UTF16le(this.szTrumpetContent, 33);//string   //32
//         return result;
//     }
// }
// 
// 
// //用户喇叭
// export class CMD_PropertyTrumpetResult
// {
//     public lErrorCode:number;                          //执行结果   4
//     public dwPropCount:number;                         //喇叭数目   4
//     public szDescribeString:string;                    //描述信息 128
// 
//     public read(byte: MyByteArray): CMD_PropertyTrumpetResult 
//     {
//         var result: CMD_PropertyTrumpetResult = new CMD_PropertyTrumpetResult();
//         result.lErrorCode = byte.Pop_UInt32();
//         result.dwPropCount = byte.Pop_UInt32();
//       
//         var num:number = (byte.getLength() - 4)/2;
//         result.szDescribeString = byte.Pop_String(num);
// 
//         return result;
//     }
// }
// 
// //用户喇叭
// export class CMD_CS_S_Trumpet
// {
//     public dwUserID:number;                             //发送人用户ID   4
//     public dwTrumpetColor:number;                       //字体颜色   4
//     public szNickName:string;                           //玩家昵称   32
//     public szTrumpetContent:string;                     //喇叭内容 128
//     public bTrumpType:number;                           //喇叭类型 （0为玩家， 1为系统消息）
//     public nShowCount:number;                           //播放次数
// 
//     public read(byte: MyByteArray): CMD_CS_S_Trumpet 
//     {
//         var result: CMD_CS_S_Trumpet = new CMD_CS_S_Trumpet();
//         result.dwUserID = byte.Pop_UInt32();
//         result.dwTrumpetColor = byte.Pop_UInt32();
//       
//         result.szNickName = byte.Pop_String(32);
//         result.szTrumpetContent = byte.Pop_String(128);
// 
//         return result;
//     }
// }
// 
// export class tagGameSenceTime{
//     public wServerID:number;    //房间ID
//     public cbGameSence:number;  //当前场景  0--GAME_STATUS_FREE等待开始     100--GAME_STATUS_PLAY下注状态   101--结束状态
//     public cbTime:number;       //场景时间
// 
//     public read(byte: MyByteArray): tagGameSenceTime 
//     {
//         let result: tagGameSenceTime = new tagGameSenceTime();
//         result.wServerID    = byte.Pop_Int16();
//         result.cbGameSence  = byte.Pop_Byte();
//         result.cbTime       = byte.Pop_Byte();
//         return result;
//     }
// }
// export class tagTotalGameRecord{
//     public wServerID:number;    //房间ID
//     public cbGameStatus:number; //当前场景
//     public cbTimeLeave:number;  //剩余时间
//     public wCount:number;       //记录数量
// 
//     public read(byte: MyByteArray): tagTotalGameRecord 
//     {
//         let result: tagTotalGameRecord = new tagTotalGameRecord();
//         result.wServerID    = byte.Pop_Int16();
//         result.cbGameStatus = byte.Pop_Byte();
//         result.cbTimeLeave  = byte.Pop_Byte();
//         result.wCount       = byte.Pop_Int16();
//         return result;
//     }
// 
// }
// 
// export class hallGameRecord{
//     public wServerID:number = 0;    //房间ID
//     public cbGameStatus:number = 0; //当前场景
//     public cbTimeLeave:number = 0;  //剩余时间
//     public wCount:number = 0;       //记录数量
//     public serverRecord:tagServerGameRecord[] = [];
// 
//     public constructor(){
//         this.wServerID    = 0;
//         this.cbGameStatus = 0;
//         this.cbTimeLeave  = 0;
//         this.wCount       = 0;
//         this.serverRecord = [];
//     }
// }
// 
// export class tagServerGameRecord{
//     public wServerID:number;    //房间ID
//     public cbKingWinner:number;     //天王赢家
//     public bPlayerTwoPair:boolean;  //对子标识
//     public bBankerTwoPair:boolean;  //对子标识
//     public cbPlayerCount:number;    //闲家点数
//     public cbBankerCount:number;    //庄家点数
// 
//     public read(byte: MyByteArray, mNotScene:boolean=true): tagServerGameRecord 
//     {
//         let result: tagServerGameRecord = new tagServerGameRecord();
//         if(mNotScene){
//             result.wServerID      = byte.Pop_Int16();
//         }
//         result.cbKingWinner   = byte.Pop_Byte();
//         result.bPlayerTwoPair = byte.Pop_Boolean();
//         result.bBankerTwoPair = byte.Pop_Boolean();
//         result.cbPlayerCount  = byte.Pop_Byte();
//         result.cbBankerCount  = byte.Pop_Byte();
//         return result;
//     }
// }
// 
// export class DBO_SysMessageResult{
//     public szSysContent:string;
//     public read(byte: MyByteArray): DBO_SysMessageResult 
//     {
//         let result: DBO_SysMessageResult = new DBO_SysMessageResult();
//         result.szSysContent    = byte.Pop_String(512);
//         return result;
//     }
// }
// export class CMD_PMDResult{
//     public wType:number;
//     public wLength:number;
//     public szString:string;
//     public read(byte: MyByteArray): CMD_PMDResult 
//     {
//         let result: CMD_PMDResult = new CMD_PMDResult();
//         result.wType    = byte.Pop_UInt16();
//         result.wLength    = byte.Pop_UInt16();
//         result.szString    = byte.Pop_String(1024);
//         return result;
//     }
// }
