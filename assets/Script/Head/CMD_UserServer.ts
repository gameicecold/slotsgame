// //用户头像
// //修改头像结果
// //修改昵称
// //修改昵称结果
// //修改昵称
// //修改昵称结果
// // 绑定机器
// //实名认证
// //财富结果（实名认证返回）

import { _decorator } from 'cc';
import { ExternalFun } from "../External/ExternalFun";
import { MyByteArray } from "../MyByteArray";

export class CMD_GP_UserModifyFaceInfo
{
	public wFaceID:number;							    //头像id 2
    public lDataLenth = 2;                                //2
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Int16(this.wFaceID);//word
        return result;
    }
}

export class CMD_GP_UserModifyFace_REsult
{
	public wFaceID:number;							    //头像id 2
   
    public constructor() 
    {
    };
    public read(byte: MyByteArray): CMD_GP_UserModifyFace_REsult 
    {
        var result: CMD_GP_UserModifyFace_REsult = new CMD_GP_UserModifyFace_REsult();
        result.wFaceID = byte.Pop_Int16();
 
        return result;
    }
}

export class CMD_GP_UserModifyNick
{
    public bUseProp:boolean;                            //是否使用道具 1
    public szNickName:string;                            //昵称32
    public lDataLenth = 65;                                //1 + 64
    public constructor() {
        // };

        // public toByteArray():MyByteArray
        // {
        // var result:MyByteArray = new MyByteArray();
        // result.createBuff(this.lDataLenth);
        // result.Append_Boolean(this.bUseProp);//word
        // result.Append_UTF16le(this.szNickName, 32);//string   //32

        // return result;
    }
}

export class CMD_GP_UserModifyNick_REsult
{
	public nPropNum:number;							    //道具数目 4
    public szNickName:string;                            //昵称32
    public constructor() 
    {
    };
    public read(byte: MyByteArray): CMD_GP_UserModifyNick_REsult 
    {
        var result: CMD_GP_UserModifyNick_REsult = new CMD_GP_UserModifyNick_REsult();
        result.nPropNum = byte.Pop_Int32();
        var num:number = (byte.getLength() - 4)/2;
        result.szNickName = byte.Pop_String(num);
 
        return result;
    }
}

export class CMD_GP_UserModifySign
{
    public szSign:string;                                   //签名
    public lDataLenth = 64;                                //64
    public constructor() {
        // };

        // public toByteArray():MyByteArray
        // {
        // var result:MyByteArray = new MyByteArray();
        // result.createBuff(this.lDataLenth);
        // result.Append_UTF16le(this.szSign, 32);//string   //32

        // return result;
    }
}

export class CMD_GP_UserModifySign_REsult
{
    public szSign:string;                            //昵称32
    public constructor() 
    {
    };
    public read(byte: MyByteArray): CMD_GP_UserModifySign_REsult 
    {
        var result: CMD_GP_UserModifySign_REsult = new CMD_GP_UserModifySign_REsult();
        var num:number = (byte.getLength())/2;
        result.szSign = byte.Pop_String(num);
 
        return result;
    }
}

export class CMD_GP_ModifyMachine
{
    public cbBind:number;                   //绑定标志 1
    public dwUserID:number;                 //用户 I D 4
    public szPassword:string;               //用户密码   33
    public szMachineID:string;              //机器序列   33
    public lDataLenth = 137;                                //1+4 + 66 + 66
    public constructor()
    {
    };
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_Byte(this.cbBind);//word
        result.Append_Int32(this.dwUserID);
        result.Append_UTF16le(this.szPassword,33);//string   //33
        result.Append_UTF16le(this.szMachineID,33);//string   //33
        return result;
    }
}

export class CMD_GP_RealAuth
{
    public szRealName:string;               //真实姓名   16
    public szPassPortID:string;              //证件号码   19
    public lDataLenth = 70;                                //32 + 38
    public constructor()
    {
    };
    public toByteArray():MyByteArray
    {
        var result:MyByteArray = new MyByteArray();
        result.createBuff(this.lDataLenth);
        result.Append_UTF16le(this.szRealName,16);//string   //33
        result.Append_UTF16le(this.szPassPortID,19);//string   //19
        return result;
    }
}

export class CMD_GP_ScoreResult
{
    public dwUserID:number;                     //用户ID 4
    public lUserSCore:number;                   //当前金币 8
    public lUserInsure:number;                  //银行金币   8
    public lUserDiamond:number;                  //用户砖石   8
    public nAwardTicket:number;                  //用户奖券   4
    public szNotifyContent:string;              //描述内容   128
   
    public constructor() 
    {
    };
    public read(byte: MyByteArray): CMD_GP_ScoreResult 
    {
        var result: CMD_GP_ScoreResult = new CMD_GP_ScoreResult();
        result.dwUserID = byte.Pop_Int32();
        result.lUserSCore = byte.Pop_Score();
        result.lUserInsure = byte.Pop_Double();
        result.lUserDiamond = byte.Pop_Int64();
        result.nAwardTicket = byte.Pop_Int32();
        var num:number = (byte.getLength() - 32)/2;
        result.szNotifyContent = byte.Pop_String(num);
        return result;
    }
}


/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFun } from "../External/ExternalFun";
// import { MyByteArray } from "../MyByteArray";
// 
// 
// //用户头像
// export class CMD_GP_UserModifyFaceInfo
// {
// 	public wFaceID:number;							    //头像id 2
// 
//     public lDataLenth = 2;                                //2
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Int16(this.wFaceID);//word
// 
//         return result;
//     }
// }
// 
// //修改头像结果
// export class CMD_GP_UserModifyFace_REsult
// {
// 	public wFaceID:number;							    //头像id 2
//    
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_UserModifyFace_REsult 
//     {
//         var result: CMD_GP_UserModifyFace_REsult = new CMD_GP_UserModifyFace_REsult();
//         result.wFaceID = byte.Pop_Int16();
//  
//         return result;
//     }
// }
// 
// //修改昵称
// export class CMD_GP_UserModifyNick
// {
//     public bUseProp:boolean;                            //是否使用道具 1
//     public szNickName:string;                            //昵称32
// 
// 
//     public lDataLenth = 65;                                //1 + 64
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_Boolean(this.bUseProp);//word
//         result.Append_UTF16le(this.szNickName, 32);//string   //32
// 
//         return result;
//     }
// }
// 
// //修改昵称结果
// export class CMD_GP_UserModifyNick_REsult
// {
// 	public nPropNum:number;							    //道具数目 4
//     public szNickName:string;                            //昵称32
// 
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_UserModifyNick_REsult 
//     {
//         var result: CMD_GP_UserModifyNick_REsult = new CMD_GP_UserModifyNick_REsult();
//         result.nPropNum = byte.Pop_Int32();
// 
//         var num:number = (byte.getLength() - 4)/2;
//         result.szNickName = byte.Pop_String(num);
//  
//         return result;
//     }
// }
// 
// //修改昵称
// export class CMD_GP_UserModifySign
// {
//     public szSign:string;                                   //签名
// 
// 
//     public lDataLenth = 64;                                //64
// 
// 
//     public constructor() {
//     };
// 
//     public toByteArray():MyByteArray
//     {
//         var result:MyByteArray = new MyByteArray();
//         result.createBuff(this.lDataLenth);
//         result.Append_UTF16le(this.szSign, 32);//string   //32
// 
//         return result;
//     }
// }
// 
// //修改昵称结果
// export class CMD_GP_UserModifySign_REsult
// {
//     public szSign:string;                            //昵称32
// 
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_UserModifySign_REsult 
//     {
//         var result: CMD_GP_UserModifySign_REsult = new CMD_GP_UserModifySign_REsult();
// 
//         var num:number = (byte.getLength())/2;
//         result.szSign = byte.Pop_String(num);
//  
//         return result;
//     }
// }
// 
// 
// // 绑定机器
// export class CMD_GP_ModifyMachine
// {
//     public cbBind:number;                   //绑定标志 1
//     public dwUserID:number;                 //用户 I D 4
//     public szPassword:string;               //用户密码   33
//     public szMachineID:string;              //机器序列   33
// 
//     public lDataLenth = 137;                                //1+4 + 66 + 66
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
//         result.Append_Byte(this.cbBind);//word
//         result.Append_Int32(this.dwUserID);
//         result.Append_UTF16le(this.szPassword,33);//string   //33
//         result.Append_UTF16le(this.szMachineID,33);//string   //33
// 
//         return result;
//     }
// }
// 
// 
// 
// //实名认证
// export class CMD_GP_RealAuth
// {
// 
//     public szRealName:string;               //真实姓名   16
//     public szPassPortID:string;              //证件号码   19
// 
//     public lDataLenth = 70;                                //32 + 38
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
//         result.Append_UTF16le(this.szRealName,16);//string   //33
//         result.Append_UTF16le(this.szPassPortID,19);//string   //19
// 
//         return result;
//     }
// }
// 
// //财富结果（实名认证返回）
// export class CMD_GP_ScoreResult
// {
//     public dwUserID:number;                     //用户ID 4
//     public lUserSCore:number;                   //当前金币 8
//     public lUserInsure:number;                  //银行金币   8
//     public lUserDiamond:number;                  //用户砖石   8
//     public nAwardTicket:number;                  //用户奖券   4
//     public szNotifyContent:string;              //描述内容   128
//    
//     public constructor() 
//     {
//     };
// 
//     public read(byte: MyByteArray): CMD_GP_ScoreResult 
//     {
//         var result: CMD_GP_ScoreResult = new CMD_GP_ScoreResult();
//         result.dwUserID = byte.Pop_Int32();
//         result.lUserSCore = byte.Pop_Score();
//         result.lUserInsure = byte.Pop_Double();
//         result.lUserDiamond = byte.Pop_Int64();
//         result.nAwardTicket = byte.Pop_Int32();
// 
//         var num:number = (byte.getLength() - 32)/2;
//         result.szNotifyContent = byte.Pop_String(num);
// 
//         return result;
//     }
// }
