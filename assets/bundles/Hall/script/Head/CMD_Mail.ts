// /**
//  * 查询邮件，发 11， 20 消息：
//  *          收 11， 115消息：
//  *          先用CMD_Mail_Info解析，再根据邮件数量用tagMailInfo解析；
//  * 
//  * 对邮件操作后，发 11， 21 消息
//  * 
//  */
// // 邮件信息
// // 查询邮件

import { _decorator } from 'cc';
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { MyByteArray } from "../../../../Script/MyByteArray";

export class CMD_Mail_UpdateStatus
{
    public dwMailID:number;				//邮件ID
    public cbMailStatus:number;			//邮件状态  0--未读  1--已读或已领取  2--已读未领取  4--手动删除或过期（邮件超时）
    public lDataLenth = 5;   
    public constructor() 
    {
    }
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UInt32(this.dwMailID);//string   //32
        result.Append_Byte(this.cbMailStatus);//string   //32
        return result;
    }
}

export class tagMailInfo{
    public dwMailID:number;				// 邮件ID
    public cbMailStatus:number;			// 邮件状态
    public szSendName:string;           // 发件人
    public szMailTitle:string;          // 邮件标题
    public szMailTime:string;           // 邮件时间
    public wContentLength:number;       // 正文长度
    public bHavePackage:boolean;        // 包含礼包
    public szMailContent:string;        // 邮件正文
    public mailPackage:tagMailPackageInfo;  // 邮件礼包
    public constructor() 
    {
    }
    public read(byte: MyByteArray): tagMailInfo 
    {
        var result: tagMailInfo = new tagMailInfo();
        result.dwMailID = byte.Pop_UInt32();
        result.cbMailStatus = byte.Pop_Byte();
        result.szSendName   = byte.Pop_String(32);
        result.szMailTitle  = byte.Pop_String(30);
        result.szMailTime   = byte.Pop_String(30);
        result.wContentLength = byte.Pop_Int16();
        result.bHavePackage   = byte.Pop_Boolean();
        result.szMailContent= byte.Pop_String(result.wContentLength);
        if(result.bHavePackage){
            result.mailPackage = new tagMailPackageInfo().read(byte);
        }
        return result;
    }
}

export class tagMailPackageInfo{
    public szPackageName:string;        // 礼包名称
    public szPackageInfo:string;        // 礼包详情
   // public szResourceURL:string;        // 图片地址
    public wListLength:number;          // 礼包长度
    public szGoodsList:string;          // 礼包物品
    // 非结构体数据
    public goodsArr:any[];
    public constructor() 
    {
    }
    public read(byte: MyByteArray): tagMailPackageInfo 
    {
        var result: tagMailPackageInfo = new tagMailPackageInfo();
        result.szPackageName= byte.Pop_String(30);
        result.szPackageInfo= byte.Pop_String(64);
        result.wListLength  = byte.Pop_Int16();
        result.szGoodsList  = byte.Pop_String(result.wListLength);
        // result.szResourceURL= byte.Pop_String(50);
        result.goodsArr = [];
        let mArr:any[] = ExternalFun.stringSplit(result.szGoodsList, ";");
        for(let mi:number=0; mi<mArr.length; mi++){
            let mItemArr:any[] = ExternalFun.stringSplit(mArr[mi], ":");
            result.goodsArr.push(mItemArr);
        }
        return result;
    }
}

export class CMD_Mail_Info{
    public wMailCount:number;    // 邮件数量
    public bRecordEnd:boolean;   // 记录结束
    public constructor() 
    {
    }
    public read(byte: MyByteArray): CMD_Mail_Info 
    {
        var result: CMD_Mail_Info = new CMD_Mail_Info();
        result.wMailCount = byte.Pop_UInt16();
        result.bRecordEnd = byte.Pop_Boolean();
        return result;
    }
}

// export class CMD_MailStatusResult{
//     public dwMailID:number;         // 邮件标志
//     public cbMailStatus:number;     // 邮件状态
//     public lUserScore:number;       // 用户金币
//     public lUserInsure:number;      // 用户银行
//      public lUserDiamond:number;     // 用户钻石
//      public nUserTicket:number;      // 用户奖券
//     public lStrID:number;           // 描述ID
//     public szNotifyContent:string;  // 描述消息
//     public constructor() 
//     {
//     }
//     public read(byte: MyByteArray): CMD_MailStatusResult 
//     {
//       var result: CMD_MailStatusResult = new CMD_MailStatusResult();
//         result.dwMailID    = byte.Pop_UInt32();
//         result.cbMailStatus= byte.Pop_Byte();
//         result.lUserScore  = byte.Pop_Score() ;
//         result.lUserInsure = byte.Pop_Score();
//          result.lUserDiamond= byte.Pop_Int64();
//          result.nUserTicket = byte.Pop_Int32();
//         result.lStrID      = byte.Pop_Int32();
//         result.szNotifyContent = byte.Pop_String(128); 
//         GlobalUserItem.lUserScore = result.lUserScore;
//         // GlobalUserItem.lDiamond = result.lUserDiamond;
//         //通知更新
//         return result;
//     }
// }
export class CMD_MailStatusResult{
    public dwMailID:number;         // 邮件标志
    public cbMailStatus:number;     // 邮件状态
    public lStrID:number;           // 描述ID
    public szNotifyContent:string;  // 描述消息
    public GiveScore:number;
	public GiveCashBack:number;
	public GiveARound:number;
	public GiveBRound:number;
	public szUserDataJson:string = "";		//机器序列
   // public lUserScore:number;       // 用户金币
   // public lUserInsure:number;      // 用户银行
    public constructor() 
    {
    }
    public read(byte: MyByteArray): CMD_MailStatusResult 
    {
        var result: CMD_MailStatusResult = new CMD_MailStatusResult();
        result.dwMailID    = byte.Pop_UInt32();
        result.cbMailStatus= byte.Pop_Byte();
        result.lStrID      = byte.Pop_Int32();
        result.szNotifyContent = byte.Pop_String(128);
        result.GiveScore = byte.Pop_Score();
        result.GiveCashBack = byte.Pop_Score();
        result.GiveARound = byte.Pop_Byte();
        result.GiveBRound = byte.Pop_Byte();
        result.szUserDataJson = byte.Pop_String(512);
       // result.lUserScore  = byte.Pop_Score() ;
       // result.lUserInsure = byte.Pop_Score();
       // GlobalUserItem.lUserScore = result.lUserScore;
        return result;
    }
}