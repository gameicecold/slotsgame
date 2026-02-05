// //查询签到（空消息，只用发命令码即可）
// //签到信息
// //30天签到信息和当天是否签到
// // 礼包信息
// //签到 （空消息）
// //领取签到
// //签到结果

import { _decorator } from 'cc';
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MyByteArray } from "../../../../Script/MyByteArray";


//查询签到（空消息，只用发命令码即可）
export class CMD_GP_CheckInQueryInfo
{
 
}

//签到信息
export class CMD_GP_CheckInInfo
{
    public wSeriesDate:number;                      //连续日期 2
    public bTodayChecked:boolean;                   //签到标识 1
    public nGotPackageID = [];                      //已领礼包 16 * 4
    public nPackCount:number;                       //礼包总数 4


    public lDataLenth = 39;                                //2+1 + 32 + 4


    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GP_CheckInInfo 
    {
        var result: CMD_GP_CheckInInfo = new CMD_GP_CheckInInfo();
        result.wSeriesDate = byte.Pop_UInt16();
        result.bTodayChecked = byte.Pop_Boolean();
        
        for(var i = 0;i < 16;i++)
        {
            result.nGotPackageID[i] = byte.Pop_UInt32();
        }
        result.nPackCount = byte.Pop_UInt32();

        return result;
    }
  
}

//30天签到信息和当天是否签到
export class CMD_GP_CheckInInfo_30Days
{
    public wSeriesDate:number;                      //连续日期 2
    public bTodayChecked:boolean;                   //签到标识 1
    public nGotPackageID = [];                      //已领礼包 16 * 4
    public nPackCount:number;                       //礼包总数 4


    // public lDataLenth = 7;                                //2+1+4


    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GP_CheckInInfo 
    {
        var result: CMD_GP_CheckInInfo = new CMD_GP_CheckInInfo();
        result.wSeriesDate = byte.Pop_UInt16();
        result.bTodayChecked = byte.Pop_Boolean();
        result.nPackCount = byte.Pop_UInt32();
        for(var i = 0;i < 30;i++)
        {
            result.nGotPackageID[i] = byte.Pop_UInt32();
        }
        return result;
    }
  
}
export class tagSignIn30DaysReward{
    public nNeedDay:number;
    public cbType:number;
    public Level:number;
    public Describe:string;
    
    public read(byte: MyByteArray): tagSignIn30DaysReward {
        var result: tagSignIn30DaysReward = new tagSignIn30DaysReward();
        result.nNeedDay = byte.Pop_UInt32();
        result.cbType = byte.Pop_Byte();
        result.Level = byte.Pop_Byte();
        result.Describe = byte.Pop_String(12);
        return result;
    }
}


// 礼包信息
export class tagSignInReward
{
    public nPackageID:number;                   //礼包ID 4
    public szPackageName:string;                //礼包名称   32
    public cbType:number;                       //礼包类型（0每日签到 1累计签到）
    public nNeedDay:number;                     //需要时间   4
    public nSortID:number;                      //礼包排序   4
    public nProbability:number;                 //礼包概率   4
    public szPackInfo:string;                   //礼包内容   64
    public szImgUrl:string;                     //礼包下载地址   50

    public lDataLenth = 299;                                //2+64 + 1 + 4+4+2+4+128+100

    public constructor()
    {

    };

    public read(byte: MyByteArray): tagSignInReward 
    {
        var result: tagSignInReward = new tagSignInReward();
        result.nPackageID = byte.Pop_UInt32();
        result.szPackageName = byte.Pop_String(32);
        result.cbType = byte.Pop_Byte();
        result.nNeedDay = byte.Pop_UInt32();
        result.nSortID = byte.Pop_UInt32();
        result.nProbability = byte.Pop_UInt32();
        result.szPackInfo = byte.Pop_String(64);
        result.szImgUrl = byte.Pop_String(50);

        return result;
    }
}



//签到 （空消息）
export class CMD_GP_CheckInDone
{

}

//领取签到
export class CMD_GP_CheckInGetCycReward
{
    public nPackageID:number;                       //礼包 I D 4

    public lDataLenth = 4;                                //4

    public constructor() 
    {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);

        result.Append_Int32(this.nPackageID);
        return result;
    }
}

//签到结果
export class CMD_GP_CheckInResult
{
    public bSuccessed:boolean;                      //成功标识 1
    public nPackageID:number;                       //礼包ID   4
    public cbType:number;                           //礼包类型（0每日签到 1累计签到）
    public lScore:number;                           //金币   8
    public lInsureScore:number;                     //银行金币   8
    public lRewordScore:number;
    public szPackInfo:string;                       //描述消息   128

    public lDataLenth = 162;                        //1+4 + 1 +  +8 8+8+4+128
    
    public constructor()
    {

    };

    public read(byte: MyByteArray): CMD_GP_CheckInResult 
    {
        var result: CMD_GP_CheckInResult = new CMD_GP_CheckInResult();
        result.bSuccessed = byte.Pop_Boolean();
        result.nPackageID = byte.Pop_UInt32();
        result.cbType = byte.Pop_Byte();
        result.lScore = byte.Pop_Score();
        result.lInsureScore = byte.Pop_Score();
        result.lRewordScore = byte.Pop_Score();
        // result.lDiamond = byte.Pop_UInt64();
        // result.nAwardsTickets = byte.Pop_UInt32();
        result.szPackInfo = byte.Pop_String(128);
        return result;
    }
}
