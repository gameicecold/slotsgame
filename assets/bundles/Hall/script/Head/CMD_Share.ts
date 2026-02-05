// //获取自己的分享数据（并自动产生自己的分享码）
// //获取自己的分享数据（并自动产生自己的分享码）
// //操作结果

import { _decorator, log } from 'cc';
import { MyByteArray } from "../../../../Script/MyByteArray";

export class CMD_GP_C_SHAREBONUS
{
    public UserID:number;  
    public lDataLenth = 4;                                //66
    public constructor() {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth)
        result.Append_Int32(this.UserID);
        return result;
    }
}

export class CMD_GP_SHAREBONUS
{
    public shUserID:number;  
    public shGameid:number;   
    public shName:string; 
    public shShareCode:string; 
    public shBindCode:string; 
    public shMembers:number; 
    public shTotalBonus:number; 
    public shRecharge:number; 
    public shInviteBonus:number; 
    public shDepositBonus:number; 
    public shTotalRecharge:number; 
    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GP_SHAREBONUS
    {
        var result: CMD_GP_SHAREBONUS = new CMD_GP_SHAREBONUS();
        result.shUserID = byte.Pop_UInt32();
        result.shGameid = byte.Pop_UInt32();
        result.shName = byte.Pop_String(32);
        result.shShareCode = byte.Pop_String(8);
        result.shBindCode = byte.Pop_String(8);
        result.shMembers = byte.Pop_UInt32();
       // result.shTotalBonus = byte.Pop_UInt32()/10000;
        result.shTotalBonus = byte.Pop_UInt32();
        result.shRecharge = byte.Pop_UInt32();
        result.shInviteBonus = byte.Pop_UInt32();
        result.shDepositBonus = byte.Pop_UInt32();
       // result.shTotalRecharge = byte.Pop_UInt32()/10000;
        result.shTotalRecharge = byte.Pop_UInt32();

        return result;
    }
}

export class CMD_GP_C_SHAREMYMEMBERS
{
    public shBindCode:string;  
    public shPageIndex:number;  
    public shPageCount:number;  
    public shRecordCount:number;  
    public lDataLenth = 28;                                //66
    public constructor() {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth)
        result.Append_UTF16le(this.shBindCode,8);
        result.Append_Int32(this.shPageIndex);
        result.Append_Int32(this.shPageCount);
        result.Append_Int32(this.shRecordCount);


        return result;
    }
}

export class CMD_GP_S_SHAREMYMEMBERS
{
    public shPageCount:number;
    public shRecordCount:number;
    public shCurPageRecordCount:number;
    public shList = [];                      //已领礼包 16 * 4
    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GP_S_SHAREMYMEMBERS
    {
        var result: CMD_GP_S_SHAREMYMEMBERS = new CMD_GP_S_SHAREMYMEMBERS();

        result.shPageCount = byte.Pop_UInt32();
        result.shRecordCount = byte.Pop_UInt32();
        result.shCurPageRecordCount =  byte.Pop_UInt32();

        for(let i=0; i<result.shCurPageRecordCount; i++){
        result.shList[i] = [];
        result.shList[i].GameID=byte.Pop_UInt32();//下线的gameid(userid+118000)
        result.shList[i].Name=byte.Pop_String(12);//下线的昵称(可能重复)
        result.shList[i].Recharge=byte.Pop_UInt32();//该日奖励
        }
        return result;
    }
}

export class CMD_GP_C_SHAREMYBONUS
{
    public shUserID:number;  
    public shPageIndex:number;  
    public shPageCount:number;  
    public shRecordCount:number;  
    
    public lDataLenth = 16;                                //66
    public constructor() {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth)
        result.Append_Int32(this.shUserID);
        result.Append_Int32(this.shPageIndex);
        result.Append_Int32(this.shPageCount);
        result.Append_Int32(this.shRecordCount);


        return result;
    }
}

export class CMD_GP_S_SHAREMYBONUS
{
    public shPageCount:number;
    public shRecordCount:number;
    public shCurPageRecordCount:number;
    public shList = [];                      //已领礼包 16 * 4
    public constructor() {
    };

        public read(byte: MyByteArray): CMD_GP_S_SHAREMYBONUS
        {
        var result: CMD_GP_S_SHAREMYBONUS = new CMD_GP_S_SHAREMYBONUS();

        result.shPageCount = byte.Pop_UInt32();
        result.shRecordCount = byte.Pop_UInt32();
        result.shCurPageRecordCount = byte.Pop_UInt32();

        for(let i=0; i<result.shCurPageRecordCount; i++){
        result.shList[i] = [];
        result.shList[i].UserID=byte.Pop_UInt32();//自己的id
           // result.shList[i].Rewards=byte.Pop_UInt32()/10000;//该日奖励
        result.shList[i].Rewards=byte.Pop_UInt32();//该日奖励
        result.shList[i].Recruits=byte.Pop_UInt32();//该日绑定分享码的用户
        result.shList[i].shDateTime=byte.Pop_String(12);//日期 yyyy-mm-dd (需要数据库中转成字符串)
        log(result.shList[i].UserID)
        }

        return result;
    }
}

export class CMD_GP_C_BINDSHARE
{
    public shUserID:number;  //自己的id   4
    public shShareCode:string;  //分享者的码   16
    public shbindbonus:number;  //绑定后，分享者得到的奖励   4
    public shbindcashback:number;  //绑定后，分享者得到的奖励   4
    public lDataLenth = 28;                                //66
    public constructor() {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth)
        result.Append_Int32(this.shUserID);
        result.Append_UTF16le(this.shShareCode,8);//string   //66
        result.Append_Int32(this.shbindbonus);
        result.Append_Int32(this.shbindcashback);

        return result;
    }
}

export class CMD_GP_OperateResult
{
    public wSubCmdID:number;                      //消息码
    public cbCode:number;                         //结果标识 I D (0成功)
    public szDescribeString:string;               //描述信息   128
    public constructor() {

    };
    public read(byte: MyByteArray): CMD_GP_OperateResult
    {
        var result: CMD_GP_OperateResult = new CMD_GP_OperateResult();
        byte.setOffset(10);
        result.wSubCmdID = byte.Pop_UInt16();
        result.cbCode = byte.Pop_Int32();

        var num:number = (byte.getLength() - 6)/2;
        result.szDescribeString = byte.Pop_String(num);

        return result;
    }
}

export class CMD_GP_S_BINDSHARE
{
    public shbindcashback:number;  //自己的id   4
    public constructor() {
    };
        public read(byte: MyByteArray): CMD_GP_S_BINDSHARE
        {
        var result: CMD_GP_S_BINDSHARE = new CMD_GP_S_BINDSHARE();
        result.shbindcashback = byte.Pop_UInt32();

        return result;
    }
}

export class CMD_GP_C_RANKSELF{
    public shUserID:number;  
    public shType:number;  
    public shPageIndex:number;  
    public shPageCount:number;  
    public shRecordCount:number;  
    public lDataLenth = 8;                                //66
    public constructor() {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth)
        result.Append_Int32(this.shUserID);
        result.Append_Int32(this.shType);
        result.Append_Int32(this.shPageIndex);
        result.Append_Int32(this.shPageCount);
        result.Append_Int32(this.shRecordCount);


        return result;
    }
}

export class CMD_GP_S_SELFRANK{
    public shList = [];                      //已领礼包 16 * 4
    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GP_S_SELFRANK
    {
        var result: CMD_GP_S_SELFRANK = new CMD_GP_S_SELFRANK();

        result.shList[0] = [];

        result.shList[0].Type=byte.Pop_UInt32();//排名
        result.shList[0].Rank=byte.Pop_UInt32();//排名
        result.shList[0].UserID=byte.Pop_UInt32();//
        result.shList[0].Name=byte.Pop_String(32);//昵称（可能重复）
        result.shList[0].DepositBonus=byte.Pop_UInt32();//获得的充值奖励
        result.shList[0].InviteBonus=byte.Pop_UInt32();//获得的邀请奖励
        result.shList[0].TotalBonus=byte.Pop_UInt32();//总奖励
        result.shList[0].Menbers=byte.Pop_UInt32();//当前(周/月/总)邀请的成员



        log(result.shList[0].UserID)

        return result;
    }
}

export class CMD_GP_S_RANK{
    public shPageCount:number;
    public shRecordCount:number;
    public shCurPageRecordCount:number;
    public shList = [];                      //已领礼包 16 * 4
    public constructor() {
    };

    public read(byte: MyByteArray): CMD_GP_S_RANK
    {
        var result: CMD_GP_S_RANK = new CMD_GP_S_RANK();

        result.shPageCount = byte.Pop_UInt32();
        result.shRecordCount = byte.Pop_UInt32();
        result.shCurPageRecordCount = byte.Pop_UInt32();

        for(let i=0; i<result.shCurPageRecordCount; i++){
            result.shList[i] = [];

            result.shList[i].Type=byte.Pop_UInt32();//排名
            result.shList[i].Rank=byte.Pop_UInt32();//排名
            result.shList[i].UserID=byte.Pop_UInt32();//
            result.shList[i].Name=byte.Pop_String(32);//昵称（可能重复）
            result.shList[i].DepositBonus=byte.Pop_UInt32();//获得的充值奖励
            result.shList[i].InviteBonus=byte.Pop_UInt32();//获得的邀请奖励
            result.shList[i].TotalBonus=byte.Pop_UInt32();//总奖励
            result.shList[i].Menbers=byte.Pop_UInt32();//当前(周/月/总)邀请的成员



            log(result.shList[i].UserID)
        }

        return result;
    }
}

export class CMD_GP_C_RANK{
    public shUserID:number;  
    public shType:number;  
    public shPageIndex:number;  
    public shPageCount:number;  
    public shRecordCount:number;  
    public lDataLenth = 16;                                //66
    public constructor() {
    };

    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth)
       // result.Append_Int32(this.shUserID);
        result.Append_Int32(this.shType);
        result.Append_Int32(this.shPageIndex);
        result.Append_Int32(this.shPageCount);
        result.Append_Int32(this.shRecordCount);


        return result;
    }
}